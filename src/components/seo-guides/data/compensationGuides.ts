import { ToolSeoGuideData } from '../types';

export const COMPENSATION_GUIDES: Record<string, ToolSeoGuideData> = {
  'compa-ratio-merit': {
    toolId: 'compa-ratio-merit',
    overviewSummary:
      'A Compa-Ratio, Range Penetration & Merit Matrix Calculator evaluates how closely an employee’s base salary aligns with the market midpoint for their job level and US location tier, measures exact position within the pay band, and allocates annual merit budgets equitably by performance tier. Compa-ratio divides actual base salary by band midpoint (× 100%), preventing flat across-the-board raises that worsen pay compression, underpay high performers, or push red-circled salaries past band maximums.',
    executiveTakeaways: [
      {
        lead: 'Target a weighted average of 97%–103%:',
        body: 'Healthy US compensation structures cluster around 100% average compa-ratio—values below 92% signal acute flight risk; values above 115% require lump-sum bonus discipline.',
      },
      {
        lead: 'Compa-ratio ≠ Range Penetration:',
        body: 'Compa-ratio compares pay strictly to the midpoint (target), whereas Range Penetration shows progress from Band Min (0%) to Band Max (100%).',
      },
      {
        lead: 'Never issue flat peanut-butter raises:',
        body: 'Giving every employee a flat 4% raise preserves inequities and drives top-quartile performers sitting at 86% compa-ratio to leave for external offers.',
      },
      {
        lead: 'Use lump sums above band max:',
        body: 'Employees at or above 115%–120% compa-ratio (red-circled) should receive one-time merit lump sums instead of base increases that permanently inflate recurring payroll.',
      },
      {
        lead: 'Always apply geo-tier midpoints:',
        body: 'Comparing an engineer in Omaha against a San Francisco midpoint produces distorted compa-ratios and unfair merit allocations.',
      },
    ],
    definitionHeading: 'Technical Definition, Scope & Merit Allocation Formulas',
    definitionParagraphs: [
      'Compa-ratio (Comparative Ratio) expresses an individual’s annualized base salary as a percentage of the market midpoint (typically 50th percentile) assigned to their exact job grade and geographic pay tier. A ratio of 100% indicates exact alignment with the target market anchor.',
      'Range Penetration measures where the employee sits along the full span from Band Minimum to Band Maximum. Pairing Compa-ratio with Performance Rating inside a Merit Matrix allocates a fixed budget pool (e.g., 3.5%–4.0% of total payroll) faster to underpaid high performers while moderating base growth for employees already near the top of their range.',
    ],
    definitionTable: {
      headers: ['Compa-Ratio Zone', 'Typical Range', 'Expected Employee Profile', 'Merit Matrix Action'],
      rows: [
        ['Green-Circled / Entry', '< 85%', 'New-in-role, promoted, or lagging equity', 'Accelerated base progression / market review'],
        ['Developing Zone', '85% – 94%', 'Growing proficiency in core scope', 'Above-budget merit if Meets/Exceeds'],
        ['Market Target Zone', '95% – 105%', 'Fully proficient solid performer', 'Standard target merit pool %'],
        ['Experienced / High Zone', '106% – 115%', 'Seasoned specialist near band upper third', 'Moderate base raise + variable upside'],
        ['Red-Circled / Over-Max', '> 115% – 120%', 'Long tenure or grandfathered legacy pay', 'Freeze base; deliver merit via lump sum'],
      ],
    },
    driversHeading: 'Strategic Value & US Market Compensation Drivers',
    driversIntro:
      'Statewide pay-transparency statutes and tighter annual operating budgets force Total Rewards teams to defend every dollar of merit increase objectively.',
    driversPoints: [
      {
        lead: 'Pay Transparency Exposure:',
        body: 'Mandatory salary range disclosures in CA, NY, CO, WA, IL, and MA let tenured staff spot their own range penetration instantly—accelerating turnover when strong performers sit below 25%.',
      },
      {
        lead: 'Higher Return on Fixed Merit Pool:',
        body: 'With typical US merit budgets sitting at 3.2%–4.0%, matrix targeting shifts ~60%+ of dollars to high-performing, under-indexed cohorts rather than diluting raises uniformly.',
      },
      {
        lead: 'Equal Pay Act Defensibility:',
        body: 'Objective compa-ratio distributions sliced by gender and race catch unexplained pay gaps before CRD or EEOC reporting deadlines.',
      },
      {
        lead: 'Reduces Expensive Off-Cycle Counter-Offers:',
        body: 'Proactively lifting top performers from 86% to 96% compa-ratio beats matching a 20% external offer under resignation duress.',
      },
    ],
    hubsHeading: 'Key US Geo-Differential Tiers & Compensation Platforms',
    hubsIntro:
      'Most national US employers segment compensation midpoints into 2–4 geographic tiers anchored to verified salary-survey markets (Radford, Mercer, Pave, Carta).',
    hubsTable: {
      headers: ['US Geo Pay Tier', 'Representative Metros', 'Typical Index vs. Tier 1'],
      rows: [
        ['Tier 1 (Coastal High Cost)', 'SF Bay Area, NYC, Seattle', '100% Baseline'],
        ['Tier 2 (Major Growth Hubs)', 'Austin, Boston, LA, Denver, DC, Chicago', '88% – 94%'],
        ['Tier 3 (National / Secondary)', 'Atlanta, Raleigh, Dallas, Minneapolis, Salt Lake', '80% – 86%'],
        ['Remote Flat-National (Alternative)', 'Single US-wide band (tech/AI)', '90% – 100% blended'],
      ],
      numericCols: [2],
    },
    platformsNote:
      'Merit cycles and band analytics run across Pave, Carta Total Comp, Lattice Compensation, Rippling, Workday Advanced Compensation, Syndio, Figures, and Mercer/Aon Radford benchmark feeds.',
    cyclesHeading: 'Annual Merit Cycle Timeline & Manager Calibration',
    cyclesIntro:
      'Structured annual planning links refreshed market benchmarks directly to performance reviews before budget lock.',
    cyclesCards: [
      {
        heading: 'Standard US Merit Planning Calendar',
        items: [
          { lead: 'September – October:', body: 'Refresh survey midpoints (Radford/Pave/Mercer), re-slot geo tiers, and test equity outliers.' },
          { lead: 'November (AOP Lock):', body: 'Secure CFO sign-off on total merit pool %, separate promotion pool (0.5%–1.0%), and equity-correction reserve.' },
          { lead: 'January – February:', body: 'Run performance ratings, generate matrix recommendations, and calibrate manager exceptions.' },
          { lead: 'March – April Effective:', body: 'Deliver total rewards statements showing base, target bonus, equity, and updated compa-ratio.' },
        ],
      },
      {
        heading: 'Promotion vs. Merit Pool Separation',
        items: [
          { lead: 'Keep Pools Separate:', body: 'Never fund promotions out of the regular merit pool or non-promoted peers see artificially shrunk raises.' },
          { lead: 'Minimum Promo Floor:', body: 'Promotions typically lift base by 8%–12% (or to at least 85%–90% compa-ratio of the new higher grade).' },
          { lead: 'New-Hire Proration Cutoff:', body: 'Apply clear eligibility dates (e.g., hired before Oct 1 for full merit; Oct–Dec prorated; Jan+ ineligible).' },
          { lead: 'Off-Cycle Controls:', body: 'Require VP People + Finance approval on mid-year base adjustments to prevent unchecked budget creep.' },
        ],
      },
    ],
    stakeholdersHeading: 'Compensation & Manager Roles in Merit Planning',
    stakeholdersTable: {
      headers: ['Stakeholder Role', 'Primary Decision Question', 'Critical Output Needed'],
      rows: [
        ['Total Rewards / Comp Lead', 'Are our midpoints and matrix hitting budget cleanly?', 'Weighted avg compa-ratio & pool spend variance'],
        ['CFO / FP&A Partner', 'Will final merit approvals stay inside 3.5% budget?', 'Total annualized payroll delta + 7.65% FICA'],
        ['People Manager', 'How do I explain differentiated raises fairly?', 'Employee-level matrix tier + band context'],
        ['HRBP / Legal', 'Do raise percentages create gender/race disparity?', 'Adjusted compa-ratio gap pre- & post-merit'],
      ],
    },
    implementationHeading: 'Step-by-Step Compa-Ratio & Merit Matrix Blueprint',
    prerequisites: [
      { lead: 'Accurate Job Architecture:', body: 'Every employee must map cleanly to one career track (IC/Mgmt), level (L1–L7), job family, and geo tier.' },
      { lead: 'Verified Market Midpoints:', body: 'Select a target percentile (usually P50 for base) from current US survey data matched to company stage/headcount.' },
      { lead: 'Consistent Performance Scale:', body: 'Calibrate ratings (e.g., Needs Dev / Meets / Exceeds / Outstanding) across departments before tying dollars.' },
      { lead: 'Separate Equity Pool:', body: 'Hold 0.5%–1.0% outside regular merit for market corrections and equal-pay remediation.' },
    ],
    executionSteps: [
      'Compute each employee’s Compa-Ratio = (Current Base ÷ Grade Geo Midpoint) × 100 and Range Penetration = (Base − Min) ÷ (Max − Min).',
      'Assign each employee to a Matrix Cell crossing Performance Rating × Compa-Ratio Quartile (e.g., <90%, 90–100%, 100–110%, >110%).',
      'Populate guideline increase percentages so higher performers with lower compa-ratios receive the largest base lifts.',
      'Check total modeled cost (sum of Base × Increase % across eligible FTEs) against approved CFO budget and tune cell multipliers until within ±0.05%.',
      'Convert any increase pushing pay above Band Maximum into a non-recurring lump-sum bonus payment.',
    ],
    codeFilename: 'compa_ratio_merit_audit.sql',
    codeSnippet: `-- US Compa-Ratio, Range Penetration & Merit Budget Simulation (ANSI SQL)
WITH comp_calc AS (
  SELECT
    emp_id,
    department,
    perf_tier,
    base_salary_usd,
    band_min_usd,
    band_mid_usd,
    band_max_usd,
    ROUND(100.0 * base_salary_usd / NULLIF(band_mid_usd, 0), 1) AS compa_ratio_pct,
    ROUND(100.0 * (base_salary_usd - band_min_usd) / NULLIF(band_max_usd - band_min_usd, 0), 1) AS range_penetration_pct
  FROM employee_comp_roster
  WHERE status = 'ACTIVE' AND merit_eligible = TRUE
)
SELECT
  department,
  COUNT(*) AS eligible_ftes,
  ROUND(AVG(compa_ratio_pct), 1) AS avg_compa_ratio_pct,
  COUNT(CASE WHEN compa_ratio_pct < 88 THEN 1 END) AS under_indexed_count,
  COUNT(CASE WHEN compa_ratio_pct > 115 THEN 1 END) AS red_circled_count,
  ROUND(SUM(base_salary_usd * (
    CASE
      WHEN perf_tier = 'EXCEEDS' AND compa_ratio_pct < 95 THEN 0.060
      WHEN perf_tier = 'EXCEEDS' THEN 0.045
      WHEN perf_tier = 'MEETS' AND compa_ratio_pct < 95 THEN 0.040
      WHEN perf_tier = 'MEETS' THEN 0.030
      ELSE 0.000
    END
  )), 0) AS modeled_merit_spend_usd
FROM comp_calc
GROUP BY department
ORDER BY avg_compa_ratio_pct ASC;`,
    qualityChecksTable: {
      headers: ['Audit Check', 'Acceptance Rule', 'Failure Remedy'],
      rows: [
        ['Geo-Tier Match', '100% mapped to work-state geo band', 'Re-assign remote workers before matrix run'],
        ['Budget Tie-Out', 'Modeled spend within ±0.05% of AOP pool', 'Scale matrix grid uniformly'],
        ['Red-Circle Control', '0 base increases pushing >120% compa-ratio', 'Route excess into one-time lump sum'],
        ['Pay Equity Gate', 'No adverse skew across gender/race cohorts', 'Audit discretionary manager overrides'],
      ],
    },
    benefitsHeading: 'Primary Benefits, Retention ROI & Trust',
    benefitsPoints: [
      { lead: 'Cuts Regrettable High-Performer Attrition:', body: 'Moving top performers from 86% to 98% compa-ratio inside the existing merit budget dramatically reduces poaching vulnerability.' },
      { lead: 'Curbs Permanent Payroll Creep:', body: 'Lump-sum caps stop over-band salaries from compounding year after year.' },
      { lead: 'Improves Manager Confidence:', body: 'Clear matrix logic turns uncomfortable pay conversations into transparent market-and-impact discussions.' },
      { lead: 'Streamlines CFO Approval:', body: 'Pre-reconciled total pool cost + FICA speeds executive sign-off every cycle.' },
    ],
    risksHeading: 'Merit-Matrix Pitfalls, Budget Creep & Equity Risks',
    risksPoints: [
      { lead: 'Outdated Survey Anchors:', body: 'Running 2026 compa-ratios against stale 2023 survey midpoints makes everyone appear falsely overpaid (110%+).' },
      { lead: 'Over-Trusting Manager Discretion:', body: 'Unchecked overrides routinely reward vocal employees instead of underpaid strong performers, worsening pay equity.' },
      { lead: 'Ignoring Total Compensation Mix:', body: 'Focusing purely on base-salary compa-ratio ignores large RSU equity grants or variable commission leverage in tech/sales.' },
      { lead: 'Zero Context on Low Ratios:', body: 'Employees hired 3 months ago at 85% compa-ratio are normal developing hires—not immediate equity emergencies.' },
    ],
    comparisonHeading: 'Compa-Ratio vs. Range Penetration vs. Market Ratio vs. Pay Compression',
    comparisonIntro:
      'Use the exact compensation metric tailored to your board, manager, or compliance question.',
    comparisonTable: {
      headers: ['Metric', 'Formula', 'Reference Point', 'Primary Decision Use'],
      rows: [
        ['Compa-Ratio', '(Base ÷ Band Midpoint) × 100', 'Target Market (P50)', 'Annual merit matrix & budget calibration'],
        ['Range Penetration', '(Base − Min) ÷ (Max − Min) × 100', 'Full Band Width (0–100%)', 'Tenure progression & transparency optics'],
        ['Market Ratio', '(Base ÷ Raw Survey P50) × 100', 'External Live Survey', 'Pricing niche roles without internal bands'],
        ['Compression Ratio', 'New Hire Pay ÷ Tenured Peer Pay', 'Internal Peer Cohort', 'Preventing offer-equity backlash'],
      ],
    },
    expertsHeading: 'Expert Perspectives & Common Compensation Debates',
    expertsDebates: [
      {
        heading: 'Debate 1: Geo-Tiered Pay vs. One National Remote Band',
        body: 'Large US enterprises largely retain 2–3 geo-tiered pay bands to align operating expense with local cost of labor. Fully distributed startups sometimes adopt one flat national band (e.g., 90% of SF) for recruiting simplicity—trading higher Midwest payroll for easier transparency.',
      },
      {
        heading: 'Debate 2: Sharing Exact Compa-Ratios With Employees',
        body: 'Many People leaders now share each employee’s exact salary range (Min–Max) alongside Range Penetration so expectations feel concrete. Avoid sharing internal numerical percentages blindly without training managers to explain proficiency, tenure, and impact.',
      },
    ],
    scenarioHeading: 'Real-World Scenario: $100k Midpoint Merit Allocation (120 FTEs)',
    scenarioContext:
      'A US mid-market software team has 120 merit-eligible employees ($12.0M total base payroll) and a CFO-approved 3.5% merit budget ($420,000). Compare a flat 3.5% raise vs. a targeted compa-ratio merit matrix across three performance tiers.',
    scenarioMetrics: [
      { label: 'Approved Merit Pool', value: '$420k', sublabel: '3.5% of $12.0M base', tone: 'default' },
      { label: 'Exceeds + <92% Compa', value: '+6.0%', sublabel: 'Accelerated equity lift', tone: 'teal' },
      { label: 'Meets + 95–105% Compa', value: '+3.2%', sublabel: 'Maintains market target', tone: 'blue' },
      { label: 'Red-Circled (>115%)', value: 'Lump Sum', sublabel: '0% permanent base bloat', tone: 'amber' },
    ],
    scenarioFinding:
      'Within the exact same $420,000 budget, matrix allocation lifts 18 under-indexed top performers toward 95%+ market parity—cutting projected regrettable attrition by 3–4 engineers (~$450,000 saved replacement cost) while eliminating permanent base overrun on red-circled roles.',
    emergingHeading: 'Pay-Transparency Bands & Merit-Planning Software',
    emergingPoints: [
      { lead: 'Live API Market Benchmarking:', body: 'Platforms like Pave and Carta pull live HRIS payroll data weekly, replacing static annual Excel survey lag.' },
      { lead: 'Pay-Equity-Integrated Merit Cycles:', body: 'Modern Total Rewards engines simulate gender and race compa-ratio gaps dynamically before approving a single manager edit.' },
      { lead: 'Total Rewards Storytelling:', body: 'Personalized web statements translate base pay, 401(k) match, health subsidies, and equity value into one unified compensation picture.' },
    ],
    futureHeading: 'Outlook for Merit-Based Pay Governance',
    futureIntro:
      'US compensation management is shifting from secretive annual spreadsheets toward continuous, transparent, AI-audited band governance.',
    futurePoints: [
      { lead: 'Universal US Pay Transparency Norms:', body: 'Even in states without statutory mandates, multi-state job boards push employers toward national range visibility and tighter internal equity.' },
      { lead: 'Skills-Based Pay Adjustments:', body: 'Specialized scarce skills (AI/ML, security, regulatory tech) increasingly justify targeted market premiums without restructuring entire grades.' },
      { lead: 'Continuous Calibration Cycles:', body: 'Fast-moving sectors are adding lightweight mid-year compa-ratio equity checks rather than waiting 12 full months to correct market drift.' },
    ],
    nextStepsSummary:
      'Put your next merit cycle on objective mathematical rails so every dollar of budget strengthens retention and pay equity.',
    nextStepsList: [
      'Test sample salaries, band minimums/maximums, and merit matrix rates in the interactive calculator above.',
      'Validate that every active employee is mapped to an updated job level and US geo-tier midpoint.',
      'Reserve a small equity-remediation pool separate from performance merit and promotion budgets.',
      'Audit post-merit compa-ratio parity across gender, race, and tenure cohorts before locking payroll effective dates.',
    ],
    tocLabels: {
      comparison: '09. Compa vs. Penetration Matrix',
      scenario: '11. $420k Merit Pool Scenario',
    },
  },

  'pay-compression-bands': {
    toolId: 'pay-compression-bands',
    overviewSummary:
      'A Salary Band Architect & Pay Compression Risk Checker builds structured pay grades (Minimum, Midpoint, Maximum, and Range Spread %) and detects internal pay compression when external new-hire offers approach or exceed tenured peer or supervisor salaries. A compression ratio at or above 95% signals acute retention risk, drives quiet resignations, and exposes employers to Equal Pay Act and state pay-transparency audit liabilities across the United States.',
    executiveTakeaways: [
      {
        lead: 'Construct bands cleanly around market midpoint:',
        body: 'For a symmetric ±20% spread around midpoint, Min = Mid ÷ 1.20 (83.3%) and Max = Mid × 1.20 (120%), producing a clean 40%–44% range spread from Min to Max.',
      },
      {
        lead: '95%+ compression ratio is a red alert:',
        body: 'When a new hire’s offer hits 95%+ of an equally performing 3-year peer’s base pay (or within 10% of their manager’s base), pause offer approval and run an equity check.',
      },
      {
        lead: 'Space adjacent midpoints 12%–18% apart:',
        body: 'Midpoint progression below 10% makes promotions feel financially meaningless and creates excessive overlap across career levels.',
      },
      {
        lead: 'Range width scales with role mastery:',
        body: 'Use tighter 25%–35% spreads for entry/hourly tiers, 40%–50% for professional IC/manager grades, and 55%–70%+ for director and executive leadership.',
      },
      {
        lead: 'Pair every hot offer with a peer budget:',
        body: 'Closing one external hire at $125,000 while four strong peers earn $115,000 triggers a far costlier retention fallout than upfront equity alignment.',
      },
    ],
    definitionHeading: 'Technical Definition, Scope & Compression Architecture',
    definitionParagraphs: [
      'Salary band design organizes job families into discrete grades anchored to market midpoints, bounded by a Minimum (developing/entry pay) and Maximum (ceiling before promotion or lump-sum bonus). Range Spread measures percentage width from bottom to top: ((Max − Min) ÷ Min) × 100%.',
      'Pay Compression (or Salary Inversion in severe cases) occurs when minimal pay differentiation exists between newly hired staff and experienced peers—or between individual contributors and their direct supervisors—typically caused by hot recruiting markets outpacing internal 3%–4% annual merit budgets.',
    ],
    definitionTable: {
      headers: ['Band Tier / Level', 'Typical Range Spread %', 'Midpoint Progression to Next Level', 'Mastery Window'],
      rows: [
        ['Support / Hourly / Entry', '25% – 35%', '10% – 14%', '1 – 2 years'],
        ['Associate / Mid IC', '35% – 45%', '12% – 16%', '2 – 4 years'],
        ['Senior IC / Manager', '40% – 50%', '15% – 20%', '3 – 6 years'],
        ['Director / VP / Exec', '55% – 75%', '20% – 30%+', '5+ years'],
      ],
      numericCols: [1, 2],
    },
    driversHeading: 'Strategic Value & US Market Compression Drivers',
    driversIntro:
      'Rapid shifts in labor-market pricing, statewide job-posting salary transparency laws, and flat annual merit cycles continually squeeze internal pay structures from both ends.',
    driversPoints: [
      {
        lead: 'Rising Minimum-Wage Floors:',
        body: 'State and city minimum-wage increases (e.g., $16–$20+/hr fast-food/local floors) compress entry hourly rates directly against experienced shift leads.',
      },
      {
        lead: 'Transparency Laws Reveal Internal Gaps:',
        body: 'When employers post “$110,000 – $145,000” publicly in CA, NY, CO, WA, or MA, existing employees earning $106,000 discover compression within minutes.',
      },
      {
        lead: 'Recruiting Offer Inflation vs. Merit Lag:',
        body: 'External market rates for scarce skills often jump 8%–12% in a year while internal merit pools cap at 3.5%—inverting peers inside 24 months.',
      },
      {
        lead: 'Manager Burnout & Span Friction:',
        body: 'Senior individual contributors out-earning first-line managers distort promotion incentives and weaken management pipelines.',
      },
    ],
    hubsHeading: 'Key US Pay-Transparency States & Band-Design Platforms',
    hubsIntro:
      'Mandatory job-posting range laws make overly wide or improvised salary bands immediately visible to candidates, employees, and regulators.',
    hubsTable: {
      headers: ['US Jurisdiction', 'Posting Rule Scope', 'Band Hygiene Impact'],
      rows: [
        ['California (SB 1162)', '15+ employees (remote included)', 'Must post “good faith” reasonable range + CRD reports'],
        ['New York State & NYC', '4+ employees (all NY roles)', 'Good-faith base range mandatory on every ad'],
        ['Colorado, Washington, Illinois', 'All covered employers', 'Benefits/bonus summary + strict internal promo posting'],
        ['Massachusetts, NJ, Maryland', 'Expanding state statutes', 'Requires clear base band discipline across geo tiers'],
      ],
    },
    platformsNote:
      'Salary structures and compression monitors run inside Pave, Carta, Lattice, Kamsa, Figures, Syndio, Workday, and Excel/Sheets workbooks anchored to Radford, Mercer, or BLS OEWS market data.',
    cyclesHeading: 'Band Refresh Cadences & Pre-Offer Gatekeeping',
    cyclesIntro:
      'Preventing compression is far cheaper than repairing it reactively across an entire department.',
    cyclesCards: [
      {
        heading: 'Annual Band Governance Cycle',
        items: [
          { lead: 'Annual Aging (+3%–4%):', body: 'Index grade midpoints upward using projected US salary-structure movement surveys before Q1 hiring opens.' },
          { lead: 'Semi-Annual Exception Review:', body: 'Audit any job family where >40% of new offers close above midpoint—evidence the band lags live market.' },
          { lead: 'Compression Sweep:', body: 'Flag every peer pair with ≥95% compression ratio and every supervisor earning <110% of their top direct report.' },
          { lead: 'Good-Faith Range Audit:', body: 'Check public job ads quarterly so extreme spreads (e.g., $70k–$180k) do not violate state good-faith standards.' },
        ],
      },
      {
        heading: 'Pre-Offer Approval Gate',
        items: [
          { lead: 'Band Check (Offer ≤ Midpoint):', body: 'Standard recruiter/hiring manager approval path.' },
          { lead: 'Compression Check (Mid to 110%):', body: 'Mandatory HRBP review comparing offer against exact grade/tenure peers.' },
          { lead: 'Exception Flag (>110% or ≥95% Peer Ratio):', body: 'Require VP People + Finance approval AND cost out the peer equity adjustment first.' },
          { lead: 'Document Business Rationale:', body: 'Log unique skills/certifications defending any lawful pay spread under Equal Pay statutes.' },
        ],
      },
    ],
    stakeholdersHeading: 'HR, Legal & Finance Roles in Compression Audits',
    stakeholdersTable: {
      headers: ['Stakeholder Role', 'Primary Decision Question', 'Critical Output Needed'],
      rows: [
        ['Total Rewards Architect', 'Are range spreads and progression mathematically clean?', 'Min / Mid / Max / Spread % / Overlap grid'],
        ['Recruiting Director', 'Where can we close offers without breaking equity?', 'Publishable good-faith posting range + cap'],
        ['CFO / Finance', 'What does fixing critical compression cost this year?', 'Total peer equity remediation pool in USD'],
        ['Hiring Manager', 'Why can’t we stretch an extra $15k for this finalist?', 'Side-by-side peer compression risk scorecard'],
      ],
    },
    implementationHeading: 'Step-by-Step Salary Band & Compression Audit Blueprint',
    prerequisites: [
      { lead: 'Clean Job Family & Level Matrix:', body: 'Distinguish job levels clearly using scope, autonomy, and complexity—never arbitrary titles.' },
      { lead: 'Target Market Percentile:', body: 'Decide company philosophy upfront (e.g., Base P50, Equity P75 for startups; Base P60 for cash-heavy firms).' },
      { lead: 'State Geo-Tier Table:', body: 'Apply consistent multipliers rather than ad hoc city negotiations.' },
      { lead: 'Historical Offer Data:', body: 'Pull trailing 12 months of accepted vs. declined offer salaries alongside current incumbent pay.' },
    ],
    executionSteps: [
      'Set Band Midpoint equal to target market survey P50 for the job level and location tier.',
      'Calculate symmetric Min and Max using desired half-spread (e.g., ±20% → Min = Mid × 0.80 or Mid ÷ 1.20; Max = Mid × 1.20) and verify total Range Spread = (Max − Min) ÷ Min.',
      'Confirm midpoint-to-midpoint progression between consecutive levels hits 12%–18% so overlap stays reasonable (~40%–60%).',
      'Compute Compression Ratio = Proposed Offer ÷ Tenured Peer Median Pay (and Manager Pay ÷ Top Direct Report Pay).',
      'Flag any peer compression ≥95% or supervisor inversion ≤105% for targeted remediation before finalizing external offers.',
    ],
    codeFilename: 'pay_compression_audit.sql',
    codeSnippet: `-- Internal Peer & Supervisor Pay Compression Audit (ANSI SQL)
WITH peer_medians AS (
  SELECT
    job_family,
    job_level,
    geo_tier,
    PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY base_salary_usd) AS peer_median_usd,
    COUNT(*) AS peer_count
  FROM employee_roster
  WHERE status = 'ACTIVE' AND tenure_months >= 18
  GROUP BY job_family, job_level, geo_tier
)
SELECT
  r.emp_id,
  r.job_family,
  r.job_level,
  r.tenure_months,
  r.base_salary_usd AS new_hire_or_offer_usd,
  ROUND(p.peer_median_usd, 0) AS tenured_peer_median_usd,
  ROUND(100.0 * r.base_salary_usd / NULLIF(p.peer_median_usd, 0), 1) AS compression_ratio_pct,
  CASE
    WHEN r.base_salary_usd / NULLIF(p.peer_median_usd, 0) >= 1.00 THEN 'INVERSION_CRITICAL'
    WHEN r.base_salary_usd / NULLIF(p.peer_median_usd, 0) >= 0.95 THEN 'HIGH_COMPRESSION'
    ELSE 'HEALTHY'
  END AS risk_flag
FROM employee_roster r
JOIN peer_medians p
  ON r.job_family = p.job_family AND r.job_level = p.job_level AND r.geo_tier = p.geo_tier
WHERE r.tenure_months < 6 AND p.peer_count >= 3
ORDER BY compression_ratio_pct DESC;`,
    qualityChecksTable: {
      headers: ['Audit Check', 'Acceptance Rule', 'Failure Remedy'],
      rows: [
        ['Midpoint Progression', '12% – 18% between adjacent grades', 'Collapse redundant levels or widen jump'],
        ['Good-Faith Public Spread', '≤ 50% width for non-exec job ads', 'Split wide multi-level postings into IC2 / IC3'],
        ['Peer Compression Threshold', 'Flag all ratios ≥ 95% before offer send', 'Require equity cost sheet or lower band level'],
        ['Manager Inversion Check', 'Exclude unique commissioned sales reps', 'Compare base-to-base for people leaders'],
      ],
    },
    benefitsHeading: 'Primary Benefits, Transparency Readiness & Retention',
    benefitsPoints: [
      { lead: 'Eliminates Offer-Driven Turnover:', body: 'Preventing one inverted external hire preserves morale across an entire 8-person team.' },
      { lead: 'Simplifies Pay-Transparency Compliance:', body: 'Clean Min–Mid–Max bands produce compliant, defensible public salary ranges automatically.' },
      { lead: 'Meaningful Promotion Economics:', body: 'Proper midpoint progression keeps internal career paths motivating and fair.' },
      { lead: 'Lower Equal-Pay Audit Exposure:', body: 'Structured bands remove subjective salary-history negotiation anchoring.' },
    ],
    risksHeading: 'Friction Points, Cost Traps & Architectural Failures',
    risksPoints: [
      { lead: 'Over-Wide “Catch-All” Ranges:', body: 'Posting $80k–$160k ranges fails regulatory good-faith tests in CA/NY/CO and frustrates candidates.' },
      { lead: 'Ignoring Hourly Shift-Lead Compression:', body: 'Raising entry warehouse/retail wages without rippling modest adjustments to leads causes experienced trainers to step down.' },
      { lead: 'Title Inflation Without Scope Change:', body: 'Promoting employees solely to bypass a band cap breaks the entire leveling architecture within two cycles.' },
      { lead: 'Salary-History Bias Carryover:', body: 'Setting offers based on prior pay instead of band midpoint violates bans in 20+ US states and entrenches historical inequity.' },
    ],
    comparisonHeading: 'Traditional Narrow Bands vs. Standard Graded Bands vs. Broadbands',
    comparisonIntro:
      'Select the band architecture that aligns with your company size, career ladder depth, and pay-transparency footprint.',
    comparisonTable: {
      headers: ['Architecture', 'Typical Spread %', 'Levels Count', 'Best Organizational Fit'],
      rows: [
        ['Narrow Step Grades', '20% – 30%', 'Many (10–15+)', 'Public sector, unionized, or hourly ops'],
        ['Standard Corporate Bands', '35% – 50%', 'Moderate (6–9)', 'Mid-market & enterprise US tech/corporate'],
        ['Broadbands', '70% – 100%+', 'Very few (3–4)', 'Flat startups (risks pay-transparency audits)'],
      ],
    },
    expertsHeading: 'Expert Perspectives & Common Architecture Debates',
    expertsDebates: [
      {
        heading: 'Debate 1: Should Individual Contributors Ever Out-Earn Their Managers?',
        body: 'In deep technical disciplines (Principal/Staff AI Engineers, Enterprise Architects, quota-carrying AEs), top IC specialists routinely and intentionally out-earn first-line managers. Keep dual IC/Management ladders distinct so technical mastery does not force unwanted people-management moves.',
      },
      {
        heading: 'Debate 2: Fixing Compression Immediately vs. Over 2 Merit Cycles',
        body: 'When remediation cost is modest (<1% of payroll), fixing severe inversions in one transparent equity adjustment stops resignations immediately. Larger gaps may phase across two semi-annual adjustments with written manager communication.',
      },
    ],
    scenarioHeading: 'Real-World Scenario: Senior Engineer Band & Offer Gate',
    scenarioContext:
      'A US company builds an L4 Senior Analyst band anchored to a $100,000 market midpoint with ±20% spread (Min $83,333 / Max $116,667; 40% range spread). Recruiting wants to offer a finalist $98,000—while a strong 3-year incumbent earns $101,000 and another earns $92,000.',
    scenarioMetrics: [
      { label: 'Band Spread Width', value: '40.0%', sublabel: '$83.3k Min to $116.7k Max', tone: 'default' },
      { label: 'Offer vs. 3-Yr Peer A', value: '97.0%', sublabel: '$98k ÷ $101k (Critical flag)', tone: 'amber' },
      { label: 'Offer vs. 3-Yr Peer B', value: '106.5%', sublabel: '$98k ÷ $92k (Inversion!)', tone: 'amber' },
      { label: 'Peer Equity Lift Cost', value: '$11k', sublabel: 'Bring peers to $100k–$104k', tone: 'teal' },
    ],
    scenarioFinding:
      'Approving the $98k offer blindly creates an instant 106.5% inversion against Peer B—risking a $110,000+ replacement cost if Peer B quits. Adjusting Peer B up $8,000 and Peer A up $3,000 ($11,000 total) resolves compression cleanly for 10% of the turnover cost.',
    emergingHeading: 'Automated Band-Diagnostics & Pay-Equity Audits',
    emergingPoints: [
      { lead: 'Mandatory Posting Audits by Job Boards:', body: 'LinkedIn, Indeed, and state regulators increasingly flag ads missing legally compliant ranges in CA, NY, CO, WA, and IL.' },
      { lead: 'Dynamic Market-Range Alerts:', body: 'HRIS offer-approval tools increasingly pop real-time peer compression warnings right inside the ATS offer card.' },
      { lead: 'EU & Global Spillover Standards:', body: 'Multinational US employers harmonize domestic bands ahead of 2026+ EU Pay Transparency Directive disclosure norms.' },
    ],
    futureHeading: 'Outlook for Pay-Range Compression Management',
    futureIntro:
      'Static multi-year salary bands are giving way to tighter, live-benchmarked pay ranges designed for full external and internal visibility.',
    futurePoints: [
      { lead: 'Automated Range-Drift Detection:', body: 'Real-time offer acceptance tracking will flag lagging job families within 60 days rather than waiting for annual surveys.' },
      { lead: 'Narrower Transparency-Safe Spreads:', body: 'Most US postings are converging toward 25%–35% total advertised range widths to strengthen candidate trust and regulatory safety.' },
      { lead: 'Continuous Equity Remediation Reserves:', body: 'Finance teams increasingly budget an annual 0.5%–0.75% structural equity reserve alongside traditional merit pools.' },
    ],
    nextStepsSummary:
      'Audit your core salary bands and flag potential compression before extending your next competitive external offer.',
    nextStepsList: [
      'Model your midpoint, spread %, and proposed external offer against tenured peers in the calculator above.',
      'Space adjacent grade midpoints 12%–18% apart and keep public posting ranges focused and good-faith.',
      'Embed a mandatory HRBP compression check inside your ATS for every offer exceeding grade midpoint.',
      'Budget a small annual structural equity pool to proactively lift compressed high performers.',
    ],
    tocLabels: {
      comparison: '09. Narrow vs. Standard vs. Broad',
      scenario: '11. $98k Offer Inversion Case',
    },
  },
};
