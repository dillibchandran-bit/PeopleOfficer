import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { execFile } from 'child_process';
import { promisify } from 'util';
import type { Express, Request, Response, NextFunction } from 'express';
import {
  cleanJobTitle,
  escapeHtml,
  normalizeFingerprint,
  plainTextToSafeHtml,
  sanitizeExternalUrl,
  sanitizeJobHtml,
  stripHtmlToText,
} from '../src/utils/jobSanitizer.ts';
import {
  buildJobDetailGraphJsonLd,
  buildJobsDirectoryGraphJsonLd,
  validateJobPostingSchema,
} from '../src/utils/jobSchema.ts';
import { inferExperienceLevel, inferHrCategory } from '../src/utils/jobHelpers.ts';
import type {
  AdSenseConfig,
  InquiryTicket,
  JobPosting,
  JobsSnapshot,
  SyncLog,
} from '../src/types/jobs.ts';
import { DEFAULT_ADSENSE_CONFIG } from '../src/types/jobs.ts';

const execFileAsync = promisify(execFile);

interface PortalStore {
  jobs: JobPosting[];
  syncLogs: SyncLog[];
  inquiries: InquiryTicket[];
  indexing: {
    configured: boolean;
    dailyQuota: number;
    usedToday: number;
    lastSitemapPingAt?: string;
    recentSubmissions: {
      url: string;
      type: 'URL_UPDATED' | 'URL_DELETED';
      status: 'QUEUED' | 'SUBMITTED' | 'ERROR';
      updatedAt: string;
      note?: string;
    }[];
  };
  adsense: AdSenseConfig;
}

interface AdminAuthFile {
  salt: string;
  hash: string;
  claimedAt: string;
  label?: string;
}

const ALLOWLISTED_ATS_HOSTS = [
  'boards-api.greenhouse.io',
  'boards.greenhouse.io',
  'job-boards.greenhouse.io',
  'api.ashbyhq.com',
  'jobs.ashbyhq.com',
  'api.lever.co',
  'jobs.lever.co',
  'api.smartrecruiters.com',
  'jobs.smartrecruiters.com',
];

function isAllowedAtsUrl(rawUrl: string): URL | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return null;
    const host = parsed.hostname.toLowerCase();
    if (host === 'localhost' || /^(\d{1,3}\.){3}\d{1,3}$/.test(host) || host.includes(':')) {
      return null;
    }
    if (ALLOWLISTED_ATS_HOSTS.includes(host)) return parsed;
    if (host.endsWith('.myworkdayjobs.com') || host.endsWith('.oraclecloud.com')) return parsed;
    return null;
  } catch {
    return null;
  }
}

function safeJsonForScript(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
}

function makeSafeOrigin(req: Request): string {
  const configured = (process.env.APP_URL || '').trim().replace(/\/+$/, '');
  if (configured && /^https?:\/\//i.test(configured)) return configured;
  const proto = (req.headers['x-forwarded-proto'] as string)?.split(',')[0]?.trim() || req.protocol || 'https';
  const host = (req.headers['x-forwarded-host'] as string)?.split(',')[0]?.trim() || req.get('host') || 'peopleofficer.com';
  return `${proto}://${host}`;
}

export function registerJobPortal(app: Express, rootDir: string, isProd: boolean) {
  const dataDir = path.resolve(rootDir, 'data');
  const storePath = path.resolve(dataDir, 'portal-store.json');
  const authPath = path.resolve(dataDir, 'admin-auth.json');
  const publicDir = path.resolve(rootDir, 'public');
  const snapshotPath = path.resolve(publicDir, 'data', 'jobs.json');
  const sitemapPath = path.resolve(publicDir, 'sitemap.xml');

  // Verify confinement inside rootDir
  if (!storePath.startsWith(rootDir + path.sep) || !snapshotPath.startsWith(rootDir + path.sep)) {
    throw new Error('Invalid storage path configuration');
  }

  // Ephemeral session signing key fallback if env var unset (never written to .env.example)
  const sessionSecret = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
  const activeSessions = new Set<string>();

  function ensureDataDir() {
    if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  }

  function loadStore(): PortalStore {
    ensureDataDir();
    if (fs.existsSync(storePath)) {
      try {
        const parsed = JSON.parse(fs.readFileSync(storePath, 'utf-8')) as Partial<PortalStore>;
        return {
          jobs: Array.isArray(parsed.jobs) ? parsed.jobs : [],
          syncLogs: Array.isArray(parsed.syncLogs) ? parsed.syncLogs : [],
          inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
          indexing: parsed.indexing || {
            configured: Boolean(process.env.GOOGLE_INDEXING_SERVICE_ACCOUNT),
            dailyQuota: 200,
            usedToday: 0,
            recentSubmissions: [],
          },
          adsense: { ...DEFAULT_ADSENSE_CONFIG, ...(parsed.adsense || {}) },
        };
      } catch {
        // Fall through to default
      }
    }
    return {
      jobs: [],
      syncLogs: [],
      inquiries: [],
      indexing: {
        configured: Boolean(process.env.GOOGLE_INDEXING_SERVICE_ACCOUNT),
        dailyQuota: 200,
        usedToday: 0,
        recentSubmissions: [],
      },
      adsense: {
        ...DEFAULT_ADSENSE_CONFIG,
        publisherId: process.env.ADSENSE_PUBLISHER_ID || '',
      },
    };
  }

  function saveStoreAndExport(store: PortalStore, origin = 'https://peopleofficer.com') {
    ensureDataDir();
    store.jobs.sort(
      (a, b) => Date.parse(b.postedAt || b.datePosted) - Date.parse(a.postedAt || a.datePosted)
    );
    fs.writeFileSync(storePath, JSON.stringify(store, null, 2));

    const activeJobs = store.jobs.filter((j) => j.status === 'ACTIVE');
    const uniqueCompanies = new Set(activeJobs.map((j) => j.company.toLowerCase())).size;
    const disclosedPayCount = activeJobs.filter((j) => j.salaryDisclosed && j.salary).length;
    const snapshot: JobsSnapshot = {
      lastSyncedAt: new Date().toISOString(),
      totalActive: activeJobs.length,
      disclosedPayCount,
      uniqueCompanies,
      jobs: activeJobs,
    };

    const snapDir = path.dirname(snapshotPath);
    if (!fs.existsSync(snapDir)) fs.mkdirSync(snapDir, { recursive: true });
    fs.writeFileSync(snapshotPath, JSON.stringify(snapshot, null, 2));

    // Regenerate sitemap.xml
    const safeOrigin = (process.env.APP_URL || origin).replace(/\/+$/, '');
    const today = new Date().toISOString().slice(0, 10);
    const urls = [
      { loc: `${safeOrigin}/`, lastmod: today, changefreq: 'daily', priority: '1.0' },
      { loc: `${safeOrigin}/jobs`, lastmod: today, changefreq: 'hourly', priority: '0.9' },
      { loc: `${safeOrigin}/pulse`, lastmod: today, changefreq: 'weekly', priority: '0.9' },
      { loc: `${safeOrigin}/guides`, lastmod: today, changefreq: 'weekly', priority: '0.9' },
      { loc: `${safeOrigin}/guides/exempt-vs-non-exempt-audit-guide`, lastmod: '2026-12-29', changefreq: 'monthly', priority: '0.8' },
      { loc: `${safeOrigin}/guides/multi-state-remote-hiring-checklist`, lastmod: '2026-12-29', changefreq: 'monthly', priority: '0.8' },
      { loc: `${safeOrigin}/guides/pay-transparency-offer-letter-audit`, lastmod: '2026-12-29', changefreq: 'monthly', priority: '0.8' },
      { loc: `${safeOrigin}/guides/us-offboarding-final-pay-checklist`, lastmod: '2026-12-29', changefreq: 'monthly', priority: '0.8' },
      { loc: `${safeOrigin}/about`, lastmod: today, changefreq: 'monthly', priority: '0.6' },
      { loc: `${safeOrigin}/editorial-policy`, lastmod: today, changefreq: 'monthly', priority: '0.6' },
      { loc: `${safeOrigin}/contact`, lastmod: today, changefreq: 'monthly', priority: '0.6' },
      { loc: `${safeOrigin}/privacy-policy`, lastmod: today, changefreq: 'monthly', priority: '0.5' },
      { loc: `${safeOrigin}/cookie-policy`, lastmod: today, changefreq: 'monthly', priority: '0.5' },
      { loc: `${safeOrigin}/terms`, lastmod: today, changefreq: 'monthly', priority: '0.5' },
      { loc: `${safeOrigin}/disclaimer`, lastmod: today, changefreq: 'monthly', priority: '0.5' },
      { loc: `${safeOrigin}/accessibility`, lastmod: today, changefreq: 'monthly', priority: '0.4' },
      ...activeJobs.map((j) => ({
        loc: `${safeOrigin}/job/${encodeURIComponent(j.id)}`,
        lastmod: (j.datePosted || today).slice(0, 10),
        changefreq: 'daily',
        priority: '0.8',
      })),
    ];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
      .map(
        (u) =>
          `  <url>\n    <loc>${escapeHtml(u.loc)}</loc>\n    <lastmod>${escapeHtml(u.lastmod)}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
      )
      .join('\n')}\n</urlset>\n`;
    fs.writeFileSync(sitemapPath, xml);
    return snapshot;
  }

  function loadSnapshot(): JobsSnapshot {
    if (fs.existsSync(snapshotPath)) {
      try {
        return JSON.parse(fs.readFileSync(snapshotPath, 'utf-8')) as JobsSnapshot;
      } catch {
        // Fallback to store
      }
    }
    const store = loadStore();
    const active = store.jobs.filter((j) => j.status === 'ACTIVE');
    return {
      lastSyncedAt: new Date().toISOString(),
      totalActive: active.length,
      disclosedPayCount: active.filter((j) => j.salaryDisclosed && j.salary).length,
      uniqueCompanies: new Set(active.map((j) => j.company.toLowerCase())).size,
      jobs: active,
    };
  }

  function loadAuthFile(): AdminAuthFile | null {
    if (!fs.existsSync(authPath)) return null;
    try {
      return JSON.parse(fs.readFileSync(authPath, 'utf-8')) as AdminAuthFile;
    } catch {
      return null;
    }
  }

  function hashPassword(password: string, salt?: string): { salt: string; hash: string } {
    const s = salt || crypto.randomBytes(16).toString('hex');
    const derived = crypto.scryptSync(password, s, 64).toString('hex');
    return { salt: s, hash: derived };
  }

  function verifySecretMatch(input: string, expected: string): boolean {
    const a = Buffer.from(input);
    const b = Buffer.from(expected);
    if (a.length !== b.length) return false;
    return crypto.timingSafeEqual(a, b);
  }

  function signSessionToken(label: string): string {
    const nonce = crypto.randomBytes(16).toString('hex');
    const exp = Date.now() + 1000 * 60 * 60 * 12; // 12h
    const payload = Buffer.from(JSON.stringify({ label, nonce, exp })).toString('base64url');
    const sig = crypto.createHmac('sha256', sessionSecret).update(payload).digest('base64url');
    const token = `${payload}.${sig}`;
    activeSessions.add(token);
    return token;
  }

  function verifyBearerToken(req: Request): { label: string } | null {
    const authHeader = req.headers.authorization || '';
    if (!authHeader.startsWith('Bearer ')) return null;
    const token = authHeader.slice(7).trim();
    if (!token || !activeSessions.has(token)) return null;
    const parts = token.split('.');
    if (parts.length !== 2) return null;
    const expectedSig = crypto
      .createHmac('sha256', sessionSecret)
      .update(parts[0])
      .digest('base64url');
    if (!verifySecretMatch(parts[1], expectedSig)) return null;
    try {
      const payload = JSON.parse(Buffer.from(parts[0], 'base64url').toString('utf-8')) as {
        label?: string;
        exp?: number;
      };
      if (!payload.exp || payload.exp < Date.now()) {
        activeSessions.delete(token);
        return null;
      }
      return { label: payload.label || 'Admin' };
    } catch {
      return null;
    }
  }

  function requireAdmin(req: Request, res: Response, next: NextFunction) {
    const session = verifyBearerToken(req);
    if (!session) {
      return res.status(401).json({ error: 'Admin authentication required' });
    }
    return next();
  }

  function isEnvPasscodeSet(): boolean {
    return Boolean((process.env.ADMIN_PASSCODE || '').trim());
  }

  // ---- Auth Routes ----
  app.get('/api/admin/session', (req, res) => {
    const envSet = isEnvPasscodeSet();
    const authFile = loadAuthFile();
    const setupRequired = !envSet && !authFile;
    const session = verifyBearerToken(req);
    res.json({
      authenticated: Boolean(session),
      setupRequired,
      authMode: envSet ? 'env_passcode' : authFile ? 'claimed_admin' : 'unclaimed',
      userLabel: session?.label || null,
    });
  });

  app.post('/api/admin/bootstrap', (req, res) => {
    if (isEnvPasscodeSet() || loadAuthFile()) {
      return res.status(409).json({ error: 'Admin credentials are already configured.' });
    }
    const password = String(req.body?.password || '').trim();
    const label = String(req.body?.label || 'Admin').trim().slice(0, 60) || 'Admin';
    if (password.length < 8) {
      return res.status(400).json({ error: 'Password must be at least 8 characters.' });
    }
    const { salt, hash } = hashPassword(password);
    ensureDataDir();
    fs.writeFileSync(
      authPath,
      JSON.stringify({ salt, hash, claimedAt: new Date().toISOString(), label }, null, 2)
    );
    const token = signSessionToken(label);
    return res.json({ token, userLabel: label });
  });

  app.post('/api/admin/login', (req, res) => {
    const password = String(req.body?.password || '');
    const envPass = (process.env.ADMIN_PASSCODE || '').trim();
    if (envPass) {
      if (!verifySecretMatch(password, envPass)) {
        return res.status(401).json({ error: 'Invalid admin passcode.' });
      }
      return res.json({ token: signSessionToken('Admin'), userLabel: 'Admin' });
    }
    const authFile = loadAuthFile();
    if (!authFile) {
      return res.status(400).json({ error: 'Admin account not initialized yet.', setupRequired: true });
    }
    const derived = hashPassword(password, authFile.salt);
    if (!verifySecretMatch(derived.hash, authFile.hash)) {
      return res.status(401).json({ error: 'Invalid password.' });
    }
    const label = authFile.label || 'Admin';
    return res.json({ token: signSessionToken(label), userLabel: label });
  });

  app.post('/api/admin/logout', (req, res) => {
    const authHeader = req.headers.authorization || '';
    if (authHeader.startsWith('Bearer ')) {
      activeSessions.delete(authHeader.slice(7).trim());
    }
    res.json({ ok: true });
  });

  // ---- Public Job Portal APIs ----
  app.get('/api/jobs', (_req, res) => {
    const snapshot = loadSnapshot();
    res.setHeader('Cache-Control', 'public, max-age=60, s-maxage=300');
    res.json(snapshot);
  });

  app.get('/api/adsense-config', (_req, res) => {
    const store = loadStore();
    res.json(store.adsense);
  });

  // Live ATS description hydration proxy (strictly allowlisted ATS hosts)
  app.get('/api/jobs/:id', async (req, res) => {
    const id = String(req.params.id || '').trim();
    if (!id || id.length > 140 || !/^[a-zA-Z0-9_-]+$/.test(id)) {
      return res.status(400).json({ error: 'Invalid job ID' });
    }
    const store = loadStore();
    const job = store.jobs.find((j) => j.id === id);
    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }

    // Hydrate from allowlisted ATS API if descriptionHtml is missing or short (<250 chars)
    let hydrated = false;
    if ((!job.descriptionHtml || job.descriptionHtml.length < 250) && job.sourceUrl) {
      const safeUrl = isAllowedAtsUrl(job.sourceUrl);
      if (safeUrl) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 7000);
        try {
          const upstream = await fetch(safeUrl.toString(), {
            signal: controller.signal,
            redirect: 'error',
            headers: { 'User-Agent': 'PeopleOfficer-US-HR-Portal/1.0' },
          });
          if (upstream.ok) {
            const payload = (await upstream.json()) as Record<string, any>;
            let rawHtml = '';
            if (safeUrl.hostname === 'boards-api.greenhouse.io' && typeof payload.content === 'string') {
              rawHtml = payload.content;
            } else if (safeUrl.hostname === 'api.lever.co') {
              const lists = Array.isArray(payload.lists)
                ? payload.lists.map((l: any) => `<h3>${escapeHtml(l.text || '')}</h3><ul>${l.content || ''}</ul>`).join('')
                : '';
              rawHtml = `${payload.description || ''}\n${lists}`;
            } else if (safeUrl.hostname === 'api.smartrecruiters.com') {
              const s = payload.jobAd?.sections || {};
              rawHtml = [s.companyDescription?.text, s.jobDescription?.text, s.qualifications?.text, s.additionalInformation?.text]
                .filter(Boolean)
                .join('\n');
            }
            if (rawHtml) {
              const clean = sanitizeJobHtml(rawHtml);
              if (clean.length > (job.descriptionHtml || '').length) {
                job.descriptionHtml = clean;
                job.description = stripHtmlToText(clean);
                hydrated = true;
              }
            }
          }
        } catch {
          // Graceful fallback to stored job description
        } finally {
          clearTimeout(timer);
        }
      }
    }

    return res.json({ job, hydrated });
  });

  app.post('/api/jobs/:id/view', (req, res) => {
    const id = String(req.params.id || '').trim();
    if (!/^[a-zA-Z0-9_-]+$/.test(id)) return res.status(400).json({ error: 'Invalid ID' });
    const store = loadStore();
    const job = store.jobs.find((j) => j.id === id);
    if (!job) return res.status(404).json({ error: 'Not found' });
    job.viewsCount = (job.viewsCount || 0) + 1;
    fs.writeFileSync(storePath, JSON.stringify(store, null, 2));
    return res.json({ viewsCount: job.viewsCount });
  });

  app.post('/api/jobs/:id/report', (req, res) => {
    const id = String(req.params.id || '').trim();
    if (!/^[a-zA-Z0-9_-]+$/.test(id)) return res.status(400).json({ error: 'Invalid ID' });
    const store = loadStore();
    const job = store.jobs.find((j) => j.id === id);
    if (!job) return res.status(404).json({ error: 'Job not found' });

    job.closedReportCount = (job.closedReportCount || 0) + 1;
    if (job.closedReportCount >= 2) {
      job.healthStatus = 'CANDIDATE_REPORTED';
    }
    const reason = String(req.body?.reason || 'Candidate reported listing as expired or invalid.').slice(0, 400);
    store.inquiries.unshift({
      id: `inq-${Date.now()}`,
      jobId: job.id,
      jobTitle: `${job.title} @ ${job.company}`,
      type: 'FLAGGED_LISTING',
      name: 'Candidate Report',
      email: 'noreply@peopleofficer.com',
      message: reason,
      status: 'OPEN',
      createdAt: new Date().toISOString(),
    });
    store.inquiries = store.inquiries.slice(0, 200);
    saveStoreAndExport(store, makeSafeOrigin(req));
    return res.json({
      closedReportCount: job.closedReportCount,
      healthStatus: job.healthStatus,
    });
  });

  app.post('/api/inquiries', (req, res) => {
    const name = String(req.body?.name || '').trim().slice(0, 100);
    const email = String(req.body?.email || '').trim().slice(0, 140);
    const message = String(req.body?.message || '').trim().slice(0, 2000);
    const type = req.body?.type === 'EMPLOYER_INQUIRY' ? 'EMPLOYER_INQUIRY' : 'CANDIDATE_SUPPORT';
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required.' });
    }
    const store = loadStore();
    const ticket: InquiryTicket = {
      id: `inq-${Date.now()}`,
      type,
      name,
      email,
      message,
      status: 'OPEN',
      createdAt: new Date().toISOString(),
    };
    store.inquiries.unshift(ticket);
    store.inquiries = store.inquiries.slice(0, 200);
    fs.writeFileSync(storePath, JSON.stringify(store, null, 2));
    return res.json({ ticket });
  });

  // ---- Protected Admin APIs ----
  app.get('/api/admin/jobs', requireAdmin, (_req, res) => {
    const store = loadStore();
    res.json({ jobs: store.jobs, total: store.jobs.length });
  });

  app.post('/api/admin/jobs', requireAdmin, (req, res) => {
    const input = req.body as Partial<JobPosting>;
    const title = cleanJobTitle(input.title || '');
    const company = String(input.company || '').trim();
    const location = String(input.location || 'United States').trim();
    if (!title || !company) {
      return res.status(400).json({ error: 'Title and company are required.' });
    }
    const store = loadStore();
    const nowIso = new Date().toISOString();
    const id =
      input.id && /^[a-zA-Z0-9_-]+$/.test(input.id)
        ? input.id
        : `${company}-${title}`
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '')
            .slice(0, 42) +
          '-' +
          crypto.randomBytes(3).toString('hex');

    const descHtml = input.descriptionHtml
      ? sanitizeJobHtml(input.descriptionHtml)
      : plainTextToSafeHtml(input.description || '');
    const descText = input.description?.trim() ? stripHtmlToText(input.description) : stripHtmlToText(descHtml);
    const workMode = input.workMode || (input.isRemote ? 'Remote' : 'On-site');
    const isRemote = workMode === 'Remote';

    const job: JobPosting = {
      id,
      title,
      company,
      companyLogo:
        sanitizeExternalUrl(input.companyLogo) ||
        (() => {
          const site = sanitizeExternalUrl(input.companyWebsite);
          if (!site) return undefined;
          try {
            const host = new URL(site).hostname.toLowerCase().trim();
            const domain = host.replace(/^(www|about|careers|jobs|boards|app|apply)\./, '') || host;
            return domain.includes('.')
              ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=128`
              : undefined;
          } catch {
            return undefined;
          }
        })(),
      companyWebsite: sanitizeExternalUrl(input.companyWebsite) || undefined,
      fingerprint: normalizeFingerprint(company, title, location),
      location,
      city: input.city?.trim() || undefined,
      state: input.state?.trim().toUpperCase().slice(0, 2) || undefined,
      country: 'US',
      postalCode: input.postalCode?.trim() || undefined,
      isRemote,
      workMode,
      applicantLocationRequirements: input.applicantLocationRequirements?.trim() || 'US',
      category: input.category || inferHrCategory(title),
      experienceLevel: input.experienceLevel || inferExperienceLevel(title),
      maxYearsExperience: Number(input.maxYearsExperience) > 0 ? Number(input.maxYearsExperience) : undefined,
      employmentType: input.employmentType || 'FULL_TIME',
      salary:
        input.salaryDisclosed && input.salary && (input.salary.min > 0 || input.salary.max > 0)
          ? {
              min: Number(input.salary.min) || 0,
              max: Number(input.salary.max) || 0,
              currency: 'USD',
              unit: input.salary.unit || 'YEAR',
            }
          : undefined,
      salaryDisclosed: Boolean(
        input.salaryDisclosed && input.salary && (input.salary.min > 0 || input.salary.max > 0)
      ),
      description: descText,
      descriptionHtml: descHtml || undefined,
      responsibilities: Array.isArray(input.responsibilities) ? input.responsibilities.filter(Boolean) : [],
      qualifications: Array.isArray(input.qualifications) ? input.qualifications.filter(Boolean) : [],
      skills: Array.isArray(input.skills) ? input.skills.filter(Boolean) : [],
      certifications: Array.isArray(input.certifications) && input.certifications.length > 0 ? input.certifications : undefined,
      multiStateCompliance: Boolean(input.multiStateCompliance) || undefined,
      unionLaborRelations: Boolean(input.unionLaborRelations) || undefined,
      visaSponsorship: Boolean(input.visaSponsorship) || undefined,
      eVerify: Boolean(input.eVerify) || undefined,
      usCitizenOnly: Boolean(input.usCitizenOnly) || undefined,
      applyUrl: sanitizeExternalUrl(input.applyUrl) || '',
      datePosted: input.datePosted || nowIso.slice(0, 10),
      postedAt: input.postedAt || nowIso,
      validThrough:
        input.validThrough || new Date(Date.now() + 60 * 86400000).toISOString().slice(0, 10),
      status: input.status || 'ACTIVE',
      source: input.source || 'MANUAL_ADMIN',
      atsProvider: input.atsProvider || 'Manual',
      atsVerified: Boolean(input.atsVerified),
      sourceUrl: sanitizeExternalUrl(input.sourceUrl) || undefined,
      featured: Boolean(input.featured),
      viewsCount: input.viewsCount || 0,
      closedReportCount: input.closedReportCount || 0,
      healthStatus: input.healthStatus || 'HEALTHY',
      lastHealthCheckedAt: input.lastHealthCheckedAt || nowIso,
    };

    const existingIdx = store.jobs.findIndex((j) => j.id === job.id);
    if (existingIdx >= 0) {
      store.jobs[existingIdx] = { ...store.jobs[existingIdx], ...job };
    } else {
      store.jobs.unshift(job);
    }

    const snapshot = saveStoreAndExport(store, makeSafeOrigin(req));
    return res.json({ job, snapshotStats: { totalActive: snapshot.totalActive } });
  });

  app.delete('/api/admin/jobs/:id', requireAdmin, (req, res) => {
    const id = String(req.params.id || '').trim();
    const store = loadStore();
    const before = store.jobs.length;
    store.jobs = store.jobs.filter((j) => j.id !== id);
    if (store.jobs.length === before) return res.status(404).json({ error: 'Job not found' });
    saveStoreAndExport(store, makeSafeOrigin(req));
    return res.json({ ok: true });
  });

  app.post('/api/admin/jobs/bulk', requireAdmin, (req, res) => {
    const action = String(req.body?.action || '');
    const ids = Array.isArray(req.body?.ids) ? (req.body.ids as string[]) : [];
    const store = loadStore();

    if (action === 'import' && Array.isArray(req.body?.jobs)) {
      let imported = 0;
      const existingFp = new Set(store.jobs.map((j) => j.fingerprint));
      for (const raw of req.body.jobs as Partial<JobPosting>[]) {
        if (!raw.title || !raw.company) continue;
        const fp = normalizeFingerprint(raw.company, raw.title, raw.location || 'US');
        if (existingFp.has(fp)) continue;
        existingFp.add(fp);
        store.jobs.push({
          ...raw,
          id: raw.id || `imp-${Date.now()}-${imported}`,
          title: cleanJobTitle(raw.title),
          company: raw.company.trim(),
          location: raw.location || 'United States',
          fingerprint: fp,
          country: 'US',
          isRemote: Boolean(raw.isRemote || raw.workMode === 'Remote'),
          workMode: raw.workMode || (raw.isRemote ? 'Remote' : 'On-site'),
          applicantLocationRequirements: raw.applicantLocationRequirements || 'US',
          category: raw.category || inferHrCategory(raw.title),
          experienceLevel: raw.experienceLevel || inferExperienceLevel(raw.title),
          employmentType: raw.employmentType || 'FULL_TIME',
          salaryDisclosed: Boolean(raw.salaryDisclosed && raw.salary),
          description: raw.description || '',
          responsibilities: raw.responsibilities || [],
          qualifications: raw.qualifications || [],
          skills: raw.skills || [],
          applyUrl: sanitizeExternalUrl(raw.applyUrl) || '',
          datePosted: raw.datePosted || new Date().toISOString().slice(0, 10),
          postedAt: raw.postedAt || new Date().toISOString(),
          validThrough: raw.validThrough || new Date(Date.now() + 60 * 86400000).toISOString().slice(0, 10),
          status: raw.status || 'DRAFT',
          source: 'MANUAL_ADMIN',
          viewsCount: 0,
          closedReportCount: 0,
          healthStatus: 'HEALTHY',
        } as JobPosting);
        imported++;
      }
      saveStoreAndExport(store, makeSafeOrigin(req));
      return res.json({ imported });
    }

    if (ids.length === 0) return res.status(400).json({ error: 'No job IDs provided.' });
    const idSet = new Set(ids);
    let updated = 0;
    for (const job of store.jobs) {
      if (!idSet.has(job.id)) continue;
      if (action === 'approve') {
        job.status = 'ACTIVE';
        updated++;
      } else if (action === 'expire') {
        job.status = 'EXPIRED';
        updated++;
      } else if (action === 'feature') {
        job.featured = !job.featured;
        updated++;
      } else if (action === 'reset_health') {
        job.healthStatus = 'HEALTHY';
        job.closedReportCount = 0;
        updated++;
      }
    }
    if (action === 'delete') {
      const before = store.jobs.length;
      store.jobs = store.jobs.filter((j) => !idSet.has(j.id));
      updated = before - store.jobs.length;
    }
    saveStoreAndExport(store, makeSafeOrigin(req));
    return res.json({ updated });
  });

  // URL auto-import parser (Greenhouse, Ashby, Lever, SmartRecruiters, Workday, Oracle Cloud)
  app.post('/api/admin/parse-url', requireAdmin, async (req, res) => {
    const rawUrl = String(req.body?.url || '').trim();
    const safeUrl = isAllowedAtsUrl(rawUrl);
    if (!safeUrl) {
      return res.status(400).json({
        error: 'Unsupported URL. Supported ATS hosts: Greenhouse, Ashby, Lever, SmartRecruiters, Workday, Oracle Cloud.',
      });
    }

    const host = safeUrl.hostname.toLowerCase();
    const parts = safeUrl.pathname.split('/').filter(Boolean);

    try {
      // Greenhouse: https://boards.greenhouse.io/{board}/jobs/{id} or job-boards.greenhouse.io/{board}/jobs/{id}
      if ((host.includes('greenhouse.io')) && parts.length >= 3 && parts[1] === 'jobs') {
        const board = parts[0];
        const jobId = parts[2];
        const apiUrl = `https://boards-api.greenhouse.io/v1/boards/${encodeURIComponent(board)}/jobs/${encodeURIComponent(jobId)}`;
        const upstream = await fetch(apiUrl);
        if (!upstream.ok) return res.status(404).json({ error: 'Greenhouse job not found.' });
        const data = (await upstream.json()) as Record<string, any>;
        const html = sanitizeJobHtml(data.content || '');
        const text = stripHtmlToText(html);
        return res.json({
          parsed: {
            title: cleanJobTitle(data.title || ''),
            company: board.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
            location: data.location?.name || 'United States',
            descriptionHtml: html,
            description: text,
            applyUrl: data.absolute_url || safeUrl.toString(),
            sourceUrl: apiUrl,
            atsProvider: 'Greenhouse',
            category: inferHrCategory(data.title || ''),
            experienceLevel: inferExperienceLevel(data.title || ''),
          },
        });
      }

      // Lever: https://jobs.lever.co/{company}/{id}
      if (host === 'jobs.lever.co' && parts.length >= 2) {
        const company = parts[0];
        const postingId = parts[1];
        const apiUrl = `https://api.lever.co/v0/postings/${encodeURIComponent(company)}/${encodeURIComponent(postingId)}`;
        const upstream = await fetch(apiUrl);
        if (!upstream.ok) return res.status(404).json({ error: 'Lever posting not found.' });
        const data = (await upstream.json()) as Record<string, any>;
        const lists = Array.isArray(data.lists)
          ? data.lists.map((l: any) => `<h3>${escapeHtml(l.text || '')}</h3><ul>${l.content || ''}</ul>`).join('')
          : '';
        const html = sanitizeJobHtml(`${data.description || ''}\n${lists}`);
        return res.json({
          parsed: {
            title: cleanJobTitle(data.text || ''),
            company: company.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
            location: data.categories?.location || 'United States',
            descriptionHtml: html,
            description: stripHtmlToText(html),
            applyUrl: data.applyUrl || data.hostedUrl || safeUrl.toString(),
            sourceUrl: apiUrl,
            atsProvider: 'Lever',
            category: inferHrCategory(data.text || ''),
            experienceLevel: inferExperienceLevel(data.text || ''),
          },
        });
      }

      // SmartRecruiters: https://jobs.smartrecruiters.com/{company}/{id}
      if (host === 'jobs.smartrecruiters.com' && parts.length >= 2) {
        const company = parts[0];
        const postingId = parts[1];
        const apiUrl = `https://api.smartrecruiters.com/v1/companies/${encodeURIComponent(company)}/postings/${encodeURIComponent(postingId)}`;
        const upstream = await fetch(apiUrl);
        if (!upstream.ok) return res.status(404).json({ error: 'SmartRecruiters posting not found.' });
        const data = (await upstream.json()) as Record<string, any>;
        const s = data.jobAd?.sections || {};
        const html = sanitizeJobHtml(
          [s.companyDescription?.text, s.jobDescription?.text, s.qualifications?.text, s.additionalInformation?.text]
            .filter(Boolean)
            .join('\n')
        );
        return res.json({
          parsed: {
            title: cleanJobTitle(data.name || ''),
            company: data.company?.name || company,
            location: [data.location?.city, data.location?.region, 'US'].filter(Boolean).join(', ') || 'United States',
            descriptionHtml: html,
            description: stripHtmlToText(html),
            applyUrl: data.applyUrl || safeUrl.toString(),
            sourceUrl: apiUrl,
            atsProvider: 'SmartRecruiters',
            category: inferHrCategory(data.name || ''),
            experienceLevel: inferExperienceLevel(data.name || ''),
          },
        });
      }

      // Ashby / Workday / Oracle fallback: pre-fill structured metadata from URL path
      const slugTitle = decodeURIComponent(parts[parts.length - 1] || '')
        .replace(/[-_]+/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase())
        .trim();
      const atsProvider = host.includes('ashbyhq.com')
        ? 'Ashby'
        : host.includes('myworkdayjobs.com')
        ? 'Workday'
        : host.includes('oraclecloud.com')
        ? 'Oracle Cloud'
        : 'Employer ATS';
      return res.json({
        parsed: {
          title: cleanJobTitle(slugTitle),
          company: host.split('.')[0].replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
          location: 'United States',
          applyUrl: safeUrl.toString(),
          sourceUrl: safeUrl.toString(),
          atsProvider,
        },
        note: 'Partial metadata extracted from ATS URL. Please review and paste the full description.',
      });
    } catch {
      return res.status(502).json({ error: 'Unable to reach the remote ATS endpoint right now.' });
    }
  });

  app.get('/api/admin/sync-logs', requireAdmin, (_req, res) => {
    const store = loadStore();
    res.json({ logs: store.syncLogs });
  });

  app.post('/api/admin/sync', requireAdmin, async (req, res) => {
    try {
      const scriptPath = path.resolve(rootDir, 'scripts', 'sync-ats-jobs.mjs');
      const exportPath = path.resolve(rootDir, 'scripts', 'pull-firestore-jobs.mjs');
      const dryRun = Boolean(req.body?.dryRun);
      const args = dryRun ? ['--dry-run'] : [];
      const { stdout } = await execFileAsync('node', [scriptPath, ...args], { timeout: 60000 });
      if (!dryRun) {
        await execFileAsync('node', [exportPath], { timeout: 20000 });
      }
      const parsedLog = JSON.parse(stdout.trim());
      return res.json({ log: parsedLog, dryRun });
    } catch {
      return res.status(500).json({ error: 'ATS sync failed to complete. Check server logs.' });
    }
  });

  app.post('/api/admin/validate-schema', requireAdmin, (req, res) => {
    const job = (req.body?.job || {}) as Partial<JobPosting>;
    const result = validateJobPostingSchema(job, makeSafeOrigin(req));
    return res.json(result);
  });

  app.get('/api/admin/inquiries', requireAdmin, (_req, res) => {
    const store = loadStore();
    res.json({ inquiries: store.inquiries });
  });

  app.patch('/api/admin/inquiries/:id', requireAdmin, (req, res) => {
    const id = String(req.params.id || '');
    const store = loadStore();
    const ticket = store.inquiries.find((i) => i.id === id);
    if (!ticket) return res.status(404).json({ error: 'Ticket not found' });
    ticket.status = req.body?.status === 'RESOLVED' ? 'RESOLVED' : 'OPEN';
    fs.writeFileSync(storePath, JSON.stringify(store, null, 2));
    return res.json({ ticket });
  });

  app.get('/api/admin/indexing', requireAdmin, (_req, res) => {
    const store = loadStore();
    res.json({
      ...store.indexing,
      configured: Boolean(process.env.GOOGLE_INDEXING_SERVICE_ACCOUNT),
    });
  });

  app.post('/api/admin/indexing/ping', requireAdmin, (req, res) => {
    const store = loadStore();
    store.indexing.lastSitemapPingAt = new Date().toISOString();
    const origin = makeSafeOrigin(req);
    store.indexing.recentSubmissions.unshift({
      url: `${origin}/sitemap.xml`,
      type: 'URL_UPDATED',
      status: 'SUBMITTED',
      updatedAt: store.indexing.lastSitemapPingAt,
      note: 'Sitemap ping recorded (submit sitemap.xml in Google Search Console for fastest crawl)',
    });
    store.indexing.recentSubmissions = store.indexing.recentSubmissions.slice(0, 50);
    fs.writeFileSync(storePath, JSON.stringify(store, null, 2));
    return res.json(store.indexing);
  });

  app.get('/api/admin/adsense', requireAdmin, (_req, res) => {
    const store = loadStore();
    res.json(store.adsense);
  });

  app.put('/api/admin/adsense', requireAdmin, (req, res) => {
    const store = loadStore();
    store.adsense = {
      publisherId: String(req.body?.publisherId || '').trim().slice(0, 64),
      enabled: Boolean(req.body?.enabled),
      testMode: Boolean(req.body?.testMode),
      headerAd: Boolean(req.body?.headerAd),
      inFeedAd: Boolean(req.body?.inFeedAd),
      detailSidebarAd: Boolean(req.body?.detailSidebarAd),
      footerAd: Boolean(req.body?.footerAd),
    };
    fs.writeFileSync(storePath, JSON.stringify(store, null, 2));
    return res.json(store.adsense);
  });

  // Serve dynamic sitemap.xml
  app.get('/sitemap.xml', (_req, res) => {
    if (fs.existsSync(sitemapPath)) {
      res.setHeader('Content-Type', 'application/xml; charset=utf-8');
      return res.sendFile(sitemapPath);
    }
    return res.status(404).send('Sitemap not generated yet.');
  });

  // Canonical alias: /jobs/:id -> 301 /job/:id
  app.get('/jobs/:id', (req, res) => {
    return res.redirect(301, `/job/${encodeURIComponent(req.params.id)}`);
  });

  // Helper to load base index.html template for SSR injection
  function readBaseTemplate(): string {
    const templatePath = isProd
      ? path.resolve(rootDir, 'dist', 'index.html')
      : path.resolve(rootDir, 'index.html');
    return fs.readFileSync(templatePath, 'utf-8');
  }

  function injectHeadTags(
    html: string,
    opts: {
      title: string;
      description: string;
      canonical: string;
      robots?: string;
      jsonLd?: Record<string, unknown>;
      preloadScript?: string;
      rootFallbackHtml?: string;
    }
  ): string {
    let out = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(opts.title)}</title>`);
    out = out.replace(
      /<meta\s+name="description"[^>]*>/i,
      `<meta name="description" content="${escapeHtml(opts.description)}" />`
    );
    out = out.replace(
      /<meta\s+property="og:title"[^>]*>/i,
      `<meta property="og:title" content="${escapeHtml(opts.title)}" />`
    );
    out = out.replace(
      /<meta\s+property="og:description"[^>]*>/i,
      `<meta property="og:description" content="${escapeHtml(opts.description)}" />`
    );
    out = out.replace(
      /<meta\s+name="twitter:title"[^>]*>/i,
      `<meta name="twitter:title" content="${escapeHtml(opts.title)}" />`
    );
    out = out.replace(
      /<meta\s+name="twitter:description"[^>]*>/i,
      `<meta name="twitter:description" content="${escapeHtml(opts.description)}" />`
    );

    const extraTags = [
      `<link rel="canonical" href="${escapeHtml(opts.canonical)}" />`,
      `<meta name="robots" content="${escapeHtml(opts.robots || 'index, follow')}" />`,
      `<meta property="og:url" content="${escapeHtml(opts.canonical)}" />`,
      opts.preloadScript ? `<script>${opts.preloadScript}</script>` : '',
    ]
      .filter(Boolean)
      .join('\n    ');

    out = out.replace('</head>', `    ${extraTags}\n  </head>`);

    if (opts.jsonLd) {
      out = out.replace(
        /<script id="po-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>/i,
        `<script id="po-jsonld" type="application/ld+json">${safeJsonForScript(opts.jsonLd)}</script>`
      );
    }

    if (opts.rootFallbackHtml) {
      out = out.replace('<div id="root"></div>', `<div id="root">${opts.rootFallbackHtml}</div>`);
    }
    return out;
  }

  // SSR middleware for /jobs and /job/:id (zero-cloaking, HTTP 410 Gone on dead/expired jobs)
  app.use((req, res, next) => {
    if (req.method !== 'GET') return next();
    const pathname = req.path;
    if (pathname === '/jobs') {
      const origin = makeSafeOrigin(req);
      const snapshot = loadSnapshot();
      const title = `US HR Jobs (${snapshot.totalActive} Active Roles) – PeopleOfficer`;
      const description = `Browse ${snapshot.totalActive} active United States HR jobs across ${snapshot.uniqueCompanies} employers (${snapshot.disclosedPayCount} with disclosed USD pay). Filter by Remote, Hybrid, SHRM-CP/SCP, and HR specialty.`;
      const listHtml = snapshot.jobs
        .slice(0, 30)
        .map(
          (j) =>
            `<article><a href="/job/${encodeURIComponent(j.id)}">${escapeHtml(j.title)} — ${escapeHtml(j.company)} (${escapeHtml(j.location)})</a></article>`
        )
        .join('');
      const ssrFallback = `<div style="max-width:1280px;margin:0 auto;padding:32px;font-family:sans-serif"><h1>US HR Jobs Directory</h1><p>${snapshot.totalActive} active roles · ${snapshot.disclosedPayCount} with disclosed pay · ${snapshot.uniqueCompanies} employers</p>${listHtml}</div>`;
      const html = injectHeadTags(readBaseTemplate(), {
        title,
        description,
        canonical: `${origin}/jobs`,
        robots: 'index, follow',
        jsonLd: buildJobsDirectoryGraphJsonLd(snapshot.jobs, origin),
        rootFallbackHtml: ssrFallback,
      });
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      return res.status(200).send(html);
    }

    const jobMatch = pathname.match(/^\/job\/([^/]+)$/);
    if (jobMatch) {
      const origin = makeSafeOrigin(req);
      const jobId = decodeURIComponent(jobMatch[1]);
      const snapshot = loadSnapshot();
      let job = snapshot.jobs.find((j) => j.id === jobId);
      if (!job) {
        const store = loadStore();
        job = store.jobs.find((j) => j.id === jobId);
      }

      if (!job || job.status !== 'ACTIVE') {
        const title = 'Job No Longer Available – PeopleOfficer US HR Jobs';
        const description =
          'This US HR job posting has expired or is no longer accepting applications. Browse active HR roles on PeopleOfficer.';
        const goneFallback = `<div style="max-width:720px;margin:64px auto;padding:24px;font-family:sans-serif"><h1>This position is no longer accepting applications</h1><p>${escapeHtml(description)}</p><a href="/jobs">Browse Active US HR Jobs</a></div>`;
        const html = injectHeadTags(readBaseTemplate(), {
          title,
          description,
          canonical: `${origin}/job/${encodeURIComponent(jobId)}`,
          robots: 'noindex, nofollow',
          preloadScript: job ? `window.__PRELOADED_JOB__=${safeJsonForScript(job)};` : undefined,
          rootFallbackHtml: goneFallback,
        });
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        return res.status(410).send(html);
      }

      const title = `${job.title} at ${job.company} (${job.location}) – PeopleOfficer`;
      const description = (job.description || `${job.title} role at ${job.company} in ${job.location}.`)
        .replace(/\s+/g, ' ')
        .slice(0, 158);
      const ssrFallback = `<article style="max-width:860px;margin:32px auto;padding:24px;font-family:sans-serif"><h1>${escapeHtml(job.title)}</h1><p>${escapeHtml(job.company)} · ${escapeHtml(job.location)} · ${escapeHtml(job.workMode)}</p><p>${escapeHtml(description)}</p><a href="/jobs">Back to US HR Jobs</a></article>`;
      const html = injectHeadTags(readBaseTemplate(), {
        title,
        description,
        canonical: `${origin}/job/${encodeURIComponent(job.id)}`,
        robots: 'index, follow',
        jsonLd: buildJobDetailGraphJsonLd(job, origin),
        preloadScript: `window.__PRELOADED_JOB__=${safeJsonForScript(job)};`,
        rootFallbackHtml: ssrFallback,
      });
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      return res.status(200).send(html);
    }

    return next();
  });
}
