import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Calculator,
  Calendar,
  FileSpreadsheet,
  Globe2,
  Newspaper,
  ShieldCheck,
} from 'lucide-react';
import { COUNTRY_LIST, COUNTRY_PACKS } from '../data/countries';
import { HR_TOOLS } from '../data/tools';
import {
  CountryCode,
  HRUpdateItem,
  NavSection,
  ToolCategory,
} from '../types/hr';
import { formatMoney } from '../utils/export';
import { SegmentedCostBar } from './HrCharts';

interface HomeViewProps {
  activeCountry: CountryCode;
  onSelectCountry: (code: CountryCode) => void;
  categoryFilter: ToolCategory;
  onSelectCategory: (cat: ToolCategory) => void;
  updates: HRUpdateItem[];
  onOpenTool: (toolId: string) => void;
  onNavigate: (section: NavSection) => void;
}

const CATEGORIES: ToolCategory[] = [
  'All',
  'Retention & Analytics',
  'Statutory & Payroll',
  'Compensation',
  'Talent Acquisition',
  'Privacy & Roster',
];

const WORKFLOW_ROLES = [
  {
    index: '01',
    audience: 'US HRBPs & Recruiting Leads',
    title: 'Price multi-state offers before opening headcount',
    summary:
      'Compare FICA, FUTA, SUTA, PFML/SDI burdens, daily overtime, paid sick leave, and final paycheck rules across US states side by side.',
    ctaLabel: 'Compare US States',
    actionType: 'nav' as const,
    target: 'compare' as NavSection,
  },
  {
    index: '02',
    audience: 'Payroll & Compliance Teams',
    title: 'Model severance, WARN pay & never miss a filing',
    summary:
      'Run US severance and 60/90-day WARN notice pay estimates and export .ics reminders for IRS 941, W-2, 1099-NEC, ACA, and EEO-1 deadlines.',
    ctaLabel: 'Open Compliance Calendar',
    actionType: 'nav' as const,
    target: 'calendar' as NavSection,
  },
  {
    index: '03',
    audience: 'Total Rewards & Compensation',
    title: 'Audit pay compression & equity inside your browser',
    summary:
      'Design salary ranges for state pay transparency, model merit matrices, and analyze CSV rosters locally with zero server uploads.',
    ctaLabel: 'Launch CSV Equity Auditor',
    actionType: 'tool' as const,
    target: 'local-csv-audit',
  },
  {
    index: '04',
    audience: 'Talent & People Analytics',
    title: 'Quantify attrition cost, Cost-per-Hire & HCROI',
    summary:
      'Turn turnover rates, offer acceptance yield, HR staffing ratios, and Human Capital ROI into board-ready numbers and Excel formulas.',
    ctaLabel: 'Open Attrition Calculator',
    actionType: 'tool' as const,
    target: 'attrition-turnover',
  },
];

const AUTHORITIES_BAR = [
  'U.S. Dept. of Labor (DOL)',
  'Internal Revenue Service (IRS)',
  'EEOC',
  'NLRB',
  'SSA',
  'CA DIR & EDD',
  'NY Dept. of Labor',
  'WA L&I & ESD',
  'TX Workforce Comm.',
  'CO CDLE & FAMLI',
];

export const HomeView: React.FC<HomeViewProps> = ({
  activeCountry,
  onSelectCountry,
  categoryFilter,
  onSelectCategory,
  updates,
  onOpenTool,
  onNavigate,
}) => {
  const activePack = COUNTRY_PACKS[activeCountry];
  const [previewSalary, setPreviewSalary] = useState(activePack.defaultAnnualSalary);

  useEffect(() => {
    setPreviewSalary(activePack.defaultAnnualSalary);
  }, [activePack.code, activePack.defaultAnnualSalary]);

  const statutoryLoad = previewSalary * (activePack.employerBurdenPct / 100);
  const totalEmployerCost = previewSalary + statutoryLoad;
  const monthlyEmployerCost = totalEmployerCost / 12;

  const filteredTools =
    categoryFilter === 'All'
      ? HR_TOOLS
      : HR_TOOLS.filter((t) => t.category === categoryFilter);

  return (
    <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-10 space-y-16">
      {/* 1. Flagship Hero Split + Live Instant Employer Cost Sandbox */}
      <section className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left Column: Clear Mission & Value Proposition */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6 py-2">
            <div className="space-y-5">
              <div className="text-xs text-slate-500">
                PeopleOfficer US HR Desk · Federal + 9 Key States · USD ($)
              </div>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-slate-950 leading-[1.1] text-balance">
                One trusted workspace for US HR math, state labor law, and compliance updates.
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Built so US HR leaders, payroll managers, and compensation analysts never waste hours cross-checking scattered federal and state PDFs. Calculate W-2 hiring costs, FLSA overtime, WARN severance, and final paychecks in seconds—with zero logins and zero data uploads.
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenTool('country-gratuity-severance')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-blue-950 hover:bg-blue-900 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Calculator className="w-4 h-4" aria-hidden="true" />
                  <span>Calculate {activePack.shortLabel} Severance &amp; WARN</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('templates')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <FileSpreadsheet className="w-4 h-4 text-blue-900" aria-hidden="true" />
                  <span>{activePack.shortLabel} Offer &amp; HR Templates</span>
                </button>
              </div>

              <div className="text-xs text-slate-500 flex flex-wrap items-center gap-x-4 gap-y-1">
                <span>100% browser-local calculations</span>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => onNavigate('mis')}
                  className="font-semibold text-blue-900 hover:underline cursor-pointer"
                >
                  Executive HR &amp; MIS Dashboard
                </button>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => onNavigate('benchmarks')}
                  className="font-semibold text-blue-900 hover:underline cursor-pointer"
                >
                  You vs. Industry Benchmarks
                </button>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => onNavigate('glossary')}
                  className="font-semibold text-blue-900 hover:underline cursor-pointer"
                >
                  HR Formula Glossary
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Instant Interactive Employer Cost Estimator */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Instant Employer Cost Preview
                  </div>
                  <div className="text-sm font-semibold text-slate-950 mt-0.5">
                    Test true hiring cost in {activePack.name}
                  </div>
                </div>
                <span className="font-mono text-xs font-semibold text-blue-950">
                  {activePack.currencyCode}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="block text-[11px] font-medium text-slate-600">US Jurisdiction</span>
                  <select
                    value={activeCountry}
                    onChange={(e) => onSelectCountry(e.target.value as CountryCode)}
                    className="w-full px-3 py-2 text-xs font-semibold text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
                  >
                    {COUNTRY_LIST.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="block text-[11px] font-medium text-slate-600">
                    Annual Base Pay ({activePack.currencyCode})
                  </span>
                  <input
                    type="number"
                    min={0}
                    step={1000}
                    value={Number.isNaN(previewSalary) ? '' : previewSalary}
                    onChange={(e) => setPreviewSalary(parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 text-xs font-semibold text-slate-900 bg-white border border-slate-300 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
                  />
                </label>
              </div>

              {/* Live Output Readout */}
              <div className="p-4 bg-blue-950 text-white rounded-lg space-y-1">
                <div className="flex items-center justify-between text-xs text-blue-200">
                  <span>Estimated Fully-Loaded Annual Cost</span>
                  <span className="tabular-nums">+{activePack.employerBurdenPct}% statutory load</span>
                </div>
                <div className="text-2xl sm:text-3xl font-bold tracking-tight tabular-nums">
                  {formatMoney(totalEmployerCost, activePack.currencySymbol)}
                  <span className="text-xs font-normal text-blue-200 ml-2">
                    ({formatMoney(monthlyEmployerCost, activePack.currencySymbol)} / mo)
                  </span>
                </div>
              </div>

              <SegmentedCostBar
                title="Annual Cost Split Bar"
                segments={[
                  {
                    label: 'Base Pay',
                    value: previewSalary,
                    formattedValue: formatMoney(previewSalary, activePack.currencySymbol),
                    colorClass: 'bg-blue-950',
                  },
                  {
                    label: 'Statutory Load',
                    value: statutoryLoad,
                    formattedValue: formatMoney(statutoryLoad, activePack.currencySymbol),
                    colorClass: 'bg-amber-600',
                  },
                ]}
              />

              <div className="space-y-2 text-xs divide-y divide-slate-100">
                <div className="flex items-center justify-between pt-1">
                  <span className="text-slate-600">Statutory Employer Load</span>
                  <span className="font-semibold text-slate-900 tabular-nums">
                    +{formatMoney(statutoryLoad, activePack.currencySymbol)}/yr
                  </span>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-slate-600">Workweek &amp; Overtime Rate</span>
                  <span className="font-semibold text-slate-900 tabular-nums">
                    {activePack.standardWorkweekHours}h/wk · {activePack.overtimeMultiplier}x OT
                  </span>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-slate-600">Paid Leave + Public Holidays</span>
                  <span className="font-semibold text-slate-900 tabular-nums">
                    {activePack.mandatoryPaidLeaveDays}d + {activePack.publicHolidaysCount}h ({activePack.probationPeriod})
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-3 text-xs">
              <button
                type="button"
                onClick={() => onOpenTool('employer-burden-cost')}
                className="font-semibold text-blue-900 hover:underline cursor-pointer"
              >
                Full Tax &amp; Benefits Breakdown →
              </button>
              <button
                type="button"
                onClick={() => onNavigate('compare')}
                className="font-medium text-slate-600 hover:text-slate-950 hover:underline cursor-pointer"
              >
                Compare vs. Other US States
              </button>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Authority Strip Below Hero Split */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-slate-200">
          <div className="p-4 bg-white border border-slate-200 rounded-xl">
            <div className="text-2xl font-bold text-slate-950 tabular-nums">{HR_TOOLS.length} Tools</div>
            <div className="text-xs font-semibold text-slate-800 mt-0.5">Interactive US HR Calculators</div>
            <p className="text-xs text-slate-500 mt-1">
              Final Paycheck, HCROI, TA Funnel, WARN Severance, W-2 Burden &amp; CSV export.
            </p>
          </div>
          <div className="p-4 bg-white border border-slate-200 rounded-xl">
            <div className="text-2xl font-bold text-slate-950 tabular-nums">10 US Hubs</div>
            <div className="text-xs font-semibold text-slate-800 mt-0.5">Federal + 9 State Playbooks</div>
            <p className="text-xs text-slate-500 mt-1">
              Federal, CA, NY, TX, WA, MA, FL, IL, CO &amp; NJ labor compliance.
            </p>
          </div>
          <div className="p-4 bg-white border border-slate-200 rounded-xl">
            <div className="text-2xl font-bold text-slate-950 tabular-nums">Every 6 Hrs</div>
            <div className="text-xs font-semibold text-slate-800 mt-0.5">DOL, IRS &amp; State Updates</div>
            <p className="text-xs text-slate-500 mt-1">
              Structured change briefs citing official US government sources.
            </p>
          </div>
          <div className="p-4 bg-white border border-slate-200 rounded-xl">
            <div className="text-2xl font-bold text-slate-950 tabular-nums">Zero Upload</div>
            <div className="text-xs font-semibold text-slate-800 mt-0.5">Browser-Only Salary Privacy</div>
            <p className="text-xs text-slate-500 mt-1">
              Employee rosters and pay data never leave your device memory.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Why PeopleOfficer Is Made — Start By Your HR Role */}
      <section className="space-y-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-950">
            Built for how modern People teams actually work
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
            Whether you are approving multi-state headcount, closing monthly US payroll, or preparing a board compensation review, pick your workflow to get exact numbers immediately.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {WORKFLOW_ROLES.map((item) => (
            <div
              key={item.index}
              className="p-6 bg-white border border-slate-200 rounded-xl flex flex-col justify-between space-y-5"
            >
              <div className="space-y-2.5">
                <div className="text-xs text-slate-500">
                  {item.index}. {item.audience}
                </div>
                <h3 className="font-display text-lg font-semibold text-slate-950 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.summary}</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  item.actionType === 'nav'
                    ? onNavigate(item.target as NavSection)
                    : onOpenTool(item.target)
                }
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-900 hover:underline cursor-pointer w-fit"
              >
                <span>{item.ctaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Complete Interactive HR Tools & Formula Directory */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-950">
              Interactive HR Calculators &amp; Formula Library
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Every calculator automatically adapts to <strong className="text-slate-900">{activePack.name} ({activePack.currencyCode})</strong> and includes copyable spreadsheet syntax.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => onSelectCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  categoryFilter === cat
                    ? 'bg-white text-slate-950 font-semibold shadow-xs'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool) => (
            <article
              key={tool.id}
              className="p-6 bg-white border border-slate-200 rounded-xl flex flex-col justify-between space-y-5 hover:border-slate-300 transition-colors"
            >
              <div className="space-y-3">
                <div className="text-xs text-slate-500">
                  {tool.category} · {tool.readTime}
                </div>
                <h3 className="font-display text-xl font-semibold text-slate-950 leading-snug">
                  {tool.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{tool.summary}</p>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg font-mono text-xs text-slate-800 break-words">
                  {tool.primaryFormula}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 font-mono truncate">
                  <FileSpreadsheet className="w-3.5 h-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                  <span className="truncate">{tool.excelFormula}</span>
                </span>
                <button
                  type="button"
                  onClick={() => onOpenTool(tool.id)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-900 hover:text-blue-700 shrink-0 cursor-pointer"
                >
                  <span>Open Tool</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. US Federal & State Statutory HR & Payroll Playbooks */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-slate-950">
              US Federal &amp; State Statutory Packs
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Switch US states anytime to apply local payroll burden, daily overtime rules, paid sick leave mandates, and final paycheck deadlines.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('calendar')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-900 hover:underline cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
            <span>View Compliance Calendar (.ics)</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {COUNTRY_LIST.map((pack) => {
            const isCurrent = pack.code === activeCountry;
            return (
              <div
                key={pack.code}
                className={`p-4 bg-white border rounded-xl space-y-2.5 flex flex-col justify-between transition-colors ${
                  isCurrent ? 'border-blue-900 ring-1 ring-blue-900/15' : 'border-slate-200'
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-base font-semibold text-slate-950">
                      {pack.name}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-slate-500">
                      {pack.currencyCode}
                    </span>
                  </div>
                  <div className="text-xs text-slate-600 tabular-nums">
                    Burden +{pack.employerBurdenPct}% · {pack.standardWorkweekHours}h/wk
                  </div>
                  <div className="text-[11px] text-slate-500 line-clamp-1">
                    {pack.mandatoryPaidLeaveDays}d leave · {pack.publicHolidaysCount} holidays
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between border-t border-slate-100 text-[11px]">
                  <button
                    type="button"
                    onClick={() => onSelectCountry(pack.code)}
                    className="font-medium text-slate-700 hover:text-slate-950 cursor-pointer"
                  >
                    {isCurrent ? 'Active' : 'Select'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCountry(pack.code);
                      onNavigate('countries');
                    }}
                    className="font-semibold text-blue-900 hover:underline cursor-pointer"
                  >
                    Playbook →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Latest Regulatory Briefs + Editorial Trust & Primary Sources */}
      <section className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-2xl font-semibold text-slate-950">
                Latest US HR Regulatory Briefs
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('updates')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-900 hover:underline cursor-pointer"
              >
                <Newspaper className="w-3.5 h-3.5" aria-hidden="true" />
                <span>All Regulatory Briefs</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {updates.slice(0, 3).map((item) => (
                <article
                  key={item.id}
                  className="p-5 bg-white border border-slate-200 rounded-xl flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="text-xs text-slate-500">
                      {item.country} · {item.publishedDate}
                    </div>
                    <h3 className="text-sm font-semibold text-slate-950 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                      {item.whatChanged}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('updates')}
                    className="text-left text-xs font-semibold text-blue-900 hover:underline cursor-pointer"
                  >
                    Read Action Checklist →
                  </button>
                </article>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4 p-6 bg-white border border-slate-200 rounded-xl space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-950">
              <ShieldCheck className="w-4 h-4 text-emerald-700" aria-hidden="true" />
              <span>Zero-Upload HR Privacy Guarantee</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every calculator and the CSV Roster Pay-Equity Auditor run strictly inside your browser memory. Sensitive employee compensation rosters never touch external servers.
            </p>
            <div className="pt-2 flex flex-wrap gap-3 text-xs">
              <button
                type="button"
                onClick={() => onNavigate('mis')}
                className="font-semibold text-blue-900 hover:underline cursor-pointer"
              >
                Open HR &amp; MIS Dashboard
              </button>
              <button
                type="button"
                onClick={() => onOpenTool('local-csv-audit')}
                className="font-semibold text-slate-700 hover:text-blue-900 hover:underline cursor-pointer"
              >
                CSV Equity Auditor
              </button>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="font-medium text-slate-600 hover:text-slate-950 hover:underline cursor-pointer"
              >
                Editorial Standards
              </button>
            </div>
          </aside>
        </div>

        {/* Quiet Primary Statutory Sources Strip */}
        <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500">
          <span className="font-semibold text-slate-700">Primary Authorities Tracked:</span>
          {AUTHORITIES_BAR.map((auth) => (
            <span key={auth}>{auth}</span>
          ))}
        </div>
      </section>
    </div>
  );
};
