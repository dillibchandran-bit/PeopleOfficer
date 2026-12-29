import { ToolSeoGuideData } from '../types';

export const TALENT_ACQUISITION_GUIDES: Record<string, ToolSeoGuideData> = {
  'cost-per-hire': {
    toolId: 'cost-per-hire',
    overviewSummary:
      'A Cost-per-Hire & Recruiting Funnel Yield Calculator follows the ANSI/SHRM standard formula—dividing total internal recruiting expenses (recruiter salaries, hiring-manager hours, referral bonuses) plus external spend (agency fees, job boards, ATS licenses, background checks) by total completed hires—while monitoring Offer Acceptance Rate (OAR) and stage conversion. According to US SHRM benchmarks, average Cost-per-Hire hovers around $4,700 for mid-level corporate roles, rising sharply when low offer acceptance forces repeated interview loops.',
    executiveTakeaways: [
      {
        lead: 'Follow the ANSI/SHRM two-bucket formula:',
        body: 'Combine Internal Recruiting Costs (in-house salaries, interview time, employee referrals) AND External Costs (agencies, ads, ATS, background checks)—never count agency invoices alone.',
      },
      {
        lead: 'Offer Acceptance Rate protects Cost-per-Hire:',
        body: 'Every declined final offer wastes full recruiter and manager loop hours; pushing OAR from 72% to 88% lowers effective Cost-per-Hire materially without cutting ad spend.',
      },
      {
        lead: 'Blended CPH hides role-tier reality:',
        body: 'Always segment CPH into High-Volume/Hourly ($1,200–$3,500), Corporate/Tech ($4,000–$7,500), and Executive Retained Search ($15,000–$35,000+).',
      },
      {
        lead: 'Pair cost with 12-month durability:',
        body: 'The cheapest hire is rarely the best hire. A $1,500 sourcing savings evaporates if poor screening triggers a 90-day resignation.',
      },
      {
        lead: 'External agency spend dominates spikes:',
        body: 'A single 20% contingency fee on a $150,000 role ($30,000) equals the total internal cost of 6–8 direct-sourced hires.',
      },
    ],
    definitionHeading: 'Technical Definition, Scope & ANSI/SHRM Cost Buckets',
    definitionParagraphs: [
      'Cost-per-Hire (CPH) is the standardized unit-economics metric measuring total financial investment required to fill an open position, codified by ANSI/SHRM (SHRM/ANSI 06001.2012). It covers all recurring internal talent acquisition expenses and variable external vendor spend divided by total external hires started during the exact same period.',
      'CPH excludes post-hire onboarding equipment, salary/signing bonuses (which sit in compensation/first-year payroll), and internal promotions/transfers—unless calculating a separate Internal Fill Cost metric.',
    ],
    definitionTable: {
      headers: ['Cost Bucket (ANSI/SHRM)', 'Standard US Line Items', 'Typical Share of Total CPH'],
      rows: [
        ['Internal TA Labor', 'Recruiter, sourcer & coordinator base + burden', '35% – 50%'],
        ['External Agency / Search Fees', 'Contingency (15–25%) & retained executive search', '15% – 35%'],
        ['Sourcing Tech & Advertising', 'LinkedIn Recruiter, Indeed/ZipRecruiter, ATS, CRM', '10% – 20%'],
        ['Assessments & Pre-Employment', 'Skills tests, background/drug checks, I-9/E-Verify', '5% – 10%'],
        ['Referral & Travel Expenses', 'Employee referral bonuses, candidate flights/meals', '5% – 12%'],
      ],
      numericCols: [2],
    },
    driversHeading: 'Strategic Value & US Recruiting Market Drivers',
    driversIntro:
      'Disciplined CPH and funnel tracking transform Talent Acquisition from an opaque overhead center into a measurable, ROI-positive capacity engine.',
    driversPoints: [
      {
        lead: 'Optimizes In-House vs. Agency Mix:',
        body: 'Showing CFOs that direct-sourced roles cost $3,800 vs. $22,000+ via external agencies justifies targeted sourcer headcount during growth waves.',
      },
      {
        lead: 'Exposes Late-Stage Funnel Waste:',
        body: 'Tracking screen-to-offer conversion and OAR pinpoints whether budget leaks from weak top-of-funnel ads or misaligned final compensation bands.',
      },
      {
        lead: 'Defends Recruiting Tech Stack Spend:',
        body: 'Measuring cost-per-quality-hire by source proves which job boards and referral programs deliver retained staff vs. high-volume spam.',
      },
      {
        lead: 'Accurate Hiring-Plan Budgeting:',
        body: 'Applying role-tier CPH multiplies smoothly into next year’s board-approved hiring plan (e.g., 80 planned hires × $5,100 = $408,000 TA opex).',
      },
    ],
    hubsHeading: 'Key US Recruiting Markets & Talent Acquisition Platforms',
    hubsIntro:
      'Competition for specialized talent, remote applicant volume, and pay-transparency regulations reshape US Cost-per-Hire across metro corridors.',
    hubsTable: {
      headers: ['US Role / Hub Segment', 'Typical CPH Range', 'Primary Cost Driver'],
      rows: [
        ['High-Volume Retail / Logistics (Midwest/South)', '$1,200 – $3,000', 'Ad spend, drug/background screening, churn'],
        ['Corporate / Salaried (National)', '$3,500 – $6,500', 'In-house TA load, LinkedIn/ATS licenses'],
        ['Tech / AI / Cyber (SF, NYC, Seattle)', '$7,000 – $14,000', 'Heavy sourcing hours, referrals, agency backups'],
        ['VP / C-Suite Executive Search', '$18,000 – $45,000+', 'Retained search fees (25%–33% first-yr comp)'],
      ],
      numericCols: [1],
    },
    platformsNote:
      'Cost-per-Hire and source attribution pull directly from ATS platforms including Greenhouse, Lever, Ashby, Workday Recruiting, iCIMS, SmartRecruiters, and Rippling Recruiting, reconciled against AP vendor invoices (LinkedIn, Indeed, Checkr, Sterling, agencies).',
    cyclesHeading: 'Reporting Cadences, Hiring Waves & Audit Timing',
    cyclesIntro:
      'Because recruiting expenses often precede hire start dates by 30–60 days, evaluating CPH on rolling quarterly or annual windows avoids wild monthly distortion.',
    cyclesCards: [
      {
        heading: 'Recommended TA Cost Cadence',
        items: [
          { lead: 'Monthly Ops Check:', body: 'Review active agency spend, open req load per recruiter, and trailing 30-day Offer Acceptance Rate.' },
          { lead: 'Quarterly CPH Close:', body: 'Tie exact Finance GL recruiting invoices + TA payroll to Q-start hires segmented by role tier.' },
          { lead: 'Semi-Annual Source ROI:', body: 'Cross-reference CPH by channel against 6-month and 12-month new-hire retention.' },
          { lead: 'Annual Budget Lock:', body: 'Model next year’s TA headcount, license renewals, and referral bonus pool using tiered CPH norms.' },
        ],
      },
      {
        heading: 'Funnel Lag Mechanics',
        items: [
          { lead: 'Zero-Hire Month Skew:', body: 'If a team pays $30k in ads/salaries in December with 0 starts until January, monthly CPH divides by zero—use R3M or R12M.' },
          { lead: 'Fixed vs. Variable Leverage:', body: 'In-house fixed ATS + salaries mean CPH drops when hiring volume rises, and spikes during hiring freezes.' },
          { lead: 'Retained Fee Timing:', body: 'Amortize 1/3–1/3–1/3 executive search retainer invoices into the quarter the hire closes.' },
          { lead: 'Hiring-Manager Time:', body: 'Track interview hours separately as “Opportunity CPH” so CFOs can distinguish cash vs. time cost.' },
        ],
      },
    ],
    stakeholdersHeading: 'TA, Finance & Hiring-Manager Roles in Cost per Hire',
    stakeholdersTable: {
      headers: ['Stakeholder Role', 'Primary Decision Question', 'Critical Output Needed'],
      rows: [
        ['VP Talent Acquisition', 'Which sourcing channels deliver lowest cost-per-retained-hire?', 'Channel CPH vs. 12-month retention matrix'],
        ['CFO / FP&A Partner', 'Is recruiting opex scaling efficiently with headcount?', 'Annualized internal + external CPH vs. plan'],
        ['Recruiting Manager', 'Are agency fees displacing direct sourcing unnecessarily?', 'External agency % of total hires & fees'],
        ['Hiring Manager', 'How much does late-stage offer decline waste?', 'Interview-loop hours + re-open lag cost'],
      ],
    },
    implementationHeading: 'Step-by-Step ANSI/SHRM Cost-per-Hire Blueprint',
    prerequisites: [
      { lead: 'Separate TA GL Cost Center:', body: 'Tag job ads, agency fees, ATS subscriptions, background checks, and referral bonuses cleanly in Finance GL.' },
      { lead: 'Consistent Source Tagging:', body: 'Force mandatory source attribution (Referral, Direct/LinkedIn, Job Board, Agency, Internal) inside the ATS before closing a req.' },
      { lead: 'Role-Tier Buckets:', body: 'Segment requisitions into Hourly/Support, Corporate/Tech, and Executive tiers so one VP search never skews frontline CPH.' },
      { lead: 'Start-Date Anchor:', body: 'Count completed hires strictly by confirmed Day-1 start date within the reporting window (exclude no-shows).' },
    ],
    executionSteps: [
      'Sum all Internal Recruiting Costs for the period (in-house TA salaries/benefits + employee referral bonuses + optional interview-hour cost).',
      'Sum all External Recruiting Costs (agency/contingency fees + job postings + LinkedIn/ATS prorated quarterly fees + background checks).',
      'Divide (Internal + External Costs) by total external completed W-2 starts during the same window.',
      'Compute Offer Acceptance Rate = (Accepted Offers ÷ Total Formal Written Offers Extended) × 100.',
      'Benchmark both blended and role-tier CPH quarterly against ANSI/SHRM norms and trailing 12-month internal baselines.',
    ],
    codeFilename: 'ansi_cost_per_hire.sql',
    codeSnippet: `-- Quarterly Tiered ANSI/SHRM Cost-per-Hire & OAR (ANSI SQL)
WITH hires AS (
  SELECT
    role_tier,
    source_channel,
    COUNT(DISTINCT CASE WHEN offer_status = 'EXTENDED' THEN candidate_id END) AS offers_extended,
    COUNT(DISTINCT CASE WHEN start_date BETWEEN DATE '2026-07-01' AND DATE '2026-09-30' THEN candidate_id END) AS total_hires
  FROM ats_candidates
  GROUP BY role_tier, source_channel
),
costs AS (
  SELECT
    role_tier,
    source_channel,
    SUM(internal_cost_usd) AS internal_usd,
    SUM(external_cost_usd) AS external_usd
  FROM recruiting_gl_spend
  WHERE spend_date BETWEEN DATE '2026-07-01' AND DATE '2026-09-30'
  GROUP BY role_tier, source_channel
)
SELECT
  h.role_tier,
  h.source_channel,
  h.total_hires,
  ROUND(100.0 * h.total_hires / NULLIF(h.offers_extended, 0), 1) AS offer_accept_pct,
  ROUND((COALESCE(c.internal_usd,0) + COALESCE(c.external_usd,0)) / NULLIF(h.total_hires, 0), 0) AS cph_usd
FROM hires h
LEFT JOIN costs c ON h.role_tier = c.role_tier AND h.source_channel = c.source_channel
ORDER BY cph_usd DESC;`,
    qualityChecksTable: {
      headers: ['Audit Check', 'Acceptance Rule', 'Failure Remedy'],
      rows: [
        ['Internal + External Complete', 'Both TA payroll and vendor GL included', 'Add prorated ATS & LinkedIn licenses'],
        ['No Sign-On / Relocation Mix', 'Keep payroll bonuses out of standard CPH', 'Report sign-on bonuses as separate line'],
        ['Role-Tier Separation', 'Executive searches reported separately', 'Tag VP/C-suite into dedicated bucket'],
        ['Rolling Window Floor', 'Minimum 10+ hires per period ratio', 'Switch to rolling 6–12 month window'],
      ],
    },
    benefitsHeading: 'Primary Benefits, Budget Efficiency & ROI',
    benefitsPoints: [
      { lead: 'Dramatic Agency Fee Savings:', body: 'Moving just 5 senior hires/year from 20% contingency agencies ($24k each) to direct sourcing saves ~$100,000+ annually.' },
      { lead: 'Higher Offer Acceptance Discipline:', body: 'Spotting low OAR (<78%) early forces pre-screen salary calibration before wasting engineering/panel hours.' },
      { lead: 'Clean Vendor Pruning:', body: 'Identifying expensive job boards with zero durable hires funds high-converting employee referral programs instead.' },
      { lead: 'Predictable AOP Planning:', body: 'Finance gets reliable hiring-cost multipliers for board-level growth scenarios.' },
    ],
    risksHeading: 'Friction Points, Cost Distortions & Metric Traps',
    risksPoints: [
      { lead: 'Gaming CPH With Poor Quality Hires:', body: 'Driving CPH down by hiring cheap agencies or skipping assessments creates disastrous 90-day turnover.' },
      { lead: 'Hiring-Freeze Denominator Crash:', body: 'Cutting open reqs sharply leaves fixed ATS licenses and salaried recruiters spread across tiny hire counts—making CPH look broken.' },
      { lead: 'Forgetting Hiring-Manager Time:', body: 'A 6-stage interview panel involving 4 senior engineers easily consumes $2,500+ of hidden internal opportunity cost per hire.' },
      { lead: 'Misattributing Multi-Touch Sources:', body: 'Candidates who see an ad, get a referral, and apply on the career site distort naive “last-click” channel ROI.' },
    ],
    comparisonHeading: 'Cost-per-Hire vs. Cost-to-Fill vs. Cost-of-Vacancy vs. Cost-per-Quality-Hire',
    comparisonIntro:
      'Distinguish direct recruiting expense from business-loss vacancy cost when advising CFOs.',
    comparisonTable: {
      headers: ['Metric', 'Core Scope', 'Includes Lost Revenue/Output?', 'Best Executive Use'],
      rows: [
        ['Cost-per-Hire (ANSI)', 'Internal + External recruiting spend ÷ hires', 'No (recruiting opex only)', 'TA budget efficiency & channel mix'],
        ['Cost-per-Quality-Hire', 'Total spend ÷ retained high-performing hires', 'Adjusted by 12-mo retention', 'True sourcing channel ROI'],
        ['Cost-of-Vacancy', 'Daily role value × open req days', 'Yes (lost output / quota)', 'Justifying urgency & agency spend'],
        ['Total Onboarding Cost', 'CPH + laptop, sign-on, training, ramp', 'Includes ramp shortfall', 'Full replacement-cost modeling'],
      ],
    },
    expertsHeading: 'Expert Perspectives & Common TA Debates',
    expertsDebates: [
      {
        heading: 'Debate 1: Should Hiring-Manager Interview Time Count Inside CPH?',
        body: 'ANSI/SHRM permits optional inclusion of internal hiring-manager hours. Best practice tracks hard-cash CPH separately from fully-loaded time-cost CPH so Finance trusts GL reconciliation while leaders still see the cost of bloated 7-round interview loops.',
      },
      {
        heading: 'Debate 2: Employee Referral Bonuses Are Expensive—Or Cheap?',
        body: 'A $3,000 employee referral bonus often looks large next to a $400 job posting, yet referred hires typically convert faster, accept offers at 90%+, and retain longer—frequently beating agencies by 80% on total cost.',
      },
    ],
    scenarioHeading: 'Real-World Scenario: 40-Hire Mid-Market Cohort (Direct vs. Agency)',
    scenarioContext:
      'A US B2B company completed 40 corporate/tech hires over 12 months: 32 via direct in-house sourcing (internal TA load $96,000 + ATS/boards/checks $36,000) and 8 via external contingency agencies ($48,000 in fees). Total offers extended: 50 (80% OAR).',
    scenarioMetrics: [
      { label: 'Blended Cost-per-Hire', value: '$4,500', sublabel: '$180,000 ÷ 40 hires', tone: 'default' },
      { label: 'Direct-Sourced CPH', value: '$4,125', sublabel: '$132,000 ÷ 32 direct hires', tone: 'teal' },
      { label: 'Incremental Agency Fee', value: '+$6,000', sublabel: 'Avg extra vendor fee/hire', tone: 'amber' },
      { label: 'Offer Acceptance Rate', value: '80.0%', sublabel: '40 accepted ÷ 50 extended', tone: 'blue' },
    ],
    scenarioFinding:
      'Lifting Offer Acceptance Rate from 80% to 90% via upfront salary-range alignment closes the same 40 hires with 5–6 fewer final-round loops—cutting wasted interview time and eliminating 2–3 rushed contingency agency placements (~$18,000–$36,000 saved).',
    emergingHeading: 'ATS Cost Attribution & Recruiting Spend Analytics',
    emergingPoints: [
      { lead: 'AI-Driven Sourcing & Screening Volume:', body: 'Remote job ads routinely draw 300–1,000+ AI-generated applications, increasing screening time and driving demand for structured skills assessments.' },
      { lead: 'Pay Transparency Pre-Filtering:', body: 'Clear posted USD ranges dramatically cut late-stage compensation declines and protect Offer Acceptance Rate.' },
      { lead: 'Unified TA Capacity Models:', body: 'Ashby and Greenhouse analytics tie real-time recruiter req load directly to expected close dates and external spend triggers.' },
    ],
    futureHeading: 'Outlook for Recruiting Efficiency Benchmarks',
    futureIntro:
      'Talent Acquisition economics are evolving beyond raw cost minimization toward durability, speed-to-productivity, and automated attribution.',
    futurePoints: [
      { lead: 'Cost-per-Quality-Hire Dominance:', body: 'Boards are shifting scrutiny from lowest raw CPH to lowest cost per hire who clears 12-month performance and retention milestones.' },
      { lead: 'Internal Talent Marketplace Deflection:', body: 'Filling 25%–35% of open seats internally slashes external CPH while strengthening tenured employee retention.' },
      { lead: 'Bias-Audited Automated Screening:', body: 'State and NYC Local Law 144 rules require independent fairness auditing for automated resume-scoring tools.' },
    ],
    nextStepsSummary:
      'Benchmark your true ANSI/SHRM Cost-per-Hire cleanly and focus improvements on Offer Acceptance Rate and direct-channel mix.',
    nextStepsList: [
      'Input internal recruiting costs, external vendor spend, total hires, and offers extended in the calculator above.',
      'Segment your trailing 12-month hires into Hourly/Support, Corporate/Tech, and Executive buckets.',
      'Compare direct-sourced CPH vs. agency fees against 12-month retention to reallocate budget objectively.',
      'Audit top decline reasons on every lost offer so late-stage salary mismatches stop silently inflating CPH.',
    ],
    tocLabels: {
      comparison: '09. CPH vs. Vacancy vs. QoH',
      scenario: '11. 40-Hire Cohort Scenario',
    },
  },

  'ta-funnel-qoh': {
    toolId: 'ta-funnel-qoh',
    overviewSummary:
      'A Recruiting Funnel Yield, Time-to-Fill & Quality-of-Hire Calculator tracks stage-by-stage pass-through conversion (Applicant → Screen → Final → Offer → Joined), Offer Acceptance Rate (OAR), Time-to-Fill vs. Time-to-Hire latency, and composite Quality of Hire (combining 12-month retention, manager satisfaction, and 90-day ramp attainment). Pairing funnel speed with post-hire durability stops recruiting teams from hitting hiring quotas quickly with short-tenure misfits.',
    executiveTakeaways: [
      {
        lead: 'Time-to-Fill ≠ Time-to-Hire:',
        body: 'Time-to-Fill counts calendar days from requisition approval to accepted offer (capacity impact); Time-to-Hire starts only when the winning candidate applies (process speed).',
      },
      {
        lead: 'Diagnose bottlenecks by stage yield:',
        body: 'Low Applicant-to-Screen (<15%) signals noisy sourcing; low Final-to-Offer (<25%) signals misaligned manager rubrics; low OAR (<80%) signals pay or candidate-experience lag.',
      },
      {
        lead: 'Quality of Hire closes the feedback loop:',
        body: 'A balanced 0–100 QoH index averaging 1st-year retention, hiring-manager satisfaction, and 90-day ramp prevents reckless speed-over-quality hiring.',
      },
      {
        lead: 'Every extra open week costs real revenue:',
        body: 'Keeping a quota-carrying AE or revenue-critical engineer seat open 30 extra days often destroys far more margin than recruiter sourcing expenses.',
      },
      {
        lead: 'Capture structured offer-decline reasons:',
        body: 'Tagging declines (Base Pay, Equity, Counter-Offer, Hybrid/RTO, Process Delay) tells leadership exactly what to fix next quarter.',
      },
    ],
    definitionHeading: 'Technical Definition, Scope & Composite Formulas',
    definitionParagraphs: [
      'Recruiting Funnel Yield measures the percentage of candidates advancing cleanly from one hiring stage to the next—allowing Talent Acquisition to forecast exactly how many top-of-funnel leads or recruiter screens are required to close a single hire.',
      'Quality of Hire (QoH) translates recruiting output into post-hire business impact using a normalized 0–100 composite index blending three verifiable signals: 12-month retention %, hiring-manager satisfaction score %, and 90-day ramp attainment %.',
    ],
    definitionTable: {
      headers: ['Funnel / QoH Metric', 'Standard Formula', 'US Corporate Benchmark'],
      rows: [
        ['Pass-Through Yield %', '(Stage N+1 Candidates ÷ Stage N) × 100', 'App→Screen 15–30%; Final→Offer 25–40%'],
        ['Offer Acceptance Rate (OAR)', '(Offers Accepted ÷ Formal Offers) × 100', '84% – 92% (healthy)'],
        ['Time-to-Fill (TTF)', 'Accepted Date − Requisition Open Date', '32 – 48 calendar days'],
        ['Time-to-Hire (TTH)', 'Accepted Date − Candidate Application Date', '20 – 34 calendar days'],
        ['Quality of Hire (QoH)', '(12-Mo Retention + Mgr Sat + Ramp %) ÷ 3', '80 – 90+ / 100'],
      ],
    },
    driversHeading: 'Strategic Value & US Market Hiring Drivers',
    driversIntro:
      'High-volume remote applications, tighter headcount scrutiny, and faster candidate offer cycles require precise funnel telemetry instead of gut-feel pipeline updates.',
    driversPoints: [
      {
        lead: 'Eliminates Ghosted Pipelines:',
        body: 'Shrinking interview latency from 42 days to 24 days preserves top finalists before competing offers expire.',
      },
      {
        lead: 'Improves Recruiter Capacity Forecasting:',
        body: 'Knowing it takes 45 applicants → 10 screens → 3 finals → 1 hire lets TA size sourcing plans weeks before peak demand.',
      },
      {
        lead: 'Protects Manager Trust & Alignment:',
        body: 'Sharing pass-through conversion objectively helps hiring managers tighten over-restrictive intake scorecards.',
      },
      {
        lead: 'Ties Recruiting Directly to Retention:',
        body: 'When QoH dips below 75/100 on a specific channel or job board, teams pivot spend immediately rather than blaming HR six months later.',
      },
    ],
    hubsHeading: 'Key US Hiring Speed Corridors & ATS Platforms',
    hubsIntro:
      'Funnel conversion shapes and time-to-fill benchmarks vary dramatically by US role scarcity and work arrangement.',
    hubsTable: {
      headers: ['Role Type / US Market', 'Median Applicants / Hire', 'Median Time-to-Fill'],
      rows: [
        ['Remote SaaS Corporate / Ops', '120 – 350+', '38 – 52 days'],
        ['Hybrid Tech / Engineering (SF, NYC, Austin)', '40 – 90', '42 – 65 days'],
        ['Healthcare Clinical / Nursing', '12 – 25', '50 – 80+ days'],
        ['Hourly Logistics / Retail (National)', '15 – 35', '12 – 24 days'],
      ],
      numericCols: [1, 2],
    },
    platformsNote:
      'Stage-yield telemetry, SLA alerts, and offer-decline attribution execute inside Ashby, Greenhouse, Lever, SmartRecruiters, Workday Recruiting, Gem, and iCIMS, syncing 90-day and 12-month QoH surveys via Culture Amp, Lattice, or BambooHR.',
    cyclesHeading: 'Pipeline SLAs, Feedback Windows & QoH Checkpoints',
    cyclesIntro:
      'Speed without structured quality gates creates bad hires; quality gates without SLA clocks lose strong finalists.',
    cyclesCards: [
      {
        heading: 'Recommended Stage SLA Targets',
        items: [
          { lead: 'Application Review:', body: '≤ 3 business days (faster for scarce clinical/engineering roles).' },
          { lead: 'Screen to Hiring Manager:', body: '≤ 5 business days with calibrated scorecard notes.' },
          { lead: 'Final Loop to Decision:', body: '≤ 48 hours post-interview debrief to preserve momentum.' },
          { lead: 'Verbal to Written Offer:', body: '≤ 24 hours with pre-approved band and equity summary.' },
        ],
      },
      {
        heading: 'Post-Hire Quality Checkpoints',
        items: [
          { lead: 'Day 30 (New-Hire Pulse):', body: 'Score onboarding readiness and role-expectation accuracy vs. interview pitch.' },
          { lead: 'Day 90 (Ramp Attainment):', body: 'Capture manager milestone rating (quota, tickets, shipped code, training pass).' },
          { lead: 'Month 6 (Performance Check):', body: 'Detect early-mismatch trends by recruiter, interviewer panel, or job source.' },
          { lead: 'Month 12 (Retention Final):', body: 'Lock cohort Quality-of-Hire index and feed insights back into next-year sourcing.' },
        ],
      },
    ],
    stakeholdersHeading: 'Recruiting & Leadership Owners for Funnel and QoH Metrics',
    stakeholdersTable: {
      headers: ['Stakeholder Role', 'Primary Decision Question', 'Critical Output Needed'],
      rows: [
        ['Head of Recruiting', 'Which stage is stalling our quarterly hiring plan?', 'Pass-through % + median days in stage'],
        ['Hiring Manager / VP', 'Are my interview scorecards calibrated and fair?', 'Final-to-Offer yield + 90-day ramp score'],
        ['CHRO / CEO', 'Are new hires actually sticking and performing?', 'Composite QoH score by department & quarter'],
        ['People Analytics', 'Which sourcing channels deliver highest retention?', 'Channel-level QoH + OAR dashboard'],
      ],
    },
    implementationHeading: 'Step-by-Step Recruiting Funnel & QoH Blueprint',
    prerequisites: [
      { lead: 'Standardized ATS Stages:', body: 'Lock uniform stage names across every department (Applied, Screen, HM, Loop, Offer, Hired) so cross-org rollups remain valid.' },
      { lead: 'Structured Scorecards:', body: 'Mandate numeric competency ratings before debriefs to eliminate gut-feel “bar shifts.”' },
      { lead: 'Mandatory Decline Reason Codes:', body: 'Require recruiters to pick a structured reason on every rejected or declined offer.' },
      { lead: 'HRIS-to-ATS Join Key:', body: 'Pass unique candidate ID into HRIS upon hire so 90-day ramp and 12-month retention join cleanly.' },
    ],
    executionSteps: [
      'Pull stage entry counts across a consistent closed requisition cohort (exclude still-open requisitions from final conversion math).',
      'Calculate stage-by-stage pass-through yield percentages and identify the single lowest-converting bottleneck stage.',
      'Measure Time-to-Fill (Req Approved → Offer Accepted) separately from Time-to-Hire (Applied → Offer Accepted).',
      'Join 12-month HRIS retention, Day-90 manager satisfaction, and ramp attainment to compute normalized 0–100 Quality of Hire.',
      'Prioritize one process experiment per quarter (e.g., tighter job ad transparency or compressed 3-round panel) and track yield delta.',
    ],
    codeFilename: 'ta_funnel_qoh_metrics.sql',
    codeSnippet: `-- Closed-Cohort Recruiting Funnel & Quality of Hire (ANSI SQL)
WITH funnel AS (
  SELECT
    department,
    COUNT(DISTINCT CASE WHEN stage_applied_at IS NOT NULL THEN cand_id END) AS applied,
    COUNT(DISTINCT CASE WHEN stage_screen_at IS NOT NULL THEN cand_id END) AS screened,
    COUNT(DISTINCT CASE WHEN stage_final_at IS NOT NULL THEN cand_id END) AS finals,
    COUNT(DISTINCT CASE WHEN offer_extended_at IS NOT NULL THEN cand_id END) AS offers,
    COUNT(DISTINCT CASE WHEN hired_at IS NOT NULL THEN cand_id END) AS hires,
    AVG(DATEDIFF('day', req_open_date, offer_accepted_date)) AS avg_ttf_days
  FROM ats_closed_cohort
  GROUP BY department
),
qoh AS (
  SELECT
    department,
    100.0 * AVG(CASE WHEN retained_12m THEN 1.0 ELSE 0.0 END) AS ret_12m_pct,
    AVG(mgr_sat_score_pct) AS mgr_sat_pct,
    AVG(ramp_90d_pct) AS ramp_pct
  FROM hris_new_hire_outcomes
  GROUP BY department
)
SELECT
  f.department,
  f.hires,
  ROUND(100.0 * f.screened / NULLIF(f.applied, 0), 1) AS app_to_screen_pct,
  ROUND(100.0 * f.hires / NULLIF(f.offers, 0), 1) AS oar_pct,
  ROUND(f.avg_ttf_days, 1) AS avg_ttf_days,
  ROUND((q.ret_12m_pct + q.mgr_sat_pct + q.ramp_pct) / 3.0, 1) AS qoh_index_100
FROM funnel f
LEFT JOIN qoh q ON f.department = q.department
ORDER BY qoh_index_100 DESC;`,
    qualityChecksTable: {
      headers: ['Audit Check', 'Acceptance Rule', 'Failure Remedy'],
      rows: [
        ['TTF vs. TTH Separation', 'Report both open-req & candidate-clock days', 'Log req_approved_date on every opening'],
        ['Open-Req Bias Check', 'Exclude open roles from closed conversion %', 'Filter strictly to closed/hired req cohorts'],
        ['Scorecard Completion', '≥ 95% interviews scored before debrief', 'Lock debrief calendar until forms submitted'],
        ['Minimum QoH Sample', 'Cohort n ≥ 10 for department comparisons', 'Roll smaller teams up to VP org level'],
      ],
    },
    benefitsHeading: 'Primary Benefits, Speed & Hiring Durability',
    benefitsPoints: [
      { lead: 'Faster Revenue-Generating Starts:', body: 'Cutting Time-to-Fill from 52 days to 36 days unlocks 16 extra productive days per seat—massive across sales and engineering teams.' },
      { lead: 'Higher Manager Satisfaction:', body: 'Calibrated intake and scorecards reduce redundant final rounds dramatically.' },
      { lead: 'Compounding Retention Gains:', body: 'Eliminating low-QoH sourcing channels prevents costly Year-1 replacement loops.' },
      { lead: 'Accurate Headcount Forecasting:', body: 'Historical yield ratios tell Finance realistically when new reqs will actually start generating output.' },
    ],
    risksHeading: 'Friction Points, Bottlenecks & Metric Traps',
    risksPoints: [
      { lead: 'Gaming Time-to-Fill by Closing/Reopening Reqs:', body: 'Resetting requisition IDs mid-search hides true hiring delays from leadership.' },
      { lead: 'Over-Indexing on Speed Alone:', body: 'Rushing candidates through weak vetting spikes Day-90 attrition and manager frustration.' },
      { lead: 'Ignoring Interviewer Scheduling Lag:', body: 'Recruiters are often blamed for 45-day TTF when the actual 14-day bottleneck sits waiting for panel calendar availability.' },
      { lead: 'Unweighted Satisfaction Bias:', body: 'Relying solely on informal manager sentiment misses objective ramp metrics and quota attainment.' },
    ],
    comparisonHeading: 'Time-to-Fill vs. Time-to-Hire vs. Offer Acceptance Rate vs. Quality of Hire',
    comparisonIntro:
      'Combine speed, conversion, and durability metrics together so no single KPI distorts hiring decisions.',
    comparisonTable: {
      headers: ['Metric', 'Starts At / Formula', 'Primary Risk If Used Alone', 'Recommended Pair'],
      rows: [
        ['Time-to-Fill (TTF)', 'Req approved → Offer accepted', 'Penalizes scarce executive searches', 'Pair w/ Quality of Hire'],
        ['Time-to-Hire (TTH)', 'Applied → Offer accepted', 'Hides slow sourcing kickoff delays', 'Pair w/ Time-to-Fill'],
        ['Offer Acceptance (OAR)', 'Accepted ÷ Offers extended', 'Easy to game by extending fewer offers', 'Pair w/ TTF & Band Data'],
        ['Quality of Hire (QoH)', '(Retention + Mgr Sat + Ramp) ÷ 3', 'Lags 90–365 days behind hiring wave', 'Pair w/ Day-30 Pulse'],
      ],
    },
    expertsHeading: 'Expert Perspectives & Common Funnel Debates',
    expertsDebates: [
      {
        heading: 'Debate 1: Is 12-Month Retention Too Slow for Quality of Hire?',
        body: 'Yes if treated as your only feedback signal—which is why modern teams run a two-tier QoH: a fast Day-90 Leading QoH (ramp milestones + manager satisfaction + onboarding score) followed by a definitive Month-12 Lagging QoH tied to formal performance ratings.',
      },
      {
        heading: 'Debate 2: Standardizing Equal Weights vs. Custom QoH Weights',
        body: 'Equal thirds (33%/33%/33%) work cleanly for cross-company reporting. Sales orgs sometimes weight ramp/quota attainment at 50%, while R&D balances code velocity, peer review quality, and 12-month retention.',
      },
    ],
    scenarioHeading: 'Real-World Scenario: 180-Applicant Mid-Market SaaS Hiring Cohort',
    scenarioContext:
      'A US SaaS team reviews one closed engineering-and-ops hiring cohort: 180 Applicants → 42 Recruiter Screens → 14 Final Loops → 5 Written Offers → 4 Accepted Hires. Post-hire outcomes track 88% 12-month retention, 85% manager satisfaction, and 82% Day-90 ramp.',
    scenarioMetrics: [
      { label: 'App → Screen Yield', value: '23.3%', sublabel: '42 screened ÷ 180 apps', tone: 'default' },
      { label: 'Final → Offer Yield', value: '35.7%', sublabel: '5 offers ÷ 14 final loops', tone: 'teal' },
      { label: 'Offer Acceptance (OAR)', value: '80.0%', sublabel: '4 joined ÷ 5 extended', tone: 'amber' },
      { label: 'Quality of Hire Index', value: '85.0', sublabel: '(88 + 85 + 82) ÷ 3 norm', tone: 'blue' },
    ],
    scenarioFinding:
      'With 45 total applicants reviewed per joiner, the healthy bottleneck check shows strong screening discipline and an above-median 85.0 QoH—only Offer Acceptance (80%) lags target. Closing that 1 declined offer via upfront comp alignment lifts cohort efficiency by +25%.',
    emergingHeading: 'Structured Interviews & Quality-of-Hire Signal Blending',
    emergingPoints: [
      { lead: 'Skills-Based Structured Assessments:', body: 'Practical work samples replace trivia screening to boost Final-to-Offer yield and Day-90 ramp accuracy simultaneously.' },
      { lead: 'AI Scheduling & Debrief Assistants:', body: 'Automated interview coordination shaves 4–7 calendar days off median Time-to-Hire without adding coordinator headcount.' },
      { lead: 'Candidate-Experience NPS Integration:', body: 'Post-rejection surveys reveal brand damage inside high-volume remote funnels early.' },
    ],
    futureHeading: 'Outlook for Evidence-Based Hiring Analytics',
    futureIntro:
      'Hiring analytics is converging toward closed-loop systems linking ATS funnel events seamlessly to post-hire productivity.',
    futurePoints: [
      { lead: 'Predictive Funnel Forecasting:', body: 'Teams simulate hiring start dates by stage-velocity cohorts directly inside Finance headcount models.' },
      { lead: 'Interviewer Calibration Scoring:', body: 'Analytics flag overly harsh or lenient interviewers whose scores correlate poorly with 12-month performance.' },
      { lead: 'Continuous Internal + External Blending:', body: 'Unified funnels track internal mobility applicants alongside external candidates to optimize fill speed and QoH.' },
    ],
    nextStepsSummary:
      'Audit every stage of your recruiting funnel side by side with post-hire durability so fast hiring actually delivers lasting performance.',
    nextStepsList: [
      'Enter your cohort funnel counts, Time-to-Fill, and Quality-of-Hire inputs into the interactive calculator above.',
      'Separate Time-to-Fill (req open) from Time-to-Hire (application) to isolate sourcing vs. scheduling delays.',
      'Identify your single lowest-converting funnel stage and fix its intake scorecard or SLA this quarter.',
      'Connect ATS candidate IDs to HRIS 90-day ramp and 12-month retention data to track real QoH by source.',
    ],
    tocLabels: {
      comparison: '09. TTF vs. TTH vs. OAR vs. QoH',
      scenario: '11. 180-App Cohort Scenario',
    },
  },
};
