#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const STORE_PATH = path.join(ROOT, 'data', 'portal-store.json');
const DRY_RUN = process.argv.includes('--dry-run') || process.env.DRY_RUN === 'true';

async function checkUrl(url) {
  if (!url || !/^https?:\/\//i.test(url)) return 'DEAD_LINK';
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 7000);
  try {
    let res = await fetch(url, { method: 'HEAD', redirect: 'follow', signal: controller.signal });
    if (res.status === 405 || res.status === 403) {
      res = await fetch(url, { method: 'GET', redirect: 'follow', signal: controller.signal });
    }
    if (res.status === 404 || res.status === 410) return 'DEAD_LINK';
    return 'HEALTHY';
  } catch {
    // Transient network errors shouldn't immediately kill live listings
    return 'HEALTHY';
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  if (!fs.existsSync(STORE_PATH)) {
    console.log('No portal-store.json found; skipping link verification.');
    return;
  }
  const store = JSON.parse(fs.readFileSync(STORE_PATH, 'utf-8'));
  let checked = 0;
  let dead = 0;

  for (const job of store.jobs || []) {
    if (job.status !== 'ACTIVE') continue;
    const result = await checkUrl(job.applyUrl);
    checked++;
    job.lastHealthCheckedAt = new Date().toISOString();
    if (result === 'DEAD_LINK') {
      job.healthStatus = 'DEAD_LINK';
      job.status = 'EXPIRED';
      dead++;
    } else if (job.healthStatus !== 'CANDIDATE_REPORTED') {
      job.healthStatus = 'HEALTHY';
    }
  }

  if (!DRY_RUN) {
    fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2));
  }
  console.log(`Link check complete: checked=${checked}, markedDead=${dead}, dryRun=${DRY_RUN}`);
}

main().catch((err) => {
  console.error('verify-job-links failed:', err);
  process.exit(1);
});
