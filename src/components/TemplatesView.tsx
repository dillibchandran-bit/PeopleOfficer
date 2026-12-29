import React, { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Printer,
  Scale,
} from 'lucide-react';
import { COUNTRY_LIST, COUNTRY_PACKS } from '../data/countries';
import { HR_TEMPLATES, TemplateVariables } from '../data/templates';
import { CountryCode, SavedItem } from '../types/hr';
import { downloadTextFile, formatMoney } from '../utils/export';
import { ErGovernanceFlowSVG, SegmentedCostBar } from './HrCharts';
import { getTemplateSeoGuide } from './seo-guides';
import {
  ToolExecutiveTakeaways,
  ToolSeoGuideRenderer,
  buildToolTocItems,
} from './seo-guides/ToolSeoGuideRenderer';

interface TemplatesViewProps {
  activeCountry: CountryCode;
  onSelectCountry: (code: CountryCode) => void;
  selectedTemplateId?: string;
  onSelectTemplate?: (templateId: string) => void;
  isSaved: (id: string) => boolean;
  onToggleSave: (item: Omit<SavedItem, 'savedAt'>) => void;
}

const WORK_LOCATION_DEFAULTS: Record<CountryCode, string> = {
  US_FED: 'Remote / United States',
  CA: 'San Francisco, CA',
  NY: 'New York, NY',
  TX: 'Austin, TX',
  WA: 'Seattle, WA',
  MA: 'Boston, MA',
  FL: 'Miami, FL',
  IL: 'Chicago, IL',
  CO: 'Denver, CO',
  NJ: 'Newark, NJ',
};

export const TemplatesView: React.FC<TemplatesViewProps> = ({
  activeCountry,
  onSelectCountry,
  selectedTemplateId: controlledTemplateId,
  onSelectTemplate,
  isSaved,
  onToggleSave,
}) => {
  const pack = COUNTRY_PACKS[activeCountry];
  const [internalTemplateId, setInternalTemplateId] = useState<string>(HR_TEMPLATES[0].id);
  const selectedTemplateId = controlledTemplateId ?? internalTemplateId;
  const setSelectedTemplateId = (id: string) => {
    setInternalTemplateId(id);
    onSelectTemplate?.(id);
  };
  const [copiedDoc, setCopiedDoc] = useState(false);

  const nextMonthStart = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 30);
    return d.toISOString().slice(0, 10);
  }, []);

  const [vars, setVars] = useState<TemplateVariables>({
    companyName: 'Northstar Systems Inc.',
    employeeName: 'Jordan Taylor',
    roleTitle: 'Senior People Operations Partner',
    department: 'People & Operations',
    annualSalary: String(pack.defaultAnnualSalary),
    startDate: nextMonthStart,
    managerName: 'David Chen',
    hrContactName: 'Morgan Patel',
    workLocation: WORK_LOCATION_DEFAULTS[activeCountry] || pack.name,
  });

  // Sync baseline salary and location cleanly when user switches active jurisdiction
  useEffect(() => {
    setVars((prev) => ({
      ...prev,
      annualSalary: String(pack.defaultAnnualSalary),
      workLocation: WORK_LOCATION_DEFAULTS[activeCountry] || pack.name,
    }));
  }, [activeCountry, pack.defaultAnnualSalary, pack.name]);

  const activeTemplate = useMemo(
    () => HR_TEMPLATES.find((t) => t.id === selectedTemplateId) ?? HR_TEMPLATES[0],
    [selectedTemplateId]
  );

  const generatedDoc = useMemo(
    () => activeTemplate.buildDocument(vars, pack),
    [activeTemplate, vars, pack]
  );

  const saveId = `template:${activeTemplate.id}:${activeCountry}`;
  const bookmarked = isSaved(saveId);
  const seoGuide = getTemplateSeoGuide(activeTemplate.id);
  const tocItems = seoGuide
    ? buildToolTocItems(seoGuide, activeTemplate.faqs.length, 'template', activeTemplate.officialSources.length > 0)
    : [];

  const handleCopyDoc = () => {
    navigator.clipboard.writeText(generatedDoc);
    setCopiedDoc(true);
    setTimeout(() => setCopiedDoc(false), 1800);
  };

  const handleDownloadWord = () => {
    const escaped = generatedDoc
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\n/g, '<br/>');
    const htmlDoc = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${activeTemplate.title}</title></head><body style="font-family: Calibri, Arial, sans-serif; font-size: 11pt; line-height: 1.5; max-width: 720px; margin: 40px auto;">${escaped}</body></html>`;
    downloadTextFile(
      `${activeTemplate.id}-${activeCountry.toLowerCase()}.doc`,
      htmlDoc,
      'application/msword;charset=utf-8;'
    );
  };

  const handleDownloadTxt = () => {
    downloadTextFile(
      `${activeTemplate.id}-${activeCountry.toLowerCase()}.txt`,
      generatedDoc
    );
  };

  const updateVar = (key: keyof TemplateVariables, value: string) => {
    setVars((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="no-print flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-8">
        <div className="max-w-3xl">
          <div className="text-xs text-slate-500 mb-2">
            HR Document Studio · {pack.name} ({pack.currencyCode}) · Last Verified: {activeTemplate.lastVerified} · {activeTemplate.readTime}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 text-balance">
            {activeTemplate.title}
          </h1>
          <p className="mt-3 text-base text-slate-700 leading-relaxed">
            {seoGuide?.overviewSummary ?? activeTemplate.summary}
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2 shrink-0">
          <label className="sr-only" htmlFor="tpl-country-select">
            Jurisdiction
          </label>
          <select
            id="tpl-country-select"
            value={activeCountry}
            onChange={(e) => onSelectCountry(e.target.value as CountryCode)}
            className="px-3 py-2 text-xs font-semibold text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
          >
            {COUNTRY_LIST.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name} ({c.currencyCode})
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() =>
              onToggleSave({
                id: saveId,
                kind: 'template',
                title: `${activeTemplate.shortTitle} (${pack.shortLabel})`,
                subtitle: `${activeTemplate.category} · ${pack.name} Statutory Clauses`,
                targetId: activeTemplate.id,
                country: activeCountry,
              })
            }
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold border rounded-lg cursor-pointer whitespace-nowrap transition-colors ${
              bookmarked
                ? 'bg-blue-950 text-white border-blue-950'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{bookmarked ? 'Saved' : 'Save Template'}</span>
          </button>
        </div>
      </div>

      {/* Template Selector Tabs */}
      <div className="no-print flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 rounded-xl">
        {HR_TEMPLATES.map((tpl) => {
          const active = tpl.id === activeTemplate.id;
          return (
            <button
              key={tpl.id}
              type="button"
              onClick={() => setSelectedTemplateId(tpl.id)}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-white text-slate-950 font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              {tpl.shortTitle}
            </button>
          );
        })}
      </div>

      {/* Executive Takeaways Box (hidden when printing so exported document stays clean) */}
      {seoGuide && (
        <div className="no-print">
          <ToolExecutiveTakeaways takeaways={seoGuide.executiveTakeaways} />
        </div>
      )}

      {/* Context-Matched Governance Diagram or Compensation Breakdown */}
      {(activeTemplate.id === 'er-investigation-summary' || activeTemplate.id === 'pip-warning') && (
        <div className="p-5 bg-white border border-slate-200 rounded-xl space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-base font-semibold text-slate-950">
              {activeTemplate.id === 'er-investigation-summary'
                ? 'Neutral ER Investigation & Human-in-the-Loop Escalation Flow'
                : `Structured PIP Review & ${pack.shortLabel} Statutory Safeguard Flow`}
            </h2>
            <span className="text-[11px] font-medium text-amber-800">
              Human Decision-Maker Required · Never Auto-Conclude
            </span>
          </div>
          <ErGovernanceFlowSVG
            mode={activeTemplate.id === 'er-investigation-summary' ? 'er-investigation' : 'pip-workflow'}
            countryLabel={pack.shortLabel}
            noticeDays={pack.defaultNoticeDays}
          />
        </div>
      )}

      {(activeTemplate.id === 'offer-letter' || activeTemplate.id === 'job-description') && (() => {
        const annualBase = Number(vars.annualSalary.replace(/[^0-9.]/g, '')) || pack.defaultAnnualSalary;
        const estBurden = annualBase * (pack.employerBurdenPct / 100);
        return (
          <div className="p-5 bg-white border border-slate-200 rounded-xl space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-slate-900">
                Employer Total Cost Preview ({pack.name} · +{pack.employerBurdenPct}% Statutory Load)
              </span>
              <span className="font-bold text-slate-950 tabular-nums">
                Est. Loaded Cost: {formatMoney(annualBase + estBurden, pack.currencySymbol)} / yr
              </span>
            </div>
            <SegmentedCostBar
              title={`${pack.name} Offer Base vs Statutory Load`}
              segments={[
                {
                  label: 'Gross Annual Base',
                  value: annualBase,
                  formattedValue: formatMoney(annualBase, pack.currencySymbol),
                  colorClass: 'bg-blue-950',
                },
                {
                  label: `${pack.shortLabel} Statutory Employer Load`,
                  value: estBurden,
                  formattedValue: formatMoney(estBurden, pack.currencySymbol),
                  colorClass: 'bg-amber-600',
                },
              ]}
            />
          </div>
        );
      })()}

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Variables & Jurisdiction Context */}
        <div className="no-print lg:col-span-5 space-y-6">
          <div className="p-6 bg-white border border-slate-200 rounded-xl space-y-4">
            <div>
              <div className="text-xs text-slate-500">{activeTemplate.category}</div>
              <h2 className="font-display text-lg font-semibold text-slate-950 mt-0.5">
                {activeTemplate.title}
              </h2>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                {activeTemplate.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2 border-t border-slate-100">
              <label className="block space-y-1">
                <span className="block text-[11px] font-medium text-slate-600">Company / Entity Name</span>
                <input
                  type="text"
                  value={vars.companyName}
                  onChange={(e) => updateVar('companyName', e.target.value)}
                  className="w-full px-3 py-2 text-xs text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
                />
              </label>

              <label className="block space-y-1">
                <span className="block text-[11px] font-medium text-slate-600">Employee / Candidate Name</span>
                <input
                  type="text"
                  value={vars.employeeName}
                  onChange={(e) => updateVar('employeeName', e.target.value)}
                  className="w-full px-3 py-2 text-xs text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
                />
              </label>

              <label className="block space-y-1">
                <span className="block text-[11px] font-medium text-slate-600">Role Title</span>
                <input
                  type="text"
                  value={vars.roleTitle}
                  onChange={(e) => updateVar('roleTitle', e.target.value)}
                  className="w-full px-3 py-2 text-xs text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
                />
              </label>

              <label className="block space-y-1">
                <span className="block text-[11px] font-medium text-slate-600">Department</span>
                <input
                  type="text"
                  value={vars.department}
                  onChange={(e) => updateVar('department', e.target.value)}
                  className="w-full px-3 py-2 text-xs text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
                />
              </label>

              <label className="block space-y-1">
                <span className="block text-[11px] font-medium text-slate-600">
                  Annual Base Salary ({pack.currencyCode})
                </span>
                <input
                  type="number"
                  min={0}
                  value={vars.annualSalary}
                  onChange={(e) => updateVar('annualSalary', e.target.value)}
                  className="w-full px-3 py-2 text-xs font-semibold tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
                />
              </label>

              <label className="block space-y-1">
                <span className="block text-[11px] font-medium text-slate-600">Start / Reference Date</span>
                <input
                  type="date"
                  value={vars.startDate}
                  onChange={(e) => updateVar('startDate', e.target.value)}
                  className="w-full px-3 py-2 text-xs text-slate-900 bg-white border border-slate-300 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
                />
              </label>

              <label className="block space-y-1">
                <span className="block text-[11px] font-medium text-slate-600">Reporting Manager</span>
                <input
                  type="text"
                  value={vars.managerName}
                  onChange={(e) => updateVar('managerName', e.target.value)}
                  className="w-full px-3 py-2 text-xs text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
                />
              </label>

              <label className="block space-y-1">
                <span className="block text-[11px] font-medium text-slate-600">HR Signatory / Investigator</span>
                <input
                  type="text"
                  value={vars.hrContactName}
                  onChange={(e) => updateVar('hrContactName', e.target.value)}
                  className="w-full px-3 py-2 text-xs text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
                />
              </label>

              <label className="block space-y-1 sm:col-span-2">
                <span className="block text-[11px] font-medium text-slate-600">Work Location</span>
                <input
                  type="text"
                  value={vars.workLocation}
                  onChange={(e) => updateVar('workLocation', e.target.value)}
                  className="w-full px-3 py-2 text-xs text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
                />
              </label>
            </div>

            {/* Auto-seeded jurisdiction snapshot */}
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg space-y-1 text-xs">
              <div className="font-semibold text-slate-900">
                Auto-Applied {pack.name} Statutory Clauses
              </div>
              <div className="text-slate-600 tabular-nums">
                Workweek: {pack.standardWorkweekHours}h · Leave: {pack.mandatoryPaidLeaveDays}d + {pack.publicHolidaysCount}h · Probation: {pack.probationPeriod} · Notice: {pack.defaultNoticeDays}d
              </div>
            </div>
          </div>

          <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
              <Scale className="w-4 h-4 text-blue-900" aria-hidden="true" />
              <span>Counsel Review &amp; Human-in-the-Loop Escalation</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">{activeTemplate.legalNote}</p>
          </div>
        </div>

        {/* Right: Live Document Preview & Actions */}
        <div className="lg:col-span-7 space-y-4">
          <div className="no-print flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
              <FileText className="w-4 h-4 text-blue-900" aria-hidden="true" />
              <span>Live Ready-to-Issue Document Draft</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopyDoc}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-blue-950 hover:bg-blue-900 rounded-lg cursor-pointer whitespace-nowrap"
              >
                {copiedDoc ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedDoc ? 'Copied Text' : 'Copy Document'}</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadWord}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Word (.doc)</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadTxt}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Text (.txt)</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer whitespace-nowrap"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Print / PDF</span>
              </button>
            </div>
          </div>

          <div className="p-6 sm:p-8 bg-white border border-slate-200 rounded-xl shadow-xs">
            <pre className="whitespace-pre-wrap font-sans text-sm text-slate-800 leading-relaxed">
              {generatedDoc}
            </pre>
          </div>
        </div>
      </div>

      {/* Deep E-E-A-T SEO & GEO Reference Guide (hidden when printing clean HR document) */}
      {seoGuide && (
        <div className="no-print pt-8 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8">
            <ToolSeoGuideRenderer
              guide={seoGuide}
              faqs={activeTemplate.faqs}
              variant="template"
              sources={activeTemplate.officialSources}
              lastVerified={activeTemplate.lastVerified}
            />
          </div>

          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {tocItems.length > 0 && (
              <nav
                aria-label="Template Guide Table of Contents"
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
                Template clauses and statutory references are reviewed under our{' '}
                <a href="/editorial-policy" className="text-blue-900 underline underline-offset-2">
                  Editorial Policy
                </a>{' '}
                against official US federal and state guidance. Templates are informational only (
                <a href="/disclaimer" className="text-blue-900 underline underline-offset-2">
                  Disclaimer
                </a>
                ).
              </p>
              <div className="text-xs text-slate-500">
                Reviewed: <span className="font-mono font-medium text-slate-900">{activeTemplate.lastVerified}</span>
              </div>
              <ul className="space-y-2 pt-2 border-t border-slate-200">
                {activeTemplate.officialSources.map((src) => (
                  <li key={src.label}>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-900 hover:underline"
                    >
                      <span>{src.label}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
              <h3 className="text-xs font-semibold text-slate-900">Legal Review Disclaimer</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Document drafts are provided for operational planning and educational reference—not legal advice. Confirm state-specific wording, covenants, and statutory notices with US employment counsel before issuance.
              </p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
