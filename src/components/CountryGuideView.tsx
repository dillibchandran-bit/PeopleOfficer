import React from 'react';
import { COMPLIANCE_DEADLINES, COUNTRY_LIST, COUNTRY_PACKS } from '../data/countries';
import { CountryCode, HRUpdateItem, SavedItem } from '../types/hr';
import { downloadDeadlineICS, formatMoney } from '../utils/export';
import { ExternalLink, Calendar, Calculator, Printer, Bookmark } from 'lucide-react';
import { BurdenComponentsBarSVG, TenureCurveChartSVG } from './HrCharts';
import { getStateSeoGuide } from './seo-guides';
import {
  ToolExecutiveTakeaways,
  ToolSeoGuideRenderer,
  buildToolTocItems,
} from './seo-guides/ToolSeoGuideRenderer';

interface CountryGuideViewProps {
  activeCountry: CountryCode;
  onSelectCountry: (code: CountryCode) => void;
  updates: HRUpdateItem[];
  onOpenTool: (toolId: string) => void;
  isSaved?: boolean;
  onToggleSave?: (item: Omit<SavedItem, 'savedAt'>) => void;
}

export const CountryGuideView: React.FC<CountryGuideViewProps> = ({
  activeCountry,
  onSelectCountry,
  updates,
  onOpenTool,
  isSaved = false,
  onToggleSave,
}) => {
  const pack = COUNTRY_PACKS[activeCountry];
  const localDeadlines = COMPLIANCE_DEADLINES.filter(
    (d) => d.country === activeCountry || (activeCountry === 'US_FED' && d.country === 'US_FED')
  );
  const localUpdates = updates.filter(
    (u) => activeCountry === 'US_FED' || u.country === activeCountry || u.country === 'US_FED'
  );

  const seoGuide = getStateSeoGuide(activeCountry);
  const faqs = pack.faqs ?? [];
  const stateSources = pack.officialAuthorities.map((a) => ({ label: a.name, url: a.url }));
  const tocItems = seoGuide
    ? buildToolTocItems(seoGuide, faqs.length, 'state', stateSources.length > 0)
    : [];

  return (
    <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-10 space-y-10">
      {/* US Federal / State Tabs */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-8">
        <div className="max-w-2xl">
          <div className="text-xs text-slate-500 mb-2">
            US HR Compliance Playbook · USD ($) · {pack.readTime ?? '13 min guide'} · Verified {pack.lastVerified}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 text-balance">
            {pack.name} Employment Rules, Payroll Burden &amp; Statutory Guide
          </h1>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            {seoGuide?.overviewSummary ??
              `Verified workweek rules, FICA/FUTA/SUTA/PFML employer burden estimates, WARN & final paycheck deadlines, and filing calendars for ${pack.name}.`}
          </p>
        </div>

        <div className="no-print flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-lg shrink-0">
          {COUNTRY_LIST.map((c) => (
            <button
              key={c.code}
              type="button"
              onClick={() => onSelectCountry(c.code)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                c.code === activeCountry
                  ? 'bg-white text-slate-950 font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              {c.shortLabel}
            </button>
          ))}
          {onToggleSave && (
            <button
              type="button"
              onClick={() =>
                onToggleSave({
                  id: `country:${pack.code}`,
                  kind: 'country',
                  title: `${pack.name} Statutory HR Playbook`,
                  subtitle: `${pack.currencyCode} · Burden +${pack.employerBurdenPct}% · ${pack.standardWorkweekHours}h/wk`,
                  targetId: pack.code,
                  country: pack.code,
                })
              }
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border rounded-lg shrink-0 cursor-pointer whitespace-nowrap transition-colors ${
                isSaved
                  ? 'bg-blue-950 text-white border-blue-950'
                  : 'text-slate-700 bg-white border-slate-300 hover:bg-slate-50'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg shrink-0 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Print / PDF</span>
          </button>
        </div>
      </div>

      {/* Key Statutory Metrics Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 bg-white border border-slate-200 rounded-xl">
          <div className="text-xs text-slate-500">Standard Workweek</div>
          <div className="mt-1 text-2xl font-bold text-slate-950 tabular-nums">{pack.standardWorkweekHours} hrs</div>
          <div className="mt-1 text-xs text-slate-600">{pack.workweekPattern}</div>
        </div>
        <div className="p-5 bg-white border border-slate-200 rounded-xl">
          <div className="text-xs text-slate-500">Employer Statutory Burden</div>
          <div className="mt-1 text-2xl font-bold text-slate-950 tabular-nums">+{pack.employerBurdenPct}%</div>
          <div className="mt-1 text-xs text-slate-600">Above gross base salary</div>
        </div>
        <div className="p-5 bg-white border border-slate-200 rounded-xl">
          <div className="text-xs text-slate-500">Annual Leave &amp; Holidays</div>
          <div className="mt-1 text-2xl font-bold text-slate-950 tabular-nums">{pack.mandatoryPaidLeaveDays}d + {pack.publicHolidaysCount}h</div>
          <div className="mt-1 text-xs text-slate-600">Paid leave + public holidays</div>
        </div>
        <div className="p-5 bg-white border border-slate-200 rounded-xl">
          <div className="text-xs text-slate-500">Probation · OT · Notice</div>
          <div className="mt-1 text-xl font-bold text-slate-950 tabular-nums">{pack.overtimeMultiplier}x · {pack.defaultNoticeDays}d</div>
          <div className="mt-1 text-xs text-slate-600">Probation: {pack.probationPeriod}</div>
        </div>
      </div>

      {seoGuide && (
        <div className="no-print">
          <ToolExecutiveTakeaways takeaways={seoGuide.executiveTakeaways} />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8 space-y-10">
          {/* Statutory Highlights */}
          <section className="space-y-4">
            <h2 className="font-display text-2xl font-semibold text-slate-950">
              01. Core Statutory &amp; Employment Parameters
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pack.statutoryHighlights.map((item) => (
                <div key={item.label} className="p-5 bg-white border border-slate-200 rounded-xl space-y-1.5">
                  <div className="text-xs font-medium text-slate-500">{item.label}</div>
                  <div className="text-lg font-semibold text-slate-950 tabular-nums">{item.value}</div>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.note}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Employer Burden Breakdown */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-2xl font-semibold text-slate-950">
                02. Employer Payroll Burden Breakdown
              </h2>
              <button
                type="button"
                onClick={() => onOpenTool('employer-burden-cost')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-900 hover:underline cursor-pointer"
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>Open Interactive Cost Calculator</span>
              </button>
            </div>
            <BurdenComponentsBarSVG
              title={`${pack.shortLabel} Statutory Cost Drivers (on ${formatMoney(pack.defaultAnnualSalary, pack.currencySymbol)} Gross)`}
              totalBurdenPct={pack.employerBurdenPct}
              components={pack.employerBurdenBreakdown.map((b) => ({
                name: b.name,
                ratePct: b.ratePct,
                estCostFormatted: formatMoney(pack.defaultAnnualSalary * (b.ratePct / 100), pack.currencySymbol),
              }))}
            />

            <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                  <tr>
                    <th className="py-3 px-4 font-semibold">Statutory Component</th>
                    <th className="py-3 px-4 font-semibold text-right">Employer Rate</th>
                    <th className="py-3 px-4 font-semibold text-right">Est. on {formatMoney(pack.defaultAnnualSalary, pack.currencySymbol)}</th>
                    <th className="py-3 px-4 font-semibold">Threshold &amp; Rule</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {pack.employerBurdenBreakdown.map((b) => (
                    <tr key={b.name}>
                      <td className="py-3 px-4 font-medium text-slate-900">{b.name}</td>
                      <td className="py-3 px-4 text-right tabular-nums">{b.ratePct.toFixed(2)}%</td>
                      <td className="py-3 px-4 text-right tabular-nums font-semibold text-slate-950">
                        {formatMoney(pack.defaultAnnualSalary * (b.ratePct / 100), pack.currencySymbol)}
                      </td>
                      <td className="py-3 px-4 text-slate-500">{b.capNote}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Severance / WARN Formula */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-2xl font-semibold text-slate-950">
                03. {pack.severanceLabel}
              </h2>
              <button
                type="button"
                onClick={() => onOpenTool('country-gratuity-severance')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-900 hover:underline cursor-pointer"
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>Run {pack.shortLabel} Severance &amp; WARN Math</span>
              </button>
            </div>
            <div className="p-5 bg-white border border-slate-200 rounded-xl space-y-4">
              <div>
                <div className="text-xs font-semibold text-slate-500 mb-1.5">US Statutory &amp; Policy Reference</div>
                <div className="font-mono text-sm text-slate-950 leading-relaxed">
                  {pack.severanceFormulaSummary}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 space-y-2">
                <div className="text-xs font-semibold text-slate-700">
                  15-Year Severance Illustration (on {formatMoney(pack.defaultAnnualSalary, '$')}/yr reference salary · {pack.code === 'NJ' ? '1 wk/yr mandatory' : '2 wks/yr market norm'})
                </div>
                <TenureCurveChartSVG
                  title={`${pack.name} 15-Year Severance Illustration`}
                  currencySymbol="$"
                  currentYear={5}
                  currentAmount={(pack.defaultAnnualSalary / 52) * (pack.code === 'NJ' ? 1 : 2) * 5}
                  milestoneYear={pack.code === 'NJ' ? 1 : undefined}
                  milestoneLabel={pack.code === 'NJ' ? 'NJ Mini-WARN Mandatory' : undefined}
                  points={Array.from({ length: 15 }, (_, idx) => {
                    const yr = idx + 1;
                    const amt = (pack.defaultAnnualSalary / 52) * (pack.code === 'NJ' ? 1 : 2) * yr;
                    return { year: yr, amount: amt };
                  })}
                />
              </div>
            </div>
          </section>

          {/* Local Deadlines */}
          {localDeadlines.length > 0 && (
            <section className="space-y-4">
              <h2 className="font-display text-2xl font-semibold text-slate-950">
                04. Key {pack.shortLabel} Compliance Filings
              </h2>
              <div className="space-y-3">
                {localDeadlines.map((d) => (
                  <div key={d.id} className="p-5 bg-white border border-slate-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="text-xs text-slate-500">
                        {d.cadence} · Due: {d.dueRule} · {d.authority}
                      </div>
                      <h3 className="text-base font-semibold text-slate-950">{d.title}</h3>
                      <p className="text-xs text-slate-600">{d.summary}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => downloadDeadlineICS(d)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg shrink-0 cursor-pointer whitespace-nowrap"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Add to Calendar (.ics)</span>
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sidebar: Official Authorities + Recent Local Regulatory Updates */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="p-6 bg-white border border-slate-200 rounded-xl space-y-4">
            <h3 className="text-sm font-semibold text-slate-950">Official {pack.shortLabel} Authorities</h3>
            <ul className="space-y-2.5">
              {pack.officialAuthorities.map((auth) => (
                <li key={auth.name}>
                  <a
                    href={auth.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-900 hover:underline"
                  >
                    <span>{auth.name}</span>
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 bg-white border border-slate-200 rounded-xl space-y-4">
            <h3 className="text-sm font-semibold text-slate-950">Latest Regulatory Briefs</h3>
            <div className="space-y-4 divide-y divide-slate-100">
              {localUpdates.slice(0, 3).map((u) => (
                <div key={u.id} className="pt-3 first:pt-0 space-y-1">
                  <div className="text-xs text-slate-500">
                    {u.country} · {u.category} · {u.publishedDate}
                  </div>
                  <div className="text-sm font-semibold text-slate-950 leading-snug">{u.title}</div>
                  <p className="text-xs text-slate-600 line-clamp-2">{u.whatChanged}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Full 15-Section SEO & GEO Editorial Guide + Sticky TOC */}
      {seoGuide && (
        <div className="no-print pt-8 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8">
            <ToolSeoGuideRenderer
              guide={seoGuide}
              faqs={faqs}
              variant="state"
              sources={stateSources}
              lastVerified={pack.lastVerified}
            />
          </div>

          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {tocItems.length > 0 && (
              <nav
                aria-label={`${pack.name} Guide Table of Contents`}
                className="p-5 bg-white border border-slate-200 rounded-xl space-y-2.5"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-900 pb-2 border-b border-slate-100">
                  On This Page
                </div>
                <ul className="space-y-1.5 text-xs">
                  {tocItems.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="block text-slate-600 hover:text-blue-900 hover:underline underline-offset-2 py-0.5"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            <div className="p-6 bg-white border border-slate-200 rounded-xl space-y-4">
              <h3 className="text-sm font-semibold text-slate-950">Verification &amp; Primary Sources</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Statutory parameters, tax bases, and compliance deadlines for {pack.name} are reviewed under our{' '}
                <a href="/editorial-policy" className="text-blue-900 underline underline-offset-2">
                  Editorial Policy
                </a>{' '}
                against official agency guidance. Not legal or tax advice (
                <a href="/disclaimer" className="text-blue-900 underline underline-offset-2">
                  Disclaimer
                </a>
                ).
              </p>
              <div className="text-xs text-slate-500">
                Reviewed: <span className="font-mono font-medium text-slate-900">{pack.lastVerified}</span>
              </div>
              <ul className="space-y-2 pt-2 border-t border-slate-200">
                {pack.officialAuthorities.map((auth) => (
                  <li key={auth.name}>
                    <a
                      href={auth.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-900 hover:underline"
                    >
                      <span>{auth.name}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
              <h3 className="text-xs font-semibold text-slate-900">Legal Review Disclaimer</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Statutory rates, wage bases, and burden percentages are planning benchmarks for educational and HR budgeting reference—not legal or tax advice. Confirm current rates and municipal overlays with {pack.name} counsel or your payroll provider.
              </p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
