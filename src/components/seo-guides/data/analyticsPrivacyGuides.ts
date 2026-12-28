import { ToolSeoGuideData } from '../types';

export const ANALYTICS_PRIVACY_GUIDES: Record<string, ToolSeoGuideData> = {
  'enps-bradford': {
    toolId: 'enps-bradford',
    overviewSummary:
      'An eNPS Engagement & Bradford Factor Absenteeism Calculator measures employee advocacy on a −100 to +100 scale (% Promoters scoring 9–10 minus % Detractors scoring 0–6) alongside the Bradford Factor (S² × D), which weights frequent short unplanned absences more heavily than a single extended medical recovery. Pairing attitudinal pulse scores with behavioral absence patterns helps US HR leaders spot manager burnout, team disengagement, and operational strain early—while safeguarding FMLA, ADA, and state paid sick leave protections.',
    executiveTakeaways: [
      {
        lead: 'Passives (7–8) sit in the denominator only:',
        body: 'In eNPS, respondents rating 7 or 8 count toward total responses (diluting percentages) but are excluded from the numerator—so high neutral shares keep scores muted.',
      },
      {
        lead: 'Benchmarks center on +10 to +30:',
        body: 'An eNPS below 0 signals active culture erosion; +10 to +30 reflects healthy baseline sentiment; +40+ signals exceptional advocacy among top-quartile employers.',
      },
      {
        lead: 'Bradford squares spell frequency:',
        body: 'Because Score = S² × D, five separate 2-day absences score 250 points (5² × 10), while one continuous 10-day illness scores just 10 points (1² × 10).',
      },
      {
        lead: 'NEVER apply Bradford to protected leave:',
        body: 'In the US, counting FMLA, ADA accommodations, pregnancy leave, workers’ comp, or state-protected paid sick leave inside disciplinary absence points violates federal and state law.',
      },
      {
        lead: 'Action beats survey frequency:',
        body: 'Running quarterly pulses without publishing 30-day action loops triggers survey fatigue and causes response rates to drop below reliable thresholds (<60%).',
      },
    ],
    definitionHeading: 'Technical Definition, Scope & Dual-Signal Formulas',
    definitionParagraphs: [
      'Employee Net Promoter Score (eNPS) adapts Net Promoter methodology to workplace engagement using one standardized question: “On a scale of 0–10, how likely are you to recommend this organization as a great place to work?” Promoters (9–10) minus Detractors (0–6) yields a score from −100 to +100.',
      'The Bradford Factor (B = S² × D) quantifies operational disruption caused by unplanned short-term absences over a rolling 52-week window, where S is the number of separate absence spells and D is total days absent. In the United States, it must be deployed strictly as an early-support diagnostic—never as an automated punishment trigger.',
    ],
    definitionTable: {
      headers: ['Metric Tier / Band', 'Score Range', 'Operational Interpretation', 'Compliant HR Response'],
      rows: [
        ['eNPS Critical Zone', '−100 to −1', 'Systemic morale or manager friction', 'Confidential listening & root-cause plan'],
        ['eNPS Healthy Baseline', '+10 to +30', 'Solid engagement w/ normal pockets', 'Targeted team-level improvements'],
        ['eNPS Exceptional Zone', '+40 to +100', 'Strong culture & referral tailwinds', 'Sustain norms; watch rapid-growth drag'],
        ['Bradford Normal (52-wk)', '0 – 49 pts', 'Routine low-frequency absence', 'No action needed'],
        ['Bradford Elevated / Support', '125 – 250+ pts', 'High disruption from frequent short spells', 'Verify protected leave FIRST; supportive check-in'],
      ],
    },
    driversHeading: 'Strategic Value & US Workplace Drivers',
    driversIntro:
      'Exit surveys arrive too late to save regrettable talent. Pairing quarterly eNPS with compliant absence-pattern monitoring gives People leaders 60–120 days of early intervention lead time.',
    driversPoints: [
      {
        lead: 'Detects Quiet Disengagement Early:',
        body: 'Drops of ≥15 eNPS points inside a single department or manager span frequently precede voluntary resignation waves by one to two quarters.',
      },
      {
        lead: 'Separates Operational Strain From Illness:',
        body: 'Clusters of Monday/Friday short-term absences inside one shift or warehouse zone often point to scheduling rigidity, supervisor friction, or burnout rather than health.',
      },
      {
        lead: 'Strengthens Employer Referral Channels:',
        body: 'Organizations above +30 eNPS convert employee referrals at higher rates and lower Cost-per-Hire.',
      },
      {
        lead: 'Connects Sentiment to Financial Results:',
        body: 'Cross-slicing eNPS with 90-day new-hire retention and compa-ratio reveals exact morale drivers backed by budget evidence.',
      },
    ],
    hubsHeading: 'Key US Protected-Leave Rules & Engagement Platforms',
    hubsIntro:
      'Any attendance metric deployed in the United States must strictly carve out federal and state-mandated job-protected leave categories.',
    hubsTable: {
      headers: ['US Protected Leave Regime', 'Scope / Coverage', 'Bradford Exclusion Rule'],
      rows: [
        ['Federal FMLA (50+ FTE)', 'Up to 12 wks serious health/family', 'MUST exclude 100% (no-fault points banned)'],
        ['Federal ADA & PWFA', 'Reasonable medical/pregnancy leave', 'MUST exclude intermittent accommodation spells'],
        ['State Paid Sick Leave (CA/NY/IL/MA/NJ/WA)', 'Mandated annual paid sick days', 'MUST exclude protected sick-day occurrences'],
        ['State PFML / Workers’ Comp', 'Wage-replacement family/injury leave', 'MUST exclude entirely from disruption scoring'],
      ],
    },
    platformsNote:
      'eNPS pulse programs typically run in Culture Amp, Lattice, Qualtrics, Glint/Viva Glint, Officevibe, or Peakon, while absence codes originate in UKG, ADP, Workday, Rippling, or Deputy.',
    cyclesHeading: 'Survey Cadences & 52-Week Absence Windows',
    cyclesIntro:
      'Consistent cadence builds longitudinal trust while avoiding survey fatigue and seasonal holiday distortion.',
    cyclesCards: [
      {
        heading: 'Optimal eNPS Pulse Rhythm',
        items: [
          { lead: 'Quarterly Lightweight Pulse:', body: 'Ask 1 eNPS question + 2 rotating driver items (<2 min completion) to sustain 75%+ participation.' },
          { lead: '30-Day “You Said, We Did” Loop:', body: 'Publish top 2 themes and exact leadership commitments quickly so respondents trust anonymity.' },
          { lead: 'Minimum Privacy Floor (n ≥ 5):', body: 'Suppress department/manager score slices below 5 responses so individual ratings cannot be guessed.' },
          { lead: 'Tenure Cohort Cut:', body: 'Track Day-90 new-hire eNPS separately to validate onboarding experience.' },
        ],
      },
      {
        heading: 'Compliant Attendance Check Rhythm',
        items: [
          { lead: 'Rolling 52-Week Window:', body: 'Drop spells older than 12 months automatically so recovered employees reset cleanly.' },
          { lead: 'Pre-Score Legal Scrub:', body: 'Exclude coded FMLA, ADA, jury duty, bereavement, and statutory state sick leave BEFORE running S² × D.' },
          { lead: 'Supportive 1:1 First:', body: 'Treat elevated scores as prompts to ask “How can we support your schedule or workload?”—never automated warnings.' },
          { lead: 'Manager Calibration:', body: 'Audit team-level spikes together before attributing issues to individuals.' },
        ],
      },
    ],
    stakeholdersHeading: 'Target Audience, User Personas & Stakeholder Alignment',
    stakeholdersTable: {
      headers: ['Stakeholder Role', 'Primary Decision Question', 'Critical Output Needed'],
      rows: [
        ['CHRO / People Ops', 'Where is morale eroding before exits hit?', 'Segmented eNPS trend by dept & tenure'],
        ['HRBP / Employee Relations', 'Are frequent absences protected leave or workload strain?', 'Scrubbed Bradford report + leave cross-check'],
        ['Frontline Operations Manager', 'Which shifts need flexible scheduling or backup floaters?', 'Team spell-frequency distribution (non-protected)'],
        ['CEO / Executive Team', 'Does our engagement trajectory support hiring & referrals?', 'Quarterly eNPS vs. attrition correlation'],
      ],
    },
    implementationHeading: 'Step-by-Step eNPS & Compliant Bradford Blueprint',
    prerequisites: [
      { lead: 'True Third-Party Anonymity:', body: 'Guarantee minimum n ≥ 5 reporting thresholds and never export raw row-level manager views.' },
      { lead: 'Clean Leave Reason Codes:', body: 'Distinguish Unexcused/Unplanned Non-Protected Absence from FMLA, ADA, Paid Sick, PTO, and Workers’ Comp in HRIS.' },
      { lead: 'Legal Sign-Off on Attendance Policy:', body: 'Confirm any absence-review threshold complies with local “no-fault attendance” restrictions (strict in CA/NY/IL/MA).' },
      { lead: 'Executive Action Commitment:', body: 'Do not launch a pulse survey unless leadership commits to sharing results within 14–30 days.' },
    ],
    executionSteps: [
      'Calculate eNPS: (% Responses 9–10 minus % Responses 0–6) × 100. Verify total responses ≥ 60% of eligible population for representativeness.',
      'Segment eNPS anonymously by department, tenure band (<90d, 3–12m, 1–3y, 3y+), and work mode (Remote/Hybrid/On-site).',
      'Filter 52-week attendance logs strictly to NON-protected unplanned absence spells (removing FMLA, ADA, statutory sick, holidays, and approved PTO).',
      'Compute Bradford Score = S² × D per eligible schedule record to spot recurring disruption pockets.',
      'Route any high score through HR Compliance review before any manager conversation begins.',
    ],
    codeFilename: 'enps_and_bradford_audit.sql',
    codeSnippet: `-- Quarterly eNPS & Protected-Leave-Scrubbed Bradford Check (ANSI SQL)
WITH enps_summary AS (
  SELECT
    department,
    COUNT(*) AS responses,
    ROUND(100.0 * (
      COUNT(CASE WHEN score >= 9 THEN 1 END) -
      COUNT(CASE WHEN score <= 6 THEN 1 END)
    ) / NULLIF(COUNT(*), 0), 1) AS enps_score
  FROM pulse_responses
  WHERE quarter = '2026-Q3'
  GROUP BY department
  HAVING COUNT(*) >= 5 -- Anonymity floor
),
bradford_non_protected AS (
  SELECT
    emp_id,
    department,
    COUNT(DISTINCT spell_id) AS spells_s,
    SUM(days_absent) AS days_d,
    POWER(COUNT(DISTINCT spell_id), 2) * SUM(days_absent) AS bradford_score
  FROM attendance_spells
  WHERE spell_date >= DATEADD('day', -365, CURRENT_DATE)
    AND leave_category = 'UNPLANNED_NON_PROTECTED' -- Strictly excludes FMLA/ADA/Sick
  GROUP BY emp_id, department
)
SELECT
  e.department,
  e.responses,
  e.enps_score,
  COUNT(CASE WHEN b.bradford_score >= 125 THEN 1 END) AS elevated_support_flags
FROM enps_summary e
LEFT JOIN bradford_non_protected b ON e.department = b.department
GROUP BY e.department, e.responses, e.enps_score
ORDER BY e.enps_score ASC;`,
    qualityChecksTable: {
      headers: ['Audit Check', 'Acceptance Rule', 'Failure Remedy'],
      rows: [
        ['Small-Group Privacy', 'Suppress eNPS slices with n < 5', 'Roll up small teams to parent VP org'],
        ['Protected-Leave Scrub', '0 FMLA/ADA/state sick spells in S² × D', 'Add hard WHERE filter on leave codes'],
        ['Survey Response Rate', 'Target ≥ 65%–75% completion', 'Shorten survey & verify anonymity trust'],
        ['Passive Denom Inclusion', '7–8 ratings included in total count', 'Verify denominator = all valid replies'],
      ],
    },
    benefitsHeading: 'Primary Benefits, Early Detection & Culture ROI',
    benefitsPoints: [
      { lead: '60–120 Day Early Warning:', body: 'Detects morale cracks quarters before costly regrettable resignations appear on HR scorecards.' },
      { lead: 'Pinpoints Root-Cause Interventions:', body: 'Text-themed detractor analysis shows whether frustration centers on career growth, pay transparency, tooling, or workload.' },
      { lead: 'Protects Frontline Team Fairness:', body: 'Supportive attendance check-ins reduce chronic shift burnout on teammates covering unexpected gaps.' },
      { lead: 'Lowers Recruiting Friction:', body: 'High eNPS correlates strongly with organic employee referrals and faster offer closes.' },
    ],
    risksHeading: 'Friction Points, Legal Exposure & Metric Traps',
    risksPoints: [
      { lead: 'ADA / FMLA Retaliation Claims:', body: 'Penalizing an employee automatically off raw Bradford points—without checking intermittent FMLA or disability leave—exposes employers directly to EEOC/DOL lawsuits.' },
      { lead: 'Ignoring Low Response Rate Bias:', body: 'A 25% response rate heavily skews toward either extreme fans or angry critics, distorting executive decisions.' },
      { lead: '“Survey Fatigue” Without Action:', body: 'Asking identical questions quarterly while making zero visible changes drives cynicism faster than not surveying.' },
      { lead: 'Comparing Unadjusted Functions:', body: 'Small high-stress support teams routinely post lower eNPS than HQ corporate teams—always track internal delta over time.' },
    ],
    comparisonHeading: 'eNPS vs. Full Engagement Survey vs. Bradford Factor vs. Raw Absenteeism',
    comparisonIntro:
      'Pick the right diagnostic tool depending on whether you need fast pulse sentiment, deep cultural diagnosis, or schedule-disruption insight.',
    comparisonTable: {
      headers: ['Metric', 'Type', 'Primary Strength', 'Key Limitation'],
      rows: [
        ['eNPS (−100 to +100)', 'Pulse sentiment', 'Ultra-fast, easy trendline benchmarking', 'No root cause without follow-up text'],
        ['Full Engagement Survey', 'Comprehensive', 'Pinpoints manager, growth, & comp drivers', 'Longer; best run 1–2× per year'],
        ['Bradford Factor (S² × D)', 'Absence pattern', 'Highlights disruptive frequent short spells', 'High US legal risk if FMLA/sick un-scrubbed'],
        ['Absenteeism Rate (%)', 'Capacity loss', 'Clean workforce scheduling & payroll %', 'Treats 1×10d identically to 5×2d spells'],
      ],
    },
    expertsHeading: 'Expert Perspectives & Common People-Science Debates',
    expertsDebates: [
      {
        heading: 'Debate 1: Is the Bradford Factor Safe to Use in the United States?',
        body: 'Originating in UK manufacturing research, the Bradford Factor carries substantial legal friction in the US if tied mechanically to warnings or terminations because of FMLA, ADA, and state paid sick leave laws. Modern US HR leaders use it purely as a scrubbed, non-punitive operational signal for shift support and flexible scheduling conversations.',
      },
      {
        heading: 'Debate 2: Single-Question eNPS vs. Multi-Factor Engagement Index',
        body: 'Organizational psychologists note that eNPS compresses complex feelings into one recommendation score, so pairing it with 2–3 targeted driver items (e.g., “I see clear growth here,” “My workload is sustainable”) produces dramatically clearer action plans.',
      },
    ],
    scenarioHeading: 'Real-World Scenario: 200-Employee Pulse + Two Absence Patterns',
    scenarioContext:
      'A US company surveys 250 employees and receives 200 anonymous responses (80% participation): 90 Promoters (9–10), 70 Passives (7–8), and 40 Detractors (0–6). Separately, Operations compares two employees with 10 total non-protected absent days in 52 weeks.',
    scenarioMetrics: [
      { label: 'Company eNPS Score', value: '+25', sublabel: '45% Prom − 20% Detr', tone: 'teal' },
      { label: 'Participation Rate', value: '80.0%', sublabel: '200 ÷ 250 eligible staff', tone: 'default' },
      { label: 'Employee A (1 × 10d)', value: '10 pts', sublabel: '1² × 10 (single recovery)', tone: 'blue' },
      { label: 'Employee B (5 × 2d)', value: '250 pts', sublabel: '5² × 10 (support check-in)', tone: 'amber' },
    ],
    scenarioFinding:
      'Both employees missed identical total days (10), yet Employee B’s 5 separate short spells triggered 25× more team schedule disruption. After confirming zero FMLA/ADA/state sick-leave overlap, a supportive conversation revealed childcare handoff friction—solved permanently by shifting start time 30 minutes later.',
    emergingHeading: 'Emerging Topics, Modern Stacks & Current Shifts',
    emergingPoints: [
      { lead: 'Passive Sentiment & Workload Blending:', body: 'People analytics teams combine eNPS with meeting-load, PTO-underutilization, and overtime spikes to spot burnout faster.' },
      { lead: 'AI Open-Text Theme Synthesis:', body: 'De-identified NLP summaries cluster hundreds of free-text pulse comments into actionable themes while hiding writing-style fingerprints.' },
      { lead: 'Flexible-Shift Autonomy:', body: 'Replacing rigid attendance points with shift-swapping apps cuts unplanned short-term absences dramatically in frontline US sectors.' },
    ],
    futureHeading: 'Future Trends & Long-Term Trajectory',
    futureIntro:
      'Listening strategies are shifting away from annual static surveys and punitive attendance trackers toward continuous, supportive feedback loops.',
    futurePoints: [
      { lead: 'Lifecycle Micro-Pulses:', body: 'Triggered automatically at Day 30, Day 90, promotion, and return-from-leave moments to fix friction instantaneously.' },
      { lead: 'Stronger US No-Fault Attendance Limits:', body: 'State and local laws increasingly restrict automatic point-based discipline for health-related absences, favoring individualized accommodation dialogues.' },
      { lead: 'eNPS-to-Attrition Board Attribution:', body: 'Executive packs increasingly model projected voluntary turnover sensitivity directly from quarterly eNPS shifts.' },
    ],
    nextStepsSummary:
      'Use eNPS and compliant absence diagnostics together to detect disengagement early while keeping US protected-leave compliance airtight.',
    nextStepsList: [
      'Compute your latest pulse eNPS and compare single-spell vs. multi-spell absence patterns in the calculator above.',
      'Enforce a strict minimum n ≥ 5 anonymity threshold before sharing department or team eNPS slices.',
      'Audit HRIS attendance codes to exclude 100% of FMLA, ADA, workers’ comp, and statutory paid sick leave from Bradford math.',
      'Publish a concrete 30-day action summary after every pulse cycle to sustain high employee participation.',
    ],
    tocLabels: {
      comparison: '09. eNPS vs. Survey vs. Bradford',
      scenario: '11. 200-Reply Pulse Scenario',
    },
  },

  'local-csv-audit': {
    toolId: 'local-csv-audit',
    overviewSummary:
      'A Zero-Upload CSV Roster Attrition & Pay-Equity Analyzer lets US HR and People Analytics teams compute department headcount, attrition rates, compa-ratios, and median gender pay gaps 100% locally inside browser memory—with zero server upload, zero cloud storage, and zero PII transmission. Under strict California CCPA/CPRA employee privacy rules, state pay-data reporting mandates (CA SB 1162, IL, MA), and Equal Pay Act audits, browser-local processing gives instant diagnostic visibility without exposing raw salary rosters.',
    executiveTakeaways: [
      {
        lead: 'Zero bytes leave your browser:',
        body: 'All CSV parsing and aggregation execute inside local JavaScript memory (FileReader)—closing or refreshing the tab immediately erases every loaded row.',
      },
      {
        lead: 'Use median pay gap—never mean alone:',
        body: 'A single executive outlier skews average (mean) salary sharply; median comparison shows the true midpoint employee experience within each cohort.',
      },
      {
        lead: 'Always progress from unadjusted to adjusted:',
        body: 'An unadjusted company-wide gap reflects job-level and functional mix (e.g., engineering vs. admin). Always control for grade, role family, tenure, and US state before concluding bias.',
      },
      {
        lead: 'Drop SSNs and raw names before auditing:',
        body: 'Data minimization is core privacy hygiene. Include only Department, Level, State, Gender/Cohort, Base Salary, Midpoint, and Status (Active/Exited).',
      },
      {
        lead: 'Use privilege counsel for formal legal audits:',
        body: 'Use browser-local CSV scans for exploratory hygiene checks, then route formal multi-variable pay-equity remediation studies through outside employment counsel.',
      },
    ],
    definitionHeading: 'Technical Definition, Scope & Local Processing Architecture',
    definitionParagraphs: [
      'A Zero-Upload CSV Pay-Equity & Attrition Audit ingests a de-identified structured employee roster directly inside the client browser sandbox and outputs aggregated department KPIs: active headcount, exit attrition %, average compa-ratio, and unadjusted median pay gap percentage.',
      'Unadjusted Median Pay Gap calculates ((Median Group A Pay − Median Group B Pay) ÷ Median Group A Pay) × 100. Controlled (Adjusted) Pay Gap evaluates unexplained variance remaining after matching identical job level, function, geographic tier, and relevant experience.',
    ],
    definitionTable: {
      headers: ['CSV Column', 'Required Format', 'Privacy Safe? (No Direct PII)'],
      rows: [
        ['Department / Function', 'Text (e.g., Engineering, Sales, Ops)', 'Yes — aggregate grouping only'],
        ['Gender / Cohort Tag', 'F / M / Non-Binary / Undisclosed', 'Yes — strip names & emails'],
        ['Base Salary (USD)', 'Numeric annual base (no $ or commas needed)', 'Yes — de-identified number'],
        ['Band Midpoint (USD)', 'Numeric market target for level/state', 'Yes — computes compa-ratio'],
        ['Status', 'Active or Exited', 'Yes — drives department attrition %'],
      ],
    },
    driversHeading: 'Strategic Value & US Privacy/Equity Drivers',
    driversIntro:
      'HR leaders face twin pressures: tightening employee data-privacy liabilities and expanding state-level equal-pay and pay-data reporting mandates.',
    driversPoints: [
      {
        lead: 'Zero Cloud-Leak Exposure:',
        body: 'Pasting raw employee payroll spreadsheets into unapproved third-party web tools or public AI chatbots violates corporate infosec policies and NDAs.',
      },
      {
        lead: 'California CRD & Illinois Pay-Data Prep:',
        body: 'Employers with 100+ staff in CA (or covered IL entities) must file annual demographic pay-band snapshots—catching gaps internally first avoids nasty audit surprises.',
      },
      {
        lead: 'Detects Intersectional Attrition Gaps:',
        body: 'Viewing attrition % beside compa-ratio spread quickly reveals whether underpaid cohorts are exiting faster than peers.',
      },
      {
        lead: 'Instant Board-Ready Aggregates:',
        body: 'Exports clean PII-free summary CSV tables ready for executive decks without waiting days on BI ticket queues.',
      },
    ],
    hubsHeading: 'Key US Pay-Equity Jurisdictions & Dedicated Platforms',
    hubsIntro:
      'State pay-equity statutes in the United States are significantly stricter than the federal Equal Pay Act alone—often banning salary-history questions and expanding “substantially similar work” standards.',
    hubsTable: {
      headers: ['US State / Federal Law', 'Key Requirement', 'Annual Reporting Mandate'],
      rows: [
        ['Federal Equal Pay Act / Title VII', 'Equal pay for equal work; non-discrimination', 'EEOC EEO-1 Component 1 (100+ FTE)'],
        ['California (SB 1162 & CPRA)', 'Broad “substantially similar” + employee privacy', 'Annual CRD Pay Data Report (100+ FTE)'],
        ['Illinois (Equal Pay Registration)', 'Mandatory equity certification every 2 years', '100+ IL employees filing'],
        ['Massachusetts, NY, NJ, WA, CO', 'Strict salary-history bans & transparency', 'Strong private-right-of-action remedies'],
      ],
    },
    platformsNote:
      'For formal regression-based pay-equity studies under attorney-client privilege, enterprises pair browser-local pre-checks with Syndio, Trusaic, PayAnalytics, Figures, Lattice, or specialized labor economists alongside HRIS exports from Workday, Rippling, ADP, or BambooHR.',
    cyclesHeading: 'Audit Cadences & Safe Data-Handling Workflow',
    cyclesIntro:
      'Embedding lightweight local checks into regular compensation gates keeps gaps small instead of letting them compound over years.',
    cyclesCards: [
      {
        heading: 'Annual Pay-Equity Calendar',
        items: [
          { lead: 'Pre-Merit Cycle (Q4/Q1):', body: 'Run browser-local roster check to size targeted remediation dollars inside next year’s budget.' },
          { lead: 'Post-Merit Simulation:', body: 'Re-upload final proposed merit CSV locally to confirm discretionary manager edits did not widen gaps.' },
          { lead: 'Annual Filing Prep (Mar–May):', body: 'Reconcile state CRD/EEO-1 demographic pay bands against clean payroll exports.' },
          { lead: 'Ad-Hoc Acquisition Check:', body: 'Quickly scan de-identified target-company CSVs during M&A diligence before harmonizing bands.' },
        ],
      },
      {
        heading: 'Zero-Upload Privacy Checklist',
        items: [
          { lead: 'Strip Direct Identifiers:', body: 'Delete Name, SSN, Email, DOB, and Street Address columns locally in Excel BEFORE opening.' },
          { lead: 'Run In Browser Sandbox:', body: 'Verify processing stays client-side with zero external network POST calls.' },
          { lead: 'Export Aggregates Only:', body: 'Download department-level summary rows—never circulate raw row-level compensation files by email.' },
          { lead: 'Close Tab When Done:', body: 'Flush local RAM state immediately after exporting your sanitized summary.' },
        ],
      },
    ],
    stakeholdersHeading: 'Target Audience, User Personas & Stakeholder Alignment',
    stakeholdersTable: {
      headers: ['Stakeholder Role', 'Primary Decision Question', 'Critical Output Needed'],
      rows: [
        ['Total Rewards / Comp Lead', 'Where are unadjusted gaps or lagging compa-ratios?', 'Department median pay & compa-ratio spread'],
        ['CISO / Data Privacy Lead', 'Is employee salary PII leaving corporate devices?', 'Verified zero-upload client-side architecture'],
        ['General Counsel', 'Should we trigger a privileged formal regression?', 'Directional high-risk cohort flags only'],
        ['CHRO / Exec Sponsor', 'Which departments show coupled low pay + high exits?', 'Dept attrition % vs. pay-gap matrix'],
      ],
    },
    implementationHeading: 'Step-by-Step Zero-Upload CSV Audit Blueprint',
    prerequisites: [
      { lead: 'De-Identified CSV Export:', body: 'Export strictly 5 minimal columns (Department, Gender, Salary, BandMidpoint, Status) from your HRIS.' },
      { lead: 'Consistent Base-Pay Annualization:', body: 'Convert hourly wages (Rate × 2,080) and part-time salaries to full-time equivalent (1.0 FTE) annualized USD before uploading.' },
      { lead: 'Clean Categorical Labels:', body: 'Standardize department names (e.g., avoid splitting “Eng”, “Engineering”, and “R&D” into duplicate buckets).' },
      { lead: 'Modern Browser Session:', body: 'Run locally inside Chrome, Safari, Edge, or Firefox—even offline once loaded.' },
    ],
    executionSteps: [
      'Prepare a clean UTF-8 CSV file containing only de-identified role attributes, annualized base pay, midpoint, and Active/Exited status.',
      'Drop the file into the browser-local analyzer above (or click “Load Sample 24-Row Roster” to verify formatting).',
      'Inspect overall and department-level attrition %, median pay gap %, and average compa-ratio spread.',
      'Flag any department showing both a ≥5-point median pay gap AND elevated regrettable exits for controlled regression review.',
      'Export the aggregated summary CSV (zero row-level PII) and close the browser tab to clear memory.',
    ],
    codeFilename: 'pay_equity_prep_check.sql',
    codeSnippet: `-- De-Identified CSV Export Query (Zero PII) for Local Browser Audit (ANSI SQL)
SELECT
  department,
  gender_category AS gender,
  CASE
    WHEN pay_type = 'HOURLY' THEN ROUND(hourly_rate * 2080, 0)
    ELSE ROUND(annual_base_usd / NULLIF(fte_ratio, 0), 0)
  END AS annualized_fte_salary_usd,
  ROUND(band_midpoint_usd, 0) AS band_midpoint_usd,
  CASE
    WHEN term_date IS NOT NULL AND term_date >= DATEADD('day', -365, CURRENT_DATE) THEN 'Exited'
    ELSE 'Active'
  END AS status
FROM employee_master
WHERE worker_type = 'W2_REGULAR'
  AND (term_date IS NULL OR term_date >= DATEADD('day', -365, CURRENT_DATE));
-- Notice: NO name, email, SSN, employee_id, or DOB exported.`,
    qualityChecksTable: {
      headers: ['Audit Check', 'Acceptance Rule', 'Failure Remedy'],
      rows: [
        ['Zero PII Export', '0 names, SSNs, emails, or DOBs in CSV', 'Delete identifier columns before loading'],
        ['Part-Time FTE Normalization', 'All salaries expressed at 1.0 FTE annual base', 'Divide part-time base by FTE ratio (e.g., 0.5)'],
        ['Small-Cell Caution', 'Avoid drawing conclusions on n < 5 per group', 'Roll up small departments to division level'],
        ['Control-Variable Awareness', 'Do not equate unadjusted gap w/ legal bias', 'Run grade/state-controlled follow-up audit'],
      ],
    },
    benefitsHeading: 'Primary Benefits, Privacy Assurance & Speed',
    benefitsPoints: [
      { lead: 'Zero Third-Party Data Exposure:', body: 'Eliminates vendor security questionnaires and DPA delays for rapid exploratory HR audits.' },
      { lead: 'Instant Cross-Functional Insight:', body: 'Combines attrition, compa-ratio, and median pay gap in seconds without complex pivot tables.' },
      { lead: 'Early Equal-Pay Remediation:', body: 'Catching unexplained 4%–6% gaps internally costs far less than defending statutory regulatory inquiries.' },
      { lead: 'Clean Executive Outputs:', body: 'Summary downloads communicate aggregated metrics safely with zero individual salary leakage.' },
    ],
    risksHeading: 'Friction Points, Privacy Traps & Analytical Misreads',
    risksPoints: [
      { lead: 'Mixing Hourly & Salaried Bases:', body: 'Uploading an unannualized $30/hr wage beside a $90,000 salary destroys median and compa-ratio calculations immediately.' },
      { lead: 'Treating Unadjusted Gap as Final Proof:', body: 'An 11% unadjusted gap caused by more men holding VP Engineering roles tells a representation story—not necessarily unequal pay for identical work.' },
      { lead: 'Skipping Legal Privilege on Remediation:', body: 'Informal emails saying “we clearly underpay women in Ops” outside attorney-client privilege create discoverable litigation exhibits.' },
      { lead: 'Forgetting Variable Pay & Equity:', body: 'Base-only audits miss disparities in sales commissions, bonuses, or RSU refresh grants.' },
    ],
    comparisonHeading: 'Browser-Local CSV Audit vs. Cloud SaaS Equity Tools vs. Legal Regression',
    comparisonIntro:
      'Match audit depth and privacy governance cleanly to the decision at hand.',
    comparisonTable: {
      headers: ['Approach', 'Data Leaves Device?', 'Controls Grade/Tenure?', 'Best Use Case'],
      rows: [
        ['Browser-Local CSV Analyzer', 'No (0 server upload)', 'Dept-level & compa-ratio', 'Fast private hygiene & board preview'],
        ['Dedicated SaaS (e.g., Syndio)', 'Yes (encrypted cloud)', 'Yes (multi-variable)', 'Ongoing enterprise monitoring & CRD'],
        ['Privileged Counsel Regression', 'NDA secure transfer', 'Yes (full statistical)', 'Legal defensibility & formal remediation'],
      ],
    },
    expertsHeading: 'Expert Perspectives & Common Pay-Equity Debates',
    expertsDebates: [
      {
        heading: 'Debate 1: Unadjusted vs. Adjusted Pay Gap Reporting',
        body: 'Public activists and European regulations emphasize unadjusted pay gaps to highlight representation ceilings, while US employment defense counsel focuses strictly on controlled (adjusted) gaps comparing identical work. Mature People teams track and explain BOTH transparently.',
      },
      {
        heading: 'Debate 2: Running Pre-Checks In-House vs. Always Through Counsel',
        body: 'Exploratory browser-local checks help People Ops keep data clean, while formal statistical pay-equity audits aimed at legal compliance should always engage outside employment counsel to preserve attorney-client privilege.',
      },
    ],
    scenarioHeading: 'Real-World Scenario: 24-Row Pre-Merit Roster Check',
    scenarioContext:
      'A US mid-market operations lead exports a de-identified 24-row department sample (Sales & Engineering; zero names or IDs) into the browser-local tool to test attrition and median pay parity prior to Q1 merit planning.',
    scenarioMetrics: [
      { label: 'Data Uploaded to Cloud', value: '0 Bytes', sublabel: '100% local JS memory', tone: 'teal' },
      { label: 'Unadjusted Median Gap', value: '7.4%', sublabel: 'Prompts level-split check', tone: 'amber' },
      { label: 'Avg Compa-Ratio Diff', value: '2.8 pts', sublabel: 'Controlled vs. midpoint', tone: 'blue' },
      { label: 'Audit Runtime', value: '< 1 sec', sublabel: 'Instant aggregated CSV', tone: 'default' },
    ],
    scenarioFinding:
      'Splitting by job level revealed the 7.4% unadjusted gap stemmed primarily from fewer women in L5 Principal roles—pointing to a promotion-velocity opportunity—while L3/L4 compa-ratio spread sat tightly at 2.8 points (within healthy variance).',
    emergingHeading: 'Emerging Topics, Modern Stacks & Current Shifts',
    emergingPoints: [
      { lead: 'Client-Side WebAssembly Analytics:', body: 'Modern privacy-first analytics (including DuckDB-Wasm and pure JS sandboxes) let HR inspect huge multi-thousand-row CSVs securely on laptops.' },
      { lead: 'CPRA Employee-Data Enforcement:', body: 'California ended its B2B/employee exemption, making HR data minimization a legal obligation rather than just IT preference.' },
      { lead: 'Integrated Equity + Mobility Tracking:', body: 'Leading firms audit promotion rates alongside pay bands so representation gaps shrink over time.' },
    ],
    futureHeading: 'Future Trends & Long-Term Trajectory',
    futureIntro:
      'Privacy-preserving analytics and continuous equity diagnostics are converging as regulatory transparency demands expand globally.',
    futurePoints: [
      { lead: 'State-by-State Pay-Data Expansion:', body: 'Following CA and IL, additional US states are drafting annual demographic pay-reporting requirements for mid-to-large employers.' },
      { lead: 'Zero-Knowledge & Local-First HR Tools:', body: 'Corporate security reviewers increasingly favor local-memory utilities for exploratory payroll and roster diagnostics.' },
      { lead: 'Total-Comp Equity Standards:', body: 'Audits are expanding beyond base salary to include target bonus, commission attainment, and RSU equity awards.' },
    ],
    nextStepsSummary:
      'Inspect your de-identified roster safely in browser memory before sharing summary metrics or kicking off formal merit cycles.',
    nextStepsList: [
      'Strip all direct PII columns (Name, SSN, Email, DOB) and normalize part-time/hourly pay to 1.0 FTE annual base USD.',
      'Drop the file into the zero-upload analyzer above (or explore using the built-in 24-row sample roster).',
      'Compare department attrition % alongside compa-ratio spreads and median gaps before jumping to conclusions.',
      'Escalate any controlled gap >3%–5% to outside employment counsel for privileged statistical review.',
    ],
    tocLabels: {
      comparison: '09. Local vs. SaaS vs. Counsel',
      scenario: '11. 24-Row Local Audit Case',
    },
  },

  'hr-roi-ratio': {
    toolId: 'hr-roi-ratio',
    overviewSummary:
      'An HR-to-Employee Ratio, Revenue-per-FTE & Training ROI Calculator benchmarks People team staffing against company scale (typically 1.0–1.5 HR FTE per 100 employees in US mid-market firms), evaluates organizational productivity via Revenue per FTE, and calculates L&D financial return using the Phillips/Kirkpatrick ROI formula: ((Net Monetary Benefit − Program Cost) ÷ Program Cost) × 100%. Together, these metrics help CHROs justify HRIS automation, balance People Ops workload, and defend training budgets in CFO reviews.',
    executiveTakeaways: [
      {
        lead: 'Mid-market norm is 1.0–1.5 HR per 100 staff:',
        body: 'Small firms (<250 staff) average ~1.8/100 (1:55); mid-market firms average ~1.3/100 (1:75); large enterprises scale toward ~1.0/100 (1:100+) via shared services and HRIS automation.',
      },
      {
        lead: 'Define HR scope consistently:',
        body: 'Clarify whether Recruiting/TA, Payroll, and L&D sit inside your HR FTE numerator—mixing scopes invalidates external benchmark comparisons.',
      },
      {
        lead: 'Revenue-per-FTE needs margin context:',
        body: 'SaaS businesses average $200k–$350k+ Revenue/FTE, while staffing or retail firms operate at much lower figures due to direct labor intensity.',
      },
      {
        lead: 'Training ROI beats course completions:',
        body: 'Stop reporting “94% watched the video.” Measure Phillips Level 5 ROI by comparing net retention, error-reduction, or productivity dollars against total program + attendee-time cost.',
      },
      {
        lead: 'Under-staffed HR creates hidden risk:',
        body: 'Running 1 HR generalist for 180+ multi-state employees triggers burnout, slow hiring, payroll compliance errors, and rising regrettable attrition.',
      },
    ],
    definitionHeading: 'Technical Definition, Scope & Productivity Formulas',
    definitionParagraphs: [
      'HR-to-Employee Ratio expresses People department capacity per 100 active employees: (HR FTEs ÷ Total Active FTEs) × 100. Higher ratios reflect either early-stage lack of automation, heavy blue-collar/union compliance complexity, or aggressive in-house recruiting volume.',
      'Training ROI (Phillips ROI Methodology Level 5) evaluates whether an L&D initiative returned more financial value than it consumed—subtracting full program costs (vendor fees, facilitator pay, attendee salary hours) from isolated net business benefits before dividing by total cost.',
    ],
    definitionTable: {
      headers: ['Metric', 'Standard Formula', 'US Mid-Market Norm (250–2,500 FTE)'],
      rows: [
        ['HR-to-Employee Ratio', '(HR FTE ÷ Total Employees) × 100', '1.0 – 1.5 HR per 100 (1:65–1:100)'],
        ['Revenue per FTE', 'Annual Revenue ÷ Average Total FTE', '$180k – $350k+ (sector-dependent)'],
        ['HR Expense Factor', 'Total HR Dept Spend ÷ Total Operating Expense', '1.0% – 2.2% of total company OpEx'],
        ['Training ROI (Phillips L5)', '((Net Benefit − Total Cost) ÷ Total Cost) × 100%', '+50% to +200%+ for targeted programs'],
      ],
    },
    driversHeading: 'Strategic Value & US People-Ops Efficiency Drivers',
    driversIntro:
      'CFOs increasingly require People leaders to treat HR headcount, HRIS tools, and learning budgets as capital allocation decisions with measurable operational return.',
    driversPoints: [
      {
        lead: 'Right-Sizes People Team Capacity:',
        body: 'Quantifies objectively when hyper-growth pushes HR workload past sustainable compliance thresholds (e.g., expanding from 150 to 300 employees across 12 US states).',
      },
      {
        lead: 'Justifies HRIS & Automation Spend:',
        body: 'Investing $45,000/yr in automated onboarding and payroll workflows often unlocks 0.8 FTE of freed specialist bandwidth—beating an extra generalist hire.',
      },
      {
        lead: 'Protects L&D During Budget Cuts:',
        body: 'Programs demonstrating verified +120% retention or error-reduction ROI survive downturns when generic “perk” catalogs get cut.',
      },
      {
        lead: 'Tracks Operating Leverage:',
        body: 'Rising Revenue-per-FTE demonstrates healthy scaling efficiency during Series B–D growth and public-company earnings prep.',
      },
    ],
    hubsHeading: 'Key US Sector Ratios & People Analytics Platforms',
    hubsIntro:
      'Industry complexity, unionization, and multi-state hourly turnover shift optimal HR staffing ratios materially across US sectors.',
    hubsTable: {
      headers: ['US Industry / Company Stage', 'Typical HR per 100 FTE', 'Key Staffing Complexity Driver'],
      rows: [
        ['Startup / SMB (< 250 FTE)', '1.5 – 2.5', 'No shared services; building policies from scratch'],
        ['Mid-Market SaaS / Tech (250–2,500)', '1.0 – 1.5', 'High TA velocity, equity, multi-state remote'],
        ['Healthcare / Manufacturing / Union', '1.4 – 2.0', 'Shift scheduling, safety/OSHA, CBA grievances'],
        ['Enterprise (2,500+ FTE)', '0.7 – 1.1', 'Tiered COEs + self-service HRIS scale'],
      ],
      numericCols: [1],
    },
    platformsNote:
      'HR operational ratios and L&D attribution tie together across Workday, UKG, ADP, Rippling, BambooHR, LMS platforms (Docebo, Lattice Grow, Lessonly/Seismic), and BI stacks (Tableau, Looker, Visier).',
    cyclesHeading: 'Planning Cadences & Phillips 5-Level Evaluation Timeline',
    cyclesIntro:
      'Tie HR staffing reviews to annual operating plans and measure training ROI on realistic 90-to-180-day behavior-transfer clocks.',
    cyclesCards: [
      {
        heading: 'HR Capacity Review Cadence',
        items: [
          { lead: 'Annual AOP Planning (Q4):', body: 'Align HR FTE additions directly against projected headcount, recruiting volume, and new state registrations.' },
          { lead: 'Mid-Year Burnout Check:', body: 'Audit open ER cases, payroll tickets, and active requisitions per specialist.' },
          { lead: 'M&A Integration Surge:', body: 'Temporarily relax ratios (+0.3–0.5/100) during 6–12 month post-merger harmonization.' },
          { lead: 'Quarterly Rev/FTE Track:', body: 'Present Revenue-per-FTE alongside total employment cost trend inside board decks.' },
        ],
      },
      {
        heading: 'Kirkpatrick / Phillips Training ROI Clock',
        items: [
          { lead: 'Day 0 (Level 1 — Reaction):', body: 'Immediate learner relevance pulse score.' },
          { lead: 'Day 14 (Level 2 — Learning):', body: 'Practical skill assessment or role-play pass rate.' },
          { lead: 'Day 60–90 (Level 3 — Behavior):', body: 'Manager observation of applied coaching or workflow habits.' },
          { lead: 'Month 6–12 (Levels 4–5 — Impact & ROI):', body: 'Isolate retention, sales lift, or error savings ÷ full program cost.' },
        ],
      },
    ],
    stakeholdersHeading: 'Target Audience, User Personas & Stakeholder Alignment',
    stakeholdersTable: {
      headers: ['Stakeholder Role', 'Primary Decision Question', 'Critical Output Needed'],
      rows: [
        ['CHRO / VP People', 'Do we have the right HR team size and L&D impact?', 'Ratio vs. peer benchmark + Training ROI %'],
        ['CFO / CEO', 'Is total talent investment scaling productively?', 'Revenue-per-FTE & HR Expense Factor %'],
        ['VP Learning & Development', 'Which workshops actually move business KPIs?', 'Phillips Level 5 ROI & cost per learner'],
        ['People Ops Manager', 'Where should automation replace manual tickets?', 'HR tickets/FTE & onboarding cycle time'],
      ],
    },
    implementationHeading: 'Step-by-Step HR Ratio & Training ROI Blueprint',
    prerequisites: [
      { lead: 'Standardized HR FTE Definition:', body: 'Specify clearly whether Core HR (HRBP/Ops/Comp/ER) is reported separately from high-variance Recruiting (TA) headcount.' },
      { lead: 'Full Training Cost Capture:', body: 'Include vendor invoices, LMS licenses, facilitator time, travel, AND learner wage hours lost during training.' },
      { lead: 'Conservative Benefit Isolation:', body: 'Apply an adjustment factor (e.g., 50%–70% confidence) when attributing retention or sales lifts solely to training.' },
      { lead: 'Consistent FTE Denominator:', body: 'Use 40h-basis FTEs (never raw mixed part-time counts) for Revenue-per-FTE and HR ratios.' },
    ],
    executionSteps: [
      'Sum dedicated HR FTEs (splitting Core HR vs. TA if hiring surges distort benchmarks) and divide by Total Active FTEs × 100.',
      'Calculate Revenue per FTE = Trailing 12-Month Revenue ÷ Average Total FTE.',
      'Total full Training Program Cost = Direct Vendor/Materials + Internal Design Time + (Attendee Hours × Avg Loaded Hourly Rate).',
      'Estimate isolated Net Business Benefit (e.g., prevented exits × replacement cost, reduced rework hours, or quota uplift) × conservative confidence factor.',
      'Compute Training ROI % = ((Net Benefit − Total Cost) ÷ Total Cost) × 100 and report alongside payback months.',
    ],
    codeFilename: 'hr_ratio_training_roi.sql',
    codeSnippet: `-- Quarterly HR Staffing Ratio & Training ROI Summary (ANSI SQL)
WITH org_counts AS (
  SELECT
    SUM(CASE WHEN dept_group = 'CORE_HR' THEN fte_ratio ELSE 0 END) AS core_hr_fte,
    SUM(CASE WHEN dept_group = 'TALENT_ACQ' THEN fte_ratio ELSE 0 END) AS ta_fte,
    SUM(fte_ratio) AS total_fte
  FROM active_headcount_snapshot
  WHERE snapshot_date = DATE '2026-09-30'
),
ld_roi AS (
  SELECT
    program_name,
    SUM(direct_cost_usd + learner_time_cost_usd) AS total_cost_usd,
    SUM(isolated_benefit_usd) AS total_benefit_usd
  FROM ld_program_outcomes
  WHERE eval_year = 2026
  GROUP BY program_name
)
SELECT
  ROUND(100.0 * o.core_hr_fte / NULLIF(o.total_fte, 0), 2) AS core_hr_per_100,
  ROUND(100.0 * (o.core_hr_fte + o.ta_fte) / NULLIF(o.total_fte, 0), 2) AS total_people_per_100,
  l.program_name,
  ROUND(100.0 * (l.total_benefit_usd - l.total_cost_usd) / NULLIF(l.total_cost_usd, 0), 1) AS training_roi_pct
FROM org_counts o CROSS JOIN ld_roi l
ORDER BY training_roi_pct DESC;`,
    qualityChecksTable: {
      headers: ['Audit Check', 'Acceptance Rule', 'Failure Remedy'],
      rows: [
        ['Core HR vs. TA Split', 'Disclose whether recruiters are included', 'Show both Core HR & All-In People ratios'],
        ['Learner-Time Inclusion', 'Count attendee hours in Training ROI cost', 'Add avg hourly rate × training hrs'],
        ['Conservative Isolation', 'Never claim 100% of sales spike from 1 class', 'Document control group or confidence %'],
        ['40h FTE Denominator', 'Exclude 1099 vendors from HR ratio', 'Match exact W-2 active FTE count'],
      ],
    },
    benefitsHeading: 'Primary Benefits, Budget Defense & Operational Clarity',
    benefitsPoints: [
      { lead: 'Objective People Ops Headcount Cases:', body: 'Data-backed ratios secure HRBP and Payroll hires proactively before compliance errors emerge.' },
      { lead: 'Smarter L&D Portfolio Pruning:', body: 'Retires low-impact workshops and doubles down on manager-coaching programs proving real retention payback.' },
      { lead: 'Clear CFO Language:', body: 'Translates HR operations directly into Revenue-per-FTE and ROI percentages boards trust.' },
      { lead: 'Benchmarkable Automation ROI:', body: 'Tracks steady movement toward scalable enterprise HR ratios as self-service workflows mature.' },
    ],
    risksHeading: 'Friction Points, Cost Traps & Benchmark Misreads',
    risksPoints: [
      { lead: 'Chasing Lowest HR Ratio Blindly:', body: 'Driving HR down to 0.5/100 by eliminating employee relations or payroll review triggers massive FLSA and turnover losses.' },
      { lead: 'Apples-to-Oranges External Benchmarks:', body: 'Comparing a 200-person high-growth SaaS startup (heavy TA!) against a steady 5,000-person shared-services firm produces misleading ratios.' },
      { lead: 'Vanity L&D Metrics:', body: 'Counting LMS logins or attendee satisfaction smiles as “ROI” erodes Finance credibility.' },
      { lead: 'Ignoring Outsourcing (PEO):', body: 'A company using a PEO (Justworks, TriNet, Insperity) looks artificially lean internally—always count external fees in Expense Factor.' },
    ],
    comparisonHeading: 'HR-to-Employee Ratio vs. Revenue-per-FTE vs. HCROI vs. Training ROI',
    comparisonIntro:
      'Use each efficiency metric cleanly to avoid conflating staffing scale with overall profit productivity.',
    comparisonTable: {
      headers: ['Metric', 'Answers What Question?', 'Primary Stakeholder', 'Ideal Trend'],
      rows: [
        ['HR-to-Employee Ratio', 'Is People Ops appropriately staffed for size?', 'CHRO / COO', 'Balanced (~1.0–1.5/100 mid-mkt)'],
        ['Revenue per FTE', 'How much top-line revenue per employee?', 'CEO / Board', 'Steady upward scaling'],
        ['Human Capital ROI', 'Dollar return per $1 total payroll spent?', 'CFO', '≥ 1.50× sustained'],
        ['Training ROI (%)', 'Did this L&D program pay back its full cost?', 'VP L&D / CFO', 'Positive (>50%–150%+)'],
      ],
    },
    expertsHeading: 'Expert Perspectives & Common Operational Debates',
    expertsDebates: [
      {
        heading: 'Debate 1: Counting Recruiters & Payroll Inside HR-to-Employee Ratio',
        body: 'SHRM’s broad definition often rolls generalists, HRBPs, Payroll, and sometimes internal TA together—causing spikes during hiring booms. Best practice displays TWO numbers in board decks: Core HR Ratio (Ops/HRBP/Comp/L&D) and Total People Ratio (Core HR + Recruiting).',
      },
      {
        heading: 'Debate 2: Should Every Training Program Require Dollar ROI?',
        body: 'No—mandatory compliance courses (anti-harassment, cybersecurity, OSHA) exist for legal risk mitigation, not direct revenue ROI. Reserve rigorous Phillips Level 5 ROI modeling for high-budget leadership, sales-enablement, and technical upskilling investments.',
      },
    ],
    scenarioHeading: 'Real-World Scenario: 450-FTE Mid-Market Staffing & Manager Training ROI',
    scenarioContext:
      'A US B2B company ($90M revenue, 450 W-2 FTEs) operates with 6 dedicated Core HR FTEs. Last year, it spent $35,000 (direct + attendee time) on a first-line manager coaching program across 24 managers. Post-program team attrition fell by 1 exit (est. $98,000 avoided replacement cost).',
    scenarioMetrics: [
      { label: 'HR-to-Employee Ratio', value: '1.33', sublabel: '6 ÷ 450 (1:75 healthy norm)', tone: 'teal' },
      { label: 'Revenue per FTE', value: '$200k', sublabel: '$90M ÷ 450 W-2 FTEs', tone: 'blue' },
      { label: 'Total Program Cost', value: '$35k', sublabel: 'Vendor + mgr hours loaded', tone: 'default' },
      { label: 'Phillips Training ROI', value: '+180%', sublabel: '($98k − $35k) ÷ $35k', tone: 'teal' },
    ],
    scenarioFinding:
      'Preventing just one single regrettable exit covered the entire leadership training budget nearly 3× over—making renewal an effortless CFO approval while keeping HR ratio cleanly within the 1.0–1.5/100 mid-market benchmark.',
    emergingHeading: 'Emerging Topics, Modern Stacks & Current Shifts',
    emergingPoints: [
      { lead: 'AI-Assisted HR Service Delivery:', body: 'Internal policy copilots deflect routine PTO, benefits, and payroll FAQs—lifting sustainable employee-to-HR ratios by 15%–25% without cutting empathy.' },
      { lead: 'Skills-Graph Learning Attribution:', body: 'Modern LMS tools link completed certifications directly to internal mobility fills and performance ratings.' },
      { lead: 'Revenue-per-FTE Investor Scrutiny:', body: 'Public and late-stage private tech boards now track Revenue/FTE as a headline AI-leverage KPI.' },
    ],
    futureHeading: 'Future Trends & Long-Term Trajectory',
    futureIntro:
      'People departments are shifting from high-headcount administrative shops toward lean, data-literate strategic advisory teams powered by automated workflows.',
    futurePoints: [
      { lead: 'Bimodal HR Staffing:', body: 'Routine Tier-0 inquiries move to self-service automation, concentrating human HR FTEs in complex ER, org design, and exec coaching.' },
      { lead: 'Mandatory L&D Financial Rigor:', body: 'Discretionary learning budgets will increasingly compete directly against compensation and tooling investments on verified payback periods.' },
      { lead: 'Unified Productivity Scorecards:', body: 'Boards will view HR Ratio, Revenue/FTE, and HCROI side by side every quarter.' },
    ],
    nextStepsSummary:
      'Quantify your People team capacity, top-line productivity, and L&D payback cleanly before your next operating budget review.',
    nextStepsList: [
      'Enter HR FTE, total company FTE, revenue, and training cost/benefit figures in the calculator above.',
      'Separate Core HR from Recruiting headcount when benchmarking against external SHRM mid-market norms.',
      'Run Phillips Level 5 ROI on your top 1–2 discretionary leadership or sales training programs this year.',
      'Include full attendee wage hours—not just vendor invoices—when evaluating true training investment.',
    ],
    tocLabels: {
      comparison: '09. Ratio vs. Rev/FTE vs. ROI',
      scenario: '11. 450-FTE L&D ROI Case',
    },
  },

  'hcroi-absenteeism': {
    toolId: 'hcroi-absenteeism',
    overviewSummary:
      'A Human Capital ROI (HCROI), Absenteeism & Internal Mobility Calculator measures pre-tax operating return generated per dollar invested in total workforce compensation—using (Revenue − Non-Wage Operating Expenses) ÷ Total Employment Cost—alongside monthly absenteeism % and internal requisition fill share. Unlike simple Revenue-per-Employee, HCROI isolates true labor profitability for CFOs, while absenteeism and internal mobility reveal hidden burnout risk and recruiting cost savings.',
    executiveTakeaways: [
      {
        lead: 'HCROI beats Revenue per Employee:',
        body: 'Top-line Revenue/FTE ignores COGS and payroll bloat; HCROI measures exact operating dollars returned per $1 spent on W-2 wages, taxes, and benefits.',
      },
      {
        lead: '1.00× is the break-even labor floor:',
        body: 'An HCROI below 1.00× means payroll consumes more value than operations generate; healthy US businesses typically sustain 1.40× to 2.20×+.',
      },
      {
        lead: 'Never double-count wages in Non-Wage OpEx:',
        body: 'Always subtract TOTAL employment cost (wages, bonuses, benefits, employer payroll taxes) from operating expenses inside the numerator first.',
      },
      {
        lead: 'Exclude approved PTO from Absenteeism %:',
        body: 'Unplanned absenteeism divides unplanned sick/casual days strictly by scheduled workdays—never count planned vacation or US public holidays.',
      },
      {
        lead: 'High Internal Mobility lowers CPH & churn:',
        body: 'Filling 25%–40% of open requisitions internally avoids external agency fees, cuts ramp time in half, and preserves high-potential tenured talent.',
      },
    ],
    definitionHeading: 'Technical Definition, Scope & Executive Formulas',
    definitionParagraphs: [
      'Human Capital ROI (HCROI), codified in ISO 30414 Human Capital Reporting, translates a company’s entire people spend into a clean financial multiplier. Adding Human Capital Value Added (HCVA = (Revenue − Non-Wage OpEx) ÷ FTE) shows the exact pre-tax operating contribution per individual.',
      'Pairing HCROI with Absenteeism Rate (%) and Internal Mobility Fill Rate (%) gives executives a balanced scorecard linking macro financial return directly to frontline burnout strain and internal talent-market vitality.',
    ],
    definitionTable: {
      headers: ['Executive Metric', 'Standard Formula', 'Typical US Benchmark'],
      rows: [
        ['Human Capital ROI (HCROI)', '(Revenue − (OpEx − Labor Cost)) ÷ Labor Cost', '1.40× – 2.20×+ (<1.0× deficit)'],
        ['Human Capital Value Added (HCVA)', '(Revenue − Non-Wage OpEx) ÷ Total FTE', '$100k – $250k+ (varies by margin)'],
        ['Unplanned Absenteeism Rate', '(Unplanned Absent Days ÷ Scheduled Days) × 100', '1.5% – 3.0% monthly'],
        ['Internal Mobility Fill Rate', '(Internal Fills ÷ Total Filled Reqs) × 100', '25% – 40%+ healthy'],
      ],
    },
    driversHeading: 'Strategic Value & US Boardroom Drivers',
    driversIntro:
      'Tighter capital markets push CEOs and CFOs beyond top-line headcount growth toward disciplined operating return on every dollar of payroll.',
    driversPoints: [
      {
        lead: 'Connects Payroll Directly to P&L:',
        body: 'When labor represents 60%–75% of operating spend (SaaS, services, healthcare), shifting HCROI from 1.45× to 1.60× transforms company EBITDA.',
      },
      {
        lead: 'Catches Hidden Burnout Before Attrition:',
        body: 'Rising unplanned absenteeism (>4% monthly) typically precedes voluntary exits and quality errors by 1–2 quarters.',
      },
      {
        lead: 'Deflects External Recruiting Spend:',
        body: 'Promoting internally saves external Cost-per-Hire ($4,500–$25,000+) and eliminates half the 90-day onboarding ramp curve.',
      },
      {
        lead: 'Aligns With ISO 30414 Disclosures:',
        body: 'Produces standardized, auditor-friendly human-capital productivity ratios expected by institutional investors.',
      },
    ],
    hubsHeading: 'Key US Industry Ranges & Analytics Platforms',
    hubsIntro:
      'Gross margin profiles and shift structures create wide natural differences in HCROI and absenteeism norms across US sectors.',
    hubsTable: {
      headers: ['US Industry Segment', 'Typical HCROI Range', 'Typical Monthly Absenteeism'],
      rows: [
        ['Enterprise SaaS / FinTech', '1.60× – 2.50×+', '1.0% – 2.0%'],
        ['Professional Services / Consulting', '1.35× – 1.85×', '1.2% – 2.2%'],
        ['Healthcare / Hospitals / Clinical', '1.20× – 1.60×', '2.8% – 4.5%+'],
        ['Manufacturing / Logistics / Retail', '1.25× – 1.75×', '2.5% – 4.8%+'],
      ],
      numericCols: [1, 2],
    },
    platformsNote:
      'Financial P&L figures come from ERP/FP&A systems (NetSuite, Workday Financials, Mosaic, Adaptive Planning), joined cleanly with HRIS labor ledgers, timekeeping absence logs (UKG, ADP, Rippling), and ATS internal-transfer tags (Greenhouse, Ashby, Lever).',
    cyclesHeading: 'Executive Review Cadences & Seasonal Signals',
    cyclesIntro:
      'Monitor profitability ratios quarterly alongside monthly attendance checks to catch seasonality cleanly.',
    cyclesCards: [
      {
        heading: 'Executive Scorecard Rhythm',
        items: [
          { lead: 'Monthly Ops Check:', body: 'Track unplanned absenteeism % by shift/site (adjusting naturally for winter flu surges) and internal req shares.' },
          { lead: 'Quarterly Earnings / Board Pack:', body: 'Reconcile GAAP revenue, non-wage OpEx, and total W-2 labor cost to report HCROI & HCVA trend.' },
          { lead: 'Semi-Annual Talent Marketplace Audit:', body: 'Measure how many tenured employees >18 mos rotated internally vs. left for external promotions.' },
          { lead: 'Annual Operating Plan (AOP):', body: 'Set target HCROI floors for incremental headcount requests before approving new reqs.' },
        ],
      },
      {
        heading: 'Seasonal Distortion Warnings',
        items: [
          { lead: 'Q1 Flu & Winter Peak:', body: 'Unplanned sick absence naturally ticks up +0.5%–1.0% in Jan–Feb—compare YoY, not Dec-to-Jan.' },
          { lead: 'Revenue Recognition Lags:', body: 'Annual contract billings vs. GAAP recognized revenue skew single-quarter HCROI—use TTM (trailing 12 months).' },
          { lead: 'M&A Integration Dip:', body: 'Headcount arrives Day 1 while revenue synergies lag 6–12 months, temporarily depressing HCROI.' },
          { lead: 'Non-Wage OpEx Spikes:', body: 'One-time litigation settlements or cloud migrations should be disclosed separately in adjusted HCROI.' },
        ],
      },
    ],
    stakeholdersHeading: 'Target Audience, User Personas & Stakeholder Alignment',
    stakeholdersTable: {
      headers: ['Stakeholder Role', 'Primary Decision Question', 'Critical Output Needed'],
      rows: [
        ['CFO / Audit Committee', 'Are payroll dollars yielding growing operating returns?', 'TTM HCROI multiplier & HCVA per FTE'],
        ['CHRO / VP People', 'Are internal talent mobility & morale holding steady?', 'Internal fill % vs. unplanned absenteeism %'],
        ['COO / Plant / Site Lead', 'How many scheduled shifts are disrupted by absence?', 'Site-level absenteeism % & overtime link'],
        ['VP Talent Acquisition', 'How many open seats can be filled internally first?', 'Internal vs. external fill mix + CPH saved'],
      ],
    },
    implementationHeading: 'Step-by-Step HCROI, Absenteeism & Mobility Blueprint',
    prerequisites: [
      { lead: 'Clean GAAP OpEx Separation:', body: 'Confirm Finance isolates ALL W-2 wages, bonuses, commissions, employer taxes, and benefits from Non-Wage Operating Expenses.' },
      { lead: 'Defined Unplanned Absence Codes:', body: 'Exclude approved PTO, US public holidays, jury duty, and scheduled parental leave from unplanned absenteeism numerator.' },
      { lead: 'ATS Internal-Hire Tag:', body: 'Track internal transfers and promotions filling approved requisitions separately from external hires (and non-req title bumps).' },
      { lead: 'Matching Time Window:', body: 'Run HCROI on identical Trailing 12-Month (TTM) revenue, expense, and labor periods to prevent mismatch bias.' },
    ],
    executionSteps: [
      'Calculate Non-Wage Operating Expenses = Total Operating Expenses (incl. COGS if using total revenue) − Total Employment Cost.',
      'Compute HCROI = (Revenue − Non-Wage OpEx) ÷ Total Employment Cost; divide numerator by Total FTE for HCVA.',
      'Compute Monthly Absenteeism % = (Total Unplanned Absent Days ÷ Total Scheduled Workdays) × 100.',
      'Compute Internal Mobility % = (Requisitions Filled Internally ÷ Total Filled Requisitions) × 100.',
      'Review all three indicators together quarterly so cost-cutting never hides rising burnout or collapsed internal progression.',
    ],
    codeFilename: 'hcroi_absenteeism_mobility.sql',
    codeSnippet: `-- Quarterly ISO 30414 HCROI, Absenteeism & Internal Mobility (ANSI SQL)
WITH fin AS (
  SELECT
    revenue_usd,
    (total_opex_usd - total_employment_cost_usd) AS non_wage_opex_usd,
    total_employment_cost_usd,
    avg_fte
  FROM finance_ttm_summary
  WHERE period_end = DATE '2026-09-30'
),
abs_calc AS (
  SELECT
    100.0 * SUM(unplanned_absent_days) / NULLIF(SUM(scheduled_workdays), 0) AS absenteeism_pct
  FROM attendance_monthly
  WHERE month_start >= DATE '2026-07-01'
),
mob_calc AS (
  SELECT
    100.0 * COUNT(CASE WHEN fill_type = 'INTERNAL' THEN 1 END) / NULLIF(COUNT(*), 0) AS internal_mobility_pct
  FROM ats_filled_reqs
  WHERE closed_date >= DATE '2026-07-01'
)
SELECT
  ROUND((f.revenue_usd - f.non_wage_opex_usd) / NULLIF(f.total_employment_cost_usd, 0), 2) AS hcroi_x,
  ROUND((f.revenue_usd - f.non_wage_opex_usd) / NULLIF(f.avg_fte, 0), 0) AS hcva_per_fte_usd,
  ROUND(a.absenteeism_pct, 2) AS absenteeism_pct,
  ROUND(m.internal_mobility_pct, 1) AS internal_mobility_pct
FROM fin f CROSS JOIN abs_calc a CROSS JOIN mob_calc m;`,
    qualityChecksTable: {
      headers: ['Audit Check', 'Acceptance Rule', 'Failure Remedy'],
      rows: [
        ['No Labor Double-Count', '0 wages left inside Non-Wage OpEx', 'Reconcile total payroll GL tie-out w/ Finance'],
        ['Exclude Contractors Consistency', 'Either exclude 1099 from both or note explicitly', 'Keep W-2 + contractor spend clearly labeled'],
        ['Planned PTO Excluded', '0 vacation/holiday days in Absenteeism %', 'Filter strictly to unplanned sick/casual codes'],
        ['True Requisition Mobility', 'Exclude automatic annual title bumps', 'Count only competitive/budgeted open req fills'],
      ],
    },
    benefitsHeading: 'Primary Benefits, Capital Efficiency & Retention',
    benefitsPoints: [
      { lead: 'CFO-Grade Talent Narrative:', body: 'Connects HR investments directly to operating margin and pre-tax value returned per payroll dollar.' },
      { lead: 'Lower Recruiting & Ramp Drag:', body: 'Shifting internal mobility from 15% to 30% cuts external hiring fees and accelerates productivity across open roles.' },
      { lead: 'Balanced Burnout Guardrail:', body: 'Watching absenteeism prevents chasing short-term HCROI by overworking lean teams until they crash.' },
      { lead: 'Investor-Ready ISO 30414 Output:', body: 'Positions People Analytics alongside Finance ahead of IPO, PE buyout, or board diligence.' },
    ],
    risksHeading: 'Friction Points, Accounting Traps & Misreads',
    risksPoints: [
      { lead: 'Double-Counting Payroll Cost:', body: 'Leaving salaries inside OpEx while also dividing by labor cost slashes HCROI falsely by a full 1.00×!' },
      { lead: 'Ignoring Contractor Substitution:', body: 'Shifting 40 W-2 FTEs to 1099 vendor invoices artificially spikes HCROI while total company cash burn stays unchanged.' },
      { lead: 'Presenteeism Blind Spot:', body: 'Zero absenteeism in a fearful culture often masks sick employees working unproductively at desks (or logging on remotely).' },
      { lead: 'Hoarding Top Talent Internally:', body: 'Managers blocking direct reports from internal transfers push internal mobility down and drive external resignations up.' },
    ],
    comparisonHeading: 'HCROI vs. HCVA vs. Revenue per Employee vs. EBITDA Margin',
    comparisonIntro:
      'Use these complementary ratios together when linking workforce efficiency to corporate P&L performance.',
    comparisonTable: {
      headers: ['Metric', 'Core Numerator ÷ Denominator', 'Captures Non-Wage Costs?', 'Primary Audience'],
      rows: [
        ['HCROI (Multiplier)', '(Rev − Non-Wage OpEx) ÷ Labor Cost', 'Yes', 'CFO / CHRO / Board'],
        ['HCVA (USD / FTE)', '(Rev − Non-Wage OpEx) ÷ Total FTE', 'Yes', 'COO / Business Unit Leads'],
        ['Revenue per Employee', 'Top-Line Revenue ÷ Total FTE', 'No', 'Quick SaaS/Market comps'],
        ['Internal Mobility %', 'Internal Req Fills ÷ Total Filled Reqs', 'Operational KPI', 'VP TA / Talent Management'],
      ],
    },
    expertsHeading: 'Expert Perspectives & Common Boardroom Debates',
    expertsDebates: [
      {
        heading: 'Debate 1: Including Total Contingent Vendor Spend in HCROI',
        body: 'Pure ISO 30414 distinguishes W-2 payroll from third-party contractors, yet CFOs warn that heavy outsourcing lets business units game W-2 HCROI upward. Disclose both W-2 HCROI and Total Workforce Cost ROI (W-2 + core contingent contractors) for complete transparency.',
      },
      {
        heading: 'Debate 2: Optimal Internal Mobility Target (Too High vs. Too Low)',
        body: 'Below 15% internal mobility signals dead-end career paths and high external poaching. Above 55%–60% for sustained periods can indicate insularity and missing fresh external skills. Most growing US firms target 25%–40%.',
      },
    ],
    scenarioHeading: 'Real-World Scenario: 250-FTE Operating Scorecard',
    scenarioContext:
      'A US mid-market technology firm ($45.0M TTM revenue, $18.0M non-wage OpEx, $15.0M total W-2 employment cost across 250 FTEs) logs 145 unplanned absent days across 5,500 scheduled monthly workdays and fills 9 of 32 Q3 open reqs internally.',
    scenarioMetrics: [
      { label: 'Human Capital ROI', value: '1.80×', sublabel: '($45M − $18M) ÷ $15M', tone: 'teal' },
      { label: 'HCVA per FTE', value: '$108k', sublabel: '$27M operating value ÷ 250', tone: 'blue' },
      { label: 'Monthly Absenteeism', value: '2.64%', sublabel: '145 ÷ 5,500 scheduled days', tone: 'amber' },
      { label: 'Internal Mobility Share', value: '28.1%', sublabel: '9 internal ÷ 32 total fills', tone: 'default' },
    ],
    scenarioFinding:
      'At 1.80× HCROI and 28.1% internal mobility, the firm demonstrates strong capital efficiency and healthy career progression. Investigating one ops team driving 42% of those 145 absent days protects margin before overtime and turnover escalate.',
    emergingHeading: 'Emerging Topics, Modern Stacks & Current Shifts',
    emergingPoints: [
      { lead: 'AI Internal Talent Marketplaces:', body: 'Skills-matching platforms (Gloat, Fuel50, Workday Skills Cloud) surface internal gig and transfer openings automatically—pushing mobility past 30%.' },
      { lead: 'CFO-CHRO Unified Planning:', body: 'Modern FP&A tools embed HCROI dynamically inside headcount scenario sliders alongside cash runway.' },
      { lead: 'Shift Flexibility as Absence Relief:', body: 'Mobile shift-bidding apps reduce unplanned frontline absenteeism 15%–30% more effectively than strict attendance points.' },
    ],
    futureHeading: 'Future Trends & Long-Term Trajectory',
    futureIntro:
      'Human capital productivity reporting is rapidly converging into standardized investor disclosures across public and late-stage private US companies.',
    futurePoints: [
      { lead: 'Mandatory Human-Capital KPI Expansion:', body: 'Institutional asset managers increasingly track HCROI alongside traditional ROIC and gross margin efficiency.' },
      { lead: 'AI Augmentation Tracking:', body: 'HCROI and HCVA will emerge as the clearest objective scorecards proving whether enterprise AI investments actually elevate workforce output.' },
      { lead: 'Integrated Internal-First Recruiting Policies:', body: 'Posting every qualified req internally for 7–10 days before opening external agencies is becoming standard margin hygiene.' },
    ],
    nextStepsSummary:
      'Pair financial return with workforce sustainability by tracking HCROI, unplanned absenteeism, and internal mobility together every quarter.',
    nextStepsList: [
      'Run your TTM revenue, non-wage OpEx, total employment cost, absence days, and internal fills inside the calculator above.',
      'Reconcile Finance GL operating expenses with Payroll to confirm zero double-counting of wages or benefits.',
      'Separate unplanned absenteeism cleanly from pre-approved PTO, holidays, and protected statutory leaves.',
      'Set a healthy 25%–35% internal mobility target to trim external agency fees and protect high-potential retention.',
    ],
    tocLabels: {
      comparison: '09. HCROI vs. HCVA vs. Rev/FTE',
      scenario: '11. 250-FTE Operating Case',
    },
  },
};
