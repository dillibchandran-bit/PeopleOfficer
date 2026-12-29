import { ToolSeoGuideData } from '../types';

export const STATUTORY_PAYROLL_GUIDES_B: Record<string, ToolSeoGuideData> = {
  'pto-accrual-fte': {
    toolId: 'pto-accrual-fte',
    overviewSummary:
      'A PTO Leave Accrual, Encashment Liability & FTE Calculator computes per-paycheck paid time off accrual rates (bi-weekly, semi-monthly, monthly, or hourly), balance-sheet cash payout liabilities for unused earned vacation, and exact Full-Time Equivalent (FTE) headcount ratios across full-time and part-time teams. Because states like California, Colorado, Massachusetts, and Illinois treat accrued vacation as non-forfeitable earned wages, precise tracking protects both GAAP financial reporting and final-paycheck compliance.',
    executiveTakeaways: [
      {
        lead: 'Use-it-or-lose-it is illegal in key states:',
        body: 'California, Colorado, Montana, and Nebraska generally prohibit forfeiting earned vacation—use a reasonable accrual cap instead of year-end wipeouts.',
      },
      {
        lead: 'PTO liability sits on the balance sheet:',
        body: 'Under ASC 710-10, Finance must accrue earned, vested vacation hours × current hourly pay rate (plus employer payroll tax load) as a current liability.',
      },
      {
        lead: 'Unlimited PTO shifts risk to burn-rate:',
        body: 'Switching to discretionary/unlimited PTO removes accrued cash liability from the balance sheet but requires accrued payout clearance upon transition and burnout monitoring.',
      },
      {
        lead: 'FTE ≠ raw headcount:',
        body: 'Two 20-hour/week part-timers equal 1.0 FTE on a 40-hour FLSA standard (note ACA full-time benefits eligibility starts at 30 hours/week or 130 hours/month).',
      },
      {
        lead: 'State paid sick leave is separate:',
        body: 'Over 15 US states (CA, NY, IL, MA, NJ, WA, CO, etc.) mandate separate paid sick leave tracking with distinct carryover and accrual minimums (often 1 hr per 30 worked).',
      },
    ],
    definitionHeading: 'Technical Definition, Scope & Liability Mechanics',
    definitionParagraphs: [
      'PTO accrual allocates annual paid time off incrementally across each payroll cycle (e.g., 160 hrs ÷ 26 bi-weekly periods = 6.15 hrs/paycheck) or proportionally by hours worked for hourly employees. Encashment liability equals the total vested unused vacation hours multiplied by each employee’s current regular pay rate.',
      'Full-Time Equivalent (FTE) normalizes mixed full-time, part-time, and shift schedules into a single capacity unit by dividing scheduled weekly part-time hours by the standard full-time workweek (40 hours/week in US workforce productivity metrics; 30 hours/week strictly for ACA large-employer health compliance).',
    ],
    definitionTable: {
      headers: ['Calculation Element', 'Standard US Formula', 'Primary Accounting / Compliance Purpose'],
      rows: [
        ['Per-Paycheck Accrual', 'Annual PTO Hours ÷ Pay Periods (24/26/52)', 'HRIS balance posting accuracy'],
        ['Hourly Sick-Leave Accrual', 'Hours Worked ÷ 30 (typical state mandate)', 'CA/NY/MA/NJ/WA sick-leave compliance'],
        ['Balance-Sheet Liability', 'Σ (Vested Hours × Current Hourly Rate × 1.0765)', 'ASC 710-10 quarterly close reserve'],
        ['Workforce FTE Ratio', 'Full-Time Count + (Part-Time Total Hrs ÷ 40)', 'Revenue-per-FTE & staffing budgets'],
      ],
    },
    driversHeading: 'Strategic Value & US Market Leave Drivers',
    driversIntro:
      'State-level paid-leave proliferation and rising wage rates inflate unmonitored PTO balances rapidly, creating sudden cash-flow shocks during exits, mergers, or policy transitions.',
    driversPoints: [
      {
        lead: 'Prevents Wage-Forfeiture Lawsuits:',
        body: 'Applying a single “forfeit unused days on Dec 31” policy nationwide routinely generates class-action back-pay liabilities in CA, CO, and IL.',
      },
      {
        lead: 'Controls Balance-Sheet Inflation:',
        body: 'Every 5% annual merit raise immediately inflates every hour of legacy banked vacation by 5% on the balance sheet—even if zero new days were accrued.',
      },
      {
        lead: 'Sharpens Productivity Benchmarks:',
        body: 'Mixing raw part-time headcount with FTE distorts Revenue-per-FTE, HR-to-Employee ratios, and store-level labor scheduling.',
      },
      {
        lead: 'Unlocks Seamless M&A Diligence:',
        body: 'Buyers routinely deduct unaccrued multi-state vacation liabilities dollar-for-dollar from acquisition purchase prices.',
      },
    ],
    hubsHeading: 'Key US State Vacation & Paid Sick Leave Corridors',
    hubsIntro:
      'US vacation payout rules and mandatory paid sick leave statutes are governed almost entirely at the state and municipal levels.',
    hubsTable: {
      headers: ['US State Group', 'Vacation Payout on Exit?', 'Use-It-or-Lose-It Allowed?', 'Paid Sick Leave Note'],
      rows: [
        ['California, Colorado', 'Mandatory (earned wages)', 'Banned (use accrual cap)', '5 days / 40 hrs CA; 48 hrs CO'],
        ['Massachusetts, Illinois', 'Mandatory (CA/IL rules)', 'Restricted / policy cap rules', 'MA 40 hrs sick; IL 40 hrs paid leave'],
        ['New York, New Jersey', 'Per written clear policy', 'Allowed if clearly disclosed', 'NY up to 56 hrs; NJ 40 hrs'],
        ['Texas, Florida', 'Per written clear policy', 'Allowed if clearly disclosed', 'No general state sick leave'],
      ],
    },
    platformsNote:
      'Leave balances and FTE conversions sync across BambooHR, Rippling, Gusto, ADP Workforce Now, Workday Absence, UKG, and Lattice, exporting quarterly ASC 710-10 valuation ledgers directly to NetSuite, QuickBooks, or Xero.',
    cyclesHeading: 'Accrual Cycles, Fiscal Close & Policy Reset Timing',
    cyclesIntro:
      'Pairing monthly payroll postings with quarterly Finance liability true-ups eliminates year-end write-down surprises.',
    cyclesCards: [
      {
        heading: 'Leave Governance Cadence',
        items: [
          { lead: 'Every Payroll Run:', body: 'Post incremental hours, cap maximum balances cleanly (e.g., 1.5× annual grant), and flag negative balances.' },
          { lead: 'Quarterly GL Close:', body: 'Revalue total vested hours at current updated pay rates (including merit raises) + employer FICA.' },
          { lead: 'Year-End (Dec 31):', body: 'Apply legally permitted carryovers, remind staff in capped states, and audit front-loaded grants.' },
          { lead: 'Exit Event:', body: 'Freeze accrual on final working day and route vested vacation balance straight to final paycheck.' },
        ],
      },
      {
        heading: 'Accrual Method Choices',
        items: [
          { lead: 'Pay-Period Accrual:', body: 'Standard US practice; spreads balance-sheet expense evenly and limits early-year payout risk.' },
          { lead: 'Front-Loaded Annual Grant:', body: 'Simplifies sick-leave administration (avoids carryover in some states) but raises cash risk if not prorated.' },
          { lead: 'Hours-Worked Accrual:', body: 'Essential for hourly, retail, and part-time workers to satisfy 1-per-30 statutory rules.' },
          { lead: 'Accrual Caps vs. Forfeiture:', body: 'Stopping further accrual at 1.5× annual allowance is lawful in CA/CO where annual wipeouts are banned.' },
        ],
      },
    ],
    stakeholdersHeading: 'Accounting & HR Owners for PTO Liability Tracking',
    stakeholdersTable: {
      headers: ['Stakeholder Role', 'Primary Decision Question', 'Critical Output Needed'],
      rows: [
        ['Controller / FP&A', 'How big is our current balance-sheet PTO liability?', 'Vested hours × wage rate + FICA valuation'],
        ['People Ops / HRIS', 'Are state accrual caps and sick mandates configured?', 'Compliant accrual schedule per state/pay freq'],
        ['Payroll Manager', 'How much PTO cash is owed on today’s exit?', 'Exact final balance prorated to last working day'],
        ['Operations Director', 'What is true staffing capacity across part-timers?', 'Normalized 40h-basis FTE count by location'],
      ],
    },
    implementationHeading: 'Step-by-Step PTO Liability & FTE Blueprint',
    prerequisites: [
      { lead: 'Unbundle Combined vs. Separate Banks:', body: 'Know that combining sick leave and vacation into one “PTO” bank converts sick leave into payable vacation in CA, CO, and MA.' },
      { lead: 'Lock State Policy Addenda:', body: 'Draft state-specific caps (e.g., 1.5× or 1.75× annual grant) rather than forfeiture rules for CA/CO/MT/NE.' },
      { lead: 'Verify ACA vs. Productivity Denominator:', body: 'Use 40 hrs/wk for workforce FTE analytics and 30 hrs/wk strictly for ACA benefits eligibility tracking.' },
      { lead: 'Current Pay-Rate Feed:', body: 'Always value banked hours at the employee’s current rate of pay—not the historical rate when hours were originally earned.' },
    ],
    executionSteps: [
      'Divide annual vacation hours by exact annual pay periods (26 bi-weekly, 24 semi-monthly, 12 monthly, or 52 weekly).',
      'Apply capped accrual balance logic: New Balance = MIN(Cap_Hours, Prior_Balance + Period_Accrual − Hours_Taken).',
      'Multiply each employee’s vested unused hours by their current hourly equivalent rate (Annual Salary ÷ 2,080) and add 7.65% FICA load for GAAP liability.',
      'Calculate FTE by summing full-time counts (1.0 each) plus total scheduled weekly part-time hours divided by 40.',
      'Tie HRIS liability report back to the general ledger deferred-compensation/PTO accrual account every quarter.',
    ],
    codeFilename: 'pto_liability_fte_close.sql',
    codeSnippet: `-- Quarterly ASC 710-10 PTO Liability & 40h FTE Close (ANSI SQL)
SELECT
  state_code,
  COUNT(*) AS raw_headcount,
  ROUND(SUM(CASE WHEN weekly_sched_hrs >= 40 THEN 1.0 ELSE weekly_sched_hrs / 40.0 END), 2) AS total_fte_40h,
  ROUND(SUM(vested_pto_hrs), 1) AS total_vested_hrs,
  ROUND(SUM(vested_pto_hrs * (annual_base_usd / 2080.0)), 0) AS gross_pto_liability_usd,
  ROUND(SUM(vested_pto_hrs * (annual_base_usd / 2080.0) * 1.0765), 0) AS total_loaded_liability_usd
FROM hr_active_roster
WHERE payout_eligible_flag = TRUE
GROUP BY state_code
ORDER BY total_loaded_liability_usd DESC;`,
    qualityChecksTable: {
      headers: ['Audit Check', 'Acceptance Rule', 'Failure Remedy'],
      rows: [
        ['CA/CO Combined PTO Check', 'Separate sick bank if payout avoidance intended', 'Decouple statutory sick from vacation bank'],
        ['Current-Rate Revaluation', '100% valued at latest post-merit wage rate', 'Refresh HRIS export after merit cycle'],
        ['Accrual Cap Logic', 'Stops accruing above cap; never erases earned hrs', 'Remove Dec 31 wipeout rule in CA/CO/MT/NE'],
        ['Part-Time FTE Check', '0 part-time staff counted as 1.0 FTE in productivity', 'Use weekly_hours ÷ 40 formula'],
      ],
    },
    benefitsHeading: 'Primary Benefits, Financial Clarity & Legal Protection',
    benefitsPoints: [
      { lead: 'Eliminates Balance-Sheet Surprises:', body: 'Quarterly mark-to-market PTO accruals prevent sudden exit-quarter earnings hits.' },
      { lead: 'Prevents Bundled-Bank Payout Creep:', body: 'Separating state sick leave from accrued vacation avoids paying out unused sick days unnecessarily upon termination.' },
      { lead: 'Drives Healthier Utilization:', body: 'Reasonable accrual caps nudge employees to actually take rest, preventing burnout and banked cash hoarding.' },
      { lead: 'Accurate Operational Metrics:', body: 'True FTE math ensures shift-heavy businesses benchmark Revenue-per-FTE accurately.' },
    ],
    risksHeading: 'Friction Points, Cost Traps & Policy Mistakes',
    risksPoints: [
      { lead: 'Unlawful Forfeiture Language:', body: 'Copying a Texas handbook policy into California exposes employers to years of retroactive forfeiture penalties.' },
      { lead: 'Silent Unlimited-PTO Liability:', body: 'Transitioning to unlimited PTO without clearing existing banked hours—or drafting vague “guaranteed” terms—leaves balance-sheet liability intact.' },
      { lead: 'Negative-Balance Write-Offs:', body: 'Allowing employees to borrow unearned PTO before quitting creates uncollectible final-paycheck deductions (often barred by state wage laws).' },
      { lead: 'Confusing ACA Full-Time with FTE:', body: 'Treating 30-hour ACA eligibility identically to 40-hour workforce capacity skews staffing plans by 25%.' },
    ],
    comparisonHeading: 'Accrued Vacation vs. Unlimited PTO vs. Combined PTO Bank',
    comparisonIntro:
      'Match leave architecture to state compliance exposure, balance-sheet sensitivity, and team culture.',
    comparisonTable: {
      headers: ['Policy Structure', 'Balance-Sheet Liability?', 'Exit Payout Required (CA/CO)?', 'Key Trade-Off'],
      rows: [
        ['Accrued Vacation + Separate Sick', 'Yes (vacation only)', 'Yes (vacation only)', 'Most predictable & cost-controlled'],
        ['Combined All-in-One PTO Bank', 'Yes (entire balance)', 'Yes (entire bank paid out)', 'Simple UX, higher exit payout cost'],
        ['Unlimited / Discretionary PTO', 'No (once legacy cleared)', 'No (if truly discretionary)', 'Zero accrual; needs manager oversight'],
        ['Front-Loaded Annual Grant', 'Prorated / full grant', 'Prorated or full per policy', 'Easy sick admin; higher early-exit risk'],
      ],
    },
    expertsHeading: 'Unlimited PTO vs. Accrued Leave Trade-Offs',
    expertsDebates: [
      {
        heading: 'Debate 1: Accrual Cap vs. Unlimited PTO',
        body: 'CFOs frequently favor unlimited PTO to erase balance-sheet liabilities, yet studies often show employees take slightly fewer days off under ambiguous norms. High-performing HR teams either pair unlimited PTO with explicit “minimum 15 days encouraged” guidelines or retain capped accrual for cleaner frontline fairness.',
      },
      {
        heading: 'Debate 2: Combined PTO Bank Convenience vs. Payout Cost',
        body: 'Bundling 15 vacation + 5 sick days into one 20-day PTO bank simplifies HRIS maintenance, but in California and Colorado it makes all 20 days payout-eligible wages. Companies with >25 staff in payout states typically save thousands annually by keeping statutory sick leave separate.',
      },
    ],
    scenarioHeading: 'Real-World Scenario: 180-FTE Multi-Site Balance-Sheet Audit',
    scenarioContext:
      'A US healthcare operations company employs 140 full-time staff (avg $78,000/yr) and 40 part-time staff working 24 hrs/wk. Under a capped 160-hr vacation policy, employees average 86 vested unused hours on Dec 31. Compare raw headcount vs. FTE and total ASC 710-10 PTO reserve.',
    scenarioMetrics: [
      { label: 'Workforce FTE (40h basis)', value: '164.0', sublabel: '140 FT + (960 ÷ 40 PT)', tone: 'default' },
      { label: 'Total Vested Bank', value: '14,104 h', sublabel: '164 FTE × 86 avg hrs', tone: 'blue' },
      { label: 'Gross Vacation Reserve', value: '$529k', sublabel: '14,104 hrs × $37.50/hr', tone: 'amber' },
      { label: 'Loaded w/ 7.65% FICA', value: '$569k', sublabel: 'ASC 710-10 current liability', tone: 'teal' },
    ],
    scenarioFinding:
      'After a 5% merit increase cycle in January, the exact same banked hours automatically jump by +$28,450 on the balance sheet before anyone works a single new day. Encouraging employees to draw balances down to ~60 hours frees over $172,000 in balance-sheet reserve.',
    emergingHeading: 'Automated Leave-Accrual & Paid-Sick-Time Compliance',
    emergingPoints: [
      { lead: 'Universal Paid-Leave Laws:', body: 'States such as Illinois, Maine, and Nevada now mandate general “paid leave for any reason” distinct from medical sick leave—adding a third accrual bucket.' },
      { lead: 'Mandatory Minimum PTO Floors:', body: 'To combat burnout under unlimited policies, some employers now mandate minimum annual rest windows alongside manager utilization dashboards.' },
      { lead: 'Real-Time Reserve Dashboards:', body: 'Finance tools connect live HRIS leave balances to FP&A forecasts so seasonal drawdown patterns update monthly.' },
    ],
    futureHeading: 'Outlook for State PTO Payout & Sick-Leave Laws',
    futureIntro:
      'US leave administration is moving steadily toward harmonized state minimums, portable benefit accounts, and stricter audit visibility.',
    futurePoints: [
      { lead: 'Expansion of State PFML Integration:', body: 'Employer HRIS engines must increasingly coordinate private PTO top-ups cleanly with state paid-leave wage-replacement benefits.' },
      { lead: 'PTO-to-401(k) & Cashout Programs:', body: 'IRS-compliant annual PTO conversion elections (allowing staff to trade surplus vacation for 401(k)/student-loan relief) are gaining adoption.' },
      { lead: 'Automated Cap Notifications:', body: 'Proactive HRIS alerts notify employees 60 days before hitting an accrual cap so rest stays balanced without forfeiture.' },
    ],
    nextStepsSummary:
      'Verify per-period accruals, balance-sheet cash exposure, and true FTE denominators cleanly across every US state you operate in.',
    nextStepsList: [
      'Calculate exact bi-weekly/semi-monthly accruals, exit payout values, and 40h-basis FTE inside the interactive tool above.',
      'Audit whether California, Colorado, Montana, or Illinois employees face unlawful use-it-or-lose-it language.',
      'Evaluate unbundling statutory sick leave from vacation banks in mandatory-payout states.',
      'Revalue vested vacation hours × current wage rates (+7.65% FICA) with Finance at every quarterly close.',
    ],
    tocLabels: {
      comparison: '09. Accrued vs. Unlimited PTO',
      scenario: '11. 180-Staff Reserve Scenario',
    },
  },

  'notice-buyout': {
    toolId: 'notice-buyout',
    overviewSummary:
      'A US Notice Period, PILON & WARN Notice Pay Calculator computes Pay in Lieu of Notice (PILON) for executive contract transitions, garden-leave buyouts, and statutory Federal or state WARN Act notice shortfall payments (60 calendar days under Federal/CA/IL WARN; 90 days under NY/NJ Mini-WARN). Under US at-will employment, rank-and-file employees generally owe no resignation buyout—instead, employers use this model to budget immediate releases cleanly and protect earned wage compliance.',
    executiveTakeaways: [
      {
        lead: 'Employees rarely owe notice buyouts in the US:',
        body: 'Unlike some international markets, US at-will employment forbids deducting money from earned wages if a worker resigns without two weeks’ notice.',
      },
      {
        lead: 'PILON protects IP and client accounts:',
        body: 'Paying out a 14-to-90-day contractual notice window lets employers revoke system access immediately for sensitive sales, engineering, or executive exits.',
      },
      {
        lead: 'WARN shortfalls trigger daily back pay:',
        body: 'Each unserved calendar day of a covered 60-day (Fed/CA/IL) or 90-day (NY/NJ) WARN notice equals direct back-pay liability plus lost benefits value.',
      },
      {
        lead: 'Contractual wording controls tax & release:',
        body: 'PILON paid strictly per an existing employment contract is taxable W-2 wage income even without signing a new separation waiver.',
      },
      {
        lead: 'Final paycheck clocks start on release date:',
        body: 'Choosing immediate PILON release instead of working notice triggers same-day final paycheck deadlines in CA, CO, and MA.',
      },
    ],
    definitionHeading: 'Technical Definition, Scope & Notice Shortfall Formula',
    definitionParagraphs: [
      'Pay in Lieu of Notice (PILON) is a cash payment compensating an employee for the unserved portion of an agreed contractual notice period or statutory WARN advance-notice window when the employer ends active work early.',
      'The net shortfall formula subtracts any notice days actually worked (plus contractually eligible paid offsets) from the required notice duration, multiplying remaining days by the agreed daily base rate (Monthly Base ÷ 30 for WARN calendar days, or Annual Base ÷ 260 for business-day contracts).',
    ],
    definitionTable: {
      headers: ['Notice Regime', 'Required Advance Window', 'Who Typically Pays Shortfall?'],
      rows: [
        ['US At-Will Courtesy Notice', '0 days legally (14d workplace norm)', 'Optional employer courtesy pay only'],
        ['Executive / Key-Role Contract', '30, 60, or 90 days (per agreement)', 'Employer pays PILON on immediate release'],
        ['Federal / CA / IL WARN Act', '60 calendar days advance notice', 'Employer pays unserved days + benefits'],
        ['NY / NJ Mini-WARN Act', '90 calendar days advance notice', 'Employer pays shortfall (+ NJ severance)'],
      ],
    },
    driversHeading: 'Strategic Value & US Risk-Management Drivers',
    driversIntro:
      'Knowing exactly when to keep an employee working through notice versus paying immediate PILON reduces data-exfiltration risk, customer poaching, and statutory wage penalties.',
    driversPoints: [
      {
        lead: 'Immediate Security Containment:',
        body: 'For departing staff with CRM databases, source code, or pricing books, a 14-day PILON buyout is vastly cheaper than risking IP leakage during lame-duck weeks.',
      },
      {
        lead: 'WARN Compliance Safety Net:',
        body: 'When strategic divestitures or financing timelines compress layoff communication, calculating exact daily WARN shortfalls protects board-level budgets.',
      },
      {
        lead: 'Avoids Unlawful Wage Deductions:',
        body: 'Clarifies for managers that they cannot penalize or withhold earned paychecks when at-will staff walk out with zero notice.',
      },
      {
        lead: 'Preserves Executive Transition Terms:',
        body: 'Honoring contractually specified notice payouts prevents breach-of-contract litigation and accelerates board-level handovers.',
      },
    ],
    hubsHeading: 'Key US Notice Regimes & Separation Platforms',
    hubsIntro:
      'Employer notice obligations shift sharply across state lines, while executive agreements add individualized payout mechanics.',
    hubsTable: {
      headers: ['US State / Scope', 'Notice Standard', 'Key Legal Nuance'],
      rows: [
        ['Federal WARN Baseline', '60 calendar days', 'Includes benefits value for unserved days'],
        ['California / Illinois', '60 calendar days', 'CA final pay due immediately on early release'],
        ['New York / New Jersey', '90 calendar days', 'Stricter thresholds & mandatory NJ severance'],
        ['Texas / Florida (At-Will)', '0 days general; Fed WARN only', 'TX involuntary final pay due within 6 days'],
      ],
    },
    platformsNote:
      'Notice calculations reconcile between HRIS/ATS exit workflows (Workday, Rippling, ADP, BambooHR), e-signature legal vaults (DocuSign, Ironclad), and payroll supplemental runs.',
    cyclesHeading: 'Decision Windows & Transition Sequencing',
    cyclesIntro:
      'Properly timing the choice between active notice, garden leave, and immediate PILON keeps both legal counsel and IT security aligned.',
    cyclesCards: [
      {
        heading: 'Immediate Release / PILON Checklist',
        items: [
          { lead: 'T−48 Hours:', body: 'Verify executive contract language for “PILON” right and confirm exact calendar- vs. business-day divisor.' },
          { lead: 'Day 0 (Meeting):', body: 'Cut SSO/CRM/code access concurrently with delivery of termination notice and final paycheck (if CA/CO/MA).' },
          { lead: 'Day 0–7 (Benefits Check):', body: 'Confirm COBRA notice dispatch timing and whether unserved WARN days preserve medical plan coverage.' },
          { lead: 'Final Run:', body: 'Code PILON distinctly from severance if required by state unemployment or supplemental tax rules.' },
        ],
      },
      {
        heading: 'Active Working Notice vs. Garden Leave',
        items: [
          { lead: 'Active Knowledge Transfer:', body: 'Use 14-day paid working notice for collaborative voluntary exits with low competitive risk.' },
          { lead: 'Garden Leave Window:', body: 'Keep departing executives on payroll without active duties to preserve restrictive covenants (where enforceable).' },
          { lead: 'Rescission Prevention:', body: 'If waiving working notice on a voluntary resignation, state clearly whether the company is paying out the remaining notice period.' },
          { lead: 'Equity Vesting Cutoff:', body: 'Verify whether vesting continues during garden leave versus stopping immediately on PILON payout date.' },
        ],
      },
    ],
    stakeholdersHeading: 'HR, Legal & Payroll Owners for Notice Buyouts',
    stakeholdersTable: {
      headers: ['Stakeholder Role', 'Primary Decision Question', 'Critical Output Needed'],
      rows: [
        ['General Counsel / HRBP', 'Does the contract or WARN require notice pay?', 'Unserved day count + benefit continuation check'],
        ['IT Security / CISO', 'How quickly can we revoke system access lawfully?', 'Same-day PILON cost vs. active notice risk'],
        ['Payroll / Finance', 'What is the exact cash & tax withholding obligation?', 'Daily-rate shortfall table + final payday date'],
        ['Executive / Manager', 'When do duties and equity vesting officially end?', 'Written termination & transition date memo'],
      ],
    },
    implementationHeading: 'Step-by-Step PILON & Notice Shortfall Blueprint',
    prerequisites: [
      { lead: 'Check Governing Document:', body: 'Determine whether notice arises from Federal WARN, State Mini-WARN, an executive contract, or voluntary company policy.' },
      { lead: 'Select Exact Divisor:', body: 'Use 30 calendar days/month (or Annual ÷ 365) for statutory WARN windows; Annual ÷ 260 for weekday-only agreements.' },
      { lead: 'Verify Benefits Cost:', body: 'Federal WARN back-pay liability includes medical benefits employees would have earned during unserved notice days.' },
      { lead: 'Confirm Equity Vesting Trigger:', body: 'Check stock plan language to confirm if immediate PILON ends vesting earlier than working notice.' },
    ],
    executionSteps: [
      'Identify Total Required Notice Days (e.g., 14d courtesy, 30–90d exec contract, 60d Fed/CA WARN, or 90d NY/NJ Mini-WARN).',
      'Subtract exact advance calendar days actually provided/worked and any contractually eligible transition offset.',
      'Clamp shortfall at zero using MAX(0, Required − Provided − Offset) so surplus notice never creates negative pay.',
      'Multiply shortfall days by Daily Base Pay (Monthly Base ÷ Month Divisor) and add estimated medical/benefits value where WARN applies.',
      'Verify final-paycheck release deadline in the employee’s work state before scheduling ACH or physical check delivery.',
    ],
    codeFilename: 'pilon_warn_shortfall.sql',
    codeSnippet: `-- US Notice Period, PILON & WARN Shortfall Reserve (ANSI SQL)
SELECT
  emp_id,
  state_code,
  required_notice_days,
  provided_notice_days,
  GREATEST(0, required_notice_days - provided_notice_days) AS shortfall_days,
  ROUND(monthly_base_usd / 30.0, 2) AS daily_rate_usd,
  ROUND((monthly_base_usd / 30.0) * GREATEST(0, required_notice_days - provided_notice_days), 2) AS pilon_base_usd,
  ROUND(((monthly_base_usd / 30.0) * GREATEST(0, required_notice_days - provided_notice_days)) * 1.0765, 2) AS pilon_with_fica_usd
FROM exit_notice_schedule
WHERE required_notice_days > provided_notice_days
ORDER BY pilon_with_fica_usd DESC;`,
    qualityChecksTable: {
      headers: ['Audit Check', 'Acceptance Rule', 'Failure Remedy'],
      rows: [
        ['Negative Deduction Ban', '0 wages docked for unworked voluntary notice', 'Pay 100% of hours actually worked'],
        ['WARN Benefit Value', 'Include health plan share on WARN shortfall', 'Add prorated monthly employer premium'],
        ['CA/CO/MA Same-Day Pay', 'Immediate release when cutting notice short', 'Print check or wire prior to exit meeting'],
        ['FICA Tax Coding', 'Code PILON as taxable W-2 supplemental wage', 'Apply 22% federal supplemental + FICA'],
      ],
    },
    benefitsHeading: 'Primary Benefits, Security & Legal Clarity',
    benefitsPoints: [
      { lead: 'Fast Clean Exits:', body: 'Paying out a short notice window avoids awkward, unproductive, or competitively risky lame-duck weeks.' },
      { lead: 'Prevents Constructive Discharge Arguments:', body: 'Clarifies exact termination date when employers elect to waive an employee’s two weeks’ resignation notice.' },
      { lead: 'Exact WARN Exposure Visibility:', body: 'Shows Finance the exact dollar savings of giving each extra week of advance notice.' },
      { lead: 'Eliminates Wage-Dock Violations:', body: 'Protects managers from inadvertently violating FLSA final-pay rules.' },
    ],
    risksHeading: 'Friction Points, Cost Traps & Compliance Risks',
    risksPoints: [
      { lead: 'Turning Voluntary Quits into Involuntary Terms:', body: 'Rejecting an employee’s two weeks’ notice without paying them out can trigger immediate unemployment eligibility and same-day state final-pay deadlines.' },
      { lead: 'Missing Benefit Coverage on WARN:', body: 'Paying only base salary for unserved WARN days without compensating lost health/dental coverage violates statutory remediation.' },
      { lead: 'Unintended Equity Acceleration:', body: 'Contract ambiguities over termination date can accidentally vest a quarterly cliff option tranche.' },
      { lead: 'Tax Withholding Surprises:', body: 'Lump-sum PILON triggers supplemental tax withholding rates that may confuse departing executives expecting standard paychecks.' },
    ],
    comparisonHeading: 'Active Working Notice vs. PILON vs. Garden Leave vs. At-Will Release',
    comparisonIntro:
      'Pick the exit mechanism that balances business continuity, IP protection, and cash efficiency.',
    comparisonTable: {
      headers: ['Approach', 'Access Revoked Immediately?', 'Pay Owed During Window', 'Best Fit Scenario'],
      rows: [
        ['Active Working Notice', 'No', 'Regular earned wages', 'Low-risk voluntary handovers'],
        ['PILON (Lump Sum)', 'Yes (Day 0)', 'Unserved notice days paid upfront', 'Sensitive sales/tech or exec exits'],
        ['Garden Leave', 'Yes (Day 0)', 'Regular payroll through end date', 'Senior execs / covenant transitions'],
        ['At-Will Same-Day Term', 'Yes (Day 0)', 'Only earned hrs (unless WARN)', 'Non-contractual policy/cause exits'],
      ],
    },
    expertsHeading: 'Expert Perspectives & Common Separation Debates',
    expertsDebates: [
      {
        heading: 'Debate 1: Should Employers Pay Out Two Weeks When Declining Resignation Notice?',
        body: 'In US at-will states, companies are rarely required to pay out an unworked two-week courtesy notice. However, many HR leaders choose to pay those 14 days anyway when asking a professional to leave immediately—protecting goodwill, referrals, and Glassdoor reputation for a modest cost.',
      },
      {
        heading: 'Debate 2: Lump-Sum PILON vs. WARN Garden Leave',
        body: 'Legal counsel often prefers placing WARN-affected employees on paid non-working notice (garden leave) rather than cutting ties Day 0 with lump-sum PILON, keeping continuous active health insurance simple and avoiding abrupt benefit gaps.',
      },
    ],
    scenarioHeading: 'Real-World Scenario: 60-Day WARN Shortfall vs. Immediate Executive Release',
    scenarioContext:
      'A US fintech firm closes a regional support hub under Federal WARN (60 calendar days required) with only 14 days of advance notice. For a $9,000/month ($108,000/yr) Manager, the company calculates unserved base notice pay plus employer FICA.',
    scenarioMetrics: [
      { label: 'Notice Shortfall', value: '46 days', sublabel: '60 req − 14 provided', tone: 'amber' },
      { label: 'Daily Base Divisor (30d)', value: '$300/day', sublabel: '$9,000 ÷ 30 calendar days', tone: 'default' },
      { label: 'Gross PILON / WARN Base', value: '$13,800', sublabel: '46 days × $300/day', tone: 'blue' },
      { label: 'Total Incl. 7.65% FICA', value: '$14,856', sublabel: 'Excl. prorated benefits', tone: 'teal' },
    ],
    scenarioFinding:
      'Every additional week of advance operational notice given before closing reduces unserved cash reserve by $2,260 per affected manager—allowing leadership to optimize timing directly against revenue wind-down.',
    emergingHeading: 'Offboarding Workflows & Non-Compete Alternatives',
    emergingPoints: [
      { lead: 'FTC / State Non-Compete Shifts:', body: 'With non-compete enforceability tightening across US states, paid garden leave and PILON windows have become primary lawful tools for cooling-off transitions.' },
      { lead: 'Remote Multi-State Exit Logistics:', body: 'Instant device wiping and prepaid courier kits allow immediate PILON transitions without physical office check-outs.' },
      { lead: 'Automated Notice Calculators in HRIS:', body: 'Exit intake flows increasingly auto-populate statutory WARN flags based on state and rolling 90-day layoff counts.' },
    ],
    futureHeading: 'Outlook for Garden-Leave & Notice Agreements',
    futureIntro:
      'As restrictive covenants face tighter regulation, transparent contractual notice and garden-leave clauses will play a larger role in senior US employment agreements.',
    futurePoints: [
      { lead: 'Broader Executive Garden Leave:', body: 'Employers in finance, AI, and enterprise SaaS are embedding explicit 30-to-90-day paid garden-leave provisions to lawfully manage competitive moves.' },
      { lead: 'Stricter WARN State Expansion:', body: 'More states are likely to standardize around 90-day advance notice for large restructurings, mirroring NY and NJ.' },
      { lead: 'Unified Offboarding Orchestration:', body: 'Single workflows will tie legal notice dates, IT revocation, equity cutoff, and final payroll release into one auditable clock.' },
    ],
    nextStepsSummary:
      'Calculate exact unserved notice shortfalls before issuing any immediate release or accelerated layoff communication.',
    nextStepsList: [
      'Enter monthly base salary, required notice days, provided days, and any offset in the calculator above.',
      'Confirm whether the exit triggers Federal WARN (60d), NY/NJ Mini-WARN (90d), or an individualized executive clause.',
      'Never deduct unworked voluntary notice days from earned wages on an employee’s final paycheck.',
      'Coordinate IT access cutoff timing, COBRA/benefit continuation, and state final-paycheck deadlines together.',
    ],
    tocLabels: {
      comparison: '09. Notice vs. PILON vs. Garden',
      scenario: '11. 46-Day Shortfall Scenario',
    },
  },

  'full-final-settlement': {
    toolId: 'full-final-settlement',
    overviewSummary:
      'A Final Paycheck & Exit Settlement Builder (By US State) consolidates prorated final earned wages, accrued vacation/PTO payouts, earned commissions/bonuses, contractual severance or mandatory NJ Mini-WARN pay, and lawful authorized deductions into one print-ready offboarding settlement sheet. Because states enforce strict release deadlines—same day for involuntary exits in California, Colorado, and Massachusetts, 6 days in Texas—missing statutory clocks triggers severe waiting-time penalties up to 30 days of wages or treble damages.',
    executiveTakeaways: [
      {
        lead: 'Final-pay deadlines depend on state + exit type:',
        body: 'Involuntary exits require immediate same-day payment in CA, CO, and MA, 6 calendar days in TX, and next regular payday in NY, WA, IL, NJ, and FL.',
      },
      {
        lead: 'Never hold checks for unreturned laptops:',
        body: 'Federal FLSA and state wage laws strictly forbid withholding earned final wages past statutory deadlines as leverage for company property.',
      },
      {
        lead: 'Separate earned wages from release-bound severance:',
        body: 'Final earned wages, commissions, and mandatory PTO payouts must be paid unconditionally on time—never delayed pending a signed severance waiver.',
      },
      {
        lead: 'Waiting-time penalties escalate brutally:',
        body: 'Under CA Labor Code §203, each late day adds a full day of average wages up to 30 days; Massachusetts adds mandatory treble (3×) damages and attorney fees.',
      },
      {
        lead: 'Document authorized deductions strictly:',
        body: 'Only statutory taxes, existing benefit premiums, or explicit signed wage-deduction authorizations (never dropping non-exempt pay below minimum wage) may be subtracted.',
      },
    ],
    definitionHeading: 'Technical Definition, Scope & Settlement Components',
    definitionParagraphs: [
      'A US Final Paycheck (Full & Final Exit Settlement) is the complete, itemized accounting of all compensation owed to a departing W-2 employee through their final hour or day worked—plus any contractual severance or notice pay negotiated separately.',
      'Unlike jurisdictions that allow holding final settlements for 30–45 days while departments clear equipment sign-offs, US state payday statutes require rapid unconditional release of all earned wages independent of offboarding checklists.',
    ],
    definitionTable: {
      headers: ['Settlement Line Item', 'Payment Condition', 'Typical US Tax Treatment'],
      rows: [
        ['Prorated Final Base / Hourly Wages', 'Unconditional (statutory deadline)', 'Regular W-2 payroll tax tables'],
        ['Accrued Vacation / PTO Payout', 'Mandatory in CA/CO/MA/IL; policy elsewhere', 'Supplemental W-2 (22% fed + FICA)'],
        ['Earned Commissions / Non-Discretionary Bonus', 'Per commission plan / earned status', 'Supplemental W-2 (22% fed + FICA)'],
        ['Contractual Severance / NJ Mini-WARN', 'Conditional on release (except NJ)', 'Supplemental W-2 (22% fed + FICA)'],
        ['Authorized Deductions (401k, Benefit Loans)', 'Written lawful authorization required', 'Pre-/post-tax per plan code'],
      ],
    },
    driversHeading: 'Strategic Value & US Wage-Compliance Drivers',
    driversIntro:
      'Final paycheck mistakes generate the highest rate of single-employee labor-board claims in the United States because departing workers have immediate incentive to audit their closing stub.',
    driversPoints: [
      {
        lead: 'Prevents Automatic Penalty Multipliers:',
        body: 'Paying a $3,000 California final check 10 days late adds ~$3,000+ in statutory waiting-time penalties—doubling cost instantaneously.',
      },
      {
        lead: 'Accelerates Finance Sign-Off:',
        body: 'Putting wages, PTO, bonuses, severance, and deductions on one print-ready settlement sheet cuts frantic last-minute email chains.',
      },
      {
        lead: 'Protects Commission & Equity Accuracy:',
        body: 'Clear written calculation sheets prevent post-exit sales commission disputes and clarify COBRA/401(k) rollover transitions.',
      },
      {
        lead: 'Creates Audit-Proof Payroll Records:',
        body: 'Storing signed final calculation summaries alongside paystubs shields HR during DOL and state wage-and-hour inspections.',
      },
    ],
    hubsHeading: 'Key US State Final-Paycheck Deadlines & Payroll Platforms',
    hubsIntro:
      'Remote employees must be paid according to the state where they physically perform work—not company headquarters.',
    hubsTable: {
      headers: ['US State', 'Involuntary Exit Deadline', 'Voluntary Quit Deadline', 'Key Penalty Risk'],
      rows: [
        ['California', 'Immediate (Same Day)', '72 hrs (or same day w/ ≥72h notice)', 'Up to 30 days full waiting-time wages'],
        ['Massachusetts', 'Immediate (Same Day)', 'Next regular payday', 'Mandatory treble (3×) damages + fees'],
        ['Colorado', 'Immediate (or 6h next bus. day)', 'Next regular payday', 'Statutory penalty % after demand'],
        ['Texas', '6 calendar days', 'Next regular payday', 'Texas Payday Law administrative orders'],
        ['NY, WA, IL, NJ, FL', 'Next regular payday', 'Next regular payday', 'State wage-payment damages & fees'],
      ],
    },
    platformsNote:
      'Final off-cycle checks and itemized paystubs execute in ADP Workforce Now, Gusto, Rippling, Paylocity, Workday Payroll, or UKG, with physical-check/overnight printing backups ready for same-day CA/CO/MA involuntary separations.',
    cyclesHeading: 'Offboarding Countdown Clocks & Payment Workflows',
    cyclesIntro:
      'Treat every involuntary separation in a same-day state like a scheduled payroll release—prepare funding before the termination meeting begins.',
    cyclesCards: [
      {
        heading: 'Same-Day State Checklist (CA / CO / MA)',
        items: [
          { lead: 'T−48 Hours:', body: 'Pull exact final timesheet estimate, unused vacation hours, and earned commission statement.' },
          { lead: 'T−24 Hours:', body: 'Process off-cycle payroll check (or instant same-day wire with written consent); verify zero missing deductions.' },
          { lead: 'Meeting Moment:', body: 'Deliver physical check (or confirmed direct deposit notice) plus required state separation pamphlets (e.g., CA EDD UI form).' },
          { lead: 'T+1 Hour:', body: 'Archive signed delivery receipt/tracking number and queue separate COBRA/401(k) notices.' },
        ],
      },
      {
        heading: 'Standard Next-Payday Workflow',
        items: [
          { lead: 'Exit Day (Day 0):', body: 'Lock final timecard punches, verify expense reports, and freeze PTO accrual.' },
          { lead: 'Payroll Cutoff:', body: 'Reconcile prorated salary, authorized deductions, and separate expense reimbursements (non-taxable).' },
          { lead: 'Payday Release:', body: 'Issue direct deposit + itemized final paystub; maintain address record for January W-2.' },
          { lead: 'Post-Exit Check:', body: 'Track unreturned hardware via polite civil return kits—never via wage withholding.' },
        ],
      },
    ],
    stakeholdersHeading: 'Payroll & HR Roles in Final-Paycheck Settlements',
    stakeholdersTable: {
      headers: ['Stakeholder Role', 'Primary Decision Question', 'Critical Output Needed'],
      rows: [
        ['Payroll Lead', 'Exactly how much net pay hits the final check?', 'Itemized gross-to-net sheet + state deadline'],
        ['HRBP / People Partner', 'Are all mandatory state forms & checks ready Day 0?', 'Print-ready exit summary + compliance checklist'],
        ['Controller / Finance', 'How should earned wages vs. severance be coded?', 'Separate GL coding for wages, PTO, & severance'],
        ['Departing Employee', 'Why does my final payout equal this exact amount?', 'Clear, transparent line-by-line calculation sheet'],
      ],
    },
    implementationHeading: 'Step-by-Step Exit Settlement Implementation Blueprint',
    prerequisites: [
      { lead: 'Confirm Employee Work State:', body: 'Always route deadlines through the employee’s actual physical work state (not HQ address).' },
      { lead: 'Verify Timecards & Commissions:', body: 'Capture all hours worked (including final exit meeting time!) before locking pay calculations.' },
      { lead: 'Isolate Non-Taxable Reimbursements:', body: 'Pay approved business expenses separately as non-taxable reimbursements rather than taxable wages.' },
      { lead: 'Review Prior Garnishments & Benefits:', body: 'Confirm exact prorated medical premiums and active child-support/tax levies apply properly.' },
    ],
    executionSteps: [
      'Calculate Prorated Final Wages through the exact final working day (or verified final clock-out timestamp for hourly roles).',
      'Add vested Accrued Vacation/PTO payout (mandatory in CA, CO, MA, IL; per written policy in other states).',
      'Add any earned non-discretionary bonuses or commissions that are determinable as of the separation date.',
      'Subtract only lawful taxes and written authorized deductions (verify final non-exempt pay remains ≥ minimum wage).',
      'Issue payment inside the statutory deadline and document separate delivery dates for any release-conditioned severance.',
    ],
    codeFilename: 'us_final_pay_audit.sql',
    codeSnippet: `-- US Final Paycheck Deadline & Component Summary (ANSI SQL)
SELECT
  emp_id,
  work_state,
  exit_type,
  last_working_day,
  CASE
    WHEN work_state IN ('CA','CO','MA') AND exit_type = 'INVOLUNTARY' THEN last_working_day
    WHEN work_state = 'CA' AND exit_type = 'VOLUNTARY' THEN DATEADD('day', 3, last_working_day)
    WHEN work_state = 'TX' AND exit_type = 'INVOLUNTARY' THEN DATEADD('day', 6, last_working_day)
    ELSE next_regular_payday
  END AS statutory_due_date,
  ROUND(prorated_wages_usd + pto_payout_usd + earned_bonus_usd, 2) AS unconditional_gross_usd,
  ROUND(severance_usd, 2) AS release_conditioned_severance_usd,
  ROUND(prorated_wages_usd + pto_payout_usd + earned_bonus_usd + severance_usd - authorized_deductions_usd, 2) AS net_settlement_preview_usd
FROM pending_separations
ORDER BY statutory_due_date ASC;`,
    qualityChecksTable: {
      headers: ['Audit Check', 'Acceptance Rule', 'Failure Remedy'],
      rows: [
        ['Same-Day Deadline Tie', 'CA/CO/MA involuntary issued on exit day', 'Prepare physical check before meeting'],
        ['No Equipment Hold', '$0 withheld for unreturned laptops/badges', 'Use prepaid return box + civil recovery'],
        ['Severance Separation', 'Unconditional pay released before release deadline', 'Issue earned wages & severance on 2 stubs'],
        ['Expense Reimb. Tax Code', 'Accountable-plan expenses paid tax-free', 'Exclude from taxable W-2 gross wages'],
      ],
    },
    benefitsHeading: 'Primary Benefits, Compliance Confidence & Trust',
    benefitsPoints: [
      { lead: 'Eliminates Statutory Penalty Exposure:', body: 'Single-page visibility prevents late-paycheck violations that routinely cost 2×–3× the original check.' },
      { lead: 'Reduces Employee Escalations:', body: 'Transparent line-by-line breakdowns answer paystub questions proactively during sensitive exits.' },
      { lead: 'Clean Multi-State Execution:', body: 'Standardizes workflows across immediate-pay states (CA/CO/MA) and regular-cycle states (NY/WA/IL/NJ/FL).' },
      { lead: 'Audit-Ready Approval Trail:', body: 'Print-to-PDF summaries give HR, Payroll, and Finance one reconciled sign-off record.' },
    ],
    risksHeading: 'Friction Points, Cost Traps & Compliance Failures',
    risksPoints: [
      { lead: 'Direct-Deposit Consent Assumption:', body: 'In some states, sending final pay via direct deposit without prior employee consent—or revoking portal access so stubs vanish—creates technical violations.' },
      { lead: 'Forgetting Unpaid Final Hours:', body: 'Terminating an hourly worker at 10:00 AM without paying those 2 morning hours triggers incomplete-final-pay penalties.' },
      { lead: 'Illegal Deduction Overreach:', body: 'Subtracting broken-laptop repair costs or uniform fees without explicit state-compliant signed consent violates wage laws.' },
      { lead: 'Delaying Earned Commissions:', body: 'Holding commissions already fully earned before departure risks statutory wage-theft claims.' },
    ],
    comparisonHeading: 'Involuntary vs. Voluntary Final Paycheck Rules (Selected US States)',
    comparisonIntro:
      'Use this quick-reference grid to verify deadline pressure before scheduling exit meetings.',
    comparisonTable: {
      headers: ['State', 'Involuntary Due', 'Voluntary Due', 'PTO Payout Required?'],
      rows: [
        ['California', 'Immediate (Same day)', '72 hrs (immediate w/ notice)', 'Yes (all earned vacation)'],
        ['Massachusetts', 'Immediate (Same day)', 'Next regular payday', 'Yes (all earned vacation)'],
        ['Colorado', 'Immediate / 6h next day', 'Next regular payday', 'Yes (all earned vacation)'],
        ['Texas', '6 calendar days', 'Next regular payday', 'Only if written policy promises'],
        ['New York / NJ / WA / FL', 'Next regular payday', 'Next regular payday', 'Policy-governed (check notice rules)'],
      ],
    },
    expertsHeading: 'Timing, Deductions & Final-Pay Policy Debates',
    expertsDebates: [
      {
        heading: 'Debate 1: Physical Check vs. Off-Cycle ACH on Same-Day Exits',
        body: 'Even tech-first remote employers frequently FedEx Overnight or hand-deliver physical final checks for involuntary California and Massachusetts terminations—or confirm same-day bank settlement with written authorization—because ACH processing lags of 1–2 business days can trigger technical “late payment” penalties.',
      },
      {
        heading: 'Debate 2: Recovering Unreturned Laptops Without Touching Wages',
        body: 'Instead of unlawful paycheck deductions, mature IT/People Ops teams rely on MDM remote device locking, prepaid padded return boxes, and friendly automated follow-up reminders. Over 94% of hardware returns safely without exposing the company to wage-theft claims.',
      },
    ],
    scenarioHeading: 'Real-World Scenario: California Involuntary Manager Exit',
    scenarioContext:
      'A California manager earning $9,000/month ($108,000/yr) is terminated involuntarily on the 18th of a 30-day month with 10 accrued unused vacation days (80 hrs) and $450 in pre-approved travel expenses. Deductions total zero outside normal payroll taxes.',
    scenarioMetrics: [
      { label: 'Prorated Earned Wages', value: '$5,400', sublabel: '18 ÷ 30 days × $9,000', tone: 'default' },
      { label: 'Mandatory PTO Payout', value: '$3,000', sublabel: '10 days × $300/day (CA law)', tone: 'blue' },
      { label: 'Tax-Free Expenses', value: '$450', sublabel: 'Separate reimbursement line', tone: 'teal' },
      { label: 'Statutory Due Date', value: 'Same Day', sublabel: 'CA Labor Code §201', tone: 'amber' },
    ],
    scenarioFinding:
      'Releasing this $8,850 gross settlement even 15 business days late under California Labor Code §203 exposes the employer to roughly $4,500+ in waiting-time penalties—completely avoidable by pre-processing the off-cycle check prior to the exit meeting.',
    emergingHeading: 'Same-Day Payout Rails & Termination Checklists',
    emergingPoints: [
      { lead: 'Pay-Card & Instant Settlement Tools:', body: 'Same-day RTP/FedNow and instant debit payouts help distributed employers meet CA/CO/MA involuntary deadlines reliably for remote workers.' },
      { lead: 'Automated Multi-State Exit Checklists:', body: 'HRIS workflows auto-attach state-required separation notices (CA EDD, NJ BC-10, NY IA-12.3, etc.) dynamically by work state.' },
      { lead: 'Commission-Plan Clarity:', body: 'Post-termination commission clauses are increasingly scrutinized by state courts, pushing Sales Ops and Legal to clarify “earned” milestones upfront.' },
    ],
    futureHeading: 'Outlook for State Final-Wage Compliance',
    futureIntro:
      'Real-time payroll rails and expanding state wage-protection laws are turning final-paycheck orchestration into an instant, same-day standard nationwide.',
    futurePoints: [
      { lead: 'Zero-Lag Real-Time ACH:', body: 'FedNow and instant payroll settlement rails will remove multi-day bank delays for remote involuntary terminations.' },
      { lead: 'Digital Paystub Retention Portals:', body: 'Extended post-exit portal access prevents legal disputes over missing closing itemized wage statements and W-2s.' },
      { lead: 'Tighter State Penalty Floors:', body: 'Additional states are evaluating mandatory written final-paycheck timelines and heightened penalty multipliers for repeat late payers.' },
    ],
    nextStepsSummary:
      'Generate a clean, reconciled, print-ready settlement sheet before processing any employee separation—and always prioritize statutory final-paycheck deadlines.',
    nextStepsList: [
      'Build the employee’s prorated wages, accrued PTO payout, optional severance, and authorized deductions in the calculator above.',
      'Check the employee’s actual work state to confirm whether payment is due immediately (CA/CO/MA), in 6 days (TX), or next regular payday.',
      'Split unconditional earned pay from any release-conditioned severance package so compliance deadlines are never missed.',
      'Print or export the final settlement summary and retain delivery confirmation alongside payroll tax records.',
    ],
    tocLabels: {
      comparison: '09. State Final-Paycheck Matrix',
      scenario: '11. CA Same-Day Exit Scenario',
    },
  },
};
