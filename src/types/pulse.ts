export interface PulseMetricRow {
  label: string;
  count: number;
  sharePct: number;
  deltaCount?: number | null;
  deltaPctPts?: number | null;
  group?: string;
}

export interface PulseSalaryRow {
  label: string;
  sampleSize: number;
  min: number;
  median: number;
  max: number;
  unit: 'YEAR';
}

export interface PulseCompanyRow {
  company: string;
  activeRoles: number;
  remoteRoles: number;
  disclosedPayRoles: number;
  companyLogo?: string;
}

export interface PulseHistoryPoint {
  weekKey: string;
  recordedAt: string;
  totalActive: number;
  uniqueCompanies: number;
  disclosedPayCount: number;
  remotePct: number;
  hybridPct: number;
  onsitePct: number;
  medianAnnualSalary: number | null;
  topTech: Record<string, number>;
  topFunctions: Record<string, number>;
}

export interface HrPulseSnapshot {
  generatedAt: string;
  weekKey: string;
  weekLabel: string;
  sourceLastSyncedAt: string;
  hasWeekOverWeek: boolean;
  previousWeekKey: string | null;
  headline: {
    totalActive: number;
    uniqueCompanies: number;
    disclosedPayCount: number;
    disclosedPayPct: number;
    annualSalarySampleSize: number;
    medianAnnualSalary: number | null;
    remoteCount: number;
    remotePct: number;
    hybridCount: number;
    hybridPct: number;
    onsiteCount: number;
    onsitePct: number;
  };
  techStack: {
    all: PulseMetricRow[];
    hrisPayroll: PulseMetricRow[];
    atsRecruiting: PulseMetricRow[];
    analyticsPerformance: PulseMetricRow[];
  };
  certifications: PulseMetricRow[];
  complianceSignals: PulseMetricRow[];
  functions: PulseMetricRow[];
  experienceLevels: PulseMetricRow[];
  workModes: PulseMetricRow[];
  topStates: PulseMetricRow[];
  salariesByFunction: PulseSalaryRow[];
  salariesByExperience: PulseSalaryRow[];
  topEmployers: PulseCompanyRow[];
  history: PulseHistoryPoint[];
  methodology: {
    sampleDescription: string;
    filtersApplied: string[];
    limitations: string[];
  };
}
