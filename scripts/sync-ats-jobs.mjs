#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'data');
const STORE_PATH = path.join(DATA_DIR, 'portal-store.json');
const CACHE_PATH = path.join(DATA_DIR, '.sync-cache.json');
const SNAPSHOT_PATH = path.join(ROOT, 'public', 'data', 'jobs.json');
const SITEMAP_PATH = path.join(ROOT, 'public', 'sitemap.xml');
const DRY_RUN = process.argv.includes('--dry-run') || process.env.DRY_RUN === 'true';

const PER_COMPANY_CAP = 8;
const PER_RUN_CAP = 200;
const MAX_POSTING_AGE_DAYS = 90;

function buildLightweightLogoUrl(websiteUrl, size = 128) {
  if (!websiteUrl || typeof websiteUrl !== 'string') return undefined;
  try {
    const normalized = websiteUrl.includes('://') ? websiteUrl : `https://${websiteUrl}`;
    const host = new URL(normalized).hostname.toLowerCase().trim();
    if (!host || !host.includes('.')) return undefined;
    const domain = host.replace(/^(www|about|careers|jobs|boards|app|apply)\./, '') || host;
    return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=${size}`;
  } catch {
    return undefined;
  }
}

// Verified public employer ATS boards with strong US HR footprints
const ATS_BOARDS = [
  { provider: 'greenhouse', token: 'gitlab', company: 'GitLab', website: 'https://about.gitlab.com' },
  { provider: 'greenhouse', token: 'stripe', company: 'Stripe', website: 'https://stripe.com' },
  { provider: 'greenhouse', token: 'datadog', company: 'Datadog', website: 'https://www.datadoghq.com' },
  { provider: 'greenhouse', token: 'airbnb', company: 'Airbnb', website: 'https://www.airbnb.com' },
  { provider: 'greenhouse', token: 'coinbase', company: 'Coinbase', website: 'https://www.coinbase.com' },
  { provider: 'greenhouse', token: 'dropbox', company: 'Dropbox', website: 'https://www.dropbox.com' },
  { provider: 'greenhouse', token: 'figma', company: 'Figma', website: 'https://www.figma.com' },
  { provider: 'greenhouse', token: 'gusto', company: 'Gusto', website: 'https://gusto.com' },
  { provider: 'greenhouse', token: 'hubspot', company: 'HubSpot', website: 'https://www.hubspot.com' },
  { provider: 'greenhouse', token: 'discord', company: 'Discord', website: 'https://discord.com' },
  { provider: 'greenhouse', token: 'lyft', company: 'Lyft', website: 'https://www.lyft.com' },
  { provider: 'greenhouse', token: 'robinhood', company: 'Robinhood', website: 'https://robinhood.com' },
  { provider: 'greenhouse', token: 'cloudflare', company: 'Cloudflare', website: 'https://www.cloudflare.com' },
  { provider: 'ashby', token: 'openai', company: 'OpenAI', website: 'https://openai.com' },
  { provider: 'ashby', token: 'notion', company: 'Notion', website: 'https://www.notion.so' },
  { provider: 'ashby', token: 'ramp', company: 'Ramp', website: 'https://ramp.com' },
  { provider: 'ashby', token: 'deel', company: 'Deel', website: 'https://www.deel.com' },
  { provider: 'ashby', token: 'linear', company: 'Linear', website: 'https://linear.app' },
  { provider: 'ashby', token: 'plaid', company: 'Plaid', website: 'https://plaid.com' },
  { provider: 'lever', token: 'plaid', company: 'Plaid', website: 'https://plaid.com' },
  { provider: 'smartrecruiters', token: 'Visa', company: 'Visa', website: 'https://usa.visa.com' },
  { provider: 'smartrecruiters', token: 'Square', company: 'Block', website: 'https://block.xyz' },
  // Expanded non-tech & cross-industry verified US employers
  { provider: 'greenhouse', token: 'andurilindustries', company: 'Anduril Industries', website: 'https://www.anduril.com' },
  { provider: 'greenhouse', token: 'spacex', company: 'SpaceX', website: 'https://www.spacex.com' },
  { provider: 'greenhouse', token: 'brex', company: 'Brex', website: 'https://www.brex.com' },
  { provider: 'greenhouse', token: 'toast', company: 'Toast', website: 'https://pos.toasttab.com' },
  { provider: 'greenhouse', token: 'relativity', company: 'Relativity Space', website: 'https://www.relativityspace.com' },
  { provider: 'greenhouse', token: 'chime', company: 'Chime', website: 'https://www.chime.com' },
  { provider: 'greenhouse', token: 'flexport', company: 'Flexport', website: 'https://www.flexport.com' },
  { provider: 'greenhouse', token: 'oscar', company: 'Oscar Health', website: 'https://www.hioscar.com' },
  { provider: 'greenhouse', token: 'doordashusa', company: 'DoorDash', website: 'https://www.doordash.com' },
  { provider: 'greenhouse', token: 'sofi', company: 'SoFi', website: 'https://www.sofi.com' },
  { provider: 'greenhouse', token: 'affirm', company: 'Affirm', website: 'https://www.affirm.com' },
  { provider: 'greenhouse', token: 'sweetgreen', company: 'sweetgreen', website: 'https://www.sweetgreen.com' },
  { provider: 'greenhouse', token: 'redwoodmaterials', company: 'Redwood Materials', website: 'https://www.redwoodmaterials.com' },
  { provider: 'greenhouse', token: 'duolingo', company: 'Duolingo', website: 'https://www.duolingo.com' },
  { provider: 'ashby', token: 'watershed', company: 'Watershed', website: 'https://watershed.com' },
  { provider: 'greenhouse', token: 'carvana', company: 'Carvana', website: 'https://www.carvana.com' },
  { provider: 'ashby', token: 'mercor', company: 'Mercor', website: 'https://mercor.com' },
  { provider: 'ashby', token: 'perplexity', company: 'Perplexity', website: 'https://www.perplexity.ai' },
  { provider: 'greenhouse', token: 'samsara', company: 'Samsara', website: 'https://www.samsara.com' },
  { provider: 'greenhouse', token: 'zocdoc', company: 'Zocdoc', website: 'https://www.zocdoc.com' },
  { provider: 'greenhouse', token: 'pinterest', company: 'Pinterest', website: 'https://www.pinterest.com' },
  { provider: 'greenhouse', token: 'veracyte', company: 'Veracyte', website: 'https://www.veracyte.com' },
  { provider: 'greenhouse', token: 'lucidmotors', company: 'Lucid Motors', website: 'https://lucidmotors.com' },
  { provider: 'greenhouse', token: 'waymo', company: 'Waymo', website: 'https://waymo.com' },
  { provider: 'greenhouse', token: 'flatironhealth', company: 'Flatiron Health', website: 'https://flatiron.com' },
  { provider: 'greenhouse', token: 'voxmedia', company: 'Vox Media', website: 'https://www.voxmedia.com' },
];

const HR_TITLE_INCLUDE = /\b(human resources|hr\b|hrbp|hris|people ops|people operations|people partner|people analytics|people experience|people program|people systems|talent acquisition|recruiter|recruiting|sourcer|talent partner|total rewards|compensation|benefits|payroll|employee relations|labor relations|learning\s*(?:&|and)\s*development|l&d\b|organizational development|org development|dei\b|diversity|inclusion|chief people officer|chro|vp,?\s*people|head of people|workforce planning|immigration specialist|hr compliance|leave of absence)\b/i;
const HR_TITLE_EXCLUDE = /\b(software engineer|backend|frontend|full[- ]?stack|data engineer|devops|site reliability|machine learning|account executive|sales development|product manager|designer|customer support|solution architect|security engineer|ios |android |sre\b|payroll product|hr product|marketing manager|account manager)\b/i;

const US_STATE_CODES = new Set([
  'AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA','HI','ID','IL','IN','IA','KS','KY','LA','ME','MD',
  'MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ','NM','NY','NC','ND','OH','OK','OR','PA','RI','SC',
  'SD','TN','TX','UT','VT','VA','WA','WV','WI','WY','DC',
]);

const US_STATE_NAMES = {
  alabama:'AL', alaska:'AK', arizona:'AZ', arkansas:'AR', california:'CA', colorado:'CO',
  connecticut:'CT', delaware:'DE', florida:'FL', georgia:'GA', hawaii:'HI', idaho:'ID',
  illinois:'IL', indiana:'IN', iowa:'IA', kansas:'KS', kentucky:'KY', louisiana:'LA',
  maine:'ME', maryland:'MD', massachusetts:'MA', michigan:'MI', minnesota:'MN',
  mississippi:'MS', missouri:'MO', montana:'MT', nebraska:'NE', nevada:'NV',
  'new hampshire':'NH', 'new jersey':'NJ', 'new mexico':'NM', 'new york':'NY',
  'north carolina':'NC', 'north dakota':'ND', ohio:'OH', oklahoma:'OK', oregon:'OR',
  pennsylvania:'PA', 'rhode island':'RI', 'south carolina':'SC', 'south dakota':'SD',
  tennessee:'TN', texas:'TX', utah:'UT', vermont:'VT', virginia:'VA', washington:'WA',
  'west virginia':'WV', wisconsin:'WI', wyoming:'WY', 'district of columbia':'DC',
};

const KNOWN_SKILLS = [
  { label: 'Workday', re: /\bworkday\b/i },
  { label: 'ADP', re: /\badp\b/i },
  { label: 'BambooHR', re: /\bbamboohr\b/i },
  { label: 'Greenhouse', re: /\bgreenhouse\b/i },
  { label: 'Lever', re: /\blever\b/i },
  { label: 'Ashby', re: /\bashby\b/i },
  { label: 'Taleo', re: /\btaleo\b/i },
  { label: 'Rippling', re: /\brippling\b/i },
  { label: 'Gusto', re: /\bgusto\b/i },
  { label: 'SAP SuccessFactors', re: /\bsuccessfactors\b/i },
  { label: 'UKG', re: /\bukg\b/i },
  { label: 'Compensation Benchmarking', re: /\b(radford|mercer|compensation benchmarking|pay equity|job leveling|salary bands?)\b/i },
  { label: 'FMLA/ADA', re: /\b(fmla|ada\b|leave administration|accommodations?)\b/i },
  { label: 'ER Investigations', re: /\b(employee relations|workplace investigations?|er investigations?)\b/i },
  { label: 'I-9/E-Verify', re: /\b(i-9|e-verify|everify)\b/i },
  { label: 'People Analytics', re: /\b(people analytics|workforce analytics|tableau|looker|sql\b)\b/i },
  { label: 'FLSA Compliance', re: /\bflsa\b/i },
  { label: 'Multi-State Payroll', re: /\bmulti[- ]state\b/i },
  { label: 'Executive Recruiting', re: /\bexecutive (search|recruiting|talent)\b/i },
  { label: 'Onboarding', re: /\bonboarding\b/i },
];

const CERT_PATTERNS = [
  { label: 'SHRM-SCP', re: /\bSHRM-SCP\b/i },
  { label: 'SHRM-CP', re: /\bSHRM-CP\b/i },
  { label: 'SPHR', re: /\bSPHR\b/ },
  { label: 'PHR', re: /\bPHR\b/ },
  { label: 'CCP', re: /\bCCP\b/ },
  { label: 'FPC/CPP', re: /\b(CPP|FPC)\b/ },
];

const NON_US_LOCATIONS = /\b(india|bengaluru|bangalore|hyderabad|mumbai|pune|delhi|uk\b|united kingdom|london|dublin|ireland|germany|berlin|munich|france|paris|canada|toronto|vancouver|montreal|australia|sydney|melbourne|singapore|tokyo|japan|brazil|sao paulo|mexico city|spain|madrid|barcelona|netherlands|amsterdam|poland|warsaw|krakow|romania|bucharest|israel|tel aviv|emea|apac|latam|europe|asia|philippines|manila|sweden|stockholm|switzerland|zurich|italy|milan|south africa|korea|china|shanghai|beijing|taiwan|hong kong|uae|dubai|colombia|bogota|argentina|chile)\b/i;
const US_INDICATORS = /\b(united states|usa\b|u\.s\.|u\.s\.a\.|remote\s*[-–,]?\s*us|us\s*[-–,]?\s*remote|americas|north america|new york|nyc|san francisco|los angeles|chicago|austin|dallas|houston|seattle|boston|denver|atlanta|miami|washington,?\s*dc|charlotte|phoenix|philadelphia|san diego|san jose|palo alto|mountain view|sunnyvale|bellevue|redmond|portland|minneapolis|detroit|nashville|raleigh|durham|salt lake|boulder|newark|jersey city|irvine|santa monica|culver city|oakland|redwood city|menlo park)\b/i;

function decodeEntities(s) {
  return String(s || '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&#x27;/gi, "'")
    .replace(/&mdash;/gi, '—')
    .replace(/&ndash;/gi, '–')
    .replace(/&#(\d+);/g, (_m, d) => String.fromCodePoint(Number(d)));
}

function stripHtml(html) {
  let text = String(html || '');
  if (/&lt;[a-z/]/i.test(text)) text = decodeEntities(text);
  return decodeEntities(
    text
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/(p|div|li|h[1-6]|tr)>/gi, '\n')
      .replace(/<li[^>]*>/gi, '• ')
      .replace(/<[^>]+>/g, ' ')
  )
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
}

function sanitizeHtml(rawHtml) {
  const allowed = new Set(['p','br','ul','ol','li','h2','h3','h4','strong','b','em','i','a','hr','blockquote']);
  let html = String(rawHtml || '');
  if (/&lt;\/?(p|div|ul|ol|li|h[1-6]|br|strong|em|b|i|a)\b/i.test(html)) {
    html = decodeEntities(html);
  }
  html = html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style|iframe|object|embed|svg|form|button)[\s\S]*?<\/\1>/gi, '')
    .replace(/<(input|img)[^>]*>/gi, '')
    .replace(/<h1(\s[^>]*)?>/gi, '<h2>')
    .replace(/<\/h1>/gi, '</h2>')
    .replace(/<div(\s[^>]*)?>/gi, '<p>')
    .replace(/<\/div>/gi, '</p>');
  html = html.replace(/<\/?([a-zA-Z0-9]+)(\s[^>]*)?>/g, (full, tag, attrs = '') => {
    const t = tag.toLowerCase();
    if (!allowed.has(t)) return '';
    if (full.startsWith('</')) return t === 'br' || t === 'hr' ? '' : `</${t}>`;
    if (t === 'br' || t === 'hr') return `<${t}>`;
    if (t === 'a') {
      const m = attrs.match(/href\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
      const href = m ? decodeEntities(m[1] || m[2] || m[3] || '') : '';
      if (!/^https?:\/\//i.test(href)) return '';
      return `<a href="${href.replace(/"/g, '&quot;')}" target="_blank" rel="noopener noreferrer">`;
    }
    return `<${t}>`;
  });
  return html.replace(/<p>\s*<\/p>/gi, '').trim();
}

function fingerprint(company, title, location) {
  const norm = (v) => String(v || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 64);
  return `${norm(company)}--${norm(title)}--${norm(location || 'us')}`;
}

function isUsLocation(locRaw) {
  const loc = String(locRaw || '').trim();
  if (!loc) return false;
  const hasUs = US_INDICATORS.test(loc) || /,\s*([A-Z]{2})(?:\b|,)/.test(loc);
  // Check state codes if present
  const stateMatch = loc.match(/,\s*([A-Z]{2})\b/g);
  const validState = stateMatch ? stateMatch.some((m) => US_STATE_CODES.has(m.replace(/,\s*/, '').trim())) : false;
  const hasStateName = Object.keys(US_STATE_NAMES).some((name) => new RegExp(`\\b${name}\\b`, 'i').test(loc));
  if (NON_US_LOCATIONS.test(loc) && !hasUs && !validState && !hasStateName) return false;
  // Purely non-US like "London, UK" or "Remote - EMEA"
  if (/remote\s*[-–,]?\s*(emea|apac|latam|europe|uk|canada|india|germany|global)/i.test(loc) && !/\b(us|usa|united states)\b/i.test(loc)) {
    return false;
  }
  return validState || hasStateName || hasUs || /\bremote\b/i.test(loc) && !NON_US_LOCATIONS.test(loc);
}

function parseCityState(locRaw) {
  const loc = String(locRaw || '').trim();
  const isRemote = /\b(remote|work from home|wfh|telecommute|distributed)\b/i.test(loc);
  const isHybrid = /\bhybrid\b/i.test(loc);
  const workMode = isRemote ? (isHybrid ? 'Hybrid' : 'Remote') : isHybrid ? 'Hybrid' : 'On-site';

  let city;
  let state;
  const abbrMatch = loc.match(/([A-Za-z .'-]+),\s*([A-Z]{2})\b/);
  if (abbrMatch && US_STATE_CODES.has(abbrMatch[2])) {
    city = abbrMatch[1].replace(/^(remote|hybrid)\s*[-–,]?\s*/i, '').trim() || undefined;
    state = abbrMatch[2];
  } else {
    for (const [name, code] of Object.entries(US_STATE_NAMES)) {
      if (new RegExp(`\\b${name}\\b`, 'i').test(loc)) {
        state = code;
        break;
      }
    }
  }
  return {
    city,
    state,
    isRemote: workMode === 'Remote',
    workMode,
    applicantLocationRequirements: state && workMode === 'Remote' ? state : 'US',
  };
}

function inferCategory(title, dept = '') {
  const c = `${title} ${dept}`.toLowerCase();
  if (/\b(chro|chief people|chief human|vp of people|vp,?\s*people|vp of hr|vice president.*(people|human resources|talent)|svp.*(people|hr))\b/.test(c)) return 'Executive HR (VP / CHRO)';
  if (/\b(hrbp|business partner)\b/.test(c)) return 'HRBP (HR Business Partner)';
  if (/\b(hris|people analytics|workforce analytics|hr systems|workday|hr tech|people data|people systems)\b/.test(c)) return 'HRIS / People Analytics';
  if (/\b(total rewards|compensation|benefits|equity comp|rewards)\b/.test(c)) return 'Total Rewards / Compensation & Benefits';
  if (/\b(payroll|hr compliance|immigration|i-9|leave of absence|fmla)\b/.test(c)) return 'Payroll & HR Compliance';
  if (/\b(employee relations|labor relations|er investigator|workplace investigations|union)\b/.test(c)) return 'Employee Relations / Labor Relations';
  if (/\b(learning|l&d|training|enablement|organizational development|leadership development|talent development)\b/.test(c)) return 'Learning & Development (L&D)';
  if (/\b(dei|diversity|equity|inclusion|belonging|culture)\b/.test(c)) return 'DEI & Culture';
  if (/\b(recruit|talent acquisition|sourcer|talent partner|staffing|university recruiting|campus recruiting|executive search)\b/.test(c)) return 'Talent Acquisition / Recruiting';
  if (/\b(people ops|people operations|hr generalist|hr manager|hr coordinator|hr specialist|people partner|human resources|hr lead|people experience|people program)\b/.test(c)) return 'People Operations / Generalist';
  return 'Other HR';
}

function inferExperience(title) {
  const t = title.toLowerCase();
  if (/\b(intern|internship|co-op)\b/.test(t)) return 'Internship';
  if (/\b(chro|chief people|chief human|cpo)\b/.test(t)) return 'Executive / CHRO';
  if (/\b(director|vp|vice president|head of|svp|evp)\b/.test(t)) return 'Director / VP';
  if (/\b(manager|mgr)\b/.test(t)) return 'Manager';
  if (/\b(senior|sr\.?|staff|principal|lead)\b/.test(t)) return 'Senior';
  if (/\b(coordinator|entry|junior|jr\.?|assistant)\b/.test(t)) return 'Entry Level / Coordinator';
  if (/\b(specialist|associate|analyst)\b/.test(t)) return 'Associate / Specialist';
  return 'Mid-Level';
}

function extractDisclosedSalary(text) {
  if (!text) return undefined;
  // Strictly extract explicit USD salary ranges stated by the employer — never estimate
  const rangeMatch = text.match(
    /\$\s*([1-9]\d{1,2}(?:,\d{3})+|[1-9]\d{1,2}\.\d{1,2}|\d{2,3}k)\s*(?:[-–—]|to)\s*\$\s*([1-9]\d{1,2}(?:,\d{3})+|[1-9]\d{1,2}\.\d{1,2}|\d{2,3}k)(?:\s*(?:per\s+|\/)?(hour|hr|year|yr|annually|annual|month|mo))?/i
  );
  if (!rangeMatch) return undefined;
  const parseNum = (s) => {
    const clean = s.toLowerCase().replace(/,/g, '');
    if (clean.endsWith('k')) return Number(clean.slice(0, -1)) * 1000;
    return Number(clean);
  };
  const min = parseNum(rangeMatch[1]);
  const max = parseNum(rangeMatch[2]);
  if (!Number.isFinite(min) || !Number.isFinite(max) || min <= 0 || max < min) return undefined;
  const unitRaw = (rangeMatch[3] || '').toLowerCase();
  let unit = 'YEAR';
  if (/hour|hr/.test(unitRaw) || max < 250) unit = 'HOUR';
  else if (/month|mo/.test(unitRaw)) unit = 'MONTH';
  else if (max < 25000 && !unitRaw) return undefined; // ambiguous small range
  if (unit === 'YEAR' && (min < 25000 || max > 950000)) return undefined;
  if (unit === 'HOUR' && (min < 12 || max > 250)) return undefined;
  return { min: Math.round(min * 100) / 100, max: Math.round(max * 100) / 100, currency: 'USD', unit };
}

function enrichFromText(text) {
  const skills = KNOWN_SKILLS.filter((s) => s.re.test(text)).map((s) => s.label).slice(0, 8);
  const certifications = CERT_PATTERNS.filter((c) => c.re.test(text)).map((c) => c.label);
  return {
    skills,
    certifications: certifications.length > 0 ? certifications : undefined,
    multiStateCompliance: /\bmulti[- ]state\b/i.test(text) || undefined,
    unionLaborRelations: /\b(union|collective bargaining|labor relations|cba)\b/i.test(text) || undefined,
    visaSponsorship: /\b(visa sponsorship|sponsor.{0,15}visa|h-1b)\b/i.test(text) && !/\b(not|no|unable to)\s+(offer\s+|provide\s+)?visa sponsorship\b/i.test(text) || undefined,
    eVerify: /\be-verify\b/i.test(text) || undefined,
    usCitizenOnly: /\b(u\.?s\.?\s*citizen(ship)?\s*(only|required)|must be a u\.?s\.?\s*citizen)\b/i.test(text) || undefined,
  };
}

function isHrRole(title, dept = '') {
  if (!title) return false;
  if (HR_TITLE_EXCLUDE.test(title)) return false;
  if (HR_TITLE_INCLUDE.test(title)) return true;
  if (/\b(people|human resources|talent acquisition|total rewards|hr\b)\b/i.test(dept) && !/\b(engineer|sales|marketing|product|design|legal|finance)\b/i.test(title)) {
    return /\b(partner|specialist|coordinator|manager|director|analyst|recruiter|advisor|generalist|lead|vp|head|intern|associate)\b/i.test(title);
  }
  return false;
}

function makeJobId(provider, externalId, company, title) {
  const slug = `${company}-${title}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 44);
  const hash = crypto.createHash('sha1').update(`${provider}:${externalId}`).digest('hex').slice(0, 6);
  return `${slug}-${hash}`;
}

async function fetchJson(url, timeoutMs = 10000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { 'User-Agent': 'PeopleOfficer-US-HR-Portal/1.0 (+https://peopleofficer.com)' },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function pullBoard(board) {
  const out = [];
  let rawCount = 0;

  if (board.provider === 'greenhouse') {
    const data = await fetchJson(`https://boards-api.greenhouse.io/v1/boards/${board.token}/jobs?content=true`);
    const jobs = Array.isArray(data?.jobs) ? data.jobs : [];
    rawCount = jobs.length;
    for (const j of jobs) {
      const title = String(j.title || '').trim();
      const dept = Array.isArray(j.departments) ? j.departments.map((d) => d.name).join(' ') : '';
      const loc = j.location?.name || '';
      if (!isHrRole(title, dept) || !isUsLocation(loc)) continue;
      const postedIso = j.first_published || j.updated_at || new Date().toISOString();
      const ageDays = (Date.now() - Date.parse(postedIso)) / 86400000;
      if (Number.isFinite(ageDays) && ageDays > MAX_POSTING_AGE_DAYS) continue;
      const html = sanitizeHtml(j.content || '');
      const text = stripHtml(html);
      const salary = extractDisclosedSalary(text);
      const locInfo = parseCityState(loc);
      const flags = enrichFromText(text);
      out.push({
        id: makeJobId('gh', j.id, board.company, title),
        title,
        company: board.company,
        companyLogo: buildLightweightLogoUrl(board.website),
        companyWebsite: board.website,
        fingerprint: fingerprint(board.company, title, loc),
        location: loc || 'United States',
        city: locInfo.city,
        state: locInfo.state,
        country: 'US',
        isRemote: locInfo.isRemote,
        workMode: locInfo.workMode,
        applicantLocationRequirements: locInfo.applicantLocationRequirements,
        category: inferCategory(title, dept),
        experienceLevel: inferExperience(title),
        employmentType: /\bintern\b/i.test(title) ? 'INTERN' : /\bcontract\b/i.test(title) ? 'CONTRACT' : /\bpart[- ]time\b/i.test(title) ? 'PART_TIME' : 'FULL_TIME',
        salary,
        salaryDisclosed: Boolean(salary),
        description: text,
        descriptionHtml: html,
        responsibilities: [],
        qualifications: [],
        ...flags,
        applyUrl: j.absolute_url,
        datePosted: new Date(postedIso).toISOString().slice(0, 10),
        postedAt: new Date(postedIso).toISOString(),
        validThrough: new Date(Date.parse(postedIso) + 60 * 86400000).toISOString().slice(0, 10),
        status: 'ACTIVE',
        source: 'AUTOMATED_SYNC',
        atsProvider: 'Greenhouse',
        atsVerified: true,
        sourceUrl: `https://boards-api.greenhouse.io/v1/boards/${board.token}/jobs/${j.id}`,
        featured: false,
        viewsCount: 0,
        closedReportCount: 0,
        healthStatus: 'HEALTHY',
        lastHealthCheckedAt: new Date().toISOString(),
      });
      if (out.length >= PER_COMPANY_CAP) break;
    }
  } else if (board.provider === 'ashby') {
    const data = await fetchJson(`https://api.ashbyhq.com/posting-api/job-board/${board.token}`);
    const jobs = Array.isArray(data?.jobs) ? data.jobs : [];
    rawCount = jobs.length;
    for (const j of jobs) {
      const title = String(j.title || '').trim();
      const dept = `${j.department || ''} ${j.team || ''}`;
      const loc = `${j.location || ''}${j.isRemote ? ' (Remote)' : ''}`.trim();
      if (!isHrRole(title, dept) || !isUsLocation(loc)) continue;
      const postedIso = j.publishedAt || new Date().toISOString();
      const ageDays = (Date.now() - Date.parse(postedIso)) / 86400000;
      if (Number.isFinite(ageDays) && ageDays > MAX_POSTING_AGE_DAYS) continue;
      const html = sanitizeHtml(j.descriptionHtml || '');
      const text = j.descriptionPlain ? String(j.descriptionPlain).trim() : stripHtml(html);
      const salary = extractDisclosedSalary(text);
      const locInfo = parseCityState(loc);
      const flags = enrichFromText(text);
      out.push({
        id: makeJobId('ashby', j.id, board.company, title),
        title,
        company: board.company,
        companyLogo: buildLightweightLogoUrl(board.website),
        companyWebsite: board.website,
        fingerprint: fingerprint(board.company, title, loc),
        location: loc || 'United States',
        city: locInfo.city,
        state: locInfo.state,
        country: 'US',
        isRemote: Boolean(j.isRemote || locInfo.isRemote),
        workMode: j.isRemote ? 'Remote' : locInfo.workMode,
        applicantLocationRequirements: locInfo.applicantLocationRequirements,
        category: inferCategory(title, dept),
        experienceLevel: inferExperience(title),
        employmentType: j.employmentType === 'Intern' ? 'INTERN' : j.employmentType === 'Contract' ? 'CONTRACT' : j.employmentType === 'PartTime' ? 'PART_TIME' : 'FULL_TIME',
        salary,
        salaryDisclosed: Boolean(salary),
        description: text,
        descriptionHtml: html,
        responsibilities: [],
        qualifications: [],
        ...flags,
        applyUrl: j.applyUrl || j.jobUrl,
        datePosted: new Date(postedIso).toISOString().slice(0, 10),
        postedAt: new Date(postedIso).toISOString(),
        validThrough: new Date(Date.parse(postedIso) + 60 * 86400000).toISOString().slice(0, 10),
        status: 'ACTIVE',
        source: 'AUTOMATED_SYNC',
        atsProvider: 'Ashby',
        atsVerified: true,
        sourceUrl: `https://api.ashbyhq.com/posting-api/job-board/${board.token}`,
        featured: false,
        viewsCount: 0,
        closedReportCount: 0,
        healthStatus: 'HEALTHY',
        lastHealthCheckedAt: new Date().toISOString(),
      });
      if (out.length >= PER_COMPANY_CAP) break;
    }
  } else if (board.provider === 'lever') {
    const jobs = await fetchJson(`https://api.lever.co/v0/postings/${board.token}?mode=json`);
    if (!Array.isArray(jobs)) return { rawCount: 0, jobs: [] };
    rawCount = jobs.length;
    for (const j of jobs) {
      const title = String(j.text || '').trim();
      const dept = `${j.categories?.department || ''} ${j.categories?.team || ''}`;
      const loc = `${j.categories?.location || ''}${j.workplaceType === 'remote' ? ' (Remote)' : ''}`.trim();
      if (!isHrRole(title, dept) || !isUsLocation(loc)) continue;
      const postedIso = j.createdAt ? new Date(j.createdAt).toISOString() : new Date().toISOString();
      const ageDays = (Date.now() - Date.parse(postedIso)) / 86400000;
      if (Number.isFinite(ageDays) && ageDays > MAX_POSTING_AGE_DAYS) continue;
      const html = sanitizeHtml(`${j.description || ''}\n${(j.lists || []).map((l) => `<h3>${l.text}</h3><ul>${l.content}</ul>`).join('')}`);
      const text = stripHtml(html) || String(j.descriptionPlain || '');
      const salary = extractDisclosedSalary(text);
      const locInfo = parseCityState(loc);
      const flags = enrichFromText(text);
      out.push({
        id: makeJobId('lever', j.id, board.company, title),
        title,
        company: board.company,
        companyLogo: buildLightweightLogoUrl(board.website),
        companyWebsite: board.website,
        fingerprint: fingerprint(board.company, title, loc),
        location: loc || 'United States',
        city: locInfo.city,
        state: locInfo.state,
        country: 'US',
        isRemote: j.workplaceType === 'remote' || locInfo.isRemote,
        workMode: j.workplaceType === 'remote' ? 'Remote' : j.workplaceType === 'hybrid' ? 'Hybrid' : locInfo.workMode,
        applicantLocationRequirements: locInfo.applicantLocationRequirements,
        category: inferCategory(title, dept),
        experienceLevel: inferExperience(title),
        employmentType: /intern/i.test(title) ? 'INTERN' : /contract/i.test(j.categories?.commitment || '') ? 'CONTRACT' : 'FULL_TIME',
        salary,
        salaryDisclosed: Boolean(salary),
        description: text,
        descriptionHtml: html,
        responsibilities: [],
        qualifications: [],
        ...flags,
        applyUrl: j.applyUrl || j.hostedUrl,
        datePosted: new Date(postedIso).toISOString().slice(0, 10),
        postedAt: new Date(postedIso).toISOString(),
        validThrough: new Date(Date.parse(postedIso) + 60 * 86400000).toISOString().slice(0, 10),
        status: 'ACTIVE',
        source: 'AUTOMATED_SYNC',
        atsProvider: 'Lever',
        atsVerified: true,
        sourceUrl: `https://api.lever.co/v0/postings/${board.token}/${j.id}`,
        featured: false,
        viewsCount: 0,
        closedReportCount: 0,
        healthStatus: 'HEALTHY',
        lastHealthCheckedAt: new Date().toISOString(),
      });
      if (out.length >= PER_COMPANY_CAP) break;
    }
  } else if (board.provider === 'smartrecruiters') {
    const data = await fetchJson(`https://api.smartrecruiters.com/v1/companies/${board.token}/postings?country=us&limit=50`);
    const jobs = Array.isArray(data?.content) ? data.content : [];
    rawCount = jobs.length;
    for (const j of jobs) {
      const title = String(j.name || '').trim();
      const dept = j.department?.label || '';
      const city = j.location?.city || '';
      const region = j.location?.region || '';
      const remoteFlag = Boolean(j.location?.remote);
      const loc = [city, region, 'US'].filter(Boolean).join(', ') + (remoteFlag ? ' (Remote)' : '');
      if (!isHrRole(title, dept)) continue;
      const postedIso = j.releasedDate || new Date().toISOString();
      const ageDays = (Date.now() - Date.parse(postedIso)) / 86400000;
      if (Number.isFinite(ageDays) && ageDays > MAX_POSTING_AGE_DAYS) continue;
      const detail = await fetchJson(`https://api.smartrecruiters.com/v1/companies/${board.token}/postings/${j.id}`);
      const sections = detail?.jobAd?.sections || {};
      const rawHtml = [
        sections.companyDescription?.text,
        sections.jobDescription?.text,
        sections.qualifications?.text,
        sections.additionalInformation?.text,
      ]
        .filter(Boolean)
        .join('\n');
      const html = sanitizeHtml(rawHtml);
      const text = stripHtml(html);
      const salary = extractDisclosedSalary(text);
      const locInfo = parseCityState(loc);
      const flags = enrichFromText(text);
      out.push({
        id: makeJobId('sr', j.id, board.company, title),
        title,
        company: board.company,
        companyLogo: buildLightweightLogoUrl(board.website),
        companyWebsite: board.website,
        fingerprint: fingerprint(board.company, title, loc),
        location: loc || 'United States',
        city: city || locInfo.city,
        state: (region && US_STATE_CODES.has(region.toUpperCase()) ? region.toUpperCase() : locInfo.state),
        country: 'US',
        isRemote: remoteFlag || locInfo.isRemote,
        workMode: remoteFlag ? 'Remote' : locInfo.workMode,
        applicantLocationRequirements: locInfo.applicantLocationRequirements,
        category: inferCategory(title, dept),
        experienceLevel: inferExperience(title),
        employmentType: /intern/i.test(title) ? 'INTERN' : 'FULL_TIME',
        salary,
        salaryDisclosed: Boolean(salary),
        description: text || `${title} role at ${board.company} in ${loc}. View full description on employer ATS.`,
        descriptionHtml: html || undefined,
        responsibilities: [],
        qualifications: [],
        ...flags,
        applyUrl: detail?.applyUrl || `https://jobs.smartrecruiters.com/${board.token}/${j.id}`,
        datePosted: new Date(postedIso).toISOString().slice(0, 10),
        postedAt: new Date(postedIso).toISOString(),
        validThrough: new Date(Date.parse(postedIso) + 60 * 86400000).toISOString().slice(0, 10),
        status: 'ACTIVE',
        source: 'SMARTRECRUITERS',
        atsProvider: 'SmartRecruiters',
        atsVerified: true,
        sourceUrl: `https://api.smartrecruiters.com/v1/companies/${board.token}/postings/${j.id}`,
        featured: false,
        viewsCount: 0,
        closedReportCount: 0,
        healthStatus: 'HEALTHY',
        lastHealthCheckedAt: new Date().toISOString(),
      });
      if (out.length >= PER_COMPANY_CAP) break;
    }
  }

  return { rawCount, jobs: out };
}

function loadStore() {
  if (fs.existsSync(STORE_PATH)) {
    try {
      return JSON.parse(fs.readFileSync(STORE_PATH, 'utf-8'));
    } catch {
      // fall through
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
      publisherId: process.env.ADSENSE_PUBLISHER_ID || '',
      enabled: false,
      testMode: true,
      headerAd: false,
      inFeedAd: false,
      detailSidebarAd: false,
      footerAd: false,
    },
  };
}

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function writeSnapshotAndSitemap(store, syncedAt) {
  const activeJobs = store.jobs.filter((j) => j.status === 'ACTIVE');
  const uniqueCompanies = new Set(activeJobs.map((j) => String(j.company || '').toLowerCase())).size;
  const disclosedPayCount = activeJobs.filter((j) => j.salaryDisclosed && j.salary).length;
  const snapshot = {
    lastSyncedAt: syncedAt,
    totalActive: activeJobs.length,
    disclosedPayCount,
    uniqueCompanies,
    jobs: activeJobs,
  };
  fs.mkdirSync(path.dirname(SNAPSHOT_PATH), { recursive: true });
  fs.writeFileSync(SNAPSHOT_PATH, JSON.stringify(snapshot, null, 2));

  const safeOrigin = (process.env.APP_URL || 'https://peopleofficer.com').replace(/\/+$/, '');
  const today = new Date().toISOString().slice(0, 10);
  const urls = [
    { loc: `${safeOrigin}/`, lastmod: today, changefreq: 'daily', priority: '1.0' },
    { loc: `${safeOrigin}/jobs`, lastmod: today, changefreq: 'hourly', priority: '0.9' },
    { loc: `${safeOrigin}/pulse`, lastmod: today, changefreq: 'weekly', priority: '0.9' },
    { loc: `${safeOrigin}/guides`, lastmod: today, changefreq: 'weekly', priority: '0.9' },
    { loc: `${safeOrigin}/guides/exempt-vs-non-exempt-audit-guide`, lastmod: today, changefreq: 'monthly', priority: '0.8' },
    { loc: `${safeOrigin}/guides/multi-state-remote-hiring-checklist`, lastmod: today, changefreq: 'monthly', priority: '0.8' },
    { loc: `${safeOrigin}/guides/pay-transparency-offer-letter-audit`, lastmod: today, changefreq: 'monthly', priority: '0.8' },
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
      lastmod: String(j.datePosted || today).slice(0, 10),
      changefreq: 'daily',
      priority: '0.8',
    })),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map(
      (u) =>
        `  <url>\n    <loc>${escapeXml(u.loc)}</loc>\n    <lastmod>${escapeXml(u.lastmod)}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
    )
    .join('\n')}\n</urlset>\n`;
  fs.writeFileSync(SITEMAP_PATH, xml);
  return snapshot;
}

async function main() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const store = loadStore();
  const existingByFp = new Map();
  for (const job of store.jobs) {
    if (!job.companyLogo && job.companyWebsite) {
      job.companyLogo = buildLightweightLogoUrl(job.companyWebsite);
    }
    if (job.fingerprint) existingByFp.set(job.fingerprint, job);
  }
  // Preserve any active records already published in public/data/jobs.json
  if (fs.existsSync(SNAPSHOT_PATH)) {
    try {
      const snap = JSON.parse(fs.readFileSync(SNAPSHOT_PATH, 'utf-8'));
      for (const job of Array.isArray(snap?.jobs) ? snap.jobs : []) {
        if (job.fingerprint && !existingByFp.has(job.fingerprint)) {
          if (!job.companyLogo && job.companyWebsite) {
            job.companyLogo = buildLightweightLogoUrl(job.companyWebsite);
          }
          existingByFp.set(job.fingerprint, job);
          store.jobs.push(job);
        }
      }
    } catch {
      // ignore invalid snapshot
    }
  }

  let rawJobsCount = 0;
  let passedRelevancyCount = 0;
  let duplicatesSkippedCount = 0;
  let manualOverridesCount = 0;
  let savedCount = 0;
  const collected = [];
  const perProvider = {};

  for (const board of ATS_BOARDS) {
    if (collected.length >= PER_RUN_CAP) break;
    const res = await pullBoard(board);
    rawJobsCount += res.rawCount;
    perProvider[board.provider] = (perProvider[board.provider] || 0) + res.jobs.length;
    for (const candidate of res.jobs) {
      if (collected.length >= PER_RUN_CAP) break;
      passedRelevancyCount++;
      const existing = existingByFp.get(candidate.fingerprint);
      if (existing) {
        if (existing.source === 'MANUAL_ADMIN' || existing.source === 'EMPLOYER_POST') {
          manualOverridesCount++;
          continue;
        }
        duplicatesSkippedCount++;
        // Refresh health check & description length if improved
        existing.lastHealthCheckedAt = new Date().toISOString();
        if ((candidate.descriptionHtml || '').length > (existing.descriptionHtml || '').length) {
          existing.descriptionHtml = candidate.descriptionHtml;
          existing.description = candidate.description;
        }
        continue;
      }
      existingByFp.set(candidate.fingerprint, candidate);
      collected.push(candidate);
      store.jobs.push(candidate);
      savedCount++;
    }
  }

  // Sort newest first
  store.jobs.sort((a, b) => Date.parse(b.postedAt || b.datePosted) - Date.parse(a.postedAt || a.datePosted));

  const syncLog = {
    id: `sync-${Date.now()}`,
    timestamp: new Date().toISOString(),
    sourceName: 'Multi-ATS US HR Sync (Greenhouse/Ashby/Lever/SmartRecruiters)',
    rawJobsCount,
    passedRelevancyCount,
    duplicatesSkippedCount,
    manualOverridesCount,
    savedCount,
    details: `Providers matched: ${Object.entries(perProvider).map(([k, v]) => `${k}=${v}`).join(', ')}. DryRun=${DRY_RUN}.`,
  };

  store.syncLogs = [syncLog, ...(store.syncLogs || [])].slice(0, 50);

  if (!DRY_RUN) {
    fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2));
    fs.writeFileSync(CACHE_PATH, JSON.stringify({ updatedAt: syncLog.timestamp, totalJobs: store.jobs.length, newIds: collected.map((c) => c.id) }, null, 2));
    const snapshot = writeSnapshotAndSitemap(store, syncLog.timestamp);
    syncLog.snapshotTotalActive = snapshot.totalActive;
    syncLog.snapshotUniqueCompanies = snapshot.uniqueCompanies;
    syncLog.snapshotDisclosedPay = snapshot.disclosedPayCount;
    try {
      execFileSync(process.execPath, [path.join(__dirname, 'generate-hr-pulse.mjs')], { stdio: 'pipe' });
      syncLog.pulseUpdated = true;
    } catch (pulseErr) {
      syncLog.pulseUpdated = false;
      console.error('Pulse generation warning:', pulseErr?.message || pulseErr);
    }
  }

  console.log(JSON.stringify(syncLog, null, 2));
}

main().catch((err) => {
  console.error('sync-ats-jobs failed:', err);
  process.exit(1);
});
