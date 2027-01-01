import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { registerJobPortal } from './server/jobPortalRouter.ts';
import { createSsrSeoMiddleware } from './server/ssrSeo.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function resolvePort(isProd: boolean): number {
  const portFlagIndex = process.argv.indexOf('--port');
  if (portFlagIndex !== -1 && process.argv[portFlagIndex + 1]) {
    const cliPort = parseInt(process.argv[portFlagIndex + 1], 10);
    if (!Number.isNaN(cliPort) && cliPort > 0) return cliPort;
  }
  const eqFlag = process.argv.find((arg) => arg.startsWith('--port='));
  if (eqFlag) {
    const cliPort = parseInt(eqFlag.split('=')[1], 10);
    if (!Number.isNaN(cliPort) && cliPort > 0) return cliPort;
  }
  if (!isProd) {
    // Dev preview always binds port 3000 even if container sets PORT=8080 for reverse proxy
    return 3000;
  }
  return process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  const isProd = process.env.NODE_ENV === 'production';
  const PORT = resolvePort(isProd);

  app.use(express.json({ limit: '4mb' }));

  // Serve periodic auto-updated HR & regulatory feed JSON
  app.get('/api/hr-updates', (_req, res) => {
    try {
      const feedPath = path.resolve(__dirname, 'public', 'data', 'hr-updates.json');
      if (fs.existsSync(feedPath)) {
        const raw = fs.readFileSync(feedPath, 'utf-8');
        res.setHeader('Content-Type', 'application/json');
        return res.send(raw);
      }
      return res.json({ lastSyncedAt: new Date().toISOString(), items: [] });
    } catch (err) {
      console.error('Error reading hr-updates.json:', err);
      return res.status(500).json({ error: 'Unable to load HR updates feed' });
    }
  });

  // Lightweight validated editorial / privacy contact endpoint (in-memory rate limit)
  const contactRateBuckets = new Map<string, number[]>();
  app.post('/api/contact', (req, res) => {
    try {
      const ip = String(req.ip || req.socket.remoteAddress || 'unknown');
      const now = Date.now();
      const recent = (contactRateBuckets.get(ip) || []).filter((ts) => now - ts < 15 * 60 * 1000);
      if (recent.length >= 5) {
        return res.status(429).json({
          error: 'Too many submissions from this address. Please wait 15 minutes or email editorial@peopleofficer.com directly.',
        });
      }

      const body = req.body && typeof req.body === 'object' ? req.body : {};
      const name = String(body.name ?? '').trim().slice(0, 120);
      const email = String(body.email ?? '').trim().slice(0, 160);
      const jurisdiction = String(body.country ?? 'US Federal / Multi-State').trim().slice(0, 80);
      const topic = String(body.topic ?? 'General Inquiry').trim().slice(0, 100);
      const sourceUrl = String(body.sourceUrl ?? '').trim().slice(0, 300);
      const message = String(body.message ?? '').trim().slice(0, 3000);

      if (!name || name.length < 2) {
        return res.status(400).json({ error: 'Please provide your name (at least 2 characters).' });
      }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ error: 'Please provide a valid email address.' });
      }
      if (!message || message.length < 10) {
        return res.status(400).json({ error: 'Please include at least 10 characters describing your inquiry.' });
      }
      if (sourceUrl && !/^https?:\/\//i.test(sourceUrl)) {
        return res.status(400).json({ error: 'Reference source URL must start with https:// or http://.' });
      }

      const referenceId = `PO-${Date.now().toString(36).toUpperCase()}`;
      const record = {
        referenceId,
        receivedAt: new Date().toISOString(),
        name,
        email,
        jurisdiction,
        topic,
        sourceUrl: sourceUrl || null,
        message,
      };

      const dataDir = path.resolve(__dirname, 'data');
      if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
      const filePath = path.resolve(dataDir, 'contact-submissions.json');
      let existing: unknown[] = [];
      if (fs.existsSync(filePath)) {
        try {
          const parsed = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
          if (Array.isArray(parsed)) existing = parsed;
        } catch {
          existing = [];
        }
      }
      existing.unshift(record);
      // Keep bounded log (latest 500 submissions)
      fs.writeFileSync(filePath, JSON.stringify(existing.slice(0, 500), null, 2));

      recent.push(now);
      contactRateBuckets.set(ip, recent);

      return res.status(201).json({
        ok: true,
        referenceId,
        receivedAt: record.receivedAt,
      });
    } catch (err) {
      console.error('Error handling /api/contact:', err);
      return res.status(500).json({ error: 'Unable to record inquiry right now. Please email us directly.' });
    }
  });

  // Health endpoint
  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      platform: 'PeopleOfficer US HR Platform',
      serverTime: new Date().toISOString(),
    });
  });

  // Register US HR Job Portal APIs, ATS hydration proxy, sitemap, and SSR handlers
  registerJobPortal(app, __dirname, isProd);

  if (!isProd) {
    // Disable HMR WebSocket port 24678 and file watching in preview middleware mode
    process.env.DISABLE_HMR = 'true';
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
        watch: null,
      },
      appType: 'spa',
    });
    app.use(
      createSsrSeoMiddleware(__dirname, false, (url, html) =>
        vite.transformIndexHtml(url, html)
      )
    );
    app.use(vite.middlewares);
  } else {
    app.use(createSsrSeoMiddleware(__dirname, true));
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`PeopleOfficer server running on http://0.0.0.0:${PORT}`);
  });

  server.on('error', (err) => {
    console.error(`Failed to bind server on port ${PORT}:`, err);
    process.exit(1);
  });
}

startServer();
