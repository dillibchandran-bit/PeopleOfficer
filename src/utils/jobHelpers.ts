import {
  EmploymentType,
  HRExperienceLevel,
  HRJobCategory,
  JobPosting,
  JobSalary,
} from '../types/jobs';

export const SAVED_JOBS_KEY = 'peopleofficer_saved_jobs_v1';
export const REPORTED_JOBS_KEY = 'peopleofficer_reported_jobs_v1';
export const JOB_PREVIEW_PREFIX = 'peopleofficer_job_preview_';

export function formatSalary(salary?: JobSalary, disclosed?: boolean): string | null {
  if (!disclosed || !salary) return null;
  const min = Number(salary.min);
  const max = Number(salary.max);
  if (!Number.isFinite(min) && !Number.isFinite(max)) return null;
  const safeMin = min > 0 ? min : max;
  const safeMax = max > 0 ? max : min;
  if (safeMin <= 0 && safeMax <= 0) return null;

  const fmt = (val: number) => {
    if (salary.unit === 'HOUR') {
      return `$${val.toLocaleString('en-US', { maximumFractionDigits: val % 1 === 0 ? 0 : 2 })}`;
    }
    if (salary.unit === 'MONTH') {
      return `$${Math.round(val).toLocaleString('en-US')}`;
    }
    return `$${Math.round(val).toLocaleString('en-US')}`;
  };

  const unitSuffix =
    salary.unit === 'HOUR' ? '/hr' : salary.unit === 'MONTH' ? '/mo' : '/yr';

  if (safeMin === safeMax || safeMax <= 0) {
    return `${fmt(safeMin)}${unitSuffix}`;
  }
  return `${fmt(safeMin)} – ${fmt(safeMax)}${unitSuffix}`;
}

export function annualizedSalaryValue(salary?: JobSalary, disclosed?: boolean): number {
  if (!disclosed || !salary) return -1;
  const base = Math.max(Number(salary.max) || 0, Number(salary.min) || 0);
  if (base <= 0) return -1;
  if (salary.unit === 'HOUR') return base * 2080;
  if (salary.unit === 'MONTH') return base * 12;
  return base;
}

export function formatRelativeAge(dateIso: string): string {
  const ts = Date.parse(dateIso);
  if (Number.isNaN(ts)) return 'Recent';
  const diffMs = Date.now() - ts;
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  if (diffHours < 1) return 'Just now';
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays === 1) return '1d ago';
  if (diffDays < 30) return `${diffDays}d ago`;
  const diffMonths = Math.floor(diffDays / 30);
  if (diffMonths === 1) return '1mo ago';
  return `${diffMonths}mo ago`;
}

export function isNewPosting(dateIso: string): boolean {
  const ts = Date.parse(dateIso);
  if (Number.isNaN(ts)) return false;
  const diffDays = (Date.now() - ts) / (1000 * 60 * 60 * 24);
  return diffDays >= 0 && diffDays <= 4;
}

export function isWithinDays(dateIso: string, maxDays: number): boolean {
  const ts = Date.parse(dateIso);
  if (Number.isNaN(ts)) return false;
  const diffDays = (Date.now() - ts) / (1000 * 60 * 60 * 24);
  return diffDays <= maxDays;
}

export function formatEmploymentType(type: EmploymentType): string {
  switch (type) {
    case 'FULL_TIME':
      return 'Full-time';
    case 'PART_TIME':
      return 'Part-time';
    case 'CONTRACT':
      return 'Contract';
    case 'INTERN':
      return 'Internship';
    default:
      return 'Full-time';
  }
}

export function getCompanyInitials(company: string): string {
  const parts = String(company || 'HR')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export function getAvatarColorClass(company: string): string {
  const palette = [
    'bg-blue-950 text-white',
    'bg-slate-800 text-white',
    'bg-teal-900 text-white',
    'bg-indigo-950 text-white',
    'bg-emerald-900 text-white',
    'bg-sky-950 text-white',
  ];
  let hash = 0;
  for (let i = 0; i < company.length; i++) {
    hash = (hash * 31 + company.charCodeAt(i)) >>> 0;
  }
  return palette[hash % palette.length];
}

export function inferHrCategory(title: string, department = ''): HRJobCategory {
  const combined = `${title} ${department}`.toLowerCase();
  if (/\b(chro|chief people|chief human|vp of people|vp,?\s*people|vp of hr|vice president.*(people|human resources|talent)|svp.*(people|hr))\b/.test(combined)) {
    return 'Executive HR (VP / CHRO)';
  }
  if (/\b(hrbp|business partner)\b/.test(combined)) {
    return 'HRBP (HR Business Partner)';
  }
  if (/\b(hris|people analytics|workforce analytics|hr systems|workday|hr tech|people data)\b/.test(combined)) {
    return 'HRIS / People Analytics';
  }
  if (/\b(total rewards|compensation|benefits|equity comp|rewards)\b/.test(combined)) {
    return 'Total Rewards / Compensation & Benefits';
  }
  if (/\b(payroll|hr compliance|immigration|i-9|leave of absence|fmla)\b/.test(combined)) {
    return 'Payroll & HR Compliance';
  }
  if (/\b(employee relations|labor relations|er investigator|workplace investigations|union)\b/.test(combined)) {
    return 'Employee Relations / Labor Relations';
  }
  if (/\b(learning|l&d|training|enablement|organizational development|leadership development|talent development)\b/.test(combined)) {
    return 'Learning & Development (L&D)';
  }
  if (/\b(dei|diversity|equity|inclusion|belonging|culture)\b/.test(combined)) {
    return 'DEI & Culture';
  }
  if (/\b(recruit|talent acquisition|sourcer|talent partner|staffing|university recruiting|campus recruiting|executive search)\b/.test(combined)) {
    return 'Talent Acquisition / Recruiting';
  }
  if (/\b(people ops|people operations|hr generalist|hr manager|hr coordinator|hr specialist|people partner|human resources|hr lead|people experience)\b/.test(combined)) {
    return 'People Operations / Generalist';
  }
  return 'Other HR';
}

export function inferExperienceLevel(title: string): HRExperienceLevel {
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

export function matchesLocationHub(job: JobPosting, hub: string): boolean {
  if (!hub || hub === 'All') return true;
  if (hub === 'US Remote') return job.isRemote || job.workMode === 'Remote';
  const loc = `${job.location} ${job.city || ''} ${job.state || ''}`.toLowerCase();
  switch (hub) {
    case 'New York, NY':
      return /\b(new york|nyc|manhattan|brooklyn)\b/.test(loc) || job.state === 'NY';
    case 'San Francisco Bay Area, CA':
      return /\b(san francisco|bay area|palo alto|mountain view|sunnyvale|san jose|oakland|redwood city|menlo park|san mateo)\b/.test(loc);
    case 'Los Angeles, CA':
      return /\b(los angeles|santa monica|culver city|burbank|irvine|san diego|pasadena)\b/.test(loc);
    case 'Chicago, IL':
      return /\b(chicago|evanston|naperville)\b/.test(loc) || job.state === 'IL';
    case 'Austin, TX':
      return /\baustin\b/.test(loc);
    case 'Dallas, TX':
      return /\b(dallas|fort worth|plano|irving)\b/.test(loc);
    case 'Seattle, WA':
      return /\b(seattle|bellevue|redmond|kirkland)\b/.test(loc) || job.state === 'WA';
    case 'Boston, MA':
      return /\b(boston|cambridge|somerville|waltham)\b/.test(loc) || job.state === 'MA';
    case 'Atlanta, GA':
      return /\batlanta\b/.test(loc) || job.state === 'GA';
    case 'Denver, CO':
      return /\b(denver|boulder|broomfield)\b/.test(loc) || job.state === 'CO';
    case 'Washington, DC':
      return /\b(washington,?\s*dc|d\.c\.|arlington|mclean|tysons|bethesda)\b/.test(loc) || job.state === 'DC';
    case 'Miami, FL':
      return /\b(miami|fort lauderdale|boca raton|tampa|orlando)\b/.test(loc) || job.state === 'FL';
    case 'Newark / NJ':
      return /\b(newark|jersey city|hoboken|princeton|new jersey)\b/.test(loc) || job.state === 'NJ';
    default:
      return loc.includes(hub.toLowerCase());
  }
}

export function getSavedJobIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(SAVED_JOBS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function setSavedJobIds(ids: string[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SAVED_JOBS_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota errors
  }
}

export function hasReportedJob(jobId: string): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const raw = window.localStorage.getItem(REPORTED_JOBS_KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) && list.includes(jobId);
  } catch {
    return false;
  }
}

export function markReportedJob(jobId: string): void {
  if (typeof window === 'undefined') return;
  try {
    const raw = window.localStorage.getItem(REPORTED_JOBS_KEY);
    const list = raw ? JSON.parse(raw) : [];
    const next = Array.isArray(list) ? Array.from(new Set([...list, jobId])) : [jobId];
    window.localStorage.setItem(REPORTED_JOBS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
}

export function cacheJobPreview(job: JobPosting): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(`${JOB_PREVIEW_PREFIX}${job.id}`, JSON.stringify(job));
  } catch {
    // Ignore storage quota errors
  }
}

export function getCachedJobPreview(jobId: string): JobPosting | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(`${JOB_PREVIEW_PREFIX}${jobId}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as JobPosting;
    return parsed && parsed.id === jobId ? parsed : null;
  } catch {
    return null;
  }
}

export function extractRootDomain(websiteUrl?: string): string | null {
  if (!websiteUrl || typeof websiteUrl !== 'string') return null;
  try {
    const normalized = websiteUrl.includes('://') ? websiteUrl : `https://${websiteUrl}`;
    const host = new URL(normalized).hostname.toLowerCase().trim();
    if (!host || !host.includes('.')) return null;
    const stripped = host.replace(/^(www|about|careers|jobs|boards|app|apply)\./, '');
    return stripped || host;
  } catch {
    return null;
  }
}

export function buildLightweightLogoUrl(websiteUrl?: string, size = 128): string | undefined {
  const domain = extractRootDomain(websiteUrl);
  if (!domain) return undefined;
  return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=${size}`;
}

export function buildFallbackLogoUrl(websiteUrl?: string): string | undefined {
  const domain = extractRootDomain(websiteUrl);
  if (!domain) return undefined;
  return `https://icons.duckduckgo.com/ip3/${encodeURIComponent(domain)}.ico`;
}
