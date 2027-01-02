export type CountryCode =
  | 'US_FED'
  | 'CA'
  | 'NY'
  | 'TX'
  | 'WA'
  | 'MA'
  | 'FL'
  | 'IL'
  | 'CO'
  | 'NJ';

export type NavSection =
  | 'tools'
  | 'jobs'
  | 'job-detail'
  | 'jobs-admin'
  | 'pulse'
  | 'guides'
  | 'guide-detail'
  | 'mis'
  | 'templates'
  | 'countries'
  | 'benchmarks'
  | 'updates'
  | 'compare'
  | 'calendar'
  | 'glossary'
  | 'saved'
  | 'about'
  | 'editorial'
  | 'contact'
  | 'privacy'
  | 'cookies'
  | 'terms'
  | 'disclaimer'
  | 'accessibility';

export type SavedItemKind = 'tool' | 'country' | 'template' | 'update';

export interface SavedItem {
  id: string;
  kind: SavedItemKind;
  title: string;
  subtitle: string;
  targetId: string;
  country?: CountryCode;
  savedAt: string;
}

export type ToolCategory =
  | 'All'
  | 'Retention & Analytics'
  | 'Statutory & Payroll'
  | 'Compensation'
  | 'Talent Acquisition'
  | 'Privacy & Roster';

export interface StatutoryRule {
  label: string;
  value: string;
  note: string;
}

export interface EmployerBurdenItem {
  name: string;
  ratePct: number;
  capNote: string;
}

export interface ComplianceDeadline {
  id: string;
  country: CountryCode;
  title: string;
  cadence: string;
  dueRule: string;
  authority: string;
  authorityUrl: string;
  summary: string;
  nextDueIso: string;
}

export interface CountryPack {
  code: CountryCode;
  name: string;
  shortLabel: string;
  currencyCode: string;
  currencySymbol: string;
  defaultAnnualSalary: number;
  standardWorkweekHours: number;
  workdaysPerWeek: number;
  workweekPattern: string;
  overtimeMultiplier: number;
  defaultNoticeDays: number;
  mandatoryPaidLeaveDays: number;
  publicHolidaysCount: number;
  probationPeriod: string;
  employerBurdenPct: number;
  employerBurdenBreakdown: EmployerBurdenItem[];
  severanceLabel: string;
  severanceFormulaSummary: string;
  statutoryHighlights: StatutoryRule[];
  officialAuthorities: { name: string; url: string }[];
  faqs?: ToolFAQ[];
  readTime?: string;
  lastVerified: string;
}

export interface ToolBenchmark {
  segment: string;
  low: string;
  median: string;
  high: string;
  note: string;
}

export interface ToolFAQ {
  question: string;
  answer: string;
}

export interface HRToolDef {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: Exclude<ToolCategory, 'All'>;
  summary: string;
  primaryFormula: string;
  excelFormula: string;
  variables: { symbol: string; meaning: string }[];
  whyItMatters: string;
  workedExampleTitle: string;
  workedExampleSteps: string[];
  benchmarks: ToolBenchmark[];
  commonMistakes: string[];
  faqs: ToolFAQ[];
  officialSources: { label: string; url: string }[];
  lastVerified: string;
  readTime: string;
}

export interface HRUpdateItem {
  id: string;
  country: CountryCode;
  category: 'Compliance' | 'Payroll & Tax' | 'Talent & Mobility' | 'Workplace Policy';
  title: string;
  authority: string;
  sourceUrl: string;
  effectiveDate: string;
  publishedDate: string;
  whatChanged: string;
  whoAffected: string;
  actionChecklist: string[];
}

export interface HRUpdatesFeed {
  lastSyncedAt: string;
  syncCadence: string;
  items: HRUpdateItem[];
}
