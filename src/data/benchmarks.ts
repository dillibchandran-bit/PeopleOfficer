export interface IndustryBenchmarkSet {
  id: string;
  name: string;
  sourceNote: string;
  attritionPct: number;
  timeToHireDays: number;
  costPerHireUsd: number;
  offerAcceptancePct: number;
  compaRatioTargetPct: number;
}

export type CompanySizeTier = '< 100 FTE' | '100–500 FTE' | '500–2,500 FTE' | '2,500+ FTE';

export const COMPANY_SIZE_MODIFIERS: Record<
  CompanySizeTier,
  { attritionDelta: number; timeToHireDelta: number; cphMultiplier: number; oarDelta: number }
> = {
  '< 100 FTE': { attritionDelta: 1.5, timeToHireDelta: -6, cphMultiplier: 0.85, oarDelta: -2.0 },
  '100–500 FTE': { attritionDelta: 0, timeToHireDelta: 0, cphMultiplier: 1.0, oarDelta: 0 },
  '500–2,500 FTE': { attritionDelta: -1.0, timeToHireDelta: 5, cphMultiplier: 1.12, oarDelta: 2.0 },
  '2,500+ FTE': { attritionDelta: -1.8, timeToHireDelta: 9, cphMultiplier: 1.25, oarDelta: 3.5 },
};

export const INDUSTRY_BENCHMARKS: IndustryBenchmarkSet[] = [
  {
    id: 'tech',
    name: 'Technology & SaaS',
    sourceNote: 'US SHRM / BLS JOLTS & Tech Compensation Norms (2026)',
    attritionPct: 13.5,
    timeToHireDays: 41,
    costPerHireUsd: 5400,
    offerAcceptancePct: 84.0,
    compaRatioTargetPct: 100.0,
  },
  {
    id: 'finance',
    name: 'Financial Services & Banking',
    sourceNote: 'US SHRM Talent Acquisition & Banking Sector Norms (2026)',
    attritionPct: 11.8,
    timeToHireDays: 46,
    costPerHireUsd: 6200,
    offerAcceptancePct: 86.5,
    compaRatioTargetPct: 101.0,
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Life Sciences',
    sourceNote: 'US Healthcare People Analytics & BLS Staffing Norms (2026)',
    attritionPct: 18.2,
    timeToHireDays: 49,
    costPerHireUsd: 4900,
    offerAcceptancePct: 81.0,
    compaRatioTargetPct: 99.0,
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing & Logistics',
    sourceNote: 'US Industrial Operations & BLS Retention Norms (2026)',
    attritionPct: 19.5,
    timeToHireDays: 34,
    costPerHireUsd: 3200,
    offerAcceptancePct: 83.0,
    compaRatioTargetPct: 98.5,
  },
  {
    id: 'retail-bpo',
    name: 'Retail, Hospitality & Ops',
    sourceNote: 'US High-Volume Frontline & Hospitality Norms (2026)',
    attritionPct: 32.0,
    timeToHireDays: 22,
    costPerHireUsd: 1650,
    offerAcceptancePct: 79.0,
    compaRatioTargetPct: 97.5,
  },
];
