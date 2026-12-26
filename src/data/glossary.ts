import { CountryCode } from '../types/hr';

export interface GlossaryEntry {
  id: string;
  term: string;
  category: 'HR Analytics Formula' | 'Compensation' | 'Statutory & State Law';
  country: CountryCode;
  formula?: string;
  definition: string;
  relatedToolId?: string;
}

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    id: 'turnover-rate',
    term: 'Employee Attrition / Turnover Rate',
    category: 'HR Analytics Formula',
    country: 'US_FED',
    formula: '(Separations ÷ Average Headcount) × 100',
    definition:
      'Percentage of workforce exiting during a defined period divided by the mean of starting and ending headcount. Best reported separately for voluntary regrettable vs. involuntary exits.',
    relatedToolId: 'attrition-turnover',
  },
  {
    id: 'compa-ratio',
    term: 'Compa-Ratio (Comparative Ratio)',
    category: 'Compensation',
    country: 'US_FED',
    formula: '(Actual Base Salary ÷ Salary Band Midpoint) × 100%',
    definition:
      'Measures where an employee sits relative to the 50th-percentile market target midpoint of their pay grade. 100% equals exact market target; below 85% flags retention risk.',
    relatedToolId: 'compa-ratio-merit',
  },
  {
    id: 'range-penetration',
    term: 'Salary Range Penetration',
    category: 'Compensation',
    country: 'US_FED',
    formula: '(Actual Salary − Band Min) ÷ (Band Max − Band Min)',
    definition:
      'Shows how far an employee has progressed from the minimum to the maximum of their assigned salary band (0% = band floor, 50% = midpoint, 100% = ceiling).',
    relatedToolId: 'compa-ratio-merit',
  },
  {
    id: 'pay-compression',
    term: 'Pay Compression Ratio',
    category: 'Compensation',
    country: 'US_FED',
    formula: 'Incoming / Junior Pay ÷ Tenured Peer or Supervisor Pay',
    definition:
      'Occurs when market starting wages rise faster than internal merit budgets, causing new hires to earn close to (≥90%–95%) or above tenured peers or managers.',
    relatedToolId: 'pay-compression-bands',
  },
  {
    id: 'cost-per-hire',
    term: 'Cost-per-Hire (ANSI / SHRM Standard)',
    category: 'HR Analytics Formula',
    country: 'US_FED',
    formula: '(Internal Recruiting Costs + External Recruiting Costs) ÷ Total Hires',
    definition:
      'Captures full recruiting expenditure per joined employee, combining internal TA staff/interview time with agency fees, job boards, and background screening.',
    relatedToolId: 'cost-per-hire',
  },
  {
    id: 'enps',
    term: 'Employee Net Promoter Score (eNPS)',
    category: 'HR Analytics Formula',
    country: 'US_FED',
    formula: '% Promoters (9–10) − % Detractors (0–6)',
    definition:
      'Standardized engagement pulse metric ranging from −100 to +100 based on willingness to recommend the company as a workplace. Scores above +20 are generally healthy.',
    relatedToolId: 'enps-bradford',
  },
  {
    id: 'bradford-factor',
    term: 'Absence Disruption Index (Bradford Formula)',
    category: 'HR Analytics Formula',
    country: 'US_FED',
    formula: 'S² × D  (Unplanned Spells squared × Total Days Absent in 52 weeks)',
    definition:
      'Optional weighting metric highlighting frequent short-term unplanned absences over isolated longer recoveries. Never apply to FMLA, ADA, workers’ comp, or state-protected paid sick leave.',
    relatedToolId: 'enps-bradford',
  },
  {
    id: 'fte',
    term: 'Full-Time Equivalent (FTE)',
    category: 'HR Analytics Formula',
    country: 'US_FED',
    formula: 'Full-Time Count + (Total Part-Time Weekly Hours ÷ 40)',
    definition:
      'Converts part-time, shift, and variable-hour workers into equivalent full-time employees for ACA applicability (50+ FTE), budgeting, and productivity reporting.',
    relatedToolId: 'pto-accrual-fte',
  },
  {
    id: 'hr-ratio',
    term: 'HR-to-Employee Staffing Ratio',
    category: 'HR Analytics Formula',
    country: 'US_FED',
    formula: '(Dedicated HR FTE ÷ Total Employees) × 100',
    definition:
      'Benchmarks People Operations team capacity. Mid-market US organizations typically target 1.0 to 1.5 HR FTE per 100 employees (roughly 1 : 65 to 1 : 100).',
    relatedToolId: 'hr-roi-ratio',
  },
  {
    id: 'training-roi',
    term: 'Training ROI (Phillips / Kirkpatrick Level 5)',
    category: 'HR Analytics Formula',
    country: 'US_FED',
    formula: '((Net Program Benefits − Total Program Cost) ÷ Total Program Cost) × 100',
    definition:
      'Quantifies financial return on L&D investments by comparing measurable productivity or retention gains against facilitation, content, and learner time costs.',
    relatedToolId: 'hr-roi-ratio',
  },
  {
    id: 'time-to-fill-hire',
    term: 'Time-to-Fill vs. Time-to-Hire',
    category: 'HR Analytics Formula',
    country: 'US_FED',
    formula: 'Time-to-Fill = Offer Accept Date − Req Approved Date  |  Time-to-Hire = Offer Accept Date − Apply Date',
    definition:
      'Time-to-Fill measures total vacancy duration (sourcing + recruiting funnel), while Time-to-Hire measures candidate speed through the interview pipeline after applying.',
    relatedToolId: 'ta-funnel-qoh',
  },
  {
    id: 'quality-of-hire',
    term: 'Quality of Hire (QoH Composite Score)',
    category: 'HR Analytics Formula',
    country: 'US_FED',
    formula: '(1st-Yr Retention % + Hiring Manager Satisfaction % + 90-Day Ramp Attainment %) ÷ 3',
    definition:
      'Balanced recruiting outcome metric assessing whether newly joined talent stays past 12 months, hits onboarding productivity ramps, and satisfies hiring stakeholders.',
    relatedToolId: 'ta-funnel-qoh',
  },
  {
    id: 'hcroi',
    term: 'Human Capital ROI (HCROI) & Revenue per FTE',
    category: 'HR Analytics Formula',
    country: 'US_FED',
    formula: 'HCROI = (Revenue − Non-Wage Operating Expenses) ÷ Total Employment Cost',
    definition:
      'Boardroom financial productivity ratio measuring pre-tax economic return generated for every $1 invested in employee wages, benefits, and payroll taxes.',
    relatedToolId: 'hcroi-absenteeism',
  },
  {
    id: 'absenteeism-rate',
    term: 'Workforce Absenteeism Rate (%)',
    category: 'HR Analytics Formula',
    country: 'US_FED',
    formula: '(Total Unplanned Absent Days ÷ Total Scheduled Workdays) × 100',
    definition:
      'Tracks operational capacity lost to unplanned absences across a workforce, excluding scheduled PTO, statutory holidays, and FMLA/ADA protected leave.',
    relatedToolId: 'hcroi-absenteeism',
  },
  {
    id: 'full-final-settlement',
    term: 'Final Paycheck & Exit Settlement',
    category: 'Compensation',
    country: 'US_FED',
    formula: 'Prorated Final Wages + Accrued PTO Payout (if req.) + Severance / WARN Pay − Authorized Deductions',
    definition:
      'Consolidated offboarding payroll calculation settling earned final wages, vacation/PTO payout where required by state law or policy, and any contractual severance or WARN notice pay.',
    relatedToolId: 'full-final-settlement',
  },
  {
    id: 'us-flsa',
    term: 'FLSA Exempt vs. Non-Exempt Classification',
    category: 'Statutory & State Law',
    country: 'US_FED',
    definition:
      'Under the Fair Labor Standards Act, non-exempt employees must earn 1.5x regular rate overtime over 40 hours/week; exemption requires passing both the salary threshold and duties tests.',
    relatedToolId: 'overtime-proration',
  },
  {
    id: 'us-warn',
    term: 'WARN Act & State Mini-WARN Notice',
    category: 'Statutory & State Law',
    country: 'US_FED',
    definition:
      'Federal law requiring employers with 100+ FTE to give 60 days’ advance written notice for covered layoffs. States like NY (90 days), CA (75+ FTE), and NJ (90 days + mandatory 1 wk/yr severance) impose stricter rules.',
    relatedToolId: 'country-gratuity-severance',
  },
  {
    id: 'us-fmla',
    term: 'FMLA (Family and Medical Leave Act)',
    category: 'Statutory & State Law',
    country: 'US_FED',
    definition:
      'Federal law granting eligible employees at employers with 50+ FTE up to 12 weeks of unpaid, job-protected leave per year with maintained group health coverage.',
  },
  {
    id: 'us-fica-futa',
    term: 'FICA & FUTA Employer Payroll Taxes',
    category: 'Statutory & State Law',
    country: 'US_FED',
    formula: 'FICA = 6.2% Social Security + 1.45% Medicare  |  FUTA = 0.6% (first $7,000)',
    definition:
      'Mandatory federal employer payroll taxes paired with state unemployment insurance (SUTA), workers’ compensation, and state PFML/SDI contributions where applicable.',
    relatedToolId: 'employer-burden-cost',
  },
  {
    id: 'us-cobra',
    term: 'COBRA Health Continuation Coverage',
    category: 'Statutory & State Law',
    country: 'US_FED',
    definition:
      'Federal requirement for private-sector employers with 20+ FTE to offer departing employees continued group health coverage (typically 18–36 months) at up to 102% of full plan cost.',
  },
  {
    id: 'us-1099-abc-test',
    term: 'IRS Common Law & State ABC Test (1099 vs. W-2)',
    category: 'Statutory & State Law',
    country: 'CA',
    definition:
      'Evaluates whether a worker is a lawful 1099 independent contractor or a W-2 employee. States such as California (AB5), Massachusetts, and New Jersey enforce the strict 3-part ABC test.',
    relatedToolId: 'contractor-vs-fte',
  },
  {
    id: 'us-eeoc-pay-equity',
    term: 'EEO-1 Reporting & Equal Pay Act Compliance',
    category: 'Statutory & State Law',
    country: 'US_FED',
    definition:
      'Annual EEOC demographic snapshot mandatory for private employers with 100+ employees, paired with Title VII and Equal Pay Act protections prohibiting discriminatory pay disparities.',
    relatedToolId: 'local-csv-audit',
  },
  {
    id: 'us-ca-daily-ot-final-pay',
    term: 'California Daily Overtime & Immediate Final Pay',
    category: 'Statutory & State Law',
    country: 'CA',
    formula: '1.5x over 8 hrs/day  |  2.0x over 12 hrs/day  |  Same-day final paycheck',
    definition:
      'California mandates daily overtime, treats accrued vacation/PTO as earned wages that cannot expire, and imposes waiting-time penalties up to 30 days for late involuntary final paychecks.',
    relatedToolId: 'full-final-settlement',
  },
  {
    id: 'us-nj-mini-warn',
    term: 'New Jersey Mini-WARN Mandatory Severance',
    category: 'Statutory & State Law',
    country: 'NJ',
    formula: '90 days notice + 1 week pay per full year of service (+4 wks if notice missed)',
    definition:
      'Landmark state law requiring covered employers (100+ FTE) conducting mass layoffs (50+ affected workers) to pay mandatory severance regardless of federal baseline rules.',
    relatedToolId: 'country-gratuity-severance',
  },
  {
    id: 'us-pay-transparency',
    term: 'State Job Posting Pay Transparency Laws',
    category: 'Statutory & State Law',
    country: 'CO',
    definition:
      'Statutes in CO, CA, NY, WA, IL, MA, and NJ requiring employers to publish good-faith salary ranges (and often benefits summaries) directly inside external and internal job postings.',
    relatedToolId: 'pay-compression-bands',
  },
  {
    id: 'us-i9-everify',
    term: 'Form I-9 & E-Verify Employment Verification',
    category: 'Statutory & State Law',
    country: 'FL',
    definition:
      'Mandatory federal work-authorization check required within 3 business days of hire for every US employee. Florida mandates E-Verify for private employers with 25+ employees.',
  },
  {
    id: 'us-at-will',
    term: 'At-Will Employment Doctrine',
    category: 'Statutory & State Law',
    country: 'US_FED',
    definition:
      'Standard US employment presumption (49 states) allowing either employer or employee to terminate employment at any time for any lawful reason, with or without advance notice.',
    relatedToolId: 'notice-buyout',
  },
];
