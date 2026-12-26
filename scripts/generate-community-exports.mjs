#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const SNAPSHOT_PATH = path.join(ROOT, 'public', 'data', 'jobs.json');
const OUTPUT_PATH = path.join(ROOT, 'WEEKLY_DROP.md');
const SITE_ORIGIN = (process.env.APP_URL || 'https://peopleofficer.com').replace(/\/+$/, '');

function main() {
  if (!fs.existsSync(SNAPSHOT_PATH)) {
    console.log('No public/data/jobs.json found; skipping WEEKLY_DROP.md.');
    return;
  }
  const snapshot = JSON.parse(fs.readFileSync(SNAPSHOT_PATH, 'utf-8'));
  const jobs = Array.isArray(snapshot.jobs) ? snapshot.jobs.slice(0, 25) : [];
  const dateLabel = new Date().toISOString().slice(0, 10);

  const lines = [
    `# PeopleOfficer Weekly US HR Job Drop (${dateLabel})`,
    '',
    `Active US HR Openings: **${snapshot.totalActive || jobs.length}** | Unique Employers: **${snapshot.uniqueCompanies || 0}** | Disclosed Pay: **${snapshot.disclosedPayCount || 0}**`,
    '',
    `Browse all roles: ${SITE_ORIGIN}/jobs`,
    '',
    '## Latest Verified HR Roles',
    '',
    ...jobs.map((j) => {
      const pay =
        j.salaryDisclosed && j.salary
          ? ` · $${Number(j.salary.min).toLocaleString('en-US')}–$${Number(j.salary.max).toLocaleString('en-US')}/${j.salary.unit === 'HOUR' ? 'hr' : j.salary.unit === 'MONTH' ? 'mo' : 'yr'}`
          : '';
      return `- **${j.title}** — ${j.company} (${j.location} · ${j.workMode}${pay}) — [View Role](${SITE_ORIGIN}/job/${encodeURIComponent(j.id)})`;
    }),
    '',
  ];

  fs.writeFileSync(OUTPUT_PATH, lines.join('\n'));
  console.log(`Generated WEEKLY_DROP.md with ${jobs.length} roles.`);
}

main();
