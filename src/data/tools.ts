import { HRToolDef } from '../types/hr';

export const HR_TOOLS: HRToolDef[] = [
  {
    id: 'attrition-turnover',
    slug: 'attrition-turnover-rate',
    title: 'Attrition & Cost-of-Turnover Calculator',
    shortTitle: 'Attrition & Turnover',
    category: 'Retention & Analytics',
    summary:
      'Measure monthly, quarterly, and annualized employee attrition split by voluntary vs. involuntary exits, plus the financial replacement cost.',
    primaryFormula: 'Turnover Rate (%) = (Separations ÷ Average Headcount) × 100',
    excelFormula: '=(C2/AVERAGE(A2:B2))*100',
    variables: [
      { symbol: 'Separations', meaning: 'Total voluntary + involuntary exits during the period (exclude internal transfers)' },
      { symbol: 'Average Headcount', meaning: '(Starting Headcount + Ending Headcount) ÷ 2 for the same window' },
      { symbol: 'Annualized Factor', meaning: 'Multiply monthly rate × 12 or quarterly rate × 4 for full-year comparison' },
    ],
    whyItMatters:
      'Headcount turnover hides critical operational risk when reported as a single blended number. Separating regrettable voluntary exits from planned restructuring reveals whether retention interventions should target manager effectiveness, compensation bands, or onboarding.',
    workedExampleTitle: 'Worked Example: Q3 Engineering Attrition',
    workedExampleSteps: [
      'Starting headcount on July 1: 240 employees; Ending headcount on September 30: 260 employees.',
      'Average headcount = (240 + 260) ÷ 2 = 250 employees.',
      'Total exits during Q3 = 9 voluntary + 2 involuntary = 11 separations.',
      'Quarterly Turnover = (11 ÷ 250) × 100 = 4.40% (Annualized: 17.60%).',
    ],
    benchmarks: [
      { segment: 'Enterprise Technology / SaaS', low: '9%', median: '13.5%', high: '19%', note: 'Voluntary annualized norm' },
      { segment: 'Financial Services & Banking', low: '8%', median: '12%', high: '16%', note: 'Higher in front-office roles' },
      { segment: 'Retail, BPO & Frontline Ops', low: '22%', median: '34%', high: '50%+', note: 'Driven by shift & wage sensitivity' },
    ],
    commonMistakes: [
      'Dividing separations by ending headcount instead of average headcount during rapid hiring.',
      'Lumping involuntary layoffs and regrettable top-performer resignations into a single board KPI.',
      'Omitting lost productivity ramp time (typically 60–90 days) when estimating replacement cost.',
    ],
    faqs: [
      {
        question: 'What is the difference between attrition and turnover?',
        answer:
          'In People Analytics practice, attrition often refers to positions left unfilled or natural exits (resignations, retirements), while turnover measures all departures requiring replacement. Both use Average Headcount as the denominator.',
      },
      {
        question: 'Should interns and fixed-term contractors be included?',
        answer:
          'Exclude scheduled internship completions and fixed-term project expirations from core voluntary attrition so seasonal cohorts do not distort retention trends.',
      },
    ],
    officialSources: [
      { label: 'SHRM People Analytics Standards', url: 'https://www.shrm.org/' },
      { label: 'ISO 30414 Human Capital Reporting Framework', url: 'https://www.iso.org/standard/69338.html' },
    ],
    lastVerified: '2026-11-15',
    readTime: '5 min guide',
  },
  {
    id: 'country-gratuity-severance',
    slug: 'us-severance-warn-notice-calculator',
    title: 'US Severance & WARN Act Notice Pay Calculator',
    shortTitle: 'Severance & WARN Pay',
    category: 'Statutory & Payroll',
    summary:
      'Estimate US contractual severance payouts (weeks per year of service), optional federal WARN (60-day) or state Mini-WARN (90-day) notice pay, and mandatory NJ severance.',
    primaryFormula: 'Severance = (Annual Base ÷ 52) × Weeks/Yr × Tenure  +  Optional WARN Notice Pay',
    excelFormula: '=ROUND((AnnualSalary/52)*WeeksPerYear*YearsOfService, 0)',
    variables: [
      { symbol: 'Annual Base Salary', meaning: 'Employee’s base annual W-2 salary in USD (excludes variable bonus unless contracted)' },
      { symbol: 'Weeks per Year of Service', meaning: 'Typical US market practice: 1–2 weeks per full year (1 wk/yr mandatory under NJ Mini-WARN)' },
      { symbol: 'WARN Notice Pay', meaning: '60 calendar days (Federal/CA/IL) or 90 days (NY/NJ) pay-in-lieu if advance layoff notice is shortened' },
    ],
    whyItMatters:
      'While federal US law does not mandate general severance pay, covered mass layoffs trigger strict 60-to-90-day WARN notice liabilities—and New Jersey’s Mini-WARN mandates 1 week of severance per year of service. Accurate reserve modeling prevents costly restructuring surprises.',
    workedExampleTitle: 'Worked Example: 6-Year Tenure + 60-Day WARN Notice',
    workedExampleSteps: [
      'Annual Base Salary = $104,000 ($2,000/week).',
      'At 2 weeks per year of service × 6 full years = $24,000 contractual severance.',
      'If Federal WARN (60 days ≈ 8.57 wks) pay-in-lieu applies = $17,143 additional notice reserve.',
    ],
    benchmarks: [
      { segment: 'Federal Baseline (Non-Exec)', low: '1 wk/yr', median: '1–2 wks/yr', high: '2 wks/yr + COBRA', note: 'Voluntary policy standard' },
      { segment: 'NJ Mini-WARN (100+ FTE)', low: '1 wk/yr req.', median: '1 wk/yr + 90d notice', high: '+4 wks penalty', note: 'Mandatory state law' },
      { segment: 'Director / Executive', low: '3 mos base', median: '6 mos base', high: '12 mos + equity', note: 'Per employment agreement' },
    ],
    commonMistakes: [
      'Assuming at-will status exempts a company from Federal WARN (60d) or state Mini-WARN (NY/NJ/CA/IL) notice pay.',
      'Omitting accrued PTO payout obligations in states where vacation is earned wages (CA, CO, MA, IL).',
      'Issuing severance releases for workers age 40+ without complying with OWBPA 21-day / 45-day review windows.',
    ],
    faqs: [
      {
        question: 'Is severance legally required in the United States?',
        answer:
          'Generally no—except when promised by policy/contract or triggered by New Jersey’s Mini-WARN Act (100+ FTE mass layoffs). Federal and state WARN laws otherwise govern advance notice or pay-in-lieu.',
      },
      {
        question: 'Do departing employees aged 40+ get extra review time?',
        answer:
          'Yes. Under the Older Workers Benefit Protection Act (OWBPA), a release of ADEA claims requires 21 days for individual exits (45 days plus demographic disclosures for group layoffs) and a 7-day revocation period.',
      },
    ],
    officialSources: [
      { label: 'U.S. DOL WARN Act Guide', url: 'https://www.dol.gov/agencies/eta/layoffs/warn' },
      { label: 'NJ Dept. of Labor Mini-WARN Rules', url: 'https://www.nj.gov/labor/' },
      { label: 'EEOC OWBPA Severance Guidance', url: 'https://www.eeoc.gov/' },
    ],
    lastVerified: '2026-11-14',
    readTime: '6 min guide',
  },
  {
    id: 'employer-burden-cost',
    slug: 'employer-payroll-burden-calculator',
    title: 'US Employer Payroll Burden & Total W-2 Cost Calculator',
    shortTitle: 'Employer Cost & Burden',
    category: 'Statutory & Payroll',
    summary:
      'Reveal the true fully-loaded cost of hiring a W-2 employee across US states by adding FICA, FUTA, SUTA, PFML/SDI, workers’ comp, and benefits.',
    primaryFormula: 'Total Employer Cost = Gross Pay × (1 + State Burden %) + Fixed Benefits',
    excelFormula: '=B2*(1+C2)+D2',
    variables: [
      { symbol: 'Gross Annual Pay', meaning: 'Annual W-2 base salary + fixed cash compensation in USD' },
      { symbol: 'State Burden %', meaning: 'FICA (7.65%) + FUTA (0.6%) + SUTA + state PFML/SDI + workers’ comp + benefits est.' },
      { symbol: 'Fixed Annual Overhead', meaning: 'Incremental health premiums, 401(k) match, equipment, and HRIS seat licenses' },
    ],
    whyItMatters:
      'Headcount budgets approved solely on base salary routinely overrun by 21%–25% once FICA, SUTA, workers’ compensation, state paid leave taxes, and employer health/401(k) contributions are included. CFOs and HRBPs need state-level burden math before approving reqs.',
    workedExampleTitle: 'Worked Example: Hiring in Texas vs. California',
    workedExampleSteps: [
      'Select US State Pack (e.g., Texas +21.8% vs. California +24.4% total baseline load).',
      'Apply employer FICA (7.65%), FUTA (0.6%), state UI/ETT, workers’ comp, and group benefits estimate.',
      'Monthly fully-loaded cost = Annual Total ÷ 12.',
    ],
    benchmarks: [
      { segment: 'Texas / Florida (Baseline)', low: '18%', median: '21.8%', high: '26%', note: 'No state income tax; lower UI' },
      { segment: 'Illinois / Colorado / MA', low: '20%', median: '23.6%', high: '28%', note: 'Includes PFML/FAMLI & paid leave' },
      { segment: 'California / NY / NJ / WA', low: '22%', median: '24.3%', high: '30%', note: 'Higher UI bases & state mandates' },
    ],
    commonMistakes: [
      'Budgeting only 7.65% FICA and forgetting employer health insurance, 401(k) match, and workers’ compensation.',
      'Ignoring Social Security annual wage caps on executive salaries or FUTA credit reductions in CA/NY.',
    ],
    faqs: [
      {
        question: 'Does employer Social Security tax (6.2%) apply to the entire salary of executives?',
        answer:
          'No. The 6.2% Social Security tax stops at the annual IRS taxable wage base, whereas the 1.45% employer Medicare tax has no earnings cap.',
      },
    ],
    officialSources: [
      { label: 'IRS Employer Tax Guide (Pub. 15)', url: 'https://www.irs.gov/' },
      { label: 'SSA Wage Base Limits', url: 'https://www.ssa.gov/' },
    ],
    lastVerified: '2026-11-15',
    readTime: '5 min guide',
  },
  {
    id: 'compa-ratio-merit',
    slug: 'compa-ratio-merit-matrix-calculator',
    title: 'Compa-Ratio, Range Penetration & Merit Matrix Calculator',
    shortTitle: 'Compa-Ratio & Merit',
    category: 'Compensation',
    summary:
      'Evaluate pay competitiveness against salary band midpoints, compute range penetration, and simulate merit raise budgets across performance tiers.',
    primaryFormula: 'Compa-Ratio = (Actual Salary ÷ Band Midpoint) × 100%',
    excelFormula: '=(B2/C2)*100',
    variables: [
      { symbol: 'Actual Salary', meaning: 'Employee’s current annualized base compensation' },
      { symbol: 'Band Midpoint', meaning: 'Market target (50th percentile) for that job grade/location' },
      { symbol: 'Range Penetration', meaning: '(Actual Salary − Band Min) ÷ (Band Max − Band Min)' },
    ],
    whyItMatters:
      'Applying flat 5% raises across every employee worsens pay compression—leaving underpaid high performers below 85% compa-ratio while pushing green-circled staff past band maximums. A compa-ratio merit matrix directs scarce budget where retention risk is highest.',
    workedExampleTitle: 'Worked Example: Senior Analyst Band ($80k–$120k)',
    workedExampleSteps: [
      'Salary Band: Min = $80,000, Midpoint = $100,000, Max = $120,000.',
      'Employee Actual Salary = $90,000.',
      'Compa-Ratio = $90,000 ÷ $100,000 = 90.0% (10% below market target midpoint).',
      'Range Penetration = ($90,000 − $80,000) ÷ ($120,000 − $80,000) = 25.0%.',
    ],
    benchmarks: [
      { segment: 'Developing / New in Role', low: '80%', median: '88%', high: '93%', note: 'Targeted catch-up progression' },
      { segment: 'Fully Proficient Market Target', low: '95%', median: '100%', high: '105%', note: 'Standard market midpoint zone' },
      { segment: 'Sustained Top Performer / Red-Circled', low: '108%', median: '115%', high: '120%+', note: 'Shift extra merit into lump-sum bonus' },
    ],
    commonMistakes: [
      'Comparing remote US staff across states against a single HQ midpoint without geo-tiering.',
      'Awarding base-pay increases above 120% compa-ratio instead of lump-sum bonuses or promotions.',
    ],
    faqs: [
      {
        question: 'What is a healthy organization-wide average compa-ratio?',
        answer:
          'Most calibrated compensation programs target a company-wide weighted average compa-ratio between 97% and 103% relative to their chosen market percentile.',
      },
    ],
    officialSources: [
      { label: 'WorldatWork Compensation Principles', url: 'https://worldatwork.org/' },
    ],
    lastVerified: '2026-11-13',
    readTime: '5 min guide',
  },
  {
    id: 'cost-per-hire',
    slug: 'cost-per-hire-recruiting-funnel',
    title: 'Cost-per-Hire & Recruiting Funnel Yield Calculator',
    shortTitle: 'Cost-per-Hire & Funnel',
    category: 'Talent Acquisition',
    summary:
      'Follow the SHRM/ANSI standard Cost-per-Hire formula while tracking screen-to-offer conversion rates and offer acceptance health.',
    primaryFormula: 'Cost-per-Hire = (Internal Recruiting Costs + External Costs) ÷ Total Hires',
    excelFormula: '=(B2+C2)/D2',
    variables: [
      { symbol: 'Internal Costs', meaning: 'In-house recruiter & coordinator salaries, hiring manager interview hours, referral bonuses' },
      { symbol: 'External Costs', meaning: 'Agency fees, job boards, LinkedIn Recruiter licenses, background checks, relocation' },
      { symbol: 'Offer Acceptance Rate', meaning: '(Offers Accepted ÷ Total Formal Offers Extended) × 100%' },
    ],
    whyItMatters:
      'Low Offer Acceptance Rates (<80%) silently double your effective Cost-per-Hire by forcing recruiting teams to repeat full interview loops on every unfilled requisition.',
    workedExampleTitle: 'Worked Example: Annual Hiring Cohort (40 Hires)',
    workedExampleSteps: [
      'Internal Recruiting Costs = $96,000; External Agency + Job Board Spend = $84,000.',
      'Total Cost = $180,000 across 40 completed hires.',
      'Cost-per-Hire = $180,000 ÷ 40 = $4,500 per hire.',
    ],
    benchmarks: [
      { segment: 'High-Volume / Early Career', low: '$1,200', median: '$2,400', high: '$3,800', note: 'Direct sourcing & campus' },
      { segment: 'Mid-Level Corporate / Tech', low: '$3,500', median: '$4,700', high: '$7,500', note: 'Mixed in-house + boards' },
      { segment: 'Executive / Specialized Search', low: '$14,000', median: '$22,000', high: '$35,000+', note: 'Retained search fees included' },
    ],
    commonMistakes: [
      'Counting only agency invoices and forgetting recruiter salaries + ATS software licenses.',
      'Measuring Time-to-Hire only from final interview instead of requisition approval date (Time-to-Fill).',
    ],
    faqs: [
      {
        question: 'What is a healthy Offer Acceptance Rate (OAR)?',
        answer:
          'Top-performing Talent Acquisition teams sustain 85%–92% OAR through upfront compensation band alignment before final rounds.',
      },
    ],
    officialSources: [
      { label: 'ANSI/SHRM Cost-per-Hire Standard', url: 'https://www.shrm.org/' },
    ],
    lastVerified: '2026-11-12',
    readTime: '4 min guide',
  },
  {
    id: 'overtime-proration',
    slug: 'flsa-overtime-proration-calculator',
    title: 'FLSA Overtime & Mid-Month Salary Proration Calculator',
    shortTitle: 'Overtime & Proration',
    category: 'Statutory & Payroll',
    summary:
      'Calculate FLSA non-exempt overtime (1.5x >40 hrs/wk), California daily overtime (1.5x >8h / 2.0x >12h), and mid-month joiner/leaver salary proration.',
    primaryFormula: 'Overtime Pay = (Hourly Regular Rate × Multiplier) × Overtime Hours',
    excelFormula: '=(MonthlySalary/WorkingDays)*DaysWorked',
    variables: [
      { symbol: 'Hourly Regular Rate', meaning: 'Total non-discretionary weekly earnings divided by hours worked in the workweek' },
      { symbol: 'Statutory Multiplier', meaning: '1.5x Federal FLSA (>40h/wk) or 2.0x California double-time (>12h/day)' },
      { symbol: 'Proration Denominator', meaning: 'Calendar days in month vs. business working days per written US payroll policy' },
    ],
    whyItMatters:
      'Incorrect FLSA regular-rate calculations and inconsistent joiner proration rules are leading causes of US Department of Labor Wage & Hour back-pay assessments.',
    workedExampleTitle: 'Worked Example: Mid-Month Joiner Proration',
    workedExampleSteps: [
      'Monthly Gross Salary = $6,000; 30-day calendar month.',
      'Employee joins on the 11th (20 payable calendar days remaining).',
      'Prorated Pay = ($6,000 ÷ 30) × 20 = $4,000.',
    ],
    benchmarks: [
      { segment: 'Federal FLSA Non-Exempt', low: '1.5x >40h/wk', median: '1.5x', high: '1.5x', note: 'Include non-discretionary bonuses' },
      { segment: 'California Daily Overtime', low: '1.5x >8h/day', median: '1.5x', high: '2.0x >12h/day', note: '7th consecutive day rules apply' },
      { segment: 'Colorado COMPS Order', low: '1.5x >40h/wk', median: '1.5x', high: '1.5x >12h/day', note: 'Applies to non-exempt workers' },
    ],
    commonMistakes: [
      'Omitting shift differentials or non-discretionary bonuses from the FLSA regular rate of pay.',
      'Switching between calendar-day and working-day proration denominators mid-year.',
    ],
    faqs: [
      {
        question: 'Should calendar days or working days be used for mid-month proration?',
        answer:
          'Either is valid when disclosed consistently in your employee handbook and compliant with the FLSA salary-basis rule for exempt employees (who generally must receive full salary for any week in which they perform work, except initial/final weeks).',
      },
    ],
    officialSources: [
      { label: 'U.S. DOL Overtime Pay Fact Sheet', url: 'https://www.dol.gov/agencies/whd/overtime' },
    ],
    lastVerified: '2026-11-11',
    readTime: '4 min guide',
  },
  {
    id: 'enps-bradford',
    slug: 'enps-absenteeism-bradford-calculator',
    title: 'eNPS Engagement & Bradford Factor Absenteeism Calculator',
    shortTitle: 'eNPS & Bradford Factor',
    category: 'Retention & Analytics',
    summary:
      'Compute Employee Net Promoter Score (−100 to +100) and detect disruptive short-term absence patterns with the Bradford Factor formula.',
    primaryFormula: 'eNPS = % Promoters (9–10) − % Detractors (0–6)  |  Bradford S = S² × D',
    excelFormula: '=(((Promoters-Detractors)/TotalResponses)*100)',
    variables: [
      { symbol: 'Promoters (9–10)', meaning: 'Survey respondents rating employer recommendation 9 or 10 out of 10' },
      { symbol: 'Detractors (0–6)', meaning: 'Respondents rating 0 through 6 (Passives 7–8 are excluded from numerator)' },
      { symbol: 'Bradford (S² × D)', meaning: 'S = separate absence spells in 52 weeks; D = total days absent' },
    ],
    whyItMatters:
      'Short, frequent unplanned absences disrupt team velocity far more than a single multi-day medical recovery. Combining eNPS with Bradford scoring separates systemic morale erosion from localized operational strain.',
    workedExampleTitle: 'Worked Example: 200-Employee Pulse Survey',
    workedExampleSteps: [
      '90 Promoters (45%), 70 Passives (35%), 40 Detractors (20%) out of 200 responses.',
      'eNPS = 45% − 20% = +25 (Healthy benchmark zone).',
      'Compare Bradford scores: 1 spell × 10 days = 1²×10 = 10 pts vs. 5 spells × 2 days = 5²×10 = 250 pts.',
    ],
    benchmarks: [
      { segment: 'Employee Net Promoter Score', low: '< 0 (Needs action)', median: '+10 to +30', high: '+40 to +65', note: 'Tracked quarterly by dept' },
      { segment: 'Bradford Factor Score (52-wk)', low: '< 50 (Normal)', median: '51–124 (Review)', high: '200+ (Formal support)', note: 'Never auto-penalize disability/FMLA' },
    ],
    commonMistakes: [
      'Applying absence scoring mechanically to FMLA, ADA accommodations, or state-protected paid sick leave.',
      'Surveying employees without closing the loop on top detractor themes within 30 days.',
    ],
    faqs: [
      {
        question: 'Is eNPS enough to predict turnover?',
        answer:
          'eNPS is a strong leading indicator when segmented by tenure band and manager span, especially when paired with 90-day new-hire retention and compa-ratio bands.',
      },
    ],
    officialSources: [
      { label: 'U.S. DOL FMLA Protection Guidance', url: 'https://www.dol.gov/agencies/whd/fmla' },
      { label: 'SHRM Absence & Attendance Standards', url: 'https://www.shrm.org/' },
    ],
    lastVerified: '2026-11-10',
    readTime: '4 min guide',
  },
  {
    id: 'local-csv-audit',
    slug: 'browser-csv-roster-pay-equity-audit',
    title: 'Zero-Upload CSV Roster Attrition & Pay-Equity Analyzer',
    shortTitle: 'CSV Pay Equity Audit',
    category: 'Privacy & Roster',
    summary:
      'Analyze an employee roster CSV for headcount, attrition rate, compa-ratio, and gender pay gap 100% locally inside your browser with zero server upload.',
    primaryFormula: 'Pay Gap (%) = ((Median Male Pay − Median Female Pay) ÷ Median Male Pay) × 100',
    excelFormula: '=MEDIAN(IF(Gender="M",Salary))',
    variables: [
      { symbol: 'Browser Sandbox', meaning: 'All CSV parsing runs locally via JavaScript FileReader—zero PII leaves your device' },
      { symbol: 'Median Pay Gap', meaning: 'Preferred over mean because executive outliers skew averages' },
      { symbol: 'Status Flag', meaning: 'Active vs. Exited rows automatically compute department attrition %' },
    ],
    whyItMatters:
      'With strict US state pay transparency laws (CA, NY, CO, WA, IL, MA, NJ) and California CCPA/CPRA employee privacy rights, HR teams should never upload raw SSNs or salary rosters to unvetted cloud apps. Browser-local processing gives instant audit visibility with zero server exposure.',
    workedExampleTitle: 'Expected CSV Columns (Or Load Sample Roster)',
    workedExampleSteps: [
      'Columns: Department, Gender (M/F/Other), Salary, BandMidpoint, Status (Active/Exited).',
      'Drop your file or click "Load Sample 24-Row Roster" to inspect department breakdown immediately.',
      'Download the aggregated summary CSV (without PII) for leadership decks.',
    ],
    benchmarks: [
      { segment: 'Unadjusted Median Pay Gap', low: '< 3% (Balanced)', median: '5%–10%', high: '> 14% (Audit required)', note: 'Segment by job level first' },
      { segment: 'Compa-Ratio Equity Spread', low: '< 2 pts diff', median: '2–4 pts diff', high: '> 5 pts diff', note: 'Controlled for grade & state' },
    ],
    commonMistakes: [
      'Reporting only an unadjusted company-wide pay gap without controlling for job grade and engineering/sales mix.',
      'Uploading unredacted employee names and SSNs to external web spreadsheets.',
    ],
    faqs: [
      {
        question: 'Does PeopleOfficer store or transmit my uploaded CSV?',
        answer:
          'Never. File parsing happens strictly inside your browser memory using standard JavaScript. Refreshing or closing the tab clears all loaded rows immediately.',
      },
    ],
    officialSources: [
      { label: 'EEOC Equal Pay Act Overview', url: 'https://www.eeoc.gov/statutes/equal-pay-act-1963' },
      { label: 'CA Civil Rights Dept. Pay Data Reporting', url: 'https://calcivilrights.ca.gov/paydatareporting/' },
    ],
    lastVerified: '2026-11-15',
    readTime: '5 min guide',
  },
  {
    id: 'contractor-vs-fte',
    slug: 'us-1099-contractor-vs-w2-fte-cost',
    title: '1099 Contractor vs. W-2 Employee Cost & ABC Test Checker',
    shortTitle: '1099 vs. W-2 FTE',
    category: 'Statutory & Payroll',
    summary:
      'Compare true annual cost of hiring a W-2 employee (with FICA/FUTA/SUTA & benefits) against a 1099 independent contractor, plus assess IRS / ABC Test misclassification risk.',
    primaryFormula: 'W-2 True Hourly Cost = (Base + Employer Burden + Benefits) ÷ Productive Annual Hours',
    excelFormula: '=(B2*(1+C2)+D2)/E2',
    variables: [
      { symbol: '1099 Hourly Rate', meaning: 'All-in invoice rate billed by independent contractor or staffing vendor' },
      { symbol: 'Productive Annual Hours', meaning: 'Working hours after deducting PTO & recognized US holidays (~1,900 hrs)' },
      { symbol: 'ABC Test / IRS Risk Score', meaning: 'Evaluates behavioral control, schedule exclusivity, core business work, and tools' },
    ],
    whyItMatters:
      'A 1099 contractor billing 30% above base salary often costs the same—or less—than a W-2 employee once FICA, SUTA, workers’ comp, health benefits, and paid time off are included. Misclassifying core full-time workers as 1099 triggers severe IRS, DOL, and state ABC Test (CA AB5, MA, NJ) back-tax penalties.',
    workedExampleTitle: 'Worked Example: US Senior Engineer ($120k W-2 vs. $85/hr 1099)',
    workedExampleSteps: [
      'W-2 Gross Salary = $120,000 + 22.8% US employer load ($27,360) = $147,360 total annual cost.',
      'Assuming 1,912 productive hours/yr (after 10 PTO + 11 holidays), W-2 Effective Hourly Cost = $77.07/hr.',
      '1099 Contractor @ $85/hr × 1,912 hrs = $162,520/yr (+$15,160 flexibility premium, assuming lawful 1099 status).',
    ],
    benchmarks: [
      { segment: '1099 Rate Markup Norm', low: '+15%', median: '+25%–35%', high: '+50%', note: 'Offsets self-employment tax & zero benefits' },
      { segment: 'Misclassification Red Flags', low: '0–1 flags', median: '2 flags', high: '3+ flags', note: 'Fixed hours + single client + company laptop' },
    ],
    commonMistakes: [
      'Dividing W-2 cost by 2,080 hours instead of ~1,840–1,920 net working hours after PTO and holidays.',
      'Assuming a signed 1099 agreement overrides IRS Common Law or state ABC tests (CA, MA, NJ).',
    ],
    faqs: [
      {
        question: 'When should a company convert a 1099 contractor to a W-2 employee?',
        answer:
          'Convert when the role becomes core ongoing work, follows manager-set daily hours, uses company equipment, or sits in strict ABC-test states like California, Massachusetts, or New Jersey.',
      },
    ],
    officialSources: [
      { label: 'IRS Independent Contractor vs. Employee Guide', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-self-employed-or-employee' },
      { label: 'U.S. DOL Independent Contractor Rule', url: 'https://www.dol.gov/agencies/whd/flsa/misclassification' },
    ],
    lastVerified: '2026-11-15',
    readTime: '6 min guide',
  },
  {
    id: 'pto-accrual-fte',
    slug: 'pto-accrual-leave-encashment-fte',
    title: 'PTO Leave Accrual, Encashment Liability & FTE Calculator',
    shortTitle: 'PTO Accrual & FTE',
    category: 'Statutory & Payroll',
    summary:
      'Calculate per-paycheck PTO accrual rates, end-of-service leave encashment payouts, and convert part-time/shift hours into Full-Time Equivalents (FTE).',
    primaryFormula: 'PTO per Period = Annual Days ÷ Pay Periods  |  FTE = Total Part-Time Hrs ÷ Standard Full-Time Hrs',
    excelFormula: '=(AnnualPTO/PayPeriods)*PeriodsWorked',
    variables: [
      { symbol: 'Annual Leave Allowance', meaning: 'Contractual or statutory paid vacation days per year (e.g., 20–28 days)' },
      { symbol: 'Unused Leave Balance', meaning: 'Accrued unutilized leave days eligible for cash payout at separation' },
      { symbol: 'Standard Weekly Hours', meaning: 'Standard US full-time workweek of 40 hours/week (FLSA & ACA 30h+ full-time threshold)' },
    ],
    whyItMatters:
      'Finance and People Ops teams must accrue unused vacation balances on the balance sheet as a liability—especially in states like California, Colorado, Massachusetts, and Illinois where earned PTO cannot be forfeited and must be paid out on final paychecks.',
    workedExampleTitle: 'Worked Example: Bi-Weekly Accrual & Shift Team FTE',
    workedExampleSteps: [
      'Annual PTO = 20 days (160 hours) across 26 bi-weekly pay periods = 6.15 hours accrued per paycheck.',
      'After 15 pay periods with 4 days taken, remaining accrued balance = 7.54 days.',
      'Workforce capacity: 12 full-time + 6 part-time staff working 24 hrs/wk on a 40h workweek = 12 + (144 ÷ 40) = 15.60 FTE.',
    ],
    benchmarks: [
      { segment: 'US Paid Sick Leave Mandates', low: '0 days (TX/FL)', median: '5 days (CA/IL/MA/NJ)', high: '7 days (NY)', note: 'Plus city/county ordinances' },
      { segment: 'Corporate Vacation PTO Policy', low: '10 days/yr', median: '15–20 days/yr', high: '25+ / Flexible', note: 'Use-it-or-lose-it banned in CA/CO' },
    ],
    commonMistakes: [
      'Applying "use-it-or-lose-it" vacation forfeiture policies in California, Colorado, or Montana.',
      'Counting part-time staff as 1.0 headcount in productivity/revenue-per-FTE metrics.',
    ],
    faqs: [
      {
        question: 'Is unused vacation/PTO required to be paid out at termination in the US?',
        answer:
          'It depends on the state. States including California, Colorado, Massachusetts, and Illinois generally mandate payout of accrued unused vacation; other states follow the written employer policy.',
      },
    ],
    officialSources: [
      { label: 'U.S. DOL Vacation Leave Overview', url: 'https://www.dol.gov/general/topic/workhours/vacation_leave' },
      { label: 'CA DIR Vacation FAQ', url: 'https://www.dir.ca.gov/dlse/faq_vacation.htm' },
    ],
    lastVerified: '2026-11-15',
    readTime: '5 min guide',
  },
  {
    id: 'pay-compression-bands',
    slug: 'salary-band-spread-pay-compression-calculator',
    title: 'Salary Band Architect & Pay Compression Risk Checker',
    shortTitle: 'Pay Compression & Bands',
    category: 'Compensation',
    summary:
      'Design clean salary grades (Min, Mid, Max, Range Spread %) and test whether incoming offers create pay compression against tenured team members or supervisors.',
    primaryFormula: 'Range Spread = ((Max − Min) ÷ Min) × 100%  |  Compression Ratio = New Hire Pay ÷ Tenured Peer Pay',
    excelFormula: '=((Max-Min)/Min)*100',
    variables: [
      { symbol: 'Band Midpoint', meaning: 'Market 50th percentile anchor for the job family and location tier' },
      { symbol: 'Range Spread %', meaning: 'Width from Band Minimum to Band Maximum (typically 30% entry, 40–50% mid, 60%+ exec)' },
      { symbol: 'Compression Ratio', meaning: 'Ratio ≥ 95% signals severe internal pay compression and high attrition risk' },
    ],
    whyItMatters:
      'When hot-market hiring forces offers near 105% of band midpoint while existing performers remain at 88%–92%, internal pay compression triggers quiet resignations and fails US state pay transparency and Equal Pay Act audits.',
    workedExampleTitle: 'Worked Example: ±20% Band Construction & Compression Audit',
    workedExampleSteps: [
      'Midpoint = $100,000 with ±20% spread design: Min = $83,333, Max = $116,667 (40.0% range spread).',
      'New hire offered $98,000 while a 3-year senior peer earns $101,000.',
      'Compression Ratio = $98,000 ÷ $101,000 = 97.0% (Critical Compression Flag — adjust peer equity before offer sign-off).',
    ],
    benchmarks: [
      { segment: 'Support / Early Career Grades', low: '25%', median: '30%', high: '35%', note: 'Faster promotion cadence' },
      { segment: 'Professional / Senior IC Grades', low: '35%', median: '40%–45%', high: '50%', note: 'Standard corporate width' },
      { segment: 'Director / Executive Grades', low: '50%', median: '60%', high: '75%', note: 'Wide mastery progression' },
    ],
    commonMistakes: [
      'Building overlapping bands with <10% midpoint progression between adjacent levels, making promotions feel unrewarding.',
      'Closing high-offer external hires without budgeting an equity adjustment pool for tenured peers.',
    ],
    faqs: [
      {
        question: 'What Pay Compression Ratio should trigger a compensation review?',
        answer:
          'Any peer compression ratio above 92%–95% (or a direct report earning within 10% of their supervisor’s base salary) warrants a targeted market adjustment review.',
      },
    ],
    officialSources: [
      { label: 'WorldatWork Salary Structure Design', url: 'https://worldatwork.org/' },
    ],
    lastVerified: '2026-11-15',
    readTime: '5 min guide',
  },
  {
    id: 'hr-roi-ratio',
    slug: 'hr-staffing-ratio-human-capital-roi',
    title: 'HR-to-Employee Ratio, Revenue-per-FTE & Training ROI Calculator',
    shortTitle: 'HR ROI & Staffing Ratio',
    category: 'Retention & Analytics',
    summary:
      'Benchmark HR department headcount against company size, compute Revenue & Profit per FTE, and calculate Training ROI using the Phillips/Kirkpatrick formula.',
    primaryFormula: 'HR Ratio = (HR FTE ÷ Total Employees) × 100  |  Training ROI = ((Net Benefit − Cost) ÷ Cost) × 100',
    excelFormula: '=((Benefit-TrainingCost)/TrainingCost)*100',
    variables: [
      { symbol: 'HR-to-Employee Ratio', meaning: 'Number of HR staff per 100 employees (typical corporate norm: 1.0–1.5 per 100)' },
      { symbol: 'Human Capital ROI', meaning: '(Revenue − (Operating Expense − Total Labor Cost)) ÷ Total Labor Cost' },
      { symbol: 'Training ROI %', meaning: 'Net monetary productivity/retention gain minus program cost, divided by cost' },
    ],
    whyItMatters:
      'CFOs and CHROs evaluate People Operations efficiency using Revenue-per-FTE and HR Expense Factor rather than headcount alone. Measuring HR-to-Employee ratio prevents HR team burnout during hyper-growth while justifying HRIS automation investments.',
    workedExampleTitle: 'Worked Example: 450-Person Company HR Staffing & L&D ROI',
    workedExampleSteps: [
      '6 HR FTE supporting 450 total employees = 1.33 HR staff per 100 employees (1 : 75 ratio — healthy mid-market benchmark).',
      'Company Revenue = $90M ÷ 450 FTE = $200,000 Revenue per Employee.',
      'Manager coaching program cost = $35,000; measured retention & output gain = $98,000 → Training ROI = +180.0%.',
    ],
    benchmarks: [
      { segment: 'Small Org (< 250 employees)', low: '1.5 / 100', median: '1.8 / 100', high: '2.5 / 100', note: '1 HR per 40–65 staff' },
      { segment: 'Mid-Market (250–2,500 employees)', low: '1.0 / 100', median: '1.3 / 100', high: '1.6 / 100', note: '1 HR per 65–100 staff' },
      { segment: 'Enterprise (2,500+ employees)', low: '0.7 / 100', median: '1.0 / 100', high: '1.2 / 100', note: 'Shared services + HRIS scale' },
    ],
    commonMistakes: [
      'Excluding Recruiting Coordinators and Payroll Specialists inconsistently when comparing HR ratios across companies.',
      'Measuring L&D success solely by course completion rates instead of business output or 6-month retention.',
    ],
    faqs: [
      {
        question: 'What is a standard HR-to-Employee ratio for a 200-person company?',
        answer:
          'A 200-employee US organization typically operates smoothly with 2.5 to 3.5 dedicated HR/People Ops FTEs (roughly 1 HR professional per 60–80 employees), depending on recruiting volume and multi-state payroll complexity.',
      },
    ],
    officialSources: [
      { label: 'SHRM HR Staffing & Operations Benchmarks', url: 'https://www.shrm.org/' },
      { label: 'ISO 30414 Workforce Productivity Metrics', url: 'https://www.iso.org/standard/69338.html' },
    ],
    lastVerified: '2026-11-15',
    readTime: '5 min guide',
  },
  {
    id: 'notice-buyout',
    slug: 'us-notice-pilon-warn-pay-calculator',
    title: 'US Notice Period, PILON & WARN Notice Pay Calculator',
    shortTitle: 'PILON & WARN Notice',
    category: 'Statutory & Payroll',
    summary:
      'Calculate Pay in Lieu of Notice (PILON), executive contract notice payouts, or Federal/State WARN Act notice pay shortfall across 60-day and 90-day windows.',
    primaryFormula: 'Notice Pay = (Monthly Base ÷ Month Basis) × MAX(0, Required Days − Provided Days − Leave Offset)',
    excelFormula: '=ROUND((MonthlyPay/30)*MAX(0,NoticeDays-ServedDays-LeaveOffset),0)',
    variables: [
      { symbol: 'Monthly Pay Basis', meaning: 'Base salary in USD (regular rate per written offer, exec agreement, or WARN obligation)' },
      { symbol: 'Shortfall Days', meaning: 'Required notice window (e.g., 14d courtesy, 60d Fed WARN, 90d NY/NJ WARN) minus days provided' },
      { symbol: 'Optional Offset', meaning: 'Contractually eligible days already compensated or worked during transition' },
    ],
    whyItMatters:
      'Under US at-will employment, employees rarely owe buyout fees—instead, employers budget Pay in Lieu of Notice (PILON) for executive transitions or immediate releases during restructuring where Federal WARN (60 days) or NY/NJ Mini-WARN (90 days) applies.',
    workedExampleTitle: 'Worked Example: 60-Day WARN Shortfall Payout',
    workedExampleSteps: [
      'WARN Notice Requirement = 60 days; company provides 14 calendar days advance notice.',
      'Net Unserved Notice Pay = 60 − 14 = 46 calendar days.',
      'On Monthly Base of $9,000 (30-day divisor): PILON = ($9,000 ÷ 30) × 46 = $13,800.',
    ],
    benchmarks: [
      { segment: 'At-Will Courtesy Notice', low: '0 days', median: '14 days', high: '30 days', note: 'Voluntary US workplace norm' },
      { segment: 'Federal / CA / IL WARN', low: '60 days', median: '60 days', high: '60 days', note: 'Qualifying layoffs & closures' },
      { segment: 'NY / NJ Mini-WARN', low: '90 days', median: '90 days', high: '90 days', note: 'Stricter state advance notice' },
    ],
    commonMistakes: [
      'Assuming at-will language overrides Federal or state WARN 60-to-90-day layoff notice requirements.',
      'Withholding earned regular wages from a departing employee who leaves without giving two weeks’ notice.',
    ],
    faqs: [
      {
        question: 'Can a US employer deduct money if an employee quits without two weeks’ notice?',
        answer:
          'Generally no. Under FLSA and state wage laws, all hours actually worked must be paid on the final paycheck regardless of notice provided.',
      },
    ],
    officialSources: [
      { label: 'U.S. DOL WARN Act Compliance Guide', url: 'https://www.dol.gov/agencies/eta/layoffs/warn' },
      { label: 'U.S. DOL Last Paycheck Rules', url: 'https://www.dol.gov/general/topic/wages/lastpaycheck' },
    ],
    lastVerified: '2026-11-16',
    readTime: '4 min guide',
  },
  {
    id: 'ta-funnel-qoh',
    slug: 'recruiting-funnel-time-to-fill-quality-of-hire',
    title: 'Recruiting Funnel Yield, Time-to-Fill & Quality-of-Hire Calculator',
    shortTitle: 'TA Funnel & Quality of Hire',
    category: 'Talent Acquisition',
    summary:
      'Analyze stage-by-stage pass-through conversion rates, Offer Acceptance Rate (OAR), Time-to-Fill vs. Time-to-Hire latency, and composite Quality of Hire score.',
    primaryFormula: 'OAR = (Accepted ÷ Offers) × 100  |  QoH = (1st-Yr Retention + Manager Sat + Ramp %) ÷ 3',
    excelFormula: '=AVERAGE(Retention_Pct, Manager_Sat_Pct, Ramp_Attainment_Pct)',
    variables: [
      { symbol: 'Time-to-Fill (TTF)', meaning: 'Calendar days from requisition approval until candidate signs final offer' },
      { symbol: 'Offer Acceptance Rate', meaning: 'Share of formal written offers accepted rather than declined or ghosted' },
      { symbol: 'Quality of Hire (QoH)', meaning: '0–100 index combining 12-month retention, manager satisfaction, and 90-day ramp' },
    ],
    whyItMatters:
      'Filling requisitions fast at the expense of 90-day ramp or 1st-year retention destroys net capacity. Tracking recruiting funnel bottlenecks alongside Quality of Hire tells Talent Acquisition leaders which interview stage needs calibration and whether sourcing channels actually deliver sticky talent.',
    workedExampleTitle: 'Worked Example: Mid-Market SaaS Hiring Cohort',
    workedExampleSteps: [
      '180 Applicants → 42 Recruiter Screens (23.3% pass) → 14 Final Interviews (33.3% pass) → 5 Offers → 4 Joined.',
      'Offer Acceptance Rate (OAR) = (4 ÷ 5) × 100 = 80.0% (45 applicants reviewed per joiner).',
      'With 88% 1st-yr retention, 85% manager satisfaction, and 82% 90-day ramp: Quality of Hire = 85.0 / 100.',
    ],
    benchmarks: [
      { segment: 'Offer Acceptance Rate (OAR)', low: '75%', median: '84%', high: '92%', note: 'Below 75% signals offer band lag' },
      { segment: 'Time-to-Fill (Tech / Salaried)', low: '28 days', median: '44 days', high: '65+ days', note: 'From req approval to accept' },
      { segment: 'Quality of Hire Index', low: '70 / 100', median: '82 / 100', high: '90+ / 100', note: '12-month post-hire cohort norm' },
    ],
    commonMistakes: [
      'Conflating Time-to-Hire (application to accept) with Time-to-Fill (requisition open to accept), hiding long sourcing delays.',
      'Tracking Offer Acceptance Rate without capturing decline reasons (base pay vs. counter-offer vs. hybrid policy).',
    ],
    faqs: [
      {
        question: 'What is a healthy Applicants-to-Hire ratio?',
        answer:
          'For corporate salaried roles, 30 to 60 applicants per hire is typical; high-volume remote postings often reach 120+ applicants per hire, making structured screening rubrics critical.',
      },
    ],
    officialSources: [
      { label: 'SHRM Talent Acquisition Benchmarking Report', url: 'https://www.shrm.org/' },
      { label: 'ISO 30414 Recruitment & Mobility Standards', url: 'https://www.iso.org/standard/69338.html' },
    ],
    lastVerified: '2026-11-16',
    readTime: '5 min guide',
  },
  {
    id: 'hcroi-absenteeism',
    slug: 'human-capital-roi-absenteeism-internal-mobility',
    title: 'Human Capital ROI (HCROI), Absenteeism & Internal Mobility Calculator',
    shortTitle: 'HCROI & Absenteeism',
    category: 'Retention & Analytics',
    summary:
      'Compute CFO-grade Human Capital ROI, Human Capital Value Added (HCVA) per FTE, workforce absenteeism rate, and internal promotion/mobility fill share.',
    primaryFormula: 'HCROI = (Revenue − Non-Wage OpEx) ÷ Total Employment Cost  |  Absenteeism = (Absent Days ÷ Scheduled Days) × 100',
    excelFormula: '=(Revenue - NonWage_OpEx) / Total_Employment_Cost',
    variables: [
      { symbol: 'HCROI Multiplier', meaning: 'Pre-tax revenue return generated per $1 spent on wages, benefits, and payroll taxes' },
      { symbol: 'Absenteeism Rate (%)', meaning: 'Percentage of scheduled workdays lost to unplanned sick or casual absences' },
      { symbol: 'Internal Mobility (%)', meaning: 'Share of open requisitions filled via internal transfers or promotions' },
    ],
    whyItMatters:
      'Revenue per employee misses operating margin, whereas Human Capital ROI (HCROI) connects people spend directly to company P&L productivity. Pairing HCROI with Absenteeism and Internal Mobility gives CFOs and CHROs an executive scorecard for workforce efficiency and burnout risk.',
    workedExampleTitle: 'Worked Example: 250-FTE Operating Scorecard',
    workedExampleSteps: [
      'Annual Revenue = $45.0M; Non-Wage Operating Expenses = $18.0M; Total Employment Cost = $15.0M.',
      'HCROI = ($45.0M − $18.0M) ÷ $15.0M = 1.80x ($1.80 generated per $1 invested in talent).',
      '145 unplanned absent days across 5,500 scheduled workdays (250 FTE × 22d) = 2.64% monthly absenteeism.',
    ],
    benchmarks: [
      { segment: 'Human Capital ROI (HCROI)', low: '1.15x', median: '1.55x', high: '2.20x+', note: '< 1.0x indicates payroll burn deficit' },
      { segment: 'Monthly Absenteeism Rate', low: '1.2%', median: '2.4%', high: '4.5%+', note: 'Higher in shift/frontline ops' },
      { segment: 'Internal Mobility Fill Rate', low: '15%', median: '28%', high: '40%+', note: 'Reduces external CPH & ramp time' },
    ],
    commonMistakes: [
      'Including employee salaries inside Non-Wage Operating Expenses, which double-counts labor cost in the HCROI numerator.',
      'Counting pre-approved annual PTO or statutory public holidays inside unplanned Absenteeism denominators.',
    ],
    faqs: [
      {
        question: 'What is the difference between HCROI and Revenue per Employee?',
        answer:
          'Revenue per Employee divides top-line revenue by headcount only, ignoring cost of goods sold and payroll inflation. HCROI isolates the actual dollar return produced for every dollar invested in total compensation and statutory burden.',
      },
    ],
    officialSources: [
      { label: 'ISO 30414 Workforce Productivity & Costs', url: 'https://www.iso.org/standard/69338.html' },
      { label: 'BLS Productivity & Absence Statistics', url: 'https://www.bls.gov/' },
    ],
    lastVerified: '2026-11-16',
    readTime: '5 min guide',
  },
  {
    id: 'full-final-settlement',
    slug: 'us-final-paycheck-exit-settlement-calculator',
    title: 'Final Paycheck & Exit Settlement Builder (By US State)',
    shortTitle: 'Final Paycheck Builder',
    category: 'Statutory & Payroll',
    summary:
      'Generate a clean, print-ready US final paycheck and offboarding settlement combining prorated final wages, accrued PTO payout, severance/WARN pay, and authorized deductions.',
    primaryFormula: 'Net Final Pay = Prorated Wages + PTO Payout + Severance/WARN + Bonus − Authorized Deductions',
    excelFormula: '=ROUND(ProratedSalary + PTOPayout + Severance + Bonus - Deductions, 0)',
    variables: [
      { symbol: 'Prorated Final Wages', meaning: 'Earned W-2 salary or hourly wages through Last Working Day' },
      { symbol: 'Accrued PTO Payout', meaning: 'Unused vacation balance (mandatory payout in CA, CO, MA, IL; policy-based elsewhere)' },
      { symbol: 'Severance / WARN Pay', meaning: 'Optional contractual severance (1–2 wks/yr) or mandatory NJ Mini-WARN payout' },
    ],
    whyItMatters:
      'Late final paychecks carry steep state statutory waiting-time penalties—including up to 30 days of wages in California and treble damages in Massachusetts. Consolidating prorated wages, PTO, and severance into one auditable sheet protects HR and Payroll from compliance errors.',
    workedExampleTitle: 'Worked Example: California Involuntary Separation',
    workedExampleSteps: [
      'Monthly Gross $9,000 (18 of 30 final days worked = $5,400 prorated earned wages) + 10 accrued PTO days ($3,000).',
      'Optional contractual severance or NJ Mini-WARN pay calculated from full years of service.',
      'Ready for Finance approval & immediate same-day check/ACH release per California Labor Code §201.',
    ],
    benchmarks: [
      { segment: 'CA / CO / MA (Involuntary)', low: 'Same day', median: 'Immediate', high: 'Same day', note: 'Strict penalties for late wages' },
      { segment: 'Texas (Involuntary)', low: '6 cal. days', median: '6 cal. days max', high: '6 cal. days', note: 'Texas Payday Law requirement' },
      { segment: 'NY / WA / IL / NJ / FL', low: 'Next cycle', median: 'Next regular payday', high: 'Next cycle', note: 'Standard scheduled payroll' },
    ],
    commonMistakes: [
      'Missing same-day final paycheck delivery deadlines in California, Colorado, or Massachusetts.',
      'Making unauthorized equipment deductions that reduce final non-exempt pay below minimum wage.',
    ],
    faqs: [
      {
        question: 'Can a final paycheck be held until a departing employee returns a laptop?',
        answer:
          'No. Federal FLSA and state wage laws prohibit withholding final earned wages past statutory deadlines as leverage for unreturned company equipment.',
      },
    ],
    officialSources: [
      { label: 'U.S. DOL Final Paycheck Rules', url: 'https://www.dol.gov/general/topic/wages/lastpaycheck' },
      { label: 'CA DIR Final Paycheck Deadline FAQ', url: 'https://www.dir.ca.gov/dlse/faq_paydays.htm' },
      { label: 'Texas Workforce Commission Payday Law', url: 'https://www.twc.texas.gov/programs/wage-and-hour/texas-payday-law' },
    ],
    lastVerified: '2026-11-16',
    readTime: '6 min guide',
  },
];
