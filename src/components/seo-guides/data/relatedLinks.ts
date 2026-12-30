export interface RelatedGuideLink {
  label: string;
  description: string;
  href: string;
  kind: 'Calculator' | 'Template' | 'Compliance Guide' | 'Job Board';
}

export const TOOL_LINKS = {
  attrition: (description = 'Model voluntary, regrettable, and replacement turnover cost.'): RelatedGuideLink => ({
    label: 'Attrition & Cost-of-Turnover Calculator',
    description,
    href: '/?tab=tools&tool=attrition-turnover',
    kind: 'Calculator',
  }),
  severance: (description = 'Estimate severance, WARN notice exposure, and separation pay.'): RelatedGuideLink => ({
    label: 'US Severance & WARN Calculator',
    description,
    href: '/?tab=tools&tool=country-gratuity-severance',
    kind: 'Calculator',
  }),
  burden: (description = 'Estimate FICA, FUTA, SUTA, PFML, and benefits load per hire.'): RelatedGuideLink => ({
    label: 'Employer Payroll Burden Calculator',
    description,
    href: '/?tab=tools&tool=employer-burden-cost',
    kind: 'Calculator',
  }),
  compa: (description = 'Check compa-ratio positioning and plan merit-budget increases.'): RelatedGuideLink => ({
    label: 'Compa-Ratio & Merit Calculator',
    description,
    href: '/?tab=tools&tool=compa-ratio-merit',
    kind: 'Calculator',
  }),
  cph: (description = 'Track ANSI/SHRM cost per hire across internal and external spend.'): RelatedGuideLink => ({
    label: 'Cost-per-Hire Calculator',
    description,
    href: '/?tab=tools&tool=cost-per-hire',
    kind: 'Calculator',
  }),
  overtime: (description = 'Calculate FLSA regular-rate overtime and state daily premiums.'): RelatedGuideLink => ({
    label: 'Overtime & Proration Calculator',
    description,
    href: '/?tab=tools&tool=overtime-proration',
    kind: 'Calculator',
  }),
  enps: (description = 'Measure employee Net Promoter Score and Bradford absence patterns.'): RelatedGuideLink => ({
    label: 'eNPS & Bradford Factor Tool',
    description,
    href: '/?tab=tools&tool=enps-bradford',
    kind: 'Calculator',
  }),
  csv: (description = 'Run private browser-local payroll and headcount CSV checks.'): RelatedGuideLink => ({
    label: 'Local CSV Payroll Audit',
    description,
    href: '/?tab=tools&tool=local-csv-audit',
    kind: 'Calculator',
  }),
  contractor: (description = 'Compare total cost and risk between 1099 contractors and W-2 FTEs.'): RelatedGuideLink => ({
    label: '1099 vs. W-2 Cost Calculator',
    description,
    href: '/?tab=tools&tool=contractor-vs-fte',
    kind: 'Calculator',
  }),
  pto: (description = 'Calculate accrued PTO liability and FTE leave balances.'): RelatedGuideLink => ({
    label: 'PTO Accrual & Liability Calculator',
    description,
    href: '/?tab=tools&tool=pto-accrual-fte',
    kind: 'Calculator',
  }),
  compression: (description = 'Spot salary compression across tenure cohorts and pay bands.'): RelatedGuideLink => ({
    label: 'Pay Compression & Band Analyzer',
    description,
    href: '/?tab=tools&tool=pay-compression-bands',
    kind: 'Calculator',
  }),
  hrRoi: (description = 'Benchmark HR-to-employee ratios and People Ops spend.'): RelatedGuideLink => ({
    label: 'HR Cost & Staff Ratio Tool',
    description,
    href: '/?tab=tools&tool=hr-roi-ratio',
    kind: 'Calculator',
  }),
  notice: (description = 'Estimate contractual notice buyout and garden-leave payout terms.'): RelatedGuideLink => ({
    label: 'Notice Buyout Calculator',
    description,
    href: '/?tab=tools&tool=notice-buyout',
    kind: 'Calculator',
  }),
  taFunnel: (description = 'Audit recruiting stage conversion rates and Quality of Hire.'): RelatedGuideLink => ({
    label: 'TA Funnel & Quality-of-Hire Tool',
    description,
    href: '/?tab=tools&tool=ta-funnel-qoh',
    kind: 'Calculator',
  }),
  hcroi: (description = 'Measure Human Capital ROI and absenteeism cost impact.'): RelatedGuideLink => ({
    label: 'HCROI & Absenteeism Calculator',
    description,
    href: '/?tab=tools&tool=hcroi-absenteeism',
    kind: 'Calculator',
  }),
  finalPay: (description = 'Calculate earned wages, PTO payout, and state final-pay timing.'): RelatedGuideLink => ({
    label: 'Final Paycheck Settlement Calculator',
    description,
    href: '/?tab=tools&tool=full-final-settlement',
    kind: 'Calculator',
  }),
};

export const TEMPLATE_LINKS = {
  offer: (description = 'Draft state-aware at-will offer letters with clear pay disclosures.'): RelatedGuideLink => ({
    label: 'US Offer Letter Template',
    description,
    href: '/?tab=templates&template=offer-letter',
    kind: 'Template',
  }),
  jd: (description = 'Build FLSA-ready job descriptions with essential duties and pay bands.'): RelatedGuideLink => ({
    label: 'Compliant Job Description Template',
    description,
    href: '/?tab=templates&template=job-description',
    kind: 'Template',
  }),
  pip: (description = 'Document measurable performance milestones and coaching check-ins.'): RelatedGuideLink => ({
    label: 'Performance Improvement Plan (PIP)',
    description,
    href: '/?tab=templates&template=pip-warning',
    kind: 'Template',
  }),
  er: (description = 'Record objective workplace investigation findings and actions.'): RelatedGuideLink => ({
    label: 'ER Investigation Summary Template',
    description,
    href: '/?tab=templates&template=er-investigation-summary',
    kind: 'Template',
  }),
  relieving: (description = 'Issue neutral dates-and-title employment verification letters.'): RelatedGuideLink => ({
    label: 'Employment Verification Letter',
    description,
    href: '/?tab=templates&template=experience-relieving',
    kind: 'Template',
  }),
};

export const STATE_LINKS = {
  US_FED: (description = 'FLSA, FMLA, FICA, FUTA, WARN, and federal baseline obligations.'): RelatedGuideLink => ({
    label: 'US Federal Compliance Guide',
    description,
    href: '/?tab=countries&country=US_FED',
    kind: 'Compliance Guide',
  }),
  CA: (description = 'Daily overtime, PAGA, final-pay rules, and SB 1162 pay transparency.'): RelatedGuideLink => ({
    label: 'California HR Compliance Guide',
    description,
    href: '/?tab=countries&country=CA',
    kind: 'Compliance Guide',
  }),
  NY: (description = 'NY PFL, wage notices, salary transparency, and NYC leave rules.'): RelatedGuideLink => ({
    label: 'New York HR Compliance Guide',
    description,
    href: '/?tab=countries&country=NY',
    kind: 'Compliance Guide',
  }),
  TX: (description = 'Texas Payday Law final-pay deadlines, at-will rules, and SUTA.'): RelatedGuideLink => ({
    label: 'Texas HR Compliance Guide',
    description,
    href: '/?tab=countries&country=TX',
    kind: 'Compliance Guide',
  }),
  WA: (description = 'WA PFML, exempt salary thresholds, paid sick leave, and pay ranges.'): RelatedGuideLink => ({
    label: 'Washington HR Compliance Guide',
    description,
    href: '/?tab=countries&country=WA',
    kind: 'Compliance Guide',
  }),
  MA: (description = 'MA Wage Act treble damages, PFML, and pay-equity disclosures.'): RelatedGuideLink => ({
    label: 'Massachusetts HR Compliance Guide',
    description,
    href: '/?tab=countries&country=MA',
    kind: 'Compliance Guide',
  }),
  FL: (description = 'Florida E-Verify thresholds, minimum wage schedule, and final pay.'): RelatedGuideLink => ({
    label: 'Florida HR Compliance Guide',
    description,
    href: '/?tab=countries&country=FL',
    kind: 'Compliance Guide',
  }),
  IL: (description = 'Illinois Paid Leave for All Workers, expense pay, and final wages.'): RelatedGuideLink => ({
    label: 'Illinois HR Compliance Guide',
    description,
    href: '/?tab=countries&country=IL',
    kind: 'Compliance Guide',
  }),
  CO: (description = 'Colorado FAMLI, Equal Pay Act postings, and PTO payout rules.'): RelatedGuideLink => ({
    label: 'Colorado HR Compliance Guide',
    description,
    href: '/?tab=countries&country=CO',
    kind: 'Compliance Guide',
  }),
  NJ: (description = 'New Jersey FLI, Mini-WARN severance mandates, and pay transparency.'): RelatedGuideLink => ({
    label: 'New Jersey HR Compliance Guide',
    description,
    href: '/?tab=countries&country=NJ',
    kind: 'Compliance Guide',
  }),
};

const JOBS_BOARD_LINK: RelatedGuideLink = {
  label: 'US Human Resources Job Board',
  description: 'Browse live US HR openings sourced directly from employer ATS boards.',
  href: '/jobs',
  kind: 'Job Board',
};

export const RELATED_GUIDE_LINKS: Record<string, RelatedGuideLink[]> = {
  // 16 HR Tools
  'attrition-turnover': [TOOL_LINKS.compression(), TOOL_LINKS.enps(), TOOL_LINKS.cph(), STATE_LINKS.US_FED()],
  'country-gratuity-severance': [TOOL_LINKS.finalPay(), TOOL_LINKS.pto(), STATE_LINKS.NJ(), STATE_LINKS.CA()],
  'employer-burden-cost': [TOOL_LINKS.contractor(), TOOL_LINKS.pto(), STATE_LINKS.US_FED(), STATE_LINKS.CA()],
  'compa-ratio-merit': [TOOL_LINKS.compression(), TOOL_LINKS.burden(), TEMPLATE_LINKS.offer(), STATE_LINKS.CO()],
  'cost-per-hire': [TOOL_LINKS.taFunnel(), TOOL_LINKS.attrition(), TEMPLATE_LINKS.jd(), JOBS_BOARD_LINK],
  'overtime-proration': [TOOL_LINKS.burden(), TOOL_LINKS.finalPay(), STATE_LINKS.CA(), STATE_LINKS.WA()],
  'enps-bradford': [TOOL_LINKS.attrition(), TOOL_LINKS.hcroi(), TEMPLATE_LINKS.pip(), STATE_LINKS.US_FED()],
  'local-csv-audit': [TOOL_LINKS.compression(), TOOL_LINKS.burden(), TOOL_LINKS.attrition(), TOOL_LINKS.hrRoi()],
  'contractor-vs-fte': [TOOL_LINKS.burden(), TOOL_LINKS.overtime(), STATE_LINKS.CA(), STATE_LINKS.US_FED()],
  'pto-accrual-fte': [TOOL_LINKS.finalPay(), TOOL_LINKS.burden(), STATE_LINKS.CA(), STATE_LINKS.IL()],
  'pay-compression-bands': [TOOL_LINKS.compa(), TOOL_LINKS.attrition(), STATE_LINKS.NY(), STATE_LINKS.MA()],
  'hr-roi-ratio': [TOOL_LINKS.hcroi(), TOOL_LINKS.cph(), TOOL_LINKS.csv(), JOBS_BOARD_LINK],
  'notice-buyout': [TOOL_LINKS.severance(), TOOL_LINKS.finalPay(), TEMPLATE_LINKS.relieving(), STATE_LINKS.MA()],
  'ta-funnel-qoh': [TOOL_LINKS.cph(), TOOL_LINKS.attrition(), TEMPLATE_LINKS.jd(), JOBS_BOARD_LINK],
  'hcroi-absenteeism': [TOOL_LINKS.hrRoi(), TOOL_LINKS.enps(), TOOL_LINKS.attrition(), TOOL_LINKS.pto()],
  'full-final-settlement': [TOOL_LINKS.pto(), TOOL_LINKS.severance(), TEMPLATE_LINKS.relieving(), STATE_LINKS.CA()],

  // 5 HR Templates
  'offer-letter': [TOOL_LINKS.burden(), TOOL_LINKS.compa(), STATE_LINKS.CA(), STATE_LINKS.NY()],
  'job-description': [TOOL_LINKS.overtime(), TOOL_LINKS.cph(), STATE_LINKS.CO(), JOBS_BOARD_LINK],
  'pip-warning': [TEMPLATE_LINKS.er(), TOOL_LINKS.finalPay(), TOOL_LINKS.enps(), STATE_LINKS.US_FED()],
  'er-investigation-summary': [TEMPLATE_LINKS.pip(), TOOL_LINKS.severance(), STATE_LINKS.CA(), STATE_LINKS.NY()],
  'experience-relieving': [TOOL_LINKS.finalPay(), TOOL_LINKS.notice(), TOOL_LINKS.severance(), STATE_LINKS.US_FED()],

  // 10 US Federal & State Compliance Guides
  US_FED: [TOOL_LINKS.burden(), TOOL_LINKS.overtime(), TOOL_LINKS.contractor(), TEMPLATE_LINKS.offer()],
  CA: [TOOL_LINKS.overtime(), TOOL_LINKS.finalPay(), TOOL_LINKS.pto(), TEMPLATE_LINKS.offer()],
  NY: [TOOL_LINKS.burden(), TOOL_LINKS.compression(), TEMPLATE_LINKS.offer(), STATE_LINKS.US_FED()],
  TX: [TOOL_LINKS.finalPay(), TOOL_LINKS.burden(), TOOL_LINKS.overtime(), TEMPLATE_LINKS.jd()],
  WA: [TOOL_LINKS.overtime(), TOOL_LINKS.burden(), TOOL_LINKS.pto(), TEMPLATE_LINKS.offer()],
  MA: [TOOL_LINKS.finalPay(), TOOL_LINKS.pto(), TOOL_LINKS.compression(), TOOL_LINKS.notice()],
  FL: [TOOL_LINKS.burden(), TOOL_LINKS.contractor(), TOOL_LINKS.finalPay(), TEMPLATE_LINKS.offer()],
  IL: [TOOL_LINKS.pto(), TOOL_LINKS.finalPay(), TOOL_LINKS.compression(), TEMPLATE_LINKS.jd()],
  CO: [TOOL_LINKS.pto(), TOOL_LINKS.compa(), TEMPLATE_LINKS.jd(), TOOL_LINKS.finalPay()],
  NJ: [TOOL_LINKS.severance(), TOOL_LINKS.burden(), TOOL_LINKS.contractor(), TEMPLATE_LINKS.offer()],
};

export function getRelatedGuideLinks(pageId?: string): RelatedGuideLink[] {
  if (!pageId) return [];
  return RELATED_GUIDE_LINKS[pageId] ?? [];
}
