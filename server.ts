import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { registerJobPortal } from './server/jobPortalRouter.ts';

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
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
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
