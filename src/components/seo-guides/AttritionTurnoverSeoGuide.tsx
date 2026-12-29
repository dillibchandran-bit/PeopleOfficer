import React, { useState } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { HR_TOOLS } from '../../data/tools';
import { GuideSourceLink } from './ToolSeoGuideRenderer';

export const ATTRITION_OVERVIEW_SUMMARY =
  'An Attrition & Cost-of-Turnover Calculator measures how fast employees leave an organization and quantifies the total financial impact of replacing them. Standard HR turnover divides total separations by average headcount—multiplied by 100—while cost-of-turnover combines recruiting fees, hiring-manager time, onboarding expenses, lost productivity during ramp, and vacancy drag. Splitting voluntary, involuntary, and regrettable exits helps US HR and Finance leaders protect EBITDA, prioritize retention budgets, and benchmark performance against BLS JOLTS and SHRM norms.';

export const ATTRITION_EXECUTIVE_TAKEAWAYS = [
  {
    lead: 'Average headcount is mandatory:',
    body: 'Always divide separations by (Starting Headcount + Ending Headcount) ÷ 2 rather than ending headcount so hyper-growth or layoffs do not distort your annualized rate.',
  },
  {
    lead: 'Replacement cost scales by complexity:',
    body: 'Replacing a frontline hourly worker typically costs 30%–50% of annual base pay, mid-level professionals 75%–125%, and specialized technical or executive roles 150%–200%+.',
  },
  {
    lead: 'Separate regrettable exits early:',
    body: 'Blended turnover hides operational risk. Track voluntary regrettable departures (high performers and critical skills) separately from planned restructuring and seasonal roll-offs.',
  },
  {
    lead: 'Productivity ramp drives the largest hidden loss:',
    body: 'External recruiting invoices often represent under 25% of true departure cost; lost output during the 60–180 day vacancy and ramp window routinely dominates the P&L impact.',
  },
  {
    lead: 'Pair trailing exits with leading signals:',
    body: 'Combine monthly turnover with 90-day early-tenure attrition, manager-level exit clustering, and compa-ratio dispersion to intervene before resignations hit peak cycle.',
  },
];

const SQL_SNIPPET = `-- Quarterly US HR Turnover & Regrettable Attrition Audit (ANSI SQL)
WITH period_bounds AS (
  SELECT
    DATE '2026-07-01' AS start_dt,
    DATE '2026-09-30' AS end_dt
),
headcount AS (
  SELECT
    department,
    COUNT(DISTINCT CASE WHEN hire_date <= b.start_dt AND (term_date IS NULL OR term_date > b.start_dt) THEN emp_id END) AS start_hc,
    COUNT(DISTINCT CASE WHEN hire_date <= b.end_dt   AND (term_date IS NULL OR term_date > b.end_dt)   THEN emp_id END) AS end_hc
  FROM employee_roster r CROSS JOIN period_bounds b
  WHERE worker_type = 'W2_FTE'
  GROUP BY department
),
exits AS (
  SELECT
    department,
    COUNT(DISTINCT emp_id) AS total_exits,
    COUNT(DISTINCT CASE WHEN term_reason_group = 'VOLUNTARY' AND regrettable_flag = TRUE THEN emp_id END) AS regrettable_exits,
    COUNT(DISTINCT CASE WHEN DATEDIFF('day', hire_date, term_date) < 365 THEN emp_id END) AS first_year_exits
  FROM employee_roster r CROSS JOIN period_bounds b
  WHERE worker_type = 'W2_FTE'
    AND term_date BETWEEN b.start_dt AND b.end_dt
  GROUP BY department
)
SELECT
  h.department,
  (h.start_hc + h.end_hc) / 2.0 AS avg_hc,
  COALESCE(e.total_exits, 0) AS total_exits,
  ROUND(100.0 * COALESCE(e.total_exits, 0) / NULLIF((h.start_hc + h.end_hc) / 2.0, 0), 2) AS qtr_turnover_pct,
  ROUND(400.0 * COALESCE(e.total_exits, 0) / NULLIF((h.start_hc + h.end_hc) / 2.0, 0), 2) AS annualized_turnover_pct,
  ROUND(100.0 * COALESCE(e.regrettable_exits, 0) / NULLIF((h.start_hc + h.end_hc) / 2.0, 0), 2) AS qtr_regrettable_pct
FROM headcount h
LEFT JOIN exits e ON h.department = e.department
ORDER BY annualized_turnover_pct DESC;`;

export const ATTRITION_TOC_ITEMS = [
  { id: 'def-scope', label: 'Definition & Scope' },
  { id: 'market-drivers', label: 'Strategic Value' },
  { id: 'hubs-platforms', label: 'US Hubs & Platforms' },
  { id: 'timelines-cycles', label: 'Reporting Cycles' },
  { id: 'stakeholders', label: 'Stakeholders' },
  { id: 'implementation', label: 'Implementation Guide' },
  { id: 'benefits-roi', label: 'Benefits & ROI' },
  { id: 'risks-friction', label: 'Cost Factors & Risks' },
  { id: 'comparison', label: 'Metric Comparison' },
  { id: 'expert-views', label: 'Policy Debates' },
  { id: 'scenario-example', label: 'Illustrative Example' },
  { id: 'emerging-shifts', label: 'Modern Stacks & Shifts' },
  { id: 'faq-section', label: 'FAQs (12)' },
  { id: 'official-sources', label: 'Official Sources' },
  { id: 'next-steps', label: 'Next Steps' },
];

export const AttritionExecutiveTakeaways: React.FC = () => (
  <section
    aria-label="Executive Takeaways"
    className="bg-slate-50 border border-slate-200 rounded-xl p-6 mb-8"
  >
    <div className="text-xs font-semibold uppercase tracking-wider text-blue-950 mb-3">
      Executive Takeaways
    </div>
    <ul className="space-y-2.5 text-sm text-slate-800 leading-relaxed list-disc pl-5">
      {ATTRITION_EXECUTIVE_TAKEAWAYS.map((item) => (
        <li key={item.lead}>
          <strong className="font-semibold text-slate-950">{item.lead}</strong>{' '}
          {item.body}
        </li>
      ))}
    </ul>
  </section>
);

export const AttritionTurnoverSeoGuide: React.FC<{
  sources?: GuideSourceLink[];
  lastVerified?: string;
}> = ({ sources = [], lastVerified }) => {
  const [copiedSql, setCopiedSql] = useState(false);
  const attritionTool = HR_TOOLS.find((t) => t.id === 'attrition-turnover');
  const faqs = attritionTool?.faqs || [];
  const activeSources = sources.length > 0 ? sources : (attritionTool?.officialSources ?? []);
  const verifiedDate = lastVerified ?? attritionTool?.lastVerified;

  const handleCopySql = async () => {
    try {
      await navigator.clipboard.writeText(SQL_SNIPPET);
      setCopiedSql(true);
      setTimeout(() => setCopiedSql(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="space-y-12 text-slate-700 leading-relaxed">
      {/* 3. Exact Nature, Scope & Technical Definition */}
      <section id="def-scope" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          Technical Definition, Scope &amp; Mathematical Boundaries
        </h2>
        <p className="text-[15px]">
          In workforce analytics and ISO 30414 human capital reporting, <strong>employee turnover</strong> counts every W-2 full-time or part-time separation during a defined calendar window relative to average active headcount, regardless of whether the role is backfilled. <strong>Employee attrition</strong> narrows focus to exits caused by natural life events or unreplaced vacancies—resignations, retirements, eliminations, and position freezes—where the seat shrinks organically.
        </p>
        <p className="text-[15px]">
          The <strong>Cost-of-Turnover</strong> model translates raw separation counts into fully-loaded USD P&amp;L exposure by summing four discrete cost buckets for each departing role: separation administration, talent acquisition spend, onboarding and training outlays, and lost productivity (both vacancy drag before a hire starts and ramp shortfall until full effectiveness).
        </p>

        <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
              <tr>
                <th className="py-3 px-4 font-semibold">Cost Bucket</th>
                <th className="py-3 px-4 font-semibold">Typical US Line Items</th>
                <th className="py-3 px-4 font-semibold text-right">Share of Total Cost</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr>
                <td className="py-3 px-4 font-medium text-slate-900">Separation &amp; Exit Costs</td>
                <td className="py-3 px-4 text-slate-600">HR exit processing, PTO payout (CA/CO/MA/IL), severance, COBRA admin, legal/UI claims</td>
                <td className="py-3 px-4 text-right tabular-nums text-slate-900">5% – 15%</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-slate-900">Replacement Recruiting</td>
                <td className="py-3 px-4 text-slate-600">Agency fees (15%–25%), job boards, background checks, recruiter &amp; interviewer hours</td>
                <td className="py-3 px-4 text-right tabular-nums text-slate-900">15% – 25%</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-slate-900">Onboarding &amp; Enablement</td>
                <td className="py-3 px-4 text-slate-600">HRIS/IT provisioning, LMS licenses, orientation time, peer buddy &amp; manager coaching</td>
                <td className="py-3 px-4 text-right tabular-nums text-slate-900">10% – 20%</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-slate-900">Vacancy &amp; Ramp Productivity</td>
                <td className="py-3 px-4 text-slate-600">Overtime coverage, missed revenue/SLAs, 60–180 day new-hire productivity curve</td>
                <td className="py-3 px-4 text-right tabular-nums font-semibold text-slate-950">45% – 65%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. Strategic Value & Market Drivers */}
      <section id="market-drivers" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          02. Strategic Value &amp; Underlying US Market Drivers
        </h2>
        <p className="text-[15px]">
          US labor markets operate under structural volatility shaped by transparent pay bands, remote-first arbitrage, and tightening margins on operating expense. Tracking exit percentages alone fails executives when CFOs demand concrete unit economics tied to EBITDA and hiring budgets.
        </p>
        <ul className="space-y-2.5 list-disc pl-5 text-[15px]">
          <li>
            <strong>Margin and Headcount Discipline:</strong> Quantifying replacement dollars lets People leaders defend retention investments—such as targeted equity refreshes or market-rate band corrections—using the same payback period math applied to capital expenditures.
          </li>
          <li>
            <strong>Pay Transparency Compression:</strong> Statewide salary-range posting laws across California, New York, Colorado, Washington, Illinois, and Massachusetts let tenured employees benchmark their internal pay instantaneously, accelerating voluntary churn wherever compa-ratios lag new-hire offers.
          </li>
          <li>
            <strong>Regrettable vs. Healthy Turnover Economics:</strong> A 14% blended attrition rate can mask catastrophic loss if 90% of exits occur inside top-quartile engineering, revenue, or clinical cohorts.
          </li>
          <li>
            <strong>Institutional Knowledge &amp; Risk Exposure:</strong> Unplanned departures in payroll, security, compliance, and customer success elevate audit error rates, SLA breaches, and follow-on &ldquo;contagion exits&rdquo; inside the same team within 90 days.
          </li>
        </ul>
      </section>

      {/* 5. Key US Locations, Hubs, Corridors & Platforms */}
      <section id="hubs-platforms" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          03. Key US Geographic Corridors &amp; Analytics Platforms
        </h2>
        <p className="text-[15px]">
          Turnover velocity, statutory exit obligations, and replacement costs differ sharply across United States talent corridors because local competition, salary transparency mandates, and earned-vacation payout statutes vary by state.
        </p>

        <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
              <tr>
                <th className="py-3 px-4 font-semibold">US Talent Corridor</th>
                <th className="py-3 px-4 font-semibold">Dominant Sector Mix</th>
                <th className="py-3 px-4 font-semibold">Attrition &amp; Cost Driver</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr>
                <td className="py-3 px-4 font-medium text-slate-900">San Francisco Bay Area, Seattle, NYC</td>
                <td className="py-3 px-4 text-slate-600">SaaS, AI, FinTech, Capital Markets</td>
                <td className="py-3 px-4 text-slate-600">High total-comp packages, strict pay-transparency laws, immediate/next-day final pay rules (CA/MA), elevated executive agency fees</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-slate-900">Austin, Denver/Boulder, Raleigh-Durham</td>
                <td className="py-3 px-4 text-slate-600">Enterprise Tech, Biotech, Clean Energy</td>
                <td className="py-3 px-4 text-slate-600">Aggressive poach-and-relocate hiring cycles, CO earned-vacation payout &amp; FAMLI compliance, hybrid return-to-office sensitivity</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-slate-900">Chicago, Atlanta, Dallas–Fort Worth</td>
                <td className="py-3 px-4 text-slate-600">Logistics, CPG, Financial Ops, Healthcare</td>
                <td className="py-3 px-4 text-slate-600">Multi-site operational hubs where shift scheduling, frontline manager span, and 1–2% hourly wage gaps swing turnover rapidly</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-slate-900">US-Wide Remote Distributed Teams</td>
                <td className="py-3 px-4 text-slate-600">Digital-native &amp; B2B Knowledge Work</td>
                <td className="py-3 px-4 text-slate-600">Lower geographic friction boosts external offer access; requires multi-state SUTA, PFML, and final-paycheck reserve tracking</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="text-[15px]">
          <strong>Primary HRIS &amp; People Analytics Platforms:</strong> Core separation ledgers typically originate in <strong>Workday</strong>, <strong>UKG</strong>, <strong>ADP Workforce Now / Lyric</strong>, <strong>Rippling</strong>, <strong>BambooHR</strong>, or <strong>Gusto</strong>. Analytics and listening layers commonly connect via <strong>Visier</strong>, <strong>One Model</strong>, <strong>ChartHop</strong>, <strong>Lattice</strong>, <strong>Culture Amp</strong>, or SQL/dbt warehouses feeding BI tools (Looker, Tableau, Power BI).
        </p>
      </section>

      {/* 6. Timelines, Optimal Cycles & Tenure Stage Progression */}
      <section id="timelines-cycles" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          04. Reporting Cadences, Execution Cycles &amp; Tenure Risk Stages
        </h2>
        <p className="text-[15px]">
          Effective turnover governance pairs standardized financial close dates with tenure-stage diagnostics rather than reviewing a single annual figure after the budget year ends.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 bg-white border border-slate-200 rounded-xl space-y-2">
            <h3 className="text-sm font-semibold text-slate-950">Recommended Governance Cadence</h3>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 list-disc pl-4">
              <li><strong>Monthly Close (Business Day 5):</strong> Reconcile W-2 separations, backfill requisitions, and 90-day new-hire failures with Payroll/FP&amp;A.</li>
              <li><strong>Quarterly Business Review (QBR):</strong> Audit voluntary regrettable attrition by VP org, compa-ratio quartile, and manager ID (min n≥5).</li>
              <li><strong>Post-Bonus / Post-Merit Window:</strong> Expect peak resignation spikes 14–45 days after annual cash bonus or equity cliff vesting dates.</li>
              <li><strong>Annual Board &amp; ISO 30414 Pack:</strong> Benchmark rolling 12-month rates against BLS JOLTS industry quits and SHRM norms.</li>
            </ul>
          </div>
          <div className="p-5 bg-white border border-slate-200 rounded-xl space-y-2">
            <h3 className="text-sm font-semibold text-slate-950">Employee Tenure Attrition Curve</h3>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 list-disc pl-4">
              <li><strong>Days 0–90 (Onboarding Cliff):</strong> Driven by role-expectation mismatch, poor tooling readiness, or missing manager check-ins.</li>
              <li><strong>Months 3–12 (Ramp Vulnerability):</strong> Highest negative ROI exits—companies pay full recruiting and ramp costs with minimal recovered output.</li>
              <li><strong>Years 1–3 (Career Plateau Window):</strong> Peak market poaching window when internal promotion velocity or base-pay progression stalls.</li>
              <li><strong>Years 4+ (Retention &amp; Equity Cliff):</strong> Often triggered by post-vesting &ldquo;equity refresh gaps&rdquo; or leadership transitions.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 7. Target Audience & Key Stakeholders */}
      <section id="stakeholders" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          05. Target Audience, User Personas &amp; Stakeholder Alignment
        </h2>
        <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
              <tr>
                <th className="py-3 px-4 font-semibold">Stakeholder Role</th>
                <th className="py-3 px-4 font-semibold">Primary Decision Question</th>
                <th className="py-3 px-4 font-semibold">Critical Metric Cut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr>
                <td className="py-3 px-4 font-medium text-slate-900">CHRO / VP of People</td>
                <td className="py-3 px-4 text-slate-600">Are retention investments protecting top talent and board goals?</td>
                <td className="py-3 px-4 text-slate-600">Rolling 12-month regrettable attrition &amp; cost-of-turnover</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-slate-900">CFO / FP&amp;A Partner</td>
                <td className="py-3 px-4 text-slate-600">How much unbudgeted opex and revenue drag stem from exits?</td>
                <td className="py-3 px-4 text-slate-600">Total replacement cost USD, backfill lead time, PTO payout reserves</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-slate-900">HRBP / People Partner</td>
                <td className="py-3 px-4 text-slate-600">Which managers, teams, or bands need targeted intervention?</td>
                <td className="py-3 px-4 text-slate-600">Team-level exit clustering, exit-survey themes, compa-ratio vs. peers</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-slate-900">Talent Acquisition Director</td>
                <td className="py-3 px-4 text-slate-600">Are hiring sources and expectations producing durable hires?</td>
                <td className="py-3 px-4 text-slate-600">90-day &amp; 1st-year new-hire turnover by sourcing channel</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-slate-900">People Analytics / HRIS Lead</td>
                <td className="py-3 px-4 text-slate-600">Are denominator definitions, reason codes, and SQL models clean?</td>
                <td className="py-3 px-4 text-slate-600">Automated W-2 snapshot tables &amp; audit variance checks</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 8. Step-by-Step Implementation Framework */}
      <section id="implementation" className="scroll-mt-24 space-y-5">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          06. Step-by-Step Implementation Blueprint
        </h2>

        <div className="space-y-2.5">
          <h3 className="text-base font-semibold text-slate-950">Phase A — Prerequisites &amp; Taxonomy Setup</h3>
          <ul className="space-y-1.5 list-disc pl-5 text-[15px]">
            <li>Standardize HRIS <strong>Termination Reason Codes</strong> into three clean buckets: Voluntary, Involuntary (Performance/Policy), and Restructuring/RIF.</li>
            <li>Add a mandatory <strong>Regrettable Flag</strong> (Yes/No) completed by the manager and HRBP before closing a voluntary separation record—never retroactively after quarterly reporting.</li>
            <li>Lock worker-type filters so <strong>W-2 regular FTE/PTE</strong> cohorts are isolated from interns, seasonal hires, temp agency staff, and 1099 contractors.</li>
            <li>Map job levels (e.g., IC1–IC6, M1–M4, Executive) to empirical replacement-cost multipliers calibrated with Recruiting and Finance.</li>
          </ul>
        </div>

        <div className="space-y-2.5">
          <h3 className="text-base font-semibold text-slate-950">Phase B — Execution Protocol &amp; SQL Reference</h3>
          <ol className="space-y-1.5 list-decimal pl-5 text-[15px]">
            <li>Snapshot active headcount at 00:00 on Day 1 and 23:59 on the final day of each month or quarter.</li>
            <li>Exclude internal transfers, promotions, and legal-entity reorganizations from both numerator and denominator.</li>
            <li>Annualize short-window metrics carefully (<span className="font-mono text-sm">Monthly × 12</span> or <span className="font-mono text-sm">Quarterly × 4</span>) and always display the unannualized raw count beside the percentage.</li>
            <li>Multiply separated counts by your fully-loaded role replacement cost (salary × multiplier, OR itemized recruiting + onboarding + vacancy + ramp).</li>
            <li>Run a 90-day cohort check to detect early-tenure mismatches before attributing churn to market pay.</li>
          </ol>

          <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-950 mt-3">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-800 text-xs text-slate-300">
              <span className="font-mono">turnover_audit_quarterly.sql</span>
              <button
                type="button"
                onClick={handleCopySql}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 rounded cursor-pointer"
              >
                {copiedSql ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSql ? 'Copied SQL' : 'Copy SQL'}</span>
              </button>
            </div>
            <pre className="p-4 text-xs font-mono text-slate-100 overflow-x-auto leading-relaxed">
              <code>{SQL_SNIPPET}</code>
            </pre>
          </div>
        </div>

        <div className="space-y-2.5">
          <h3 className="text-base font-semibold text-slate-950">Phase C — Quality Checks &amp; Reconciliation Checklist</h3>
          <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <tr>
                  <th className="py-2.5 px-4 font-semibold">Audit Check</th>
                  <th className="py-2.5 px-4 font-semibold">Acceptance Rule</th>
                  <th className="py-2.5 px-4 font-semibold">Failure Remedy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="py-2.5 px-4 font-medium text-slate-900">Headcount Roll-Forward</td>
                  <td className="py-2.5 px-4 text-slate-600 font-mono text-xs">Start + Hires − Exits = End (±0)</td>
                  <td className="py-2.5 px-4 text-slate-600">Fix backdated hires, rescinds, or duplicate rehire IDs</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-medium text-slate-900">Transfer Contamination</td>
                  <td className="py-2.5 px-4 text-slate-600">0 internal transfers coded as terminations</td>
                  <td className="py-2.5 px-4 text-slate-600">Use job-change events, not term/rehire records</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-medium text-slate-900">Small-Cohort Privacy</td>
                  <td className="py-2.5 px-4 text-slate-600">Suppress manager slices with n &lt; 5</td>
                  <td className="py-2.5 px-4 text-slate-600">Roll up to director org to preserve confidentiality</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-medium text-slate-900">Reason-Code Completeness</td>
                  <td className="py-2.5 px-4 text-slate-600">&ge; 98% separations categorized</td>
                  <td className="py-2.5 px-4 text-slate-600">Block payroll close until HRBP clears &ldquo;Unknown&rdquo; codes</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 9. Primary Benefits & Positive Outcomes */}
      <section id="benefits-roi" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          07. Primary Benefits, ROI &amp; Strategic Upside
        </h2>
        <ul className="space-y-2.5 list-disc pl-5 text-[15px]">
          <li><strong>Self-Funding Retention Programs:</strong> Preventing just 4–5 regrettable mid-to-senior exits inside a 250-person company routinely saves <strong>$350,000–$650,000+</strong> annually—often outperforming the cost of an entire manager-training and compensation-band refresh program.</li>
          <li><strong>Sharper Recruiting Capacity Planning:</strong> Historical monthly attrition forecasts give Talent Acquisition lead time to open evergreen pipelines 45–60 days before peak bonus-season departures.</li>
          <li><strong>Higher Board Credibility:</strong> People leaders who translate HR metrics into cash impact earn parity alongside Revenue Operations and Finance during annual operating plan reviews.</li>
          <li><strong>Targeted Intervention Precision:</strong> Knowing whether attrition is concentrated in pay-compressed tenured cohorts or 90-day onboarding failures prevents expensive company-wide perks that fail to address the true exit driver.</li>
        </ul>
      </section>

      {/* 10. Friction Points, Cost Factors & Risks */}
      <section id="risks-friction" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          08. Friction Points, Cost Distortions &amp; Audit Risks
        </h2>
        <ul className="space-y-2.5 list-disc pl-5 text-[15px]">
          <li><strong>Over-Crediting Soft Productivity Costs:</strong> Presenting aggressive 200% multipliers for junior roles without separating hard cash expenses (recruiter fees, sign-on bonuses, PTO payouts) undermines CFO trust quickly.</li>
          <li><strong>Denominator Manipulation During Growth:</strong> Dividing exits by Ending Headcount during rapid expansion artificially depresses turnover; during layoffs, it artificially spikes the metric.</li>
          <li><strong>Single-Month Annualization Noise:</strong> Multiplying one small-sample month (e.g., 2 exits in a 30-person team = 80% annualized) triggers executive panic. Always pair short-window numbers with rolling 12-month (R12M) trends.</li>
          <li><strong>Pay Equity &amp; State Compliance Exposure:</strong> Ignoring elevated regrettable turnover among protected demographic cohorts or failing to pay earned vacation promptly at termination (e.g., California Labor Code §201–203 waiting-time penalties) creates direct statutory liability.</li>
        </ul>
      </section>

      {/* 11. Comparative Breakdown Table */}
      <section id="comparison" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          09. Attrition vs. Turnover vs. Retention vs. Replacement Cost
        </h2>
        <p className="text-[15px]">
          HR teams frequently treat retention metrics as interchangeable synonyms. Use the matrix below to match each formula to its exact executive question and prevent misinterpretation across board decks.
        </p>

        <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
              <tr>
                <th className="py-3 px-4 font-semibold">Metric</th>
                <th className="py-3 px-4 font-semibold">Core Formula</th>
                <th className="py-3 px-4 font-semibold">Includes Backfilled Exits?</th>
                <th className="py-3 px-4 font-semibold">Best Use Case</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-950">Turnover Rate</td>
                <td className="py-3 px-4 font-mono text-xs text-slate-800">(All Exits ÷ Avg HC) × 100</td>
                <td className="py-3 px-4 text-slate-700">Yes (all W-2 exits)</td>
                <td className="py-3 px-4 text-slate-600">Recruiting workload &amp; total org churn</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-950">Attrition Rate</td>
                <td className="py-3 px-4 font-mono text-xs text-slate-800">(Unreplaced / Natural Exits ÷ Avg HC) × 100</td>
                <td className="py-3 px-4 text-slate-700">Often excluded if backfilled</td>
                <td className="py-3 px-4 text-slate-600">Workforce shrinkage &amp; long-term planning</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-950">Regrettable Attrition</td>
                <td className="py-3 px-4 font-mono text-xs text-slate-800">(Voluntary Regrettable Exits ÷ Avg HC) × 100</td>
                <td className="py-3 px-4 text-slate-700">Only unwanted voluntary exits</td>
                <td className="py-3 px-4 text-slate-600">Executive health KPI &amp; retention ROI</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-950">Retention Rate</td>
                <td className="py-3 px-4 font-mono text-xs text-slate-800">(Cohort Still Employed ÷ Start HC) × 100</td>
                <td className="py-3 px-4 text-slate-700">Inverse (excludes new hires)</td>
                <td className="py-3 px-4 text-slate-600">Tracking survival of a fixed hiring cohort</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-950">Cost-of-Turnover</td>
                <td className="py-3 px-4 font-mono text-xs text-slate-800">Exits × (Recruit + Onboard + Ramp + Vacancy)</td>
                <td className="py-3 px-4 text-slate-700">Yes (for replaced roles)</td>
                <td className="py-3 px-4 text-slate-600">CFO P&amp;L modeling &amp; budget defense</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 12. Industry Expert Opinions & Counter-Arguments */}
      <section id="expert-views" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          10. Expert Perspectives &amp; Common Counter-Arguments
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 bg-white border border-slate-200 rounded-xl space-y-2">
            <h3 className="text-sm font-semibold text-slate-950">Debate 1: Flat Multipliers vs. Bottom-Up Accounting</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Survey benchmarks (frequently cited via SHRM and Gallup) often quote 50%–200% of annual salary as replacement cost. Many Finance leaders push back against applying a generic percentage to every role, arguing that it overstates cash outflow during periods of soft demand. <strong>Best practice:</strong> present <em>Direct Cash Cost</em> (recruiting, sign-on, overtime, PTO payout) separately from <em>Modeled Productivity Loss</em> so leadership sees both hard P&amp;L dollars and opportunity cost.
            </p>
          </div>
          <div className="p-5 bg-white border border-slate-200 rounded-xl space-y-2">
            <h3 className="text-sm font-semibold text-slate-950">Debate 2: Is Zero Turnover Actually Optimal?</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Organizational psychologists warn that ultra-low turnover (under 4%–5% annually) can signal stagnation, skill obsolescence, and risk-averse tenure hoarding rather than high performance. Healthy US employers target minimal <em>regrettable</em> turnover (&lt;8%–10% in knowledge work) alongside intentional internal mobility and disciplined performance management.
            </p>
          </div>
        </div>
      </section>

      {/* 13. Illustrative Worked Scenario */}
      <section id="scenario-example" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          Illustrative Example: 420-FTE Multi-State US SaaS Employer
        </h2>
        <div className="p-6 bg-white border border-slate-200 rounded-xl space-y-4">
          <div className="text-xs font-medium text-slate-500">
            Hypothetical worked example demonstrating the calculation; not a client case study.
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong>Illustrative Baseline:</strong> A Series C software company headquartered in Austin, TX with hubs in Seattle, WA and New York, NY starts Q1 with <strong>400 W-2 FTEs</strong> and ends Q4 with <strong>440 W-2 FTEs</strong> (average headcount = <strong>420</strong>). Across the year, the company records <strong>63 total separations</strong>: 42 voluntary (28 coded regrettable, 14 non-regrettable), 15 involuntary performance exits, and 6 restructuring eliminations. Average base salary of departing voluntary roles is <strong>$128,000</strong>.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="text-slate-500">Total Turnover</div>
              <div className="text-lg font-bold text-slate-950 tabular-nums">15.0%</div>
              <div className="text-slate-500 tabular-nums">63 ÷ 420 avg HC</div>
            </div>
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="text-slate-500">Voluntary Turnover</div>
              <div className="text-lg font-bold text-slate-950 tabular-nums">10.0%</div>
              <div className="text-slate-500 tabular-nums">42 ÷ 420 avg HC</div>
            </div>
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="text-slate-500">Regrettable Attrition</div>
              <div className="text-lg font-bold text-amber-800 tabular-nums">6.7%</div>
              <div className="text-slate-500 tabular-nums">28 critical exits</div>
            </div>
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="text-slate-500">Replacement Cost (1.1×)</div>
              <div className="text-lg font-bold text-blue-950 tabular-nums">$3.94M</div>
              <div className="text-slate-500 tabular-nums">28 exits × $140,800</div>
            </div>
          </div>

          <p className="text-sm text-slate-700 leading-relaxed">
            <strong>Actionable Finding:</strong> Drill-down slicing revealed 16 of the 28 regrettable exits occurred among mid-level engineers and account executives whose compa-ratio fell below 88% after market salary bands rose during hiring. Re-indexing those 38 employees cost <strong>$485,000</strong> in annualized base payroll—less than the replacement cost of losing just <strong>4 additional employees</strong> ($563,200), yielding a clear 4.2-month payback presented cleanly to the CFO.
          </p>
        </div>
      </section>

      {/* 14. Emerging Topics & Modern Stacks */}
      <section id="emerging-shifts" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          Modern Analytics Stacks &amp; Current Reporting Practices
        </h2>
        <ul className="space-y-2.5 list-disc pl-5 text-[15px]">
          <li><strong>Browser-Local &amp; Privacy-First Analytics:</strong> Teams increasingly run de-identified CSV attrition audits inside local browser memory rather than emailing raw payroll sheets across unapproved spreadsheets.</li>
          <li><strong>Real-Time Pay Equity Coupling:</strong> Linking turnover dashboards directly to pay-band compression and gender/race equity audits under California CRD and EEOC EEO-1 reporting frameworks prevents attrition blind spots.</li>
          <li><strong>Modern Semantic Data Layers:</strong> High-maturity People Analytics stacks replace static VLOOKUP exports with version-controlled dbt models transforming daily HRIS snapshots into audited turnover marts.</li>
          <li><strong>Passive &amp; Active Signal Blending:</strong> Rather than waiting solely for post-exit surveys (which suffer low candor), organizations combine manager span ratios, PTO utilization drops, internal mobility rejections, and pulse-survey trends to spot burnout pockets early.</li>
        </ul>
      </section>

      {/* 16. Comprehensive FAQ */}
      <section id="faq-section" className="scroll-mt-24 space-y-5">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          Frequently Asked Questions
        </h2>
        <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white">
          {faqs.map((faq) => (
            <div key={faq.question} className="p-5 space-y-2">
              <h3 className="text-base font-semibold text-slate-950 leading-snug">
                {faq.question}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {activeSources.length > 0 && (
        <section id="official-sources" className="scroll-mt-24 space-y-3 pt-4 border-t border-slate-200">
          <h2 className="font-display text-xl font-semibold text-slate-950">
            Official Primary Sources &amp; Standards
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Benchmarks and definitions are cross-checked against public agency releases and recognized HR reporting standards.
            {verifiedDate ? ` Last reviewed ${verifiedDate}.` : ''}{' '}
            See our <a href="/editorial-policy" className="text-blue-900 underline underline-offset-2">Editorial Policy</a> and{' '}
            <a href="/disclaimer" className="text-blue-900 underline underline-offset-2">Disclaimer</a>.
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {activeSources.map((src) => (
              <li key={src.url}>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 px-4 py-3 bg-white border border-slate-200 rounded-lg text-xs font-medium text-blue-900 hover:bg-slate-50 hover:border-slate-300 transition-colors"
                >
                  <span className="truncate">{src.label}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Wrap-Up & Actionable Next Steps */}
      <section
        id="next-steps"
        className="scroll-mt-24 p-6 sm:p-7 bg-slate-50 border border-slate-200 rounded-xl space-y-4"
      >
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          Wrap-Up &amp; Next Steps
        </h2>
        <p className="text-[15px] text-slate-700 leading-relaxed">
          Effective retention strategy starts with clean arithmetic and CFO-ready financial framing. Rather than debating whether your turnover rate feels high or low, establish a single source of truth that splits voluntary regrettable exits from planned changes and separates hard recruiting invoices from productivity ramp estimates.
        </p>
        <ol className="space-y-1.5 list-decimal pl-5 text-sm text-slate-800 leading-relaxed">
          <li>Run your last quarter or rolling 12-month numbers in the interactive calculator above to establish your baseline turnover and replacement-cost range.</li>
          <li>Audit your HRIS termination codes to enforce a mandatory Regrettable Flag and isolate W-2 FTEs from temporary and 1099 workers.</li>
          <li>Benchmark your voluntary annualized rate against US industry medians and present both <em>Direct Cash Cost</em> and <em>Modeled Productivity Loss</em> at your next leadership review.</li>
          <li>Pair the findings with pay-compression checks so compensation adjustments target the highest-flight-risk cohorts first.</li>
        </ol>
      </section>
    </div>
  );
};
