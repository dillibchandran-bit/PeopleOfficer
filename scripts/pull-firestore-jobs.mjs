#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const STORE_PATH = path.join(ROOT, 'data', 'portal-store.json');
const SNAPSHOT_PATH = path.join(ROOT, 'public', 'data', 'jobs.json');
const SITEMAP_PATH = path.join(ROOT, 'public', 'sitemap.xml');
const SITE_ORIGIN = (process.env.APP_URL || 'https://peopleofficer.com').replace(/\/+$/, '');
const DRY_RUN = process.argv.includes('--dry-run') || process.env.DRY_RUN === 'true';

function xmlEscape(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function main() {
  if (!fs.existsSync(STORE_PATH)) {
    console.log('No portal-store.json found; skipping snapshot export.');
    return;
  }
  const store = JSON.parse(fs.readFileSync(STORE_PATH, 'utf-8'));
  const allJobs = Array.isArray(store.jobs) ? store.jobs : [];
  const activeJobs = allJobs
    .filter((j) => j.status === 'ACTIVE')
    .sort((a, b) => Date.parse(b.postedAt || b.datePosted) - Date.parse(a.postedAt || a.datePosted));

  const uniqueCompanies = new Set(activeJobs.map((j) => String(j.company || '').toLowerCase())).size;
  const disclosedPayCount = activeJobs.filter((j) => j.salaryDisclosed && j.salary).length;

  const snapshot = {
    lastSyncedAt: new Date().toISOString(),
    totalActive: activeJobs.length,
    disclosedPayCount,
    uniqueCompanies,
    jobs: activeJobs,
  };

  const today = new Date().toISOString().slice(0, 10);
  const urls = [
    { loc: `${SITE_ORIGIN}/`, lastmod: today, changefreq: 'daily', priority: '1.0' },
    { loc: `${SITE_ORIGIN}/jobs`, lastmod: today, changefreq: 'hourly', priority: '0.9' },
    ...activeJobs.map((j) => ({
      loc: `${SITE_ORIGIN}/job/${encodeURIComponent(j.id)}`,
      lastmod: (j.datePosted || today).slice(0, 10),
      changefreq: 'daily',
      priority: '0.8',
    })),
  ];

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${xmlEscape(u.loc)}</loc>
    <lastmod>${xmlEscape(u.lastmod)}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  if (!DRY_RUN) {
    fs.mkdirSync(path.dirname(SNAPSHOT_PATH), { recursive: true });
    fs.writeFileSync(SNAPSHOT_PATH, JSON.stringify(snapshot, null, 2));
    fs.writeFileSync(SITEMAP_PATH, sitemapXml);
  }
  console.log(
    `Export complete: active=${activeJobs.length}, disclosedPay=${disclosedPayCount}, companies=${uniqueCompanies}, dryRun=${DRY_RUN}`
  );
}

main();
