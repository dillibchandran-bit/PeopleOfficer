import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { ToolFAQ } from '../../types/hr';
import { SeoTableData, SeoTakeaway, ToolSeoGuideData } from './types';

export interface TocItem {
  id: string;
  label: string;
}

export function buildToolTocItems(guide: ToolSeoGuideData, faqCount: number): TocItem[] {
  return [
    { id: 'def-scope', label: '01. Definition & Scope' },
    { id: 'market-drivers', label: '02. Strategic Value & Drivers' },
    { id: 'hubs-platforms', label: '03. US Hubs & Tech Stack' },
    { id: 'timelines-cycles', label: '04. Cadences & Lifecycle' },
    { id: 'stakeholders', label: '05. Audience & Stakeholders' },
    { id: 'implementation', label: '06. Implementation Blueprint' },
    { id: 'benefits-roi', label: '07. Benefits & ROI' },
    { id: 'risks-friction', label: '08. Risks & Friction Points' },
    { id: 'comparison', label: guide.tocLabels?.comparison ?? '09. Metric Comparison' },
    { id: 'expert-views', label: '10. Expert Perspectives' },
    { id: 'scenario-example', label: guide.tocLabels?.scenario ?? '11. Real-World Scenario' },
    { id: 'emerging-shifts', label: '12. Emerging Shifts' },
    { id: 'future-outlook', label: '13. Future Trajectory' },
    { id: 'faq-section', label: `14. Detailed FAQs (${faqCount})` },
    { id: 'next-steps', label: '15. Wrap-Up & Next Steps' },
  ];
}

const DataTable: React.FC<{ table: SeoTableData; compact?: boolean }> = ({ table, compact = false }) => {
  const cellPad = compact ? 'py-2.5 px-4' : 'py-3 px-4';
  const numericSet = new Set(table.numericCols ?? []);
  const lastIdx = table.headers.length - 1;

  return (
    <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white">
      <table className="w-full text-left text-xs sm:text-sm">
        <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
          <tr>
            {table.headers.map((h, i) => (
              <th
                key={h}
                className={`${cellPad} font-semibold ${numericSet.has(i) ? 'text-right' : ''}`}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {table.rows.map((row, rIdx) => (
            <tr key={`${row[0]}-${rIdx}`}>
              {row.map((cell, cIdx) => {
                const isFirst = cIdx === 0;
                const isNumeric = numericSet.has(cIdx);
                const isBoldLast = table.boldLastCol && cIdx === lastIdx;
                return (
                  <td
                    key={`${rIdx}-${cIdx}`}
                    className={`${cellPad} ${
                      isFirst
                        ? 'font-medium text-slate-900'
                        : isBoldLast
                          ? 'font-semibold text-slate-950'
                          : 'text-slate-600'
                    } ${isNumeric ? 'text-right tabular-nums' : ''}`}
                  >
                    {cell}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export const ToolExecutiveTakeaways: React.FC<{ takeaways: SeoTakeaway[] }> = ({ takeaways }) => (
  <section
    aria-label="Executive Takeaways"
    className="bg-slate-50 border border-slate-200 rounded-xl p-6 mb-8"
  >
    <div className="text-xs font-semibold uppercase tracking-wider text-blue-950 mb-3">
      Executive Takeaways
    </div>
    <ul className="space-y-2.5 text-sm text-slate-800 leading-relaxed list-disc pl-5">
      {takeaways.map((item) => (
        <li key={item.lead}>
          <strong className="font-semibold text-slate-950">{item.lead}</strong>{' '}
          {item.body}
        </li>
      ))}
    </ul>
  </section>
);

const METRIC_TONE_CLASSES: Record<string, string> = {
  default: 'text-slate-950',
  amber: 'text-amber-800',
  blue: 'text-blue-950',
  teal: 'text-teal-800',
};

export const ToolSeoGuideRenderer: React.FC<{ guide: ToolSeoGuideData; faqs: ToolFAQ[] }> = ({
  guide,
  faqs,
}) => {
  const [copiedCode, setCopiedCode] = useState(false);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(guide.codeSnippet);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="space-y-12 text-slate-700 leading-relaxed">
      {/* 01. Definition & Scope */}
      <section id="def-scope" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          01. {guide.definitionHeading}
        </h2>
        {guide.definitionParagraphs.map((para, i) => (
          <p key={i} className="text-[15px]">
            {para}
          </p>
        ))}
        <DataTable table={guide.definitionTable} />
      </section>

      {/* 02. Strategic Value & Market Drivers */}
      <section id="market-drivers" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          02. {guide.driversHeading}
        </h2>
        <p className="text-[15px]">{guide.driversIntro}</p>
        <ul className="space-y-2.5 list-disc pl-5 text-[15px]">
          {guide.driversPoints.map((pt) => (
            <li key={pt.lead}>
              <strong className="font-semibold text-slate-900">{pt.lead}</strong> {pt.body}
            </li>
          ))}
        </ul>
      </section>

      {/* 03. Key US Locations, Corridors & Platforms */}
      <section id="hubs-platforms" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          03. {guide.hubsHeading}
        </h2>
        <p className="text-[15px]">{guide.hubsIntro}</p>
        <DataTable table={guide.hubsTable} />
        <p className="text-[15px]">
          <strong className="font-semibold text-slate-900">Primary Platforms &amp; Systems:</strong>{' '}
          {guide.platformsNote}
        </p>
      </section>

      {/* 04. Timelines, Cadences & Lifecycle */}
      <section id="timelines-cycles" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          04. {guide.cyclesHeading}
        </h2>
        <p className="text-[15px]">{guide.cyclesIntro}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {guide.cyclesCards.map((card) => (
            <div key={card.heading} className="p-5 bg-white border border-slate-200 rounded-xl space-y-2">
              <h3 className="text-sm font-semibold text-slate-950">{card.heading}</h3>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 list-disc pl-4">
                {card.items.map((item) => (
                  <li key={item.lead}>
                    <strong className="font-semibold text-slate-900">{item.lead}</strong> {item.body}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 05. Target Audience & Stakeholders */}
      <section id="stakeholders" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          05. {guide.stakeholdersHeading}
        </h2>
        <DataTable table={guide.stakeholdersTable} />
      </section>

      {/* 06. Step-by-Step Implementation Blueprint */}
      <section id="implementation" className="scroll-mt-24 space-y-5">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          06. {guide.implementationHeading}
        </h2>

        <div className="space-y-2.5">
          <h3 className="text-base font-semibold text-slate-950">
            Phase A — Prerequisites &amp; Data Readiness
          </h3>
          <ul className="space-y-1.5 list-disc pl-5 text-[15px]">
            {guide.prerequisites.map((pt) => (
              <li key={pt.lead}>
                <strong className="font-semibold text-slate-900">{pt.lead}</strong> {pt.body}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2.5">
          <h3 className="text-base font-semibold text-slate-950">
            Phase B — Execution Protocol &amp; Technical Reference
          </h3>
          <ol className="space-y-1.5 list-decimal pl-5 text-[15px]">
            {guide.executionSteps.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>

          <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-950 mt-3">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-800 text-xs text-slate-300">
              <span className="font-mono">{guide.codeFilename}</span>
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 rounded cursor-pointer"
              >
                {copiedCode ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copiedCode ? 'Copied' : 'Copy Code'}</span>
              </button>
            </div>
            <pre className="p-4 text-xs font-mono text-slate-100 overflow-x-auto leading-relaxed">
              <code>{guide.codeSnippet}</code>
            </pre>
          </div>
        </div>

        <div className="space-y-2.5">
          <h3 className="text-base font-semibold text-slate-950">
            Phase C — Quality Checks &amp; Reconciliation Checklist
          </h3>
          <DataTable table={guide.qualityChecksTable} compact />
        </div>
      </section>

      {/* 07. Benefits & ROI */}
      <section id="benefits-roi" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          07. {guide.benefitsHeading}
        </h2>
        <ul className="space-y-2.5 list-disc pl-5 text-[15px]">
          {guide.benefitsPoints.map((pt) => (
            <li key={pt.lead}>
              <strong className="font-semibold text-slate-900">{pt.lead}</strong> {pt.body}
            </li>
          ))}
        </ul>
      </section>

      {/* 08. Risks & Friction Points */}
      <section id="risks-friction" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          08. {guide.risksHeading}
        </h2>
        <ul className="space-y-2.5 list-disc pl-5 text-[15px]">
          {guide.risksPoints.map((pt) => (
            <li key={pt.lead}>
              <strong className="font-semibold text-slate-900">{pt.lead}</strong> {pt.body}
            </li>
          ))}
        </ul>
      </section>

      {/* 09. Comparative Breakdown */}
      <section id="comparison" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          09. {guide.comparisonHeading}
        </h2>
        <p className="text-[15px]">{guide.comparisonIntro}</p>
        <DataTable table={guide.comparisonTable} />
      </section>

      {/* 10. Expert Perspectives & Counter-Arguments */}
      <section id="expert-views" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          10. {guide.expertsHeading}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {guide.expertsDebates.map((debate) => (
            <div key={debate.heading} className="p-5 bg-white border border-slate-200 rounded-xl space-y-2">
              <h3 className="text-sm font-semibold text-slate-950">{debate.heading}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{debate.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Real-World Scenario */}
      <section id="scenario-example" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          11. {guide.scenarioHeading}
        </h2>
        <div className="p-6 bg-white border border-slate-200 rounded-xl space-y-4">
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong className="font-semibold text-slate-950">Baseline Context:</strong>{' '}
            {guide.scenarioContext}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            {guide.scenarioMetrics.map((m) => (
              <div key={m.label} className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
                <div className="text-slate-500">{m.label}</div>
                <div
                  className={`text-lg font-bold tabular-nums ${
                    METRIC_TONE_CLASSES[m.tone ?? 'default']
                  }`}
                >
                  {m.value}
                </div>
                <div className="text-slate-500 tabular-nums">{m.sublabel}</div>
              </div>
            ))}
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong className="font-semibold text-slate-950">Actionable Finding:</strong>{' '}
            {guide.scenarioFinding}
          </p>
        </div>
      </section>

      {/* 12. Emerging Topics & Modern Stacks */}
      <section id="emerging-shifts" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          12. {guide.emergingHeading}
        </h2>
        <ul className="space-y-2.5 list-disc pl-5 text-[15px]">
          {guide.emergingPoints.map((pt) => (
            <li key={pt.lead}>
              <strong className="font-semibold text-slate-900">{pt.lead}</strong> {pt.body}
            </li>
          ))}
        </ul>
      </section>

      {/* 13. Future Trajectory */}
      <section id="future-outlook" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          13. {guide.futureHeading}
        </h2>
        <p className="text-[15px]">{guide.futureIntro}</p>
        <ul className="space-y-2.5 list-disc pl-5 text-[15px]">
          {guide.futurePoints.map((pt) => (
            <li key={pt.lead}>
              <strong className="font-semibold text-slate-900">{pt.lead}</strong> {pt.body}
            </li>
          ))}
        </ul>
      </section>

      {/* 14. Comprehensive FAQ (Visible H3s for AI Overviews & GEO) */}
      <section id="faq-section" className="scroll-mt-24 space-y-5">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          14. Frequently Asked Questions (FAQ)
        </h2>
        <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white">
          {faqs.map((faq) => (
            <div key={faq.question} className="p-5 space-y-2">
              <h3 className="text-base font-semibold text-slate-950 leading-snug">
                {faq.question}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 15. Wrap-Up & Actionable Next Steps */}
      <section
        id="next-steps"
        className="scroll-mt-24 p-6 sm:p-7 bg-slate-50 border border-slate-200 rounded-xl space-y-4"
      >
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          15. Wrap-Up &amp; Actionable Next Steps
        </h2>
        <p className="text-[15px] text-slate-700 leading-relaxed">{guide.nextStepsSummary}</p>
        <ol className="space-y-1.5 list-decimal pl-5 text-sm text-slate-800 leading-relaxed">
          {guide.nextStepsList.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </section>
    </div>
  );
};
