import { HRToolDef } from '../types/hr';

export const HR_TOOLS: HRToolDef[] = [
  {
    id: 'attrition-turnover',
    slug: 'attrition-turnover-rate',
    title: 'Attrition & Cost-of-Turnover Calculator',
    shortTitle: 'Attrition & Turnover',
    category: 'Retention & Analytics',
    summary:
      'Calculate monthly, quarterly, and annualized US employee turnover, regrettable attrition, and full replacement cost in USD with Excel/SQL formulas and benchmarks.',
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
        question: 'What is the exact difference between employee attrition and employee turnover?',
        answer:
          'Turnover measures all W-2 departures from an organization during a set period—whether the role is backfilled or eliminated—divided by average headcount. Attrition typically focuses on natural exits (resignations, retirements) or unreplaced seats where total headcount shrinks organically.',
      },
      {
        question: 'Why should I divide separations by average headcount instead of ending headcount?',
        answer:
          'Using ending headcount skews your metric whenever team size changes. During rapid hiring, a larger ending denominator artificially lowers your turnover rate; during a restructuring or hiring freeze, a smaller ending denominator exaggerates it. Average headcount balances both extremes.',
      },
      {
        question: 'How much does it realistically cost to replace a US employee in 2026?',
        answer:
          'Empirical US benchmarks place replacement cost at 30%–50% of annual base pay for frontline hourly roles, 75%–125% for mid-level professional staff, and 150%–200%+ for senior technical, specialized sales, or executive leadership positions once recruiting, onboarding, vacancy drag, and ramp time are included.',
      },
      {
        question: 'How do you calculate annualized turnover from a single month or quarter?',
        answer:
          'For a monthly window, multiply the monthly turnover percentage by 12 (or use rolling 12-month exits divided by average headcount across the 12 months). For a quarterly window, multiply the quarterly rate by 4. Always display the raw exit count alongside annualized percentages to avoid small-sample panic.',
      },
      {
        question: 'Should interns, seasonal hires, and 1099 contractors be included in turnover calculations?',
        answer:
          'No. Exclude fixed-term internship completions, seasonal contract roll-offs, temp agency workers, and 1099 independent contractors from core W-2 turnover so planned project endings do not distort permanent workforce retention trends.',
      },
      {
        question: 'What defines regrettable vs. non-regrettable attrition in HR reporting?',
        answer:
          'Regrettable attrition counts voluntary resignations by employees the organization wanted to retain—typically solid-to-high performers or staff holding critical institutional skills. Non-regrettable attrition includes involuntary terminations for cause, planned restructuring, and mutually positive exits.',
      },
      {
        question: 'Do internal transfers or promotions count as turnover separations?',
        answer:
          'No at the company level. An employee moving from Marketing to Product remains on payroll and must never be coded as an external separation in company-wide turnover. You may track internal mobility separately as department-level churn, but label it distinctly from external attrition.',
      },
      {
        question: 'How should CFOs and HR reconcile direct cash turnover cost vs. lost productivity?',
        answer:
          'Split the cost-of-turnover model into two columns: Direct Cash Cost (agency fees, job ads, sign-on bonuses, background checks, overtime coverage, and accrued PTO payouts) and Modeled Productivity Loss (vacancy gap and 60–180 day new-hire ramp shortfall). Separating them prevents pushback on “soft” estimates.',
      },
      {
        question: 'What Excel or Google Sheets formula computes rolling 12-month turnover accurately?',
        answer:
          'Put total trailing 12-month W-2 exits in cell C2 and your 12 monthly headcount snapshots in A2:A13, then use =(C2/AVERAGE(A2:A13))*100. That eliminates both seasonal spikes and distorted start/end growth jumps.',
      },
      {
        question: 'How do US state final paycheck laws affect separation cost calculations?',
        answer:
          'States such as California, Colorado, Massachusetts, and Illinois treat accrued vacation/PTO as earned wages that must be paid out upon separation—often on the same day for involuntary terminations in CA/CO/MA. Missing statutory payout deadlines triggers waiting-time penalties that belong in separation cost reserves.',
      },
      {
        question: 'What is considered a healthy voluntary turnover rate across US industries?',
        answer:
          'Benchmarks vary widely by sector: Enterprise SaaS and financial services typically average 10%–14% voluntary annualized turnover, healthcare and manufacturing sit higher depending on shift competition, and retail/hospitality frequently exceed 30%. Ultra-low rates below 4%–5% can indicate stagnation rather than strong performance.',
      },
      {
        question: 'How do you identify early-tenure attrition problems quickly?',
        answer:
          'Track the share of total voluntary exits occurring within 90 days and within 12 months of hire date. If more than 25%–30% of departures occur in Year 1, prioritize job-preview accuracy, recruiting scorecards, Day-1 readiness, and structured manager check-ins before adjusting broader compensation bands.',
      },
    ],
    officialSources: [
      { label: 'SHRM People Analytics Standards', url: 'https://www.shrm.org/' },
      { label: 'BLS JOLTS US Labor Turnover Data', url: 'https://www.bls.gov/jlt/' },
      { label: 'ISO 30414 Human Capital Reporting Framework', url: 'https://www.iso.org/standard/69338.html' },
    ],
    lastVerified: '2026-12-26',
    readTime: '14 min guide',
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
      {
        question: 'What is the difference between Federal WARN (60 days) and NY/NJ Mini-WARN (90 days)?',
        answer:
          'Federal WARN requires 60 calendar days of advance notice for qualifying layoffs by employers with 100+ FTEs. New York and New Jersey require 90 days of advance notice with lower headcount triggers, and NJ additionally mandates 1 week of severance per year of service.',
      },
      {
        question: 'Can an employer condition accrued vacation/PTO payout on signing a severance agreement?',
        answer:
          'No. Earned final wages and mandatory vacation payouts (such as in CA, CO, MA, and IL) must be released unconditionally on statutory final-paycheck deadlines regardless of whether the employee signs a release.',
      },
      {
        question: 'How is severance pay taxed on a US W-2 paycheck?',
        answer:
          'Severance is supplemental W-2 wage income subject to employer/employee FICA (7.65%), state income tax, and a flat 22% federal supplemental withholding rate up to $1 million (37% above $1 million).',
      },
      {
        question: 'What is a standard US market severance formula for non-executive employees?',
        answer:
          'Most US employers offer 1 to 2 weeks of base pay per full year of service—often paired with a 4-to-8 week minimum floor for shorter-tenured staff plus 1 to 3 months of employer-paid COBRA continuation.',
      },
      {
        question: 'Do remote employees count toward WARN Act worksite headcount thresholds?',
        answer:
          'Yes. Under federal WARN regulations, remote employees are generally assigned to the physical hub they report to or from which their work is assigned—meaning dispersed layoffs can still aggregate into a covered WARN event.',
      },
      {
        question: 'Can employers avoid WARN by staggering layoffs 30 days apart?',
        answer:
          'No. Federal WARN aggregates employment losses occurring within a rolling 90-day period at the same site unless the employer proves each wave stemmed from separate, distinct business causes.',
      },
      {
        question: 'Should severance be paid as a lump sum or salary continuation?',
        answer:
          'Lump-sum payments provide clean administrative closure and predictable payroll cutoffs. Salary continuation spreads cash burn across pay cycles but can complicate state unemployment filing dates and ongoing benefit administration.',
      },
      {
        question: 'Does severance pay count toward 401(k) contributions?',
        answer:
          'Generally no. Under most IRS-qualified 401(k) plan documents, post-termination severance payments are excluded from eligible deferral compensation, though final accrued regular wages and vacation paid within 2.5 months may qualify.',
      },
    ],
    officialSources: [
      { label: 'U.S. DOL WARN Act Guide', url: 'https://www.dol.gov/agencies/eta/layoffs/warn' },
      { label: 'NJ Dept. of Labor Mini-WARN Rules', url: 'https://www.nj.gov/labor/' },
      { label: 'EEOC OWBPA Severance Guidance', url: 'https://www.eeoc.gov/' },
    ],
    lastVerified: '2026-12-26',
    readTime: '13 min guide',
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
      {
        question: 'What is the average total employer payroll burden percentage in the US?',
        answer:
          'Including statutory taxes (FICA, FUTA, SUTA, PFML, workers’ comp) plus typical health insurance and a 3%–4% 401(k) match, US employer burden averages roughly 21%–25% of base salary—higher in CA/NY/NJ/WA and slightly lower in TX/FL.',
      },
      {
        question: 'Why does payroll burden jump higher in Q1 (January through March)?',
        answer:
          'Annual wage caps for FUTA ($7,000), SUTA ($7,000 to $72,800+ depending on state), and Social Security all reset on January 1, concentrating tax outflows into the first quarter.',
      },
      {
        question: 'What is a FUTA credit reduction state?',
        answer:
          'When a state carries unpaid federal unemployment loan balances for consecutive years, employers in that state lose part of the standard 5.4% FUTA tax credit—raising their effective FUTA rate above the normal 0.6%.',
      },
      {
        question: 'Should laptops, SaaS licenses, and office rent be inside payroll burden %?',
        answer:
          'Keep recurring statutory taxes and employee benefits inside payroll burden, and report hardware, software seats, and office space separately as “seat overhead” so comparisons against labor benchmarks remain accurate.',
      },
      {
        question: 'How does medical plan choice distort burden % on junior vs. senior roles?',
        answer:
          'Employer medical premiums are flat dollar costs regardless of salary. A $12,000/year family plan adds 24% to a $50,000 role but only 6% to a $200,000 executive—so model medical costs in fixed dollars rather than one flat percentage.',
      },
      {
        question: 'What marginal burden rate applies to sales commissions and annual bonuses?',
        answer:
          'Exclude fixed medical and already-capped FUTA/SUTA expenses. Apply marginal employer FICA (7.65%, or 1.45% if above the Social Security cap), workers’ comp, and applicable state PFML taxes.',
      },
      {
        question: 'How much does state Paid Family and Medical Leave (PFML) add for employers?',
        answer:
          'Employer shares vary widely by state—from 0% (employee-funded plans) to roughly 0.4%–0.9%+ of covered wages in states such as Massachusetts, Colorado, Washington, and Oregon.',
      },
      {
        question: 'How does hiring one remote employee in a new state affect payroll taxes?',
        answer:
          'Physical work performed in a new state typically creates immediate payroll nexus, requiring new state withholding, SUTA unemployment registration, PFML setup, and updated workers’ compensation coverage.',
      },
      {
        question: 'How do you convert annual fully-loaded W-2 cost to a true hourly billable baseline?',
        answer:
          'Divide total annual W-2 cost (base + taxes + benefits) by net productive working hours (~1,840–1,920 after subtracting PTO and US holidays)—never by 2,080—to protect service gross margins.',
      },
    ],
    officialSources: [
      { label: 'IRS Employer Tax Guide (Pub. 15)', url: 'https://www.irs.gov/' },
      { label: 'SSA Wage Base Limits', url: 'https://www.ssa.gov/' },
    ],
    lastVerified: '2026-12-26',
    readTime: '12 min guide',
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
      {
        question: 'What is the exact difference between Compa-Ratio and Range Penetration?',
        answer:
          'Compa-ratio compares salary strictly to the band midpoint (Actual ÷ Midpoint). Range penetration measures where pay sits across the entire band width from minimum to maximum: (Actual − Min) ÷ (Max − Min).',
      },
      {
        question: 'What does a compa-ratio below 85% or above 115% indicate?',
        answer:
          'Below 85% (“green-circled”) typically reflects a newly hired/promoted employee or acute underpayment risk. Above 115%–120% (“red-circled”) indicates pay near or past band ceiling, warranting lump-sum bonuses instead of base increases.',
      },
      {
        question: 'Why should companies use a merit matrix instead of flat percentage raises?',
        answer:
          'Flat raises preserve existing inequities and leave strong performers below market midpoint while inflating over-band salaries. A merit matrix focuses limited budget dollars on high-performing employees sitting lower in their pay band.',
      },
      {
        question: 'Should promotion increases come out of the regular merit budget?',
        answer:
          'No. Maintain a separate promotion pool (typically 0.5%–1.0% of payroll) and equity-remediation reserve so funding promotions does not shrink annual merit raises for solid non-promoted peers.',
      },
      {
        question: 'How do remote US geo-tier midpoints affect compa-ratio accuracy?',
        answer:
          'Comparing an employee in a lower-cost metro against a San Francisco or NYC midpoint artificially depresses their compa-ratio. Always align each employee to their assigned location tier before running merit cycles.',
      },
      {
        question: 'How does Excel calculate both Compa-Ratio and Range Penetration?',
        answer:
          'Use =(Actual/Mid)*100 for Compa-Ratio and =((Actual-Min)/(Max-Min))*100 for Range Penetration, formatting both cells to 1 decimal place.',
      },
      {
        question: 'What is a typical lump-sum merit award for red-circled employees?',
        answer:
          'Employees earning at or above band maximum who meet or exceed expectations typically receive a one-time cash bonus equal to 2%–4% of base pay—rewarding contribution without permanently increasing base payroll.',
      },
      {
        question: 'Should base compa-ratio include bonuses or RSU equity?',
        answer:
          'Standard compa-ratio uses annualized base salary strictly. Track Total Target Cash (TCC) and Total Direct Compensation (TDC incl. equity) ratios separately for sales and senior tech roles.',
      },
      {
        question: 'How often should salary band midpoints be updated?',
        answer:
          'Review and age survey midpoints annually ahead of AOP budget lock, typically shifting bands upward 3%–4% to reflect projected US market salary-structure movement.',
      },
    ],
    officialSources: [
      { label: 'WorldatWork Compensation Principles', url: 'https://worldatwork.org/' },
    ],
    lastVerified: '2026-12-26',
    readTime: '12 min guide',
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
      {
        question: 'What is included in the ANSI/SHRM standard Cost-per-Hire formula?',
        answer:
          'It sums Internal Recruiting Costs (TA salaries, benefits, referral bonuses, optional interview hours) and External Costs (agency fees, job ads, ATS/LinkedIn licenses, background checks, candidate travel) divided by total completed external hires.',
      },
      {
        question: 'Should sign-on bonuses and relocation stipends count inside Cost-per-Hire?',
        answer:
          'Standard ANSI/SHRM CPH excludes sign-on bonuses and ongoing compensation—report relocation and sign-on packages as separate onboarding/comp lines to keep channel comparisons clean.',
      },
      {
        question: 'Why does blended company-wide Cost-per-Hire mislead executives?',
        answer:
          'Averaging $1,500 hourly hires with $30,000 retained executive searches hides true channel efficiency. Always report CPH segmented by Hourly/Support, Corporate/Tech, and Executive tiers.',
      },
      {
        question: 'How does hiring volume affect Cost-per-Hire?',
        answer:
          'Because ATS licenses and in-house recruiter salaries are fixed costs, CPH naturally falls during active hiring waves and spikes artificially during hiring freezes with low hire counts.',
      },
      {
        question: 'What is the difference between Cost-per-Hire and Cost-of-Vacancy?',
        answer:
          'Cost-per-Hire measures recruiting operating expense spent to fill a seat. Cost-of-Vacancy estimates daily revenue or operational output lost while the requisition remains open.',
      },
      {
        question: 'Are employee referral bonuses cheaper than contingency staffing agencies?',
        answer:
          'Almost always. A $2,500–$5,000 referral bonus typically delivers higher acceptance and retention rates than a 20% contingency agency fee ($24,000+ on a $120,000 hire).',
      },
      {
        question: 'Should internal transfers or promotions be included in external Cost-per-Hire?',
        answer:
          'No. Track internal fills separately so external recruiting efficiency and Cost-per-Hire per channel remain undistorted.',
      },
      {
        question: 'How do you fix a low Offer Acceptance Rate quickly?',
        answer:
          'Post transparent salary ranges in job ads, confirm compensation alignment during the initial recruiter screen, compress final interview turnaround under 48 hours, and track structured decline reasons.',
      },
      {
        question: 'Should hiring-manager interview hours be counted inside Cost-per-Hire?',
        answer:
          'Best practice tracks two figures: Hard-Cash CPH (GL-reconciled spend) for Finance and Opportunity-Loaded CPH (including panel interview hours) to curb bloated 7-round interview loops.',
      },
    ],
    officialSources: [
      { label: 'ANSI/SHRM Cost-per-Hire Standard', url: 'https://www.shrm.org/' },
    ],
    lastVerified: '2026-12-26',
    readTime: '12 min guide',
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
      {
        question: 'Can you average hours across a bi-weekly 14-day pay period to avoid overtime?',
        answer:
          'No. Federal FLSA requires calculating overtime strictly per fixed 7-day (168-hour) workweek. Working 50 hours in Week 1 and 30 hours in Week 2 still requires paying 10 overtime hours for Week 1.',
      },
      {
        question: 'Do non-discretionary bonuses increase the FLSA overtime rate?',
        answer:
          'Yes. Attendance bonuses, SLA bonuses, shift differentials, and commissions must be included in the weekly regular rate of pay—triggering an additional 0.5× overtime premium true-up on overtime hours worked.',
      },
      {
        question: 'How does California daily overtime differ from federal FLSA?',
        answer:
          'California mandates 1.5× for hours over 8 up to 12 in a single workday, 2.0× double-time beyond 12 hours, and special 7th consecutive day overtime rules—even if total weekly hours remain under 40.',
      },
      {
        question: 'Do paid vacation or holiday hours count toward the 40-hour overtime trigger?',
        answer:
          'Under federal FLSA, only hours actually worked count toward the 40-hour overtime threshold—paid time off or holiday pay does not trigger statutory overtime unless company policy or a union CBA promises it.',
      },
      {
        question: 'Can private-sector US employers offer “comp time” instead of paying overtime?',
        answer:
          'No. Private employers cannot let non-exempt workers bank unpaid overtime hours this week to take time off next workweek in place of statutory cash overtime.',
      },
      {
        question: 'Can you dock an exempt employee’s salary for leaving 2 hours early?',
        answer:
          'Generally no. Partial-day salary docking violates the FLSA salary-basis test and can destroy exempt status. Employers may deduct hours from accrued PTO banks, but not unpaid base pay.',
      },
      {
        question: 'What is the penalty for unpaid FLSA overtime errors?',
        answer:
          'Unpaid overtime exposes employers to 100% liquidated damages (double back pay), a 2-year lookback (3 years for willful violations), and mandatory plaintiff attorney fees.',
      },
      {
        question: 'Which proration divisor avoids February vs. July pay swings?',
        answer:
          'The Annual ÷ 260 business-day divisor (261 in leap years) assigns identical daily value to every weekday year-round, avoiding distorted swings across 28-day and 31-day months.',
      },
      {
        question: 'How long must US employers retain timecards and overtime records?',
        answer:
          'Federal FLSA requires retaining payroll records for at least 3 years and supporting timecards/wage tables for at least 2 years (many states including California mandate 4+ years).',
      },
    ],
    officialSources: [
      { label: 'U.S. DOL Overtime Pay Fact Sheet', url: 'https://www.dol.gov/agencies/whd/overtime' },
    ],
    lastVerified: '2026-12-26',
    readTime: '12 min guide',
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
      {
        question: 'How do Passives (scores 7 and 8) affect the eNPS calculation?',
        answer:
          'Passives are excluded from the numerator (Promoters − Detractors) but included in the total response denominator—so a large passive share naturally pulls eNPS closer to zero.',
      },
      {
        question: 'What is considered a good eNPS score in the United States?',
        answer:
          'Below 0 warrants immediate action; +10 to +30 reflects a healthy baseline across US corporate teams; and +40 or higher places an organization in the top tier for advocacy and referrals.',
      },
      {
        question: 'Why does the Bradford Factor square the number of absence spells (S² × D)?',
        answer:
          'Squaring spell count emphasizes operational disruption: five separate 2-day unplanned absences score 250 points (5² × 10), whereas one continuous 10-day recovery scores only 10 points (1² × 10).',
      },
      {
        question: 'Is it legal to apply Bradford Factor points to FMLA or ADA leave in the US?',
        answer:
          'No. Counting FMLA, ADA disability accommodations, pregnancy leave, workers’ compensation, or state-protected paid sick leave in disciplinary absence points violates US federal and state law.',
      },
      {
        question: 'What minimum group size preserves anonymity in eNPS reporting?',
        answer:
          'Suppress any department, location, or manager slice with fewer than 5 responses (n ≥ 5) so employees cannot be identified by writing style or rating distribution.',
      },
      {
        question: 'What is a reliable survey response rate for quarterly eNPS pulses?',
        answer:
          'Aim for 65%–80%+ participation. Response rates below 50% frequently over-represent either vocal advocates or frustrated critics, skewing leadership decisions.',
      },
      {
        question: 'How often should organizations measure eNPS?',
        answer:
          'Quarterly lightweight pulses (1 eNPS item + 2 rotating driver questions) strike the best balance between early risk detection and avoiding survey fatigue.',
      },
      {
        question: 'Should the Bradford Factor trigger automatic write-ups?',
        answer:
          'Never in the United States. Use scrubbed, non-protected scores strictly as a supportive trigger for manager 1:1 check-ins covering schedule flexibility, workload, or potential leave eligibility.',
      },
      {
        question: 'How fast should leadership communicate eNPS results?',
        answer:
          'Share top themes and concrete action commitments within 14 to 30 days of closing the survey. Delayed follow-up is the leading cause of collapsing participation in future quarters.',
      },
    ],
    officialSources: [
      { label: 'U.S. DOL FMLA Protection Guidance', url: 'https://www.dol.gov/agencies/whd/fmla' },
      { label: 'SHRM Absence & Attendance Standards', url: 'https://www.shrm.org/' },
    ],
    lastVerified: '2026-12-26',
    readTime: '12 min guide',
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
      {
        question: 'What is the difference between unadjusted and adjusted pay gaps?',
        answer:
          'The unadjusted pay gap compares raw median pay across all roles (reflecting level/department mix). An adjusted (controlled) pay gap measures remaining pay differences among employees doing substantially similar work in the same grade and state.',
      },
      {
        question: 'Why should pay-equity audits use median salary instead of average (mean)?',
        answer:
          'A handful of high-earning executives or top-billed specialists dramatically pulls the mean upward. Median pay represents the true middle employee without extreme outlier distortion.',
      },
      {
        question: 'Should I strip employee names and SSNs before uploading any CSV?',
        answer:
          'Yes. Best-practice data minimization keeps only Department, Cohort/Gender, Annualized Base Salary, Band Midpoint, and Status—removing all direct personal identifiers upfront.',
      },
      {
        question: 'How do I handle hourly and part-time employees in a roster CSV?',
        answer:
          'Normalize every row to full-time equivalent (1.0 FTE) annualized base pay before running analysis (e.g., Hourly Rate × 2,080, or Part-Time Salary ÷ FTE Ratio).',
      },
      {
        question: 'Which US states require annual employer pay-data reporting?',
        answer:
          'California (CRD SB 1162 for 100+ employees) and Illinois (Equal Pay Registration Certificate every two years) enforce formal state pay-data filings alongside federal EEOC EEO-1 reporting.',
      },
      {
        question: 'When should a pay-equity review be conducted under attorney-client privilege?',
        answer:
          'Use browser-local CSV tools for exploratory data hygiene, but engage outside employment counsel before conducting formal statistical regression audits or documenting legal remediation conclusions.',
      },
      {
        question: 'What compa-ratio equity spread indicates need for deeper review?',
        answer:
          'Controlled cohort differences under 2 percentage points are generally tight; sustained gaps exceeding 3 to 5 points within identical grades warrant targeted remediation checks.',
      },
      {
        question: 'Can this browser-local analyzer work with California CPRA privacy standards?',
        answer:
          'Yes. Because zero bytes transmit to remote servers and no PII is stored, client-side sandboxing strongly supports CPRA data-minimization and vendor-risk rules.',
      },
      {
        question: 'Does a base-salary CSV audit capture total compensation equity?',
        answer:
          'Base pay is Step 1. Organizations with significant bonuses, sales commissions, or equity refresh grants should audit variable compensation and promotion velocity separately.',
      },
    ],
    officialSources: [
      { label: 'EEOC Equal Pay Act Overview', url: 'https://www.eeoc.gov/statutes/equal-pay-act-1963' },
      { label: 'CA Civil Rights Dept. Pay Data Reporting', url: 'https://calcivilrights.ca.gov/paydatareporting/' },
    ],
    lastVerified: '2026-12-26',
    readTime: '12 min guide',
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
      {
        question: 'Why divide W-2 annual cost by ~1,900 hours instead of 2,080?',
        answer:
          'W-2 employees receive paid vacation, sick days, and US public holidays (~160–240 non-working paid hours). Dividing by actual net productive hours produces a fair apples-to-apples comparison against billed 1099 hours.',
      },
      {
        question: 'What is the typical break-even 1099 hourly rate compared to W-2 salary?',
        answer:
          'Because US employer burden, benefits, and paid time off add ~22%–28% plus ~9% non-working paid hours, a 1099 contractor billing 28%–35% above raw W-2 base hourly rate costs roughly the same annually.',
      },
      {
        question: 'Does a signed 1099 agreement protect an employer from misclassification fines?',
        answer:
          'No. Courts, the IRS, DOL, and state labor agencies ignore contract labels and evaluate actual day-to-day control, exclusivity, and business integration.',
      },
      {
        question: 'What is Prong B of the California/MA/NJ ABC Test?',
        answer:
          'Prong B requires proving the contractor performs work outside the usual course of the hiring entity’s business—the hardest standard for tech, healthcare, and agency roles to satisfy.',
      },
      {
        question: 'Does paying a contractor through their single-member LLC eliminate ABC risk?',
        answer:
          'No. While entity registration helps in certain B2B exemptions, a solo contractor billing one client 40 hours/week on core operations typically still fails strict state ABC tests.',
      },
      {
        question: 'What happens if the IRS or state reclassifies a 1099 worker?',
        answer:
          'Employers may owe retroactive employer/employee FICA, FUTA/SUTA, unpaid overtime, missed meal/rest penalties, statutory interest, and potential benefit-plan eligibility claims.',
      },
      {
        question: 'Who owns intellectual property created by a 1099 contractor?',
        answer:
          'Unlike W-2 employees (automatic work-made-for-hire), copyright created by a 1099 contractor belongs to the contractor unless transferred via an explicit written IP assignment agreement.',
      },
      {
        question: 'What is the IRS 1099-NEC filing deadline for US contractors?',
        answer:
          'Form 1099-NEC must be furnished to eligible unincorporated contractors receiving $600+ during the calendar year and filed with the IRS by January 31.',
      },
      {
        question: 'When is a W-2 staffing agency (temp EOR) safer than a direct 1099?',
        answer:
          'For full-time temporary coverage (parental leaves, ERP rollouts, seasonal peaks) where managers must direct daily work hours and provide laptops, routing payroll through a W-2 staffing partner eliminates ABC misclassification risk.',
      },
    ],
    officialSources: [
      { label: 'IRS Independent Contractor vs. Employee Guide', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-self-employed-or-employee' },
      { label: 'U.S. DOL Independent Contractor Rule', url: 'https://www.dol.gov/agencies/whd/flsa/misclassification' },
    ],
    lastVerified: '2026-12-26',
    readTime: '13 min guide',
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
      {
        question: 'Which US states ban “use-it-or-lose-it” vacation forfeiture policies?',
        answer:
          'California, Colorado, Montana, and Nebraska prohibit forfeiting earned vacation balances at year-end. Use a reasonable accrual cap (e.g., 1.5× annual grant) instead of erasing accrued hours.',
      },
      {
        question: 'Should statutory paid sick leave be separated from vacation PTO banks?',
        answer:
          'Yes—especially in payout states like CA, CO, and MA. Combining sick leave and vacation into a single “PTO” bank legally converts the entire combined balance into payable vacation upon separation.',
      },
      {
        question: 'How do you calculate bi-weekly PTO accrual from an annual allowance?',
        answer:
          'Divide total annual PTO hours by 26 bi-weekly pay periods. For example, 20 days (160 hours) ÷ 26 = 6.15 hours accrued per paycheck.',
      },
      {
        question: 'How is PTO encashment liability recorded under US GAAP (ASC 710-10)?',
        answer:
          'Multiply each employee’s vested unused hours by their current hourly pay rate (plus employer FICA tax load) and carry the total as a current liability on the balance sheet.',
      },
      {
        question: 'Why does a 5% merit raise immediately increase PTO liability?',
        answer:
          'Because accrued vacation must be paid out at the employee’s current final pay rate—not the historical rate when earned—every raise instantly revalues existing banked hours upward.',
      },
      {
        question: 'Does switching to unlimited PTO eliminate balance-sheet liability?',
        answer:
          'Yes prospectively once legacy accrued balances are paid out or legitimately used down—provided policy wording clearly confirms time off is discretionary rather than earned.',
      },
      {
        question: 'What is the difference between 40-hour workforce FTE and 30-hour ACA full-time?',
        answer:
          'Use 40 hours/week for productivity and Revenue-per-FTE math (two 20-hour workers = 1.0 FTE). Use 30 hours/week (130 hrs/mo) strictly for ACA employer health-insurance eligibility rules.',
      },
      {
        question: 'What is a reasonable PTO accrual cap in California?',
        answer:
          'Employers commonly set accrual caps between 1.5× and 1.75× the annual vacation grant (e.g., 240–280 hours cap for a 160-hour annual plan) so balances pause safely without illegal forfeiture.',
      },
      {
        question: 'Can an employer deduct negative borrowed PTO from a departing employee’s final check?',
        answer:
          'In many states (including California), deducting unearned advanced PTO from final earned wages is prohibited or heavily restricted—limit negative balances carefully in policy.',
      },
    ],
    officialSources: [
      { label: 'U.S. DOL Vacation Leave Overview', url: 'https://www.dol.gov/general/topic/workhours/vacation_leave' },
      { label: 'CA DIR Vacation FAQ', url: 'https://www.dir.ca.gov/dlse/faq_vacation.htm' },
    ],
    lastVerified: '2026-12-26',
    readTime: '12 min guide',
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
      {
        question: 'What is the difference between pay compression and salary inversion?',
        answer:
          'Pay compression means minimal gap remains between new hires and experienced peers (e.g., 95%–99%). Salary inversion occurs when a new hire literally earns more than an equally performing tenured peer (100%+).',
      },
      {
        question: 'How do you calculate Band Min and Max from a target midpoint?',
        answer:
          'For a standard ±20% band around a $100,000 midpoint, calculate Min = Midpoint ÷ 1.20 ($83,333) and Max = Midpoint × 1.20 ($116,667 to $120,000 depending on symmetric vs. spread formula).',
      },
      {
        question: 'What is a healthy Range Spread % for mid-level corporate roles?',
        answer:
          'Typical US corporate bands use 25%–35% for entry/hourly tiers, 40%–50% for professional IC and manager grades, and 55%–70%+ for director and executive roles.',
      },
      {
        question: 'How far apart should adjacent salary grade midpoints be spaced?',
        answer:
          'Space consecutive midpoints 12%–18% apart so promotions feel financially meaningful while keeping overlap between adjacent bands manageable (40%–60%).',
      },
      {
        question: 'Can public job-posting ranges be too wide under state pay transparency laws?',
        answer:
          'Yes. Posting overly broad catch-all ranges (such as $75,000–$175,000) can violate “good faith” reasonableness standards in California, New York, Colorado, and Washington.',
      },
      {
        question: 'Is it always bad when a senior IC out-earns their first-line manager?',
        answer:
          'Not on dual-track technical or quota-bearing sales ladders. Principal engineers and enterprise account executives routinely earn more than managers due to scarce market mastery.',
      },
      {
        question: 'How do you prevent external offers from triggering team-wide churn?',
        answer:
          'Require HRBP peer-compression sign-off before approving any offer above band midpoint, and model the cost of modest peer equity adjustments alongside the new hire’s offer.',
      },
      {
        question: 'Why do minimum-wage hikes cause hourly supervisor compression?',
        answer:
          'When state or municipal wage floors rise for entry workers, the gap to experienced shift leads shrinks quickly—often requiring modest ripple adjustments to retain trainers and leads.',
      },
      {
        question: 'How do salary-history bans affect band architecture?',
        answer:
          'Over 20 US states forbid asking candidates about prior pay. Anchoring every external offer strictly to internal band midpoint and role scope keeps offers equitable and compliant.',
      },
    ],
    officialSources: [
      { label: 'WorldatWork Salary Structure Design', url: 'https://worldatwork.org/' },
    ],
    lastVerified: '2026-12-26',
    readTime: '12 min guide',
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
      {
        question: 'Should internal recruiters be counted in the HR-to-Employee ratio?',
        answer:
          'Best practice reports two metrics: Core HR Ratio (HRBP, Ops, Comp, ER, L&D) and Total People Ratio (Core HR + Recruiting), so temporary hiring surges do not distort baseline staffing comparisons.',
      },
      {
        question: 'How does the Phillips Level 5 Training ROI formula work?',
        answer:
          'Subtract total fully-loaded program cost (vendor fees, design time, and attendee wage hours) from isolated net monetary business benefit, divide by total cost, and multiply by 100%.',
      },
      {
        question: 'Should attendee salary hours count inside training program costs?',
        answer:
          'Yes. Excluding employee time spent away from core work dramatically overstates Training ROI and undermines CFO confidence in L&D business cases.',
      },
      {
        question: 'Why does HR-to-Employee ratio decline in larger enterprises?',
        answer:
          'Large firms (2,500+ FTEs) deploy self-service HRIS ticketing, automated payroll, and tiered Centers of Excellence—allowing 0.7 to 1.1 HR FTEs per 100 employees.',
      },
      {
        question: 'How does Revenue-per-FTE vary across US industries?',
        answer:
          'Capital-efficient B2B SaaS firms often exceed $200k–$350k Revenue/FTE, whereas labor-intensive retail, hospitality, and staffing firms operate at substantially lower top-line averages.',
      },
      {
        question: 'Does using a PEO artificially lower an internal HR ratio?',
        answer:
          'Yes. Companies outsourcing payroll, benefits, and compliance to a PEO look leaner on internal headcount—include external PEO fees in your HR Expense Factor % for honest comparisons.',
      },
      {
        question: 'What is a healthy HR Expense Factor (% of total operating expense)?',
        answer:
          'Most mid-market US organizations invest roughly 1.0% to 2.2% of total company operating expenses in core HR department budgets (excluding employee wages/benefits company-wide).',
      },
      {
        question: 'Does mandatory compliance training require positive dollar ROI?',
        answer:
          'No. Anti-harassment, cybersecurity, and safety trainings exist for legal risk mitigation and statutory compliance; reserve financial ROI studies for discretionary leadership and skills investments.',
      },
      {
        question: 'How do you isolate training impact from outside market factors?',
        answer:
          'Compare trained cohorts against untrained control teams where feasible, or apply a conservative attribution factor (e.g., 50%–70% confidence) validated with Finance.',
      },
    ],
    officialSources: [
      { label: 'SHRM HR Staffing & Operations Benchmarks', url: 'https://www.shrm.org/' },
      { label: 'ISO 30414 Workforce Productivity Metrics', url: 'https://www.iso.org/standard/69338.html' },
    ],
    lastVerified: '2026-12-26',
    readTime: '12 min guide',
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
      {
        question: 'What is Pay in Lieu of Notice (PILON) in the United States?',
        answer:
          'PILON is cash paid for the unserved portion of a contractual notice period (typically executive agreements) or statutory WARN window when an employer ends active duties immediately.',
      },
      {
        question: 'If an employee gives two weeks’ notice and we release them Day 0, must we pay them?',
        answer:
          'Under US at-will law, payment is rarely mandated for unworked courtesy notice unless promised by contract—though ending employment early may trigger immediate unemployment eligibility and same-day state final-pay deadlines.',
      },
      {
        question: 'Does Federal WARN back pay include health benefits during unserved days?',
        answer:
          'Yes. Unserved WARN notice liability includes both daily base pay and the value of medical/benefits coverage the employee would have received during those 60 (or 90 in NY/NJ) calendar days.',
      },
      {
        question: 'How is PILON taxed on US payroll?',
        answer:
          'Contractual PILON and WARN notice payouts are taxable W-2 wage income subject to FICA (7.65%), state withholding, and federal supplemental withholding (typically 22% up to $1M).',
      },
      {
        question: 'What is the difference between PILON and garden leave?',
        answer:
          'With lump-sum PILON, employment terminates immediately on Day 0. On garden leave, the employee remains on active payroll with zero day-to-day duties until the notice period expires.',
      },
      {
        question: 'Does cutting notice short affect California same-day final paycheck deadlines?',
        answer:
          'Yes. Releasing an employee involuntarily before their planned resignation end date triggers immediate same-day final paycheck rules in California, Colorado, and Massachusetts.',
      },
      {
        question: 'Should calendar days (÷30) or business days (÷260) be used for notice pay?',
        answer:
          'Use calendar days (Monthly ÷ 30 or Annual ÷ 365) for statutory 60-day and 90-day WARN calculations; follow the exact contract wording for executive notice clauses.',
      },
      {
        question: 'Does equity continue vesting during PILON payouts?',
        answer:
          'Typically no when employment terminates immediately via lump-sum PILON, whereas active vesting often continues during garden leave unless the stock plan explicitly specifies otherwise.',
      },
      {
        question: 'Are two weeks’ notice legally required for US employees?',
        answer:
          'No. Two weeks is a voluntary professional courtesy under at-will employment—not a federal or state statutory obligation for employees.',
      },
    ],
    officialSources: [
      { label: 'U.S. DOL WARN Act Compliance Guide', url: 'https://www.dol.gov/agencies/eta/layoffs/warn' },
      { label: 'U.S. DOL Last Paycheck Rules', url: 'https://www.dol.gov/general/topic/wages/lastpaycheck' },
    ],
    lastVerified: '2026-12-26',
    readTime: '12 min guide',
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
      {
        question: 'What is the exact difference between Time-to-Fill and Time-to-Hire?',
        answer:
          'Time-to-Fill starts when a requisition is approved/opened and tracks total business vacancy lag. Time-to-Hire starts when the winning candidate applies and measures recruiting process velocity.',
      },
      {
        question: 'How do you calculate composite Quality of Hire (QoH)?',
        answer:
          'A clean standardized formula averages three 0–100 indicators: 12-month retention %, hiring-manager satisfaction %, and 90-day ramp attainment %. Scores above 80/100 reflect strong durability.',
      },
      {
        question: 'What does a low Offer Acceptance Rate (<75%) usually diagnose?',
        answer:
          'It typically signals uncompetitive base pay bands, unexpected hybrid/RTO terms, slow interview turnaround allowing competing offers to expire, or poor candidate-experience communication.',
      },
      {
        question: 'How do you identify the true bottleneck stage in a recruiting funnel?',
        answer:
          'Compare stage-by-stage pass-through yields AND median days spent in each stage. Often the biggest hidden delay is interviewer calendar scheduling rather than candidate sourcing.',
      },
      {
        question: 'Should still-open requisitions be included in closed funnel conversion math?',
        answer:
          'No. Including active in-flight requisitions artificially lowers final conversion percentages. Always calculate cohort yields on completed closed requisitions.',
      },
      {
        question: 'How quickly should recruiters turn around final interview decisions?',
        answer:
          'Aim for 48 hours from final debrief to decision and 24 hours from verbal to written offer to protect finalist momentum and Offer Acceptance Rate.',
      },
      {
        question: 'Is 12-month retention too slow to judge recruiting quality?',
        answer:
          'Pair a fast Day-90 Leading QoH (onboarding score + ramp milestones) with a lagging Month-12 QoH tied to formal performance ratings so feedback reaches recruiters quickly.',
      },
      {
        question: 'What should be tracked inside offer-decline reason codes?',
        answer:
          'Standardize concise tags such as Base Compensation, Equity/Variable, Counter-Offer, Hybrid/RTO Policy, Process Speed, and Role Scope so leadership fixes real root causes.',
      },
      {
        question: 'Why do remote job ads distort Applicant-to-Screen yield?',
        answer:
          'High-volume remote listings routinely attract 3×–5× more non-local or under-qualified applicants, pushing App-to-Screen down into single digits even when recruiter performance is strong.',
      },
    ],
    officialSources: [
      { label: 'SHRM Talent Acquisition Benchmarking Report', url: 'https://www.shrm.org/' },
      { label: 'ISO 30414 Recruitment & Mobility Standards', url: 'https://www.iso.org/standard/69338.html' },
    ],
    lastVerified: '2026-12-26',
    readTime: '12 min guide',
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
      {
        question: 'What is a healthy Human Capital ROI (HCROI) multiplier?',
        answer:
          '1.00× is break-even. Most sustainable US businesses target 1.40× to 2.20×+ ($1.40–$2.20 returned per $1 spent on employment cost), varying naturally by gross margin structure.',
      },
      {
        question: 'What is the most common mistake in the HCROI formula?',
        answer:
          'Forgetting to subtract total employee wages, bonuses, taxes, and benefits out of Operating Expenses inside the numerator—which double-counts labor and slashes HCROI by a full 1.00×.',
      },
      {
        question: 'How is Human Capital Value Added (HCVA) calculated?',
        answer:
          'HCVA = (Revenue − Non-Wage Operating Expenses) ÷ Total FTE. It expresses pre-tax operating value contribution per full-time employee in exact USD.',
      },
      {
        question: 'Should pre-approved PTO and US holidays count inside Absenteeism Rate?',
        answer:
          'No. Measure unplanned absenteeism strictly as (Unplanned Sick/Casual Absent Days ÷ Scheduled Workdays) × 100, excluding scheduled vacations and holidays.',
      },
      {
        question: 'What is a healthy monthly unplanned absenteeism rate?',
        answer:
          'Corporate knowledge-work teams average 1.0%–2.2% monthly; healthcare, logistics, and shift-based frontline operations often run 2.5%–4.5% with winter flu seasonality.',
      },
      {
        question: 'What is a healthy Internal Mobility fill rate?',
        answer:
          'Filling 25%–40% of open requisitions via internal transfers or promotions typically lowers external Cost-per-Hire, halves ramp time, and lifts high-potential retention.',
      },
      {
        question: 'How does replacing W-2 employees with 1099 contractors skew HCROI?',
        answer:
          'Shifting payroll into non-wage vendor invoices artificially raises W-2 HCROI without improving real cash profit. Always note major contingent-labor shifts alongside HCROI.',
      },
      {
        question: 'Why should HCROI use trailing 12-month (TTM) financial figures?',
        answer:
          'Single-quarter revenue recognition lags, annual bonus payouts, and Q1 payroll tax resets distort short windows. TTM smoothing yields reliable executive comparisons.',
      },
      {
        question: 'What is the link between rising absenteeism and turnover?',
        answer:
          'Sustained team-level absenteeism spikes frequently act as an early burnout warning signal, preceding voluntary regrettable resignations by one to two quarters.',
      },
    ],
    officialSources: [
      { label: 'ISO 30414 Workforce Productivity & Costs', url: 'https://www.iso.org/standard/69338.html' },
      { label: 'BLS Productivity & Absence Statistics', url: 'https://www.bls.gov/' },
    ],
    lastVerified: '2026-12-26',
    readTime: '12 min guide',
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
      {
        question: 'Which US states require same-day final paychecks for involuntary terminations?',
        answer:
          'California, Massachusetts, and Colorado (immediately or within 6 hours next business day) require immediate release upon involuntary separation. Check physical work state, not HQ.',
      },
      {
        question: 'What is the final paycheck deadline in Texas for layoffs or terminations?',
        answer:
          'Under the Texas Payday Law, employers must pay involuntary separations in full within 6 calendar days. Voluntary resignations are due on the next regular payday.',
      },
      {
        question: 'What are California waiting-time penalties under Labor Code §203?',
        answer:
          'Willfully paying final wages late accrues one full day of the employee’s average daily wage for every calendar day delayed, up to a maximum of 30 calendar days.',
      },
      {
        question: 'Must earned vacation/PTO be included on final paychecks?',
        answer:
          'Yes in mandatory payout states including California, Colorado, Massachusetts, and Illinois. In states such as Texas, Florida, and New York, payout follows clearly disclosed written policy.',
      },
      {
        question: 'Can final earned pay be delayed until a severance agreement is signed?',
        answer:
          'Never. Unconditional earned wages, overtime, and mandatory PTO must clear on statutory deadlines even if the departing employee takes 21–45 days to review a severance waiver.',
      },
      {
        question: 'How should business expense reimbursements be listed on an exit settlement?',
        answer:
          'Itemize approved accountable-plan business expenses on a separate non-taxable reimbursement line so employees are not taxed on out-of-pocket company travel or equipment purchases.',
      },
      {
        question: 'Can employers send final checks via regular direct deposit on same-day exits?',
        answer:
          'Because standard ACH clears in 1–2 business days, remote employers in CA/MA/CO often use overnight physical checks or confirmed same-day settlement with prior written consent to avoid late-pay risk.',
      },
      {
        question: 'Are deductions for damaged company equipment lawful on final pay?',
        answer:
          'Generally no unless covered by narrow state-compliant written authorization—and never if deductions push a non-exempt employee’s final pay below minimum wage.',
      },
      {
        question: 'Do departing hourly employees get paid for their final termination meeting?',
        answer:
          'Yes. Time spent attending an involuntary termination meeting or turning in devices during work hours is compensable time that belongs in the final paycheck calculation.',
      },
    ],
    officialSources: [
      { label: 'U.S. DOL Final Paycheck Rules', url: 'https://www.dol.gov/general/topic/wages/lastpaycheck' },
      { label: 'CA DIR Final Paycheck Deadline FAQ', url: 'https://www.dir.ca.gov/dlse/faq_paydays.htm' },
      { label: 'Texas Workforce Commission Payday Law', url: 'https://www.twc.texas.gov/programs/wage-and-hour/texas-payday-law' },
    ],
    lastVerified: '2026-12-26',
    readTime: '13 min guide',
  },
];
