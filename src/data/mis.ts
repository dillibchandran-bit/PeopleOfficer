import { CountryCode } from '../types/hr';

export interface MisRosterRecord {
  empId: string;
  department: string;
  roleLevel: 'IC-1/2' | 'Senior/Lead' | 'Manager' | 'Director+';
  country: CountryCode;
  gender: 'Female' | 'Male' | 'Non-Binary / Undisclosed';
  employmentType: 'FTE' | 'Contractor';
  status: 'Active' | 'Exited';
  hireDate: string;
  exitDate?: string;
  exitCategory?: 'Voluntary-Regrettable' | 'Voluntary-Other' | 'Involuntary';
  annualBaseUsd: number;
  bandMidpointUsd: number;
  managerId: string;
}

export interface MisFormulaSpec {
  id: string;
  name: string;
  cadence: 'Weekly' | 'Monthly' | 'Quarterly' | 'Annual';
  standard: string;
  definition: string;
  excelFormula: string;
  daxOrSql: string;
  auditPitfall: string;
  relatedToolId?: string;
}

export interface MisCadencePlaybook {
  id: string;
  cadence: 'Weekly' | 'Monthly' | 'Quarterly' | 'Annual';
  audience: string;
  title: string;
  purpose: string;
  requiredTables: string[];
  signOffOwner: string;
}

export interface StarterCsvSchema {
  id: string;
  filename: string;
  title: string;
  description: string;
  columns: { name: string; required: boolean; formatRule: string }[];
  csvContent: string;
}

export interface MisGovernanceDoc {
  id: string;
  title: string;
  subtitle: string;
  content: string;
}

/**
 * Editable baseline US multi-state workforce cohort (used strictly as a browser-local starting dataset;
 * users can replace anytime with their own anonymized CSV export).
 */
export const BASELINE_MIS_ROSTER: MisRosterRecord[] = [
  { empId: 'E-101', department: 'Engineering', roleLevel: 'Director+', country: 'CA', gender: 'Male', employmentType: 'FTE', status: 'Active', hireDate: '2021-03-15', annualBaseUsd: 215000, bandMidpointUsd: 210000, managerId: 'EXEC-01' },
  { empId: 'E-102', department: 'Engineering', roleLevel: 'Manager', country: 'CA', gender: 'Female', employmentType: 'FTE', status: 'Active', hireDate: '2022-01-10', annualBaseUsd: 168000, bandMidpointUsd: 165000, managerId: 'E-101' },
  { empId: 'E-103', department: 'Engineering', roleLevel: 'Senior/Lead', country: 'WA', gender: 'Male', employmentType: 'FTE', status: 'Active', hireDate: '2022-08-01', annualBaseUsd: 152000, bandMidpointUsd: 148000, managerId: 'E-102' },
  { empId: 'E-104', department: 'Engineering', roleLevel: 'Senior/Lead', country: 'TX', gender: 'Female', employmentType: 'FTE', status: 'Active', hireDate: '2023-02-14', annualBaseUsd: 132000, bandMidpointUsd: 135000, managerId: 'E-102' },
  { empId: 'E-105', department: 'Engineering', roleLevel: 'IC-1/2', country: 'TX', gender: 'Female', employmentType: 'FTE', status: 'Exited', hireDate: '2025-07-01', exitDate: '2026-03-18', exitCategory: 'Voluntary-Regrettable', annualBaseUsd: 88000, bandMidpointUsd: 98000, managerId: 'E-102' },
  { empId: 'E-106', department: 'Engineering', roleLevel: 'IC-1/2', country: 'CO', gender: 'Male', employmentType: 'FTE', status: 'Active', hireDate: '2024-05-01', annualBaseUsd: 104000, bandMidpointUsd: 106000, managerId: 'E-101' },
  { empId: 'E-107', department: 'Engineering', roleLevel: 'Senior/Lead', country: 'NY', gender: 'Female', employmentType: 'FTE', status: 'Active', hireDate: '2024-11-12', annualBaseUsd: 158000, bandMidpointUsd: 152000, managerId: 'E-101' },
  { empId: 'E-108', department: 'Engineering', roleLevel: 'IC-1/2', country: 'WA', gender: 'Male', employmentType: 'FTE', status: 'Active', hireDate: '2026-04-06', annualBaseUsd: 112000, bandMidpointUsd: 110000, managerId: 'E-102' },
  { empId: 'E-109', department: 'Sales & CS', roleLevel: 'Director+', country: 'NY', gender: 'Female', employmentType: 'FTE', status: 'Active', hireDate: '2020-09-01', annualBaseUsd: 185000, bandMidpointUsd: 180000, managerId: 'EXEC-01' },
  { empId: 'E-110', department: 'Sales & CS', roleLevel: 'Manager', country: 'IL', gender: 'Male', employmentType: 'FTE', status: 'Active', hireDate: '2022-06-20', annualBaseUsd: 124000, bandMidpointUsd: 120000, managerId: 'E-109' },
  { empId: 'E-111', department: 'Sales & CS', roleLevel: 'Senior/Lead', country: 'FL', gender: 'Male', employmentType: 'FTE', status: 'Active', hireDate: '2023-04-10', annualBaseUsd: 96000, bandMidpointUsd: 95000, managerId: 'E-110' },
  { empId: 'E-112', department: 'Sales & CS', roleLevel: 'IC-1/2', country: 'CA', gender: 'Female', employmentType: 'FTE', status: 'Exited', hireDate: '2025-09-15', exitDate: '2026-05-02', exitCategory: 'Voluntary-Regrettable', annualBaseUsd: 78000, bandMidpointUsd: 88000, managerId: 'E-109' },
  { empId: 'E-113', department: 'Sales & CS', roleLevel: 'IC-1/2', country: 'NJ', gender: 'Female', employmentType: 'FTE', status: 'Active', hireDate: '2025-01-20', annualBaseUsd: 84000, bandMidpointUsd: 85000, managerId: 'E-110' },
  { empId: 'E-114', department: 'Sales & CS', roleLevel: 'IC-1/2', country: 'TX', gender: 'Male', employmentType: 'FTE', status: 'Active', hireDate: '2026-06-15', annualBaseUsd: 79000, bandMidpointUsd: 78000, managerId: 'E-110' },
  { empId: 'E-115', department: 'Operations', roleLevel: 'Manager', country: 'FL', gender: 'Female', employmentType: 'FTE', status: 'Active', hireDate: '2021-11-08', annualBaseUsd: 98000, bandMidpointUsd: 95000, managerId: 'EXEC-01' },
  { empId: 'E-116', department: 'Operations', roleLevel: 'Senior/Lead', country: 'TX', gender: 'Male', employmentType: 'FTE', status: 'Active', hireDate: '2023-08-14', annualBaseUsd: 82000, bandMidpointUsd: 84000, managerId: 'E-115' },
  { empId: 'E-117', department: 'Operations', roleLevel: 'IC-1/2', country: 'FL', gender: 'Female', employmentType: 'FTE', status: 'Active', hireDate: '2024-09-02', annualBaseUsd: 62000, bandMidpointUsd: 64000, managerId: 'E-115' },
  { empId: 'E-118', department: 'Operations', roleLevel: 'IC-1/2', country: 'IL', gender: 'Male', employmentType: 'FTE', status: 'Exited', hireDate: '2024-03-11', exitDate: '2026-02-20', exitCategory: 'Involuntary', annualBaseUsd: 66000, bandMidpointUsd: 68000, managerId: 'E-115' },
  { empId: 'E-119', department: 'Operations', roleLevel: 'IC-1/2', country: 'CO', gender: 'Female', employmentType: 'FTE', status: 'Active', hireDate: '2026-08-03', annualBaseUsd: 69000, bandMidpointUsd: 68000, managerId: 'E-115' },
  { empId: 'E-120', department: 'People Ops', roleLevel: 'Manager', country: 'MA', gender: 'Female', employmentType: 'FTE', status: 'Active', hireDate: '2022-04-18', annualBaseUsd: 122000, bandMidpointUsd: 120000, managerId: 'EXEC-01' },
  { empId: 'E-121', department: 'People Ops', roleLevel: 'Senior/Lead', country: 'CO', gender: 'Female', employmentType: 'FTE', status: 'Active', hireDate: '2024-01-08', annualBaseUsd: 96000, bandMidpointUsd: 94000, managerId: 'E-120' },
  { empId: 'E-122', department: 'Finance', roleLevel: 'Manager', country: 'NY', gender: 'Female', employmentType: 'FTE', status: 'Active', hireDate: '2021-07-05', annualBaseUsd: 142000, bandMidpointUsd: 138000, managerId: 'EXEC-01' },
  { empId: 'E-123', department: 'Finance', roleLevel: 'Senior/Lead', country: 'NJ', gender: 'Male', employmentType: 'FTE', status: 'Active', hireDate: '2023-10-02', annualBaseUsd: 118000, bandMidpointUsd: 120000, managerId: 'E-122' },
  { empId: 'E-124', department: 'Finance', roleLevel: 'IC-1/2', country: 'US_FED', gender: 'Male', employmentType: 'FTE', status: 'Exited', hireDate: '2023-05-01', exitDate: '2026-07-31', exitCategory: 'Voluntary-Other', annualBaseUsd: 86000, bandMidpointUsd: 85000, managerId: 'E-122' },
];

export const MIS_CADENCES: MisCadencePlaybook[] = [
  {
    id: 'weekly-ta',
    cadence: 'Weekly',
    audience: 'Talent Acquisition & Hiring Managers',
    title: 'Weekly Hiring Funnel & Requisition Velocity MIS',
    purpose: 'Surface bottlenecked interview stages, aging requisitions (>45 days), and offer decline reasons before quarterly hiring targets slip.',
    requiredTables: ['Open Requisitions Log', 'Stage Conversion Funnel', 'Offer Acceptance & Decline Reasons'],
    signOffOwner: 'Head of Talent Acquisition',
  },
  {
    id: 'monthly-finance-payroll',
    cadence: 'Monthly',
    audience: 'Payroll Operations, CFO & HRBP Leads',
    title: 'Monthly HR-to-Finance Headcount & Payroll Reconciliation MIS',
    purpose: 'Reconcile opening vs. closing FTE movement against payroll register variance, FLSA overtime leakage, and accrued liabilities (PTO, FICA/FUTA/SUTA, Severance).',
    requiredTables: ['Headcount Bridge (Open/Join/Exit/Close)', 'State Gross + Employer Burden', 'Accrued PTO & WARN/Severance Reserve'],
    signOffOwner: 'Payroll Lead & Financial Controller',
  },
  {
    id: 'quarterly-board-pack',
    cadence: 'Quarterly',
    audience: 'CHRO, CEO & Executive Committee',
    title: 'Quarterly Workforce Health, Attrition & Span-of-Control Pack',
    purpose: 'Separate regrettable vs. non-regrettable attrition, track <12-month infant mortality exits, monitor manager span-of-control, and review eNPS trends.',
    requiredTables: ['Voluntary Regrettable Attrition by Dept', 'Tenure & Infant Mortality Split', 'Manager Span-of-Control Distribution'],
    signOffOwner: 'Chief People Officer (CHRO)',
  },
  {
    id: 'annual-equity-audit',
    cadence: 'Annual',
    audience: 'Total Rewards, Legal Counsel & Audit Committee',
    title: 'Annual Pay Equity, EEO-1 & State Pay-Data Audit',
    purpose: 'Prepare EEOC EEO-1, California CRD Pay Data, ACA 1095-C, and multi-state pay transparency compliance ahead of annual merit cycle lock.',
    requiredTables: ['Level-Normalized Gender Pay Gap', 'Compa-Ratio <85% / >115% Outliers', 'IRS 941/940 & State Tax Filing Log'],
    signOffOwner: 'VP Total Rewards & US Employment Counsel',
  },
];

export const MIS_FORMULAS: MisFormulaSpec[] = [
  {
    id: 'mis-headcount-bridge',
    name: 'Period-Over-Period Net Headcount Growth (%)',
    cadence: 'Monthly',
    standard: 'SHRM / ISO 30414 Workforce Availability',
    definition: '((Closing Active FTE − Opening Active FTE) ÷ Opening Active FTE) × 100. Must tie exact joiners and leavers to the payroll cut-off date.',
    excelFormula: '=(Closing_HC - Opening_HC) / Opening_HC',
    daxOrSql: 'Net Growth % = DIVIDE([Closing HC] - [Opening HC], [Opening HC], 0)',
    auditPitfall: 'Including 1099 independent contractors inside W-2 FTE Closing Headcount distorts ACA 50-FTE checks and revenue-per-employee denominators.',
    relatedToolId: 'pto-accrual-fte',
  },
  {
    id: 'mis-regrettable-attrition',
    name: 'Regrettable Voluntary Attrition Rate (%)',
    cadence: 'Quarterly',
    standard: 'SHRM / BLS JOLTS Turnover Standard',
    definition: '(Voluntary Regrettable Exits ÷ Average Active FTE in Period) × 100. Excludes end-of-contract interns, retirements, and performance terminations.',
    excelFormula: '=COUNTIFS(Exit_Col,"Voluntary-Regrettable") / AVERAGE(Open_HC, Close_HC)',
    daxOrSql: 'Regrettable % = DIVIDE(CALCULATE(COUNTROWS(Exits), Exits[Category]="Voluntary-Regrettable"), [Avg HC], 0)',
    auditPitfall: 'Blending layoffs/involuntary exits with voluntary resignations masks cultural or pay-competitiveness root causes.',
    relatedToolId: 'attrition-turnover',
  },
  {
    id: 'mis-infant-attrition',
    name: 'Early-Tenure (< 1 Year) Infant Mortality Rate (%)',
    cadence: 'Quarterly',
    standard: 'Quality-of-Hire & Onboarding MIS',
    definition: '(Exits with Tenure < 365 Days ÷ Total Hires in Cohort or Period) × 100. Measures hiring rubric misfit and onboarding failure.',
    excelFormula: '=COUNTIFS(Status,"Exited", Tenure_Days,"<365") / COUNTIF(Status,"Active")',
    daxOrSql: 'Infant Exit % = DIVIDE(COUNTROWS(FILTER(Exits, DATEDIFF(HireDate, ExitDate, DAY) < 365)), [Total Exits], 0)',
    auditPitfall: 'Tracking overall turnover alone misses rapid churn where newly hired teams turn over inside 6–9 months.',
    relatedToolId: 'cost-per-hire',
  },
  {
    id: 'mis-loaded-payroll',
    name: 'Fully-Loaded Employer Payroll Cost (W-2 Burden)',
    cadence: 'Monthly',
    standard: 'HR-to-Finance General Ledger Tie-Out',
    definition: 'Sum of Base Gross Wages × (1 + State Employer Burden Rate) + FLSA Overtime + Bonus/PTO Accruals.',
    excelFormula: '=SUMPRODUCT(Base_Salary_Range, 1 + Burden_Pct_Range)',
    daxOrSql: 'Loaded Cost = SUMX(Roster, Roster[BaseAnnual] * (1 + RELATED(States[BurdenRate])))',
    auditPitfall: 'Using flat 7.65% FICA alone ignores SUTA, workers’ comp, PFML (WA/MA/CO), and employer health/401(k) contributions (~22%–24% true load).',
    relatedToolId: 'employer-burden-cost',
  },
  {
    id: 'mis-span-control',
    name: 'Manager Span of Control (Direct Reports Ratio)',
    cadence: 'Quarterly',
    standard: 'Org Design & Delayering MIS',
    definition: 'Total Non-Executive Employees ÷ Distinct Employees Having ≥ 1 Direct Report. Healthy corporate norms average 6:1 to 9:1.',
    excelFormula: '=COUNTA(Emp_IDs) / COUNTUNIQUE(Manager_IDs)',
    daxOrSql: 'Span of Control = DIVIDE(COUNT(Roster[EmpID]), DISTINCTCOUNT(Roster[ManagerID]), 0)',
    auditPitfall: 'Letting Span of Control drop below 4:1 creates management bloat and stalls promotion velocity.',
    relatedToolId: 'hr-roi-ratio',
  },
  {
    id: 'mis-pay-gap',
    name: 'Level-Normalized Gender Pay Ratio (%)',
    cadence: 'Annual',
    standard: 'EEOC Equal Pay / CA CRD Pay Data',
    definition: 'Median Female Base Pay inside Grade ÷ Median Male Base Pay inside Same Grade × 100. Target parity band: 97%–103%.',
    excelFormula: '=MEDIAN(IF((Level="Senior")*(Gender="Female"), Salary)) / MEDIAN(IF((Level="Senior")*(Gender="Male"), Salary))',
    daxOrSql: 'Adjusted Gap % = 1 - DIVIDE(MEDIANX(FILTER(Roster, Gender="F"), Base), MEDIANX(FILTER(Roster, Gender="M"), Base))',
    auditPitfall: 'Comparing unadjusted company-wide medians without grouping by job level and state confuses representation gaps with equal-pay gaps.',
    relatedToolId: 'local-csv-audit',
  },
];

export const STARTER_CSV_SCHEMAS: StarterCsvSchema[] = [
  {
    id: 'schema-roster',
    filename: 'PeopleOfficer_US_Master_Roster_Template.csv',
    title: 'US Master Workforce Roster Schema (MIS Core Table)',
    description:
      'Use this de-identified schema (no names or SSNs required) to feed PeopleOfficer’s browser-only MIS Dashboard or your internal Power BI / Excel workbook.',
    columns: [
      { name: 'EmpID', required: true, formatRule: 'Unique anonymized ID (e.g., E-101) — never include SSN or bank details.' },
      { name: 'Department', required: true, formatRule: 'Standardized cost center name (Engineering, Sales & CS, Finance, Operations).' },
      { name: 'RoleLevel', required: true, formatRule: 'Grade tier (IC-1/2, Senior/Lead, Manager, Director+).' },
      { name: 'State', required: true, formatRule: '2-letter US state code (CA, NY, TX, WA, MA, FL, IL, CO, NJ) or US_FED.' },
      { name: 'Gender', required: false, formatRule: 'Female, Male, or Non-Binary / Undisclosed for equity audits.' },
      { name: 'EmploymentType', required: true, formatRule: 'FTE (W-2) or Contractor (1099).' },
      { name: 'Status', required: true, formatRule: 'Active or Exited.' },
      { name: 'HireDate', required: true, formatRule: 'ISO date YYYY-MM-DD.' },
      { name: 'ExitDate', required: false, formatRule: 'ISO date YYYY-MM-DD (blank if Active).' },
      { name: 'ExitCategory', required: false, formatRule: 'Voluntary-Regrettable, Voluntary-Other, or Involuntary.' },
      { name: 'AnnualBaseUSD', required: true, formatRule: 'Numeric annual base compensation in USD (no $ signs).' },
      { name: 'BandMidpointUSD', required: false, formatRule: 'Salary grade 50th percentile target midpoint for Compa-Ratio.' },
      { name: 'ManagerID', required: false, formatRule: 'Anonymized EmpID of direct line manager for Span-of-Control.' },
    ],
    csvContent: [
      'EmpID,Department,RoleLevel,State,Gender,EmploymentType,Status,HireDate,ExitDate,ExitCategory,AnnualBaseUSD,BandMidpointUSD,ManagerID',
      'E-101,Engineering,Manager,CA,Female,FTE,Active,2023-04-10,,,168000,165000,EXEC-01',
      'E-102,Engineering,IC-1/2,TX,Male,FTE,Exited,2025-05-01,2026-02-15,Voluntary-Regrettable,86000,96000,E-101',
      'E-103,Sales & CS,Senior/Lead,NY,Female,FTE,Active,2022-08-15,,,118000,115000,EXEC-01',
    ].join('\n'),
  },
  {
    id: 'schema-exits',
    filename: 'PeopleOfficer_US_Exit_Attrition_Log.csv',
    title: 'Monthly Exit & Final Paycheck Compliance Log',
    description:
      'Dedicated exit tracking ledger separating voluntary regrettable exits from involuntary separations, aligned to state final paycheck deadlines.',
    columns: [
      { name: 'EmpID', required: true, formatRule: 'De-identified employee identifier.' },
      { name: 'Department', required: true, formatRule: 'Department at time of separation.' },
      { name: 'State', required: true, formatRule: 'US state code (CA, NY, TX, WA, MA, FL, IL, CO, NJ, US_FED).' },
      { name: 'HireDate', required: true, formatRule: 'YYYY-MM-DD.' },
      { name: 'ResignationDate', required: true, formatRule: 'Date written notice was received (YYYY-MM-DD).' },
      { name: 'LastWorkingDay', required: true, formatRule: 'Final employment date (YYYY-MM-DD).' },
      { name: 'ExitType', required: true, formatRule: 'Voluntary-Regrettable, Voluntary-Other, or Involuntary.' },
      { name: 'PrimaryReason', required: true, formatRule: 'Compensation, Manager Alignment, Career Growth, Relocation, Performance, Restructuring.' },
      { name: 'FinalPayDueRule', required: false, formatRule: 'e.g., Immediate (CA/CO/MA), 6-day (TX), Next Payday (NY/WA/IL/NJ/FL).' },
    ],
    csvContent: [
      'EmpID,Department,State,HireDate,ResignationDate,LastWorkingDay,ExitType,PrimaryReason,FinalPayDueRule',
      'E-204,Engineering,CA,2024-03-01,2026-09-01,2026-09-15,Voluntary-Regrettable,Compensation,72 hrs / Same Day if noticed',
      'E-205,Operations,TX,2023-01-10,2026-09-12,2026-09-12,Involuntary,Performance,6 calendar days',
    ].join('\n'),
  },
  {
    id: 'schema-ta-funnel',
    filename: 'PeopleOfficer_US_Hiring_Funnel_Tracker.csv',
    title: 'Weekly Talent Acquisition & Requisition MIS',
    description:
      'Standardized requisition ledger for measuring Time-to-Fill, Time-to-Hire, Source Channel Yield, and Offer Acceptance Rate across US states.',
    columns: [
      { name: 'ReqID', required: true, formatRule: 'Unique requisition ID (e.g., REQ-2026-014).' },
      { name: 'Department', required: true, formatRule: 'Hiring cost center.' },
      { name: 'State', required: true, formatRule: 'Hiring US state code.' },
      { name: 'ApprovedDate', required: true, formatRule: 'Finance sign-off date (YYYY-MM-DD).' },
      { name: 'OfferAcceptedDate', required: false, formatRule: 'Date candidate signed offer (YYYY-MM-DD).' },
      { name: 'SourceChannel', required: true, formatRule: 'Direct Sourcing, Referral, Agency, Job Board, Internal Mobility.' },
      { name: 'OffersExtended', required: true, formatRule: 'Integer count of formal written offers issued.' },
      { name: 'OffersAccepted', required: true, formatRule: 'Integer count of signed offers.' },
      { name: 'ExternalSpendUSD', required: true, formatRule: 'Agency fees, ad spend, background check costs for this req.' },
    ],
    csvContent: [
      'ReqID,Department,State,ApprovedDate,OfferAcceptedDate,SourceChannel,OffersExtended,OffersAccepted,ExternalSpendUSD',
      'REQ-2026-014,Engineering,WA,2026-08-01,2026-09-12,Referral,1,1,1500',
      'REQ-2026-015,Sales & CS,NY,2026-08-10,2026-09-28,Agency,2,1,18500',
    ].join('\n'),
  },
];

export const MIS_GOVERNANCE_DOCS: MisGovernanceDoc[] = [
  {
    id: 'mis-charter',
    title: 'US HR & Finance MIS Metric Governance Charter',
    subtitle: 'Single-source-of-truth definitions aligning People Operations, Payroll, and the Office of the CFO.',
    content: `US HR & FINANCE MIS METRIC GOVERNANCE CHARTER
Document Status: Standard Operating Charter | Alignment: SHRM/ANSI, FLSA, EEOC & IRS

1. PURPOSE
Eliminate conflicting headcount, attrition, and payroll cost numbers between Human Resources and Corporate Finance during monthly close, ACA reporting, and quarterly board reviews.

2. HEADCOUNT & W-2 FTE BOUNDARY RULES
- Active W-2 Employees vs. 1099 Contractors: Regular full-time and part-time W-2 payroll employees belong in Active Headcount. Independent 1099 contractors, staffing-agency temps, and short-term interns are tracked in a separate "Contingent Workforce" table so turnover and ACA 50-FTE calculations remain accurate.
- Cut-off Timestamp: Monthly Closing Headcount reflects active payroll status as of 23:59 local time on the final calendar day of the month. New hires starting on the 1st of the next month are excluded until the next cycle.

3. ATTRITION CLASSIFICATION RULES
- Voluntary Regrettable: Employee-initiated resignation where manager/HR would re-hire.
- Voluntary Non-Regrettable: Planned retirement, relocation outside operating states, or mutually agreed transition.
- Involuntary Separation: Performance termination, misconduct, or layoff/RIF (reported separately in board packs and WARN reviews).
- Internal Transfers: Moving between departments or US states is counted as Internal Mobility, NEVER as Company Attrition.

4. US PAYROLL BURDEN & LIABILITY ACCRUALS
- Employer Payroll Burden: Finance and HR agree quarterly on state-level employer burden rates combining FICA (7.65%), FUTA (0.6%), SUTA, workers' compensation, state PFML/SDI (WA, MA, CO, NJ, NY, CA), and health/401(k) match (~21.8%–24.4%).
- Separation Liabilities: Accrued unused vacation/PTO (mandatory payout in CA, CO, MA, IL) and any planned WARN or contractual severance reserves are updated monthly on the balance sheet.

5. AUDIT & SIGN-OFF CADENCE
- Monthly T+3 Business Days: HR Operations freezes Headcount & Exit Ledger.
- Monthly T+5 Business Days: Payroll & Finance publish Reconciled HR-Finance Variance MIS.`,
  },
  {
    id: 'pii-anonymization-sop',
    title: 'US HR Analytics PII De-Identification & Privacy SOP',
    subtitle: 'CCPA/CPRA & EEOC-aligned procedure before running compensation or pay-equity analytics.',
    content: `STANDARD OPERATING PROCEDURE: HR ANALYTICS PII DE-IDENTIFICATION
Compliance Scope: California CCPA/CPRA, State Employee Privacy Laws, ADA Confidentiality & EEOC Records

1. PURPOSE
Allow US HR Analysts and Total Rewards teams to compute pay equity, attrition hotspots, and payroll MIS without exposing directly identifiable employee records.

2. FIELDS THAT MUST BE STRIPPED PRIOR TO ANALYTICS EXPORT
Before loading any HRIS CSV file into browser-local calculators, spreadsheets, or BI dashboards:
- REMOVE Direct Identifiers: Full Legal Name, Personal Email, Phone Number, Home Street Address.
- REMOVE Government & Banking IDs: Social Security Number (SSN), Driver's License, Passport, Direct Deposit / Routing Numbers.
- PSEUDONYMIZE Employee & Manager Keys: Replace employee names with opaque Employee IDs (e.g., E-101) and Manager IDs (e.g., M-04). Keep the re-identification lookup table restricted inside the encrypted core HRIS.

3. SMALL-CELL SUPPRESSION RULE (k-ANONYMITY)
When publishing internal Pay Equity or EEO MIS slices:
- Never display subgroup salary medians or pay-gap percentages for any cell containing fewer than 5 employees (k < 5) to prevent accidental salary deduction of an individual colleague.

4. CLIENT-SIDE PROCESSING GUARANTEE
PeopleOfficer's MIS Dashboard and CSV Equity Auditor run strictly inside local browser memory (JavaScript RAM). No CSV rows, salaries, or roster attributes are uploaded to external servers, databases, or third-party APIs. Close or refresh the browser tab to purge local roster data immediately.`,
  },
];
