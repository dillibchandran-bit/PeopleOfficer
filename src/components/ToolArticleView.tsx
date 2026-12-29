import React, { useState } from 'react';
import { COUNTRY_PACKS } from '../data/countries';
import { CountryCode, HRToolDef, SavedItem } from '../types/hr';
import { HRCalculatorRunner } from './Calculators';
import {
  ATTRITION_OVERVIEW_SUMMARY,
  ATTRITION_TOC_ITEMS,
  AttritionExecutiveTakeaways,
  AttritionTurnoverSeoGuide,
} from './seo-guides/AttritionTurnoverSeoGuide';
import { getToolSeoGuide } from './seo-guides';
import {
  ToolExecutiveTakeaways,
  ToolSeoGuideRenderer,
  buildToolTocItems,
} from './seo-guides/ToolSeoGuideRenderer';
import { ArrowLeft, Bookmark, Check, Copy, ExternalLink, ChevronDown, Printer } from 'lucide-react';

interface ToolArticleViewProps {
  tool: HRToolDef;
  activeCountry: CountryCode;
  onBack: () => void;
  isSaved?: boolean;
  onToggleSave?: (item: Omit<SavedItem, 'savedAt'>) => void;
}

export const ToolArticleView: React.FC<ToolArticleViewProps> = ({
  tool,
  activeCountry,
  onBack,
  isSaved = false,
  onToggleSave,
}) => {
  const [copiedFormula, setCopiedFormula] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const pack = COUNTRY_PACKS[activeCountry];
  const isAttritionTool = tool.id === 'attrition-turnover';
  const seoGuide = isAttritionTool ? undefined : getToolSeoGuide(tool.id);
  const hasFullSeoGuide = isAttritionTool || Boolean(seoGuide);
  const tocItems = isAttritionTool
    ? ATTRITION_TOC_ITEMS
    : seoGuide
      ? buildToolTocItems(seoGuide, tool.faqs.length, 'tool', tool.officialSources.length > 0)
      : [];

  const handleCopyExcel = () => {
    navigator.clipboard.writeText(tool.excelFormula);
    setCopiedFormula(true);
    setTimeout(() => setCopiedFormula(false), 1800);
  };

  return (
    <article className="max-w-[1280px] mx-auto px-6 lg:px-8 py-10">
      {/* Breadcrumb & Back */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-900 hover:text-blue-700 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>All HR Tools &amp; Formulas</span>
        </button>

        {/* Unboxed clean metadata (zero-pill rule) */}
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
          <span>{tool.category}</span>
          <span aria-hidden="true">·</span>
          <span>Active Jurisdiction: {pack.name}</span>
          <span aria-hidden="true">·</span>
          <span>Last Verified: {tool.lastVerified}</span>
          <span aria-hidden="true">·</span>
          <span>{tool.readTime}</span>
          {onToggleSave && (
            <button
              type="button"
              onClick={() =>
                onToggleSave({
                  id: `tool:${tool.id}`,
                  kind: 'tool',
                  title: tool.title,
                  subtitle: `${tool.category} · ${tool.primaryFormula}`,
                  targetId: tool.id,
                  country: activeCountry,
                })
              }
              className={`no-print inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold border rounded-md cursor-pointer transition-colors ${
                isSaved
                  ? 'bg-blue-950 text-white border-blue-950'
                  : 'text-slate-700 bg-white border-slate-300 hover:bg-slate-50'
              }`}
            >
              <Bookmark className="w-3 h-3" aria-hidden="true" />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => window.print()}
            className="no-print inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-md cursor-pointer"
          >
            <Printer className="w-3 h-3" aria-hidden="true" />
            <span>Print / PDF</span>
          </button>
        </div>
      </div>

      {/* Title & Summary */}
      <header className="max-w-4xl mb-6">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 text-balance">
          {tool.title}
        </h1>
        <p className="mt-3 text-base text-slate-700 leading-relaxed">
          {isAttritionTool
            ? ATTRITION_OVERVIEW_SUMMARY
            : seoGuide?.overviewSummary ?? tool.summary}
        </p>
      </header>

      {/* Executive Takeaways Box (Inverted Pyramid above the calculator for SEO/GEO) */}
      {isAttritionTool ? (
        <AttritionExecutiveTakeaways />
      ) : (
        seoGuide && <ToolExecutiveTakeaways takeaways={seoGuide.executiveTakeaways} />
      )}

      {/* Interactive Calculator Surface (32px breathing room below for AdSense safe-zone hygiene) */}
      <section
        aria-label="Interactive Calculator"
        className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 mb-12"
      >
        <HRCalculatorRunner toolId={tool.id} country={activeCountry} />
      </section>

      {/* Deep E-E-A-T Editorial Reference Guide (Two-Column Asymmetric Layout) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8 space-y-10">
          {/* 1. Formula & Excel Syntax */}
          <section className="space-y-4">
            <h2 className="font-display text-2xl font-semibold text-slate-950">
              {hasFullSeoGuide
                ? 'Core Mathematical Formula & Spreadsheet Syntax'
                : '01. Mathematical Formula & Spreadsheet Syntax'}
            </h2>
            <div className="p-5 bg-white border border-slate-200 rounded-xl space-y-4">
              <div>
                <div className="text-xs font-semibold text-slate-500 mb-1">Standard HR Formula</div>
                <div className="font-mono text-sm sm:text-base font-medium text-slate-950">
                  {tool.primaryFormula}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-slate-500 mb-1">Excel / Google Sheets Formula</div>
                  <code className="font-mono text-xs sm:text-sm text-blue-950 bg-slate-100 px-2.5 py-1 rounded">
                    {tool.excelFormula}
                  </code>
                </div>
                <button
                  type="button"
                  onClick={handleCopyExcel}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer"
                >
                  {copiedFormula ? <Check className="w-3.5 h-3.5 text-teal-700" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedFormula ? 'Formula Copied' : 'Copy Formula'}</span>
                </button>
              </div>

              <dl className="pt-4 border-t border-slate-200 space-y-2.5">
                {tool.variables.map((v) => (
                  <div key={v.symbol} className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 text-xs">
                    <dt className="sm:col-span-4 font-mono font-semibold text-slate-900">{v.symbol}</dt>
                    <dd className="sm:col-span-8 text-slate-600">{v.meaning}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {isAttritionTool ? (
            <AttritionTurnoverSeoGuide
              sources={tool.officialSources}
              lastVerified={tool.lastVerified}
            />
          ) : seoGuide ? (
            <ToolSeoGuideRenderer
              guide={seoGuide}
              faqs={tool.faqs}
              variant="tool"
              sources={tool.officialSources}
              lastVerified={tool.lastVerified}
            />
          ) : (
            <>
              {/* 2. Strategic Context & Worked Example */}
              <section className="space-y-4 max-w-prose">
                <h2 className="font-display text-2xl font-semibold text-slate-950">
                  02. Why People Leaders Track This Metric
                </h2>
            <p className="text-[15px] text-slate-700 leading-relaxed">
              {tool.whyItMatters}
            </p>

            <div className="p-6 bg-white border border-slate-200 rounded-xl space-y-3 mt-4">
              <h3 className="text-base font-semibold text-slate-950">{tool.workedExampleTitle}</h3>
              <ol className="list-decimal list-inside space-y-2 text-sm text-slate-700 leading-relaxed">
                {tool.workedExampleSteps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </div>
          </section>

          {/* 3. Benchmarks Table */}
          <section className="space-y-4">
            <h2 className="font-display text-2xl font-semibold text-slate-950">
              03. Reference Benchmarks &amp; Ranges
            </h2>
            <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                  <tr>
                    <th className="py-3 px-4 font-semibold">Segment / Jurisdiction</th>
                    <th className="py-3 px-4 font-semibold text-right">Low</th>
                    <th className="py-3 px-4 font-semibold text-right">Median / Standard</th>
                    <th className="py-3 px-4 font-semibold text-right">High / Cap</th>
                    <th className="py-3 px-4 font-semibold">Context</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {tool.benchmarks.map((b) => (
                    <tr key={b.segment}>
                      <td className="py-3 px-4 font-medium text-slate-900">{b.segment}</td>
                      <td className="py-3 px-4 text-right tabular-nums text-slate-700">{b.low}</td>
                      <td className="py-3 px-4 text-right tabular-nums font-semibold text-slate-950">{b.median}</td>
                      <td className="py-3 px-4 text-right tabular-nums text-slate-700">{b.high}</td>
                      <td className="py-3 px-4 text-slate-500">{b.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 4. Common Mistakes */}
          <section className="space-y-4 max-w-prose">
            <h2 className="font-display text-2xl font-semibold text-slate-950">
              04. Common Calculation &amp; Audit Mistakes
            </h2>
            <ul className="space-y-2.5 list-disc list-inside text-[15px] text-slate-700 leading-relaxed">
              {tool.commonMistakes.map((m, idx) => (
                <li key={idx}>{m}</li>
              ))}
            </ul>
          </section>

          {/* 5. FAQs */}
          <section className="space-y-4">
            <h2 className="font-display text-2xl font-semibold text-slate-950">
              05. Frequently Asked Questions
            </h2>
            <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white">
              {tool.faqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left text-sm font-semibold text-slate-950 hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
            </>
          )}
        </div>

        {/* Right Margin Sidebar: Jump Links (on Attrition SEO Guide), Verification, Primary Citations & Disclaimer */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          {tocItems.length > 0 && (
            <nav
              aria-label="Guide Table of Contents"
              className="no-print p-5 bg-white border border-slate-200 rounded-xl space-y-2.5"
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
              Formulas and statutory assumptions are reviewed under our{' '}
              <a href="/editorial-policy" className="text-blue-900 underline underline-offset-2">
                Editorial Policy
              </a>{' '}
              and cross-checked against official labor publications. Not legal advice (
              <a href="/disclaimer" className="text-blue-900 underline underline-offset-2">
                Disclaimer
              </a>
              ).
            </p>
            <div className="text-xs text-slate-500">
              Reviewed: <span className="font-mono font-medium text-slate-900">{tool.lastVerified}</span>
            </div>
            <ul className="space-y-2 pt-2 border-t border-slate-200">
              {tool.officialSources.map((src) => (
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
            <h3 className="text-xs font-semibold text-slate-900">Informational Disclaimer</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Calculations are provided for workforce planning and educational reference. Confirm final statutory payroll, tax, or termination settlements with local employment counsel.
            </p>
          </div>
        </aside>
      </div>
    </article>
  );
};
