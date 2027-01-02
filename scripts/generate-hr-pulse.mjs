#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const SNAPSHOT_PATH = path.join(ROOT, 'public', 'data', 'jobs.json');
const PULSE_OUT_PATH = path.join(ROOT, 'public', 'data', 'hr-pulse.json');
const HISTORY_PATH = path.join(ROOT, 'data', 'pulse-history.json');

const TECH_PATTERNS = [
  // HRIS & Payroll
  { label: 'Workday', group: 'HRIS & Payroll', re: /\bworkday\b/i, selfCompany: 'workday' },
  { label: 'ADP', group: 'HRIS & Payroll', re: /\badp\b/i, selfCompany: 'adp' },
  { label: 'UKG', group: 'HRIS & Payroll', re: /\bukg\b/i, selfCompany: 'ukg' },
  { label: 'Rippling', group: 'HRIS & Payroll', re: /\brippling\b/i, selfCompany: 'rippling' },
  { label: 'SAP SuccessFactors', group: 'HRIS & Payroll', re: /\bsuccessfactors\b/i, selfCompany: 'sap' },
  { label: 'BambooHR', group: 'HRIS & Payroll', re: /\bbamboohr\b/i, selfCompany: 'bamboohr' },
  { label: 'Dayforce', group: 'HRIS & Payroll', re: /\bdayforce\b/i, selfCompany: 'dayforce' },
  { label: 'Paylocity', group: 'HRIS & Payroll', re: /\bpaylocity\b/i, selfCompany: 'paylocity' },
  { label: 'Paychex', group: 'HRIS & Payroll', re: /\bpaychex\b/i, selfCompany: 'paychex' },
  { label: 'HiBob', group: 'HRIS & Payroll', re: /\bhibob\b/i, selfCompany: 'hibob' },
  { label: 'Gusto', group: 'HRIS & Payroll', re: /\bgusto\b/i, selfCompany: 'gusto' },
  { label: 'Deel', group: 'HRIS & Payroll', re: /\bdeel\b/i, selfCompany: 'deel' },
  { label: 'ServiceNow', group: 'HRIS & Payroll', re: /\bservicenow\b/i, selfCompany: 'servicenow' },

  // ATS & Recruiting
  { label: 'Greenhouse', group: 'ATS & Recruiting', re: /\bgreenhouse\b/i, selfCompany: 'greenhouse' },
  { label: 'Ashby', group: 'ATS & Recruiting', re: /\bashby\b/i, selfCompany: 'ashby' },
  { label: 'LinkedIn Recruiter', group: 'ATS & Recruiting', re: /\blinkedin\s+recruiter\b/i, selfCompany: 'linkedin' },
  { label: 'Gem', group: 'ATS & Recruiting', re: /\bgem\b/i, selfCompany: 'gem' },
  { label: 'Lever', group: 'ATS & Recruiting', re: /\blever\b/i, selfCompany: 'lever' },
  { label: 'iCIMS', group: 'ATS & Recruiting', re: /\bicims\b/i, selfCompany: 'icims' },
  { label: 'SmartRecruiters', group: 'ATS & Recruiting', re: /\bsmartrecruiters\b/i, selfCompany: 'smartrecruiters' },
  { label: 'Taleo', group: 'ATS & Recruiting', re: /\btaleo\b/i, selfCompany: 'oracle' },
  { label: 'Eightfold', group: 'ATS & Recruiting', re: /\beightfold\b/i, selfCompany: 'eightfold' },

  // Analytics & Performance
  { label: 'Excel', group: 'Analytics & Performance', re: /\bexcel\b/i },
  { label: 'SQL', group: 'Analytics & Performance', re: /\bsql\b/i },
  { label: 'Lattice', group: 'Analytics & Performance', re: /\blattice\b/i, selfCompany: 'lattice' },
  { label: 'Python', group: 'Analytics & Performance', re: /\bpython\b/i },
  { label: 'Tableau', group: 'Analytics & Performance', re: /\btableau\b/i },
  { label: 'Looker', group: 'Analytics & Performance', re: /\blooker\b/i },
  { label: 'Power BI', group: 'Analytics & Performance', re: /\bpower\s*bi\b/i },
  { label: 'Culture Amp', group: 'Analytics & Performance', re: /\bculture\s*amp\b/i, selfCompany: 'culture amp' },
  { label: 'Visier', group: 'Analytics & Performance', re: /\bvisier\b/i, selfCompany: 'visier' },
];

const CERT_PATTERNS = [
  { label: 'PHR', re: /\bPHR\b/ },
  { label: 'SHRM-CP', re: /\bSHRM-CP\b/i },
  { label: 'SPHR', re: /\bSPHR\b/ },
  { label: 'SHRM-SCP', re: /\bSHRM-SCP\b/i },
  { label: 'PMP', re: /\bPMP\b/ },
  { label: 'CCP', re: /\bCCP\b/ },
  { label: 'CPP / FPC', re: /\b(CPP|FPC)\b/ },
];

// Exclude generic EEO accommodation boilerplate — only match explicit statutory program names
const COMPLIANCE_PATTERNS = [
  { label: 'Pay Transparency', re: /\bpay\s+transparency\b/i },
  { label: 'Employee Relations / Investigations', re: /\b(employee relations|workplace investigations?|er investigations?)\b/i },
  { label: 'E-Verify', re: /\be-verify\b/i },
  { label: 'Multi-State Compliance', re: /\bmulti[- ]state\b/i },
  { label: 'FMLA', re: /\bfmla\b/i },
  { label: 'ADA', re: /\bada\b/ },
  { label: 'Union / Labor Relations', re: /\b(union|collective bargaining|labor relations|cba)\b/i },
  { label: 'Form I-9', re: /\bi-9\b/i },
  { label: 'FLSA', re: /\bflsa\b/i },
  { label: 'WARN Act', re: /\bwarn\s+act\b/i },
];

function getIsoWeekKey(date) {
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((d - yearStart) / 86400000 + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}

function formatWeekLabel(date) {
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function median(sorted) {
  if (!sorted.length) return null;
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 1) return Math.round(sorted[mid]);
  return Math.round((sorted[mid - 1] + sorted[mid]) / 2);
}

function roundPct(count, total) {
  if (!total) return 0;
  return Math.round((count / total) * 1000) / 10;
}

function refineFunctionCategory(job) {
  if (job.category && job.category !== 'Other HR') return job.category;
  const t = String(job.title || '').toLowerCase();
  if (/\b(recruit|sourcer|talent|candidate experience|university|campus|staffing|coordinator.*hiring)\b/.test(t)) {
    return 'Talent Acquisition / Recruiting';
  }
  if (/\b(people tech|people systems|hris|workday|people analytics|people data|hr tech|employee self-service)\b/.test(t)) {
    return 'HRIS / People Analytics';
  }
  if (/\b(total rewards|compensation|benefits|equity)\b/.test(t)) {
    return 'Total Rewards / Compensation & Benefits';
  }
  if (/\b(payroll|compliance|immigration|leave|benefits specialist|audit)\b/.test(t)) {
    return 'Payroll & HR Compliance';
  }
  if (/\b(hrbp|business partner)\b/.test(t)) {
    return 'HRBP (HR Business Partner)';
  }
  if (/\b(employee relations|labor relations|investigat)\b/.test(t)) {
    return 'Employee Relations / Labor Relations';
  }
  if (/\b(learning|l&d|training|enablement|development|onboarding)\b/.test(t)) {
    return 'Learning & Development (L&D)';
  }
  if (/\b(workplace|office manager|facilities|events|real estate)\b/.test(t)) {
    return 'Workplace & Operations';
  }
  if (/\b(people|human resources|hr\b|workforce|chro|executive business partner)\b/.test(t)) {
    return 'People Operations / Generalist';
  }
  return 'People Operations / Generalist';
}

function loadHistory() {
  if (!fs.existsSync(HISTORY_PATH)) return [];
  try {
    const parsed = JSON.parse(fs.readFileSync(HISTORY_PATH, 'utf-8'));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function toMetricRows(entries, total, prevMap, prevTotal) {
  return entries
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1])
    .map(([label, count, group]) => {
      const sharePct = roundPct(count, total);
      const hasPrev = Boolean(prevMap && prevTotal);
      const prevCount = hasPrev ? prevMap[label] || 0 : null;
      const prevPct = hasPrev ? roundPct(prevCount, prevTotal) : null;
      return {
        label,
        count,
        sharePct,
        ...(group ? { group } : {}),
        deltaCount: hasPrev ? count - prevCount : null,
        deltaPctPts: hasPrev ? Math.round((sharePct - prevPct) * 10) / 10 : null,
      };
    });
}

function buildSalaryRows(groupsMap) {
  return Object.entries(groupsMap)
    .map(([label, vals]) => {
      const sorted = vals.slice().sort((a, b) => a - b);
      return {
        label,
        sampleSize: sorted.length,
        min: Math.round(sorted[0]),
        median: median(sorted) || 0,
        max: Math.round(sorted[sorted.length - 1]),
        unit: 'YEAR',
      };
    })
    .filter((r) => r.sampleSize >= 2)
    .sort((a, b) => b.median - a.median);
}

function main() {
  if (!fs.existsSync(SNAPSHOT_PATH)) {
    throw new Error('public/data/jobs.json not found. Run sync-ats-jobs.mjs first.');
  }
  const snapshot = JSON.parse(fs.readFileSync(SNAPSHOT_PATH, 'utf-8'));
  const jobs = Array.isArray(snapshot.jobs) ? snapshot.jobs.filter((j) => j.status === 'ACTIVE') : [];
  const total = jobs.length;
  const uniqueCompanies = new Set(jobs.map((j) => String(j.company || '').toLowerCase())).size;

  const now = new Date();
  const weekKey = getIsoWeekKey(now);
  const historyRaw = loadHistory();
  const prevPoint = historyRaw.find((h) => h.weekKey !== weekKey)
    ? [...historyRaw].reverse().find((h) => h.weekKey !== weekKey)
    : null;

  // Tech stack counts (excluding self-mentions of the employer's own brand)
  const techCounts = [];
  const techMap = {};
  for (const tp of TECH_PATTERNS) {
    let hits = 0;
    for (const j of jobs) {
      if (tp.selfCompany && String(j.company || '').toLowerCase().includes(tp.selfCompany)) {
        continue;
      }
      const text = `${j.title || ''}\n${j.description || ''}`;
      if (tp.re.test(text)) hits++;
    }
    if (hits > 0) {
      techCounts.push([tp.label, hits, tp.group]);
      techMap[tp.label] = hits;
    }
  }

  // Certification counts
  const certCounts = [];
  for (const cp of CERT_PATTERNS) {
    let hits = 0;
    for (const j of jobs) {
      const text = `${j.title || ''}\n${j.description || ''}`;
      if (cp.re.test(text)) hits++;
    }
    if (hits > 0) certCounts.push([cp.label, hits]);
  }

  // Compliance keyword signals (excluding EEO boilerplate)
  const complianceCounts = [];
  for (const cp of COMPLIANCE_PATTERNS) {
    let hits = 0;
    for (const j of jobs) {
      const text = `${j.title || ''}\n${j.description || ''}`;
      if (cp.re.test(text)) hits++;
    }
    if (hits > 0) complianceCounts.push([cp.label, hits]);
  }

  // Refined HR function breakdown + Work mode + Experience + States + Salaries
  const funcCounts = {};
  const expCounts = {};
  const modeCounts = { 'On-site': 0, Remote: 0, Hybrid: 0 };
  const stateCounts = {};
  const salariesByFunc = {};
  const salariesByExp = {};
  const annualMids = [];
  const employerMap = {};

  for (const j of jobs) {
    const fn = refineFunctionCategory(j);
    funcCounts[fn] = (funcCounts[fn] || 0) + 1;

    const exp = j.experienceLevel || 'Mid-Level';
    expCounts[exp] = (expCounts[exp] || 0) + 1;

    const mode = j.workMode === 'Remote' ? 'Remote' : j.workMode === 'Hybrid' ? 'Hybrid' : 'On-site';
    modeCounts[mode] = (modeCounts[mode] || 0) + 1;

    const stateKey = j.state || (j.isRemote ? 'Remote (US-wide)' : 'Other US');
    stateCounts[stateKey] = (stateCounts[stateKey] || 0) + 1;

    const co = j.company || 'Unknown';
    if (!employerMap[co]) {
      employerMap[co] = {
        company: co,
        activeRoles: 0,
        remoteRoles: 0,
        disclosedPayRoles: 0,
        companyLogo: j.companyLogo,
      };
    }
    employerMap[co].activeRoles++;
    if (mode === 'Remote') employerMap[co].remoteRoles++;
    if (j.salaryDisclosed && j.salary) employerMap[co].disclosedPayRoles++;

    if (j.salaryDisclosed && j.salary && j.salary.unit === 'YEAR' && Number.isFinite(j.salary.min) && Number.isFinite(j.salary.max)) {
      const mid = (Number(j.salary.min) + Number(j.salary.max)) / 2;
      if (mid >= 25000 && mid <= 950000) {
        annualMids.push(mid);
        if (!salariesByFunc[fn]) salariesByFunc[fn] = [];
        salariesByFunc[fn].push(mid);
        if (!salariesByExp[exp]) salariesByExp[exp] = [];
        salariesByExp[exp].push(mid);
      }
    }
  }

  annualMids.sort((a, b) => a - b);
  const medianAnnualSalary = median(annualMids);
  const disclosedPayCount = jobs.filter((j) => j.salaryDisclosed && j.salary).length;

  const techAll = toMetricRows(
    techCounts,
    total,
    prevPoint?.topTech || null,
    prevPoint?.totalActive || null
  );

  const currentHistoryPoint = {
    weekKey,
    recordedAt: now.toISOString(),
    totalActive: total,
    uniqueCompanies,
    disclosedPayCount,
    remotePct: roundPct(modeCounts.Remote, total),
    hybridPct: roundPct(modeCounts.Hybrid, total),
    onsitePct: roundPct(modeCounts['On-site'], total),
    medianAnnualSalary,
    topTech: techMap,
    topFunctions: funcCounts,
  };

  // Upsert current week entry and keep last 52 weeks
  const updatedHistory = [...historyRaw.filter((h) => h.weekKey !== weekKey), currentHistoryPoint]
    .sort((a, b) => a.weekKey.localeCompare(b.weekKey))
    .slice(-52);

  fs.mkdirSync(path.dirname(HISTORY_PATH), { recursive: true });
  fs.writeFileSync(HISTORY_PATH, JSON.stringify(updatedHistory, null, 2));

  const pulse = {
    generatedAt: now.toISOString(),
    weekKey,
    weekLabel: `Week of ${formatWeekLabel(now)}`,
    sourceLastSyncedAt: snapshot.lastSyncedAt || now.toISOString(),
    hasWeekOverWeek: Boolean(prevPoint),
    previousWeekKey: prevPoint ? prevPoint.weekKey : null,
    headline: {
      totalActive: total,
      uniqueCompanies,
      disclosedPayCount,
      disclosedPayPct: roundPct(disclosedPayCount, total),
      annualSalarySampleSize: annualMids.length,
      medianAnnualSalary,
      remoteCount: modeCounts.Remote,
      remotePct: roundPct(modeCounts.Remote, total),
      hybridCount: modeCounts.Hybrid,
      hybridPct: roundPct(modeCounts.Hybrid, total),
      onsiteCount: modeCounts['On-site'],
      onsitePct: roundPct(modeCounts['On-site'], total),
    },
    techStack: {
      all: techAll,
      hrisPayroll: techAll.filter((t) => t.group === 'HRIS & Payroll'),
      atsRecruiting: techAll.filter((t) => t.group === 'ATS & Recruiting'),
      analyticsPerformance: techAll.filter((t) => t.group === 'Analytics & Performance'),
    },
    certifications: toMetricRows(certCounts, total, null, null),
    complianceSignals: toMetricRows(complianceCounts, total, null, null),
    functions: toMetricRows(
      Object.entries(funcCounts),
      total,
      prevPoint?.topFunctions || null,
      prevPoint?.totalActive || null
    ),
    experienceLevels: toMetricRows(Object.entries(expCounts), total, null, null),
    workModes: toMetricRows(
      [
        ['On-site', modeCounts['On-site']],
        ['Remote', modeCounts.Remote],
        ['Hybrid', modeCounts.Hybrid],
      ],
      total,
      null,
      null
    ),
    topStates: toMetricRows(Object.entries(stateCounts), total, null, null).slice(0, 12),
    salariesByFunction: buildSalaryRows(salariesByFunc),
    salariesByExperience: buildSalaryRows(salariesByExp),
    topEmployers: Object.values(employerMap)
      .sort((a, b) => b.activeRoles - a.activeRoles)
      .slice(0, 15),
    history: updatedHistory,
    methodology: {
      sampleDescription: `Computed directly from ${total} active United States HR job postings synced across ${uniqueCompanies} public employer ATS boards (Greenhouse, Ashby, Lever, SmartRecruiters) on PeopleOfficer.`,
      filtersApplied: [
        'Self-mentions excluded: an employer’s own product name (for example, Gusto mentioning Gusto) is excluded from tool-demand counts.',
        'Generic EEO boilerplate excluded: phrases such as “reasonable accommodations” are not counted as ADA compliance requirements.',
        'Disclosed compensation only: salary medians use the midpoint of explicit employer-posted annual USD ranges; hourly/monthly roles and undisclosed listings are excluded.',
        'Function grouping refines title-level HR specialties (such as Technical Recruiter, People Tech Specialist, and Workplace Lead) so category totals reflect actual duties.',
      ],
      limitations: [
        'Current employer panel skews toward high-growth US technology, fintech, aerospace, biotech, healthcare, and modern consumer employers publishing open ATS feeds.',
        'Posting counts reflect open roles capped per company (8 active roles per board during sync), preventing any single mega-employer from distorting shares.',
        'Median salary bands represent posted base-pay midpoints—not realized offers, bonuses, or equity—and groups with fewer than 2 annual disclosed roles are omitted.',
      ],
    },
  };

  fs.mkdirSync(path.dirname(PULSE_OUT_PATH), { recursive: true });
  fs.writeFileSync(PULSE_OUT_PATH, JSON.stringify(pulse, null, 2));

  console.log(
    JSON.stringify(
      {
        weekKey,
        totalActive: total,
        uniqueCompanies,
        disclosedPayCount,
        medianAnnualSalary,
        topTechCount: techAll.length,
        salaryFunctions: pulse.salariesByFunction.length,
        historyWeeks: updatedHistory.length,
      },
      null,
      2
    )
  );
}

main();
