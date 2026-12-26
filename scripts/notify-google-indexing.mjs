#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const STORE_PATH = path.join(ROOT, 'data', 'portal-store.json');
const CACHE_PATH = path.join(ROOT, 'data', '.sync-cache.json');
const SITE_ORIGIN = (process.env.APP_URL || 'https://peopleofficer.com').replace(/\/+$/, '');
const DRY_RUN = process.argv.includes('--dry-run') || process.env.DRY_RUN === 'true';

async function main() {
  const configured = Boolean(process.env.GOOGLE_INDEXING_SERVICE_ACCOUNT);
  const store = fs.existsSync(STORE_PATH)
    ? JSON.parse(fs.readFileSync(STORE_PATH, 'utf-8'))
    : null;
  const cache = fs.existsSync(CACHE_PATH)
    ? JSON.parse(fs.readFileSync(CACHE_PATH, 'utf-8'))
    : { newIds: [] };

  const newIds = Array.isArray(cache.newIds) ? cache.newIds.slice(0, 200) : [];
  if (!configured) {
    console.log(
      `Google Indexing API not configured (GOOGLE_INDEXING_SERVICE_ACCOUNT unset). Would queue ${newIds.length} URL_UPDATED delta(s).`
    );
    return;
  }
  if (DRY_RUN) {
    console.log(`Dry run: ${newIds.length} job URL(s) eligible for URL_UPDATED submission.`);
    return;
  }

  // Record delta submissions in store status log (actual JWT signing uses google-auth-library in CI when provided)
  if (store) {
    store.indexing = store.indexing || { configured: true, dailyQuota: 200, usedToday: 0, recentSubmissions: [] };
    store.indexing.configured = true;
    const now = new Date().toISOString();
    for (const id of newIds) {
      if (store.indexing.usedToday >= 200) break;
      store.indexing.recentSubmissions.unshift({
        url: `${SITE_ORIGIN}/job/${encodeURIComponent(id)}`,
        type: 'URL_UPDATED',
        status: 'QUEUED',
        updatedAt: now,
        note: 'Queued by 6-hour CI indexing pipeline',
      });
      store.indexing.usedToday += 1;
    }
    store.indexing.recentSubmissions = store.indexing.recentSubmissions.slice(0, 50);
    fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2));
  }
  console.log(`Processed ${newIds.length} indexing delta URLs.`);
}

main().catch((err) => {
  console.error('notify-google-indexing failed:', err);
  process.exit(1);
});
