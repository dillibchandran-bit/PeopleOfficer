export type WorkMode = 'Remote' | 'Hybrid' | 'On-site';

export type HRJobCategory =
  | 'Talent Acquisition / Recruiting'
  | 'HRBP (HR Business Partner)'
  | 'People Operations / Generalist'
  | 'Total Rewards / Compensation & Benefits'
  | 'HRIS / People Analytics'
  | 'Employee Relations / Labor Relations'
  | 'Learning & Development (L&D)'
  | 'Payroll & HR Compliance'
  | 'DEI & Culture'
  | 'Executive HR (VP / CHRO)'
  | 'Other HR';

export type HRExperienceLevel =
  | 'Entry Level / Coordinator'
  | 'Associate / Specialist'
  | 'Mid-Level'
  | 'Senior'
  | 'Manager'
  | 'Director / VP'
  | 'Executive / CHRO'
  | 'Internship';

export type EmploymentType = 'FULL_TIME' | 'PART_TIME' | 'CONTRACT' | 'INTERN';

export type JobStatus = 'ACTIVE' | 'EXPIRED' | 'DRAFT';

export type JobSource =
  | 'MANUAL_ADMIN'
  | 'AUTOMATED_SYNC'
  | 'EMPLOYER_POST'
  | 'SMARTRECRUITERS';

export type JobHealthStatus =
  | 'HEALTHY'
  | 'DEAD_LINK'
  | 'CANDIDATE_REPORTED'
  | 'CHECKING';

export type SalaryUnit = 'YEAR' | 'MONTH' | 'HOUR';

export interface JobSalary {
  min: number;
  max: number;
  currency: 'USD';
  unit: SalaryUnit;
}

export interface JobPosting {
  id: string;
  title: string;
  company: string;
  companyLogo?: string;
  companyWebsite?: string;
  fingerprint: string;

  location: string;
  city?: string;
  state?: string;
  country: 'US';
  postalCode?: string;
  isRemote: boolean;
  workMode: WorkMode;
  applicantLocationRequirements: string;

  category: HRJobCategory;
  experienceLevel: HRExperienceLevel;
  maxYearsExperience?: number;
  employmentType: EmploymentType;

  salary?: JobSalary;
  salaryDisclosed: boolean;

  description: string;
  descriptionHtml?: string;
  responsibilities: string[];
  qualifications: string[];
  skills: string[];

  certifications?: string[];
  multiStateCompliance?: boolean;
  unionLaborRelations?: boolean;
  visaSponsorship?: boolean;
  eVerify?: boolean;
  usCitizenOnly?: boolean;

  applyUrl: string;
  datePosted: string;
  postedAt: string;
  validThrough: string;
  status: JobStatus;
  source: JobSource;
  atsProvider?: string;
  atsVerified?: boolean;
  sourceUrl?: string;
  featured?: boolean;
  viewsCount: number;

  closedReportCount: number;
  healthStatus: JobHealthStatus;
  lastHealthCheckedAt?: string;
}

export interface JobsSnapshot {
  lastSyncedAt: string;
  totalActive: number;
  disclosedPayCount: number;
  uniqueCompanies: number;
  jobs: JobPosting[];
}

export interface SyncLog {
  id: string;
  timestamp: string;
  sourceName: string;
  rawJobsCount: number;
  passedRelevancyCount: number;
  duplicatesSkippedCount: number;
  manualOverridesCount: number;
  savedCount: number;
  details: string;
}

export interface AdSenseConfig {
  publisherId: string;
  enabled: boolean;
  testMode: boolean;
  headerAd: boolean;
  inFeedAd: boolean;
  detailSidebarAd: boolean;
  footerAd: boolean;
}

export interface SchemaValidationResult {
  isValid: boolean;
  missingFields: string[];
  warnings: string[];
  jsonLd: Record<string, unknown>;
}

export interface InquiryTicket {
  id: string;
  jobId?: string;
  jobTitle?: string;
  type: 'FLAGGED_LISTING' | 'EMPLOYER_INQUIRY' | 'CANDIDATE_SUPPORT';
  name: string;
  email: string;
  message: string;
  status: 'OPEN' | 'RESOLVED';
  createdAt: string;
}

export interface IndexingEntry {
  url: string;
  type: 'URL_UPDATED' | 'URL_DELETED';
  status: 'QUEUED' | 'SUBMITTED' | 'ERROR';
  updatedAt: string;
  note?: string;
}

export interface IndexingStatus {
  configured: boolean;
  dailyQuota: number;
  usedToday: number;
  lastSitemapPingAt?: string;
  recentSubmissions: IndexingEntry[];
}

export const HR_JOB_CATEGORIES: HRJobCategory[] = [
  'Talent Acquisition / Recruiting',
  'HRBP (HR Business Partner)',
  'People Operations / Generalist',
  'Total Rewards / Compensation & Benefits',
  'HRIS / People Analytics',
  'Employee Relations / Labor Relations',
  'Learning & Development (L&D)',
  'Payroll & HR Compliance',
  'DEI & Culture',
  'Executive HR (VP / CHRO)',
  'Other HR',
];

export const HR_EXPERIENCE_LEVELS: HRExperienceLevel[] = [
  'Entry Level / Coordinator',
  'Associate / Specialist',
  'Mid-Level',
  'Senior',
  'Manager',
  'Director / VP',
  'Executive / CHRO',
  'Internship',
];

export const HR_CERTIFICATIONS = [
  'SHRM-CP',
  'SHRM-SCP',
  'PHR',
  'SPHR',
  'CCP',
  'FPC/CPP',
] as const;

export const US_LOCATION_HUBS = [
  'US Remote',
  'New York, NY',
  'San Francisco Bay Area, CA',
  'Los Angeles, CA',
  'Chicago, IL',
  'Austin, TX',
  'Dallas, TX',
  'Seattle, WA',
  'Boston, MA',
  'Atlanta, GA',
  'Denver, CO',
  'Washington, DC',
  'Miami, FL',
  'Newark / NJ',
] as const;

export const DEFAULT_ADSENSE_CONFIG: AdSenseConfig = {
  publisherId: '',
  enabled: false,
  testMode: true,
  headerAd: false,
  inFeedAd: false,
  detailSidebarAd: false,
  footerAd: false,
};
