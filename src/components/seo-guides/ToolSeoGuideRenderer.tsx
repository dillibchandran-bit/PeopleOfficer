import React, { useState } from 'react';
import { ArrowRight, Check, Copy, ExternalLink, Info } from 'lucide-react';
import { ToolFAQ } from '../../types/hr';
import { SeoTableData, SeoTakeaway, ToolSeoGuideData } from './types';
import { getRelatedGuideLinks } from './data/relatedLinks';

const OFFICIAL_NON_GOV_DOMAINS = ['floridajobs.org', 'floridarevenue.com'];

export function isPrimaryGovernmentSource(url: string): boolean {
  try {
    const host = new URL(url).hostname.toLowerCase();
    return host.endsWith('.gov') || OFFICIAL_NON_GOV_DOMAINS.some((d) => host === d || host.endsWith(`.${d}`));
  } catch {
    return false;
  }
}

export const SourcesBlock: React.FC<{
  sources: GuideSourceLink[];
  lastVerified?: string;
}> = ({ sources, lastVerified }) => {
  if (sources.length === 0) return null;
  const primary = sources.filter((s) => isPrimaryGovernmentSource(s.url));
  const secondary = sources.filter((s) => !isPrimaryGovernmentSource(s.url));

  const renderGrid = (items: GuideSourceLink[]) => (
    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
      {items.map((src) => (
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
  );

  return (
    <section id="official-sources" className="scroll-mt-24 space-y-4 pt-4 border-t border-slate-200">
      <h2 className="font-display text-xl font-semibold text-slate-950">
        Sources &amp; Verification
      </h2>
      <p className="text-xs text-slate-600 leading-relaxed">
        Primary government rules are separated below from industry standards and secondary references.
        {lastVerified ? ` Last reviewed ${lastVerified}.` : ''}{' '}
        Read our{' '}
        <a href="/editorial-policy" className="text-blue-900 underline underline-offset-2">
          Editorial Policy
        </a>{' '}
        and{' '}
        <a href="/disclaimer" className="text-blue-900 underline underline-offset-2">
          Legal Disclaimer
        </a>.
      </p>

      {primary.length > 0 && (
        <div className="space-y-2">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Primary Government &amp; Statutory Sources
          </div>
          {renderGrid(primary)}
        </div>
      )}

      {secondary.length > 0 && (
        <div className="space-y-2">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Industry Standards &amp; Secondary References
          </div>
          {renderGrid(secondary)}
        </div>
      )}
    </section>
  );
};

export const RelatedLinksBlock: React.FC<{ pageId: string }> = ({ pageId }) => {
  const related = getRelatedGuideLinks(pageId);
  if (related.length === 0) return null;

  return (
    <section aria-labelledby="related-guides-heading" className="space-y-3 pt-4 border-t border-slate-200">
      <h2 id="related-guides-heading" className="font-display text-xl font-semibold text-slate-950">
        Related Tools, Templates &amp; Guides
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {related.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="group p-4 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 rounded-xl transition-colors flex flex-col justify-between gap-2"
          >
            <div className="space-y-1">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {item.kind}
              </div>
              <div className="text-sm font-semibold text-slate-950 group-hover:text-blue-900 flex items-center justify-between gap-2">
                <span>{item.label}</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-900 shrink-0" aria-hidden="true" />
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export type GuideVariant = 'tool' | 'template' | 'state';

export interface GuideSourceLink {
  label: string;
  url: string;
}

export interface TocItem {
  id: string;
  label: string;
}

export function buildToolTocItems(
  guide: ToolSeoGuideData,
  faqCount: number,
  variant: GuideVariant = 'tool',
  hasSources = false
): TocItem[] {
  const items: TocItem[] = [
    { id: 'def-scope', label: variant === 'state' ? 'Statutory Scope' : variant === 'template' ? 'Document Scope' : 'Definition & Scope' },
    { id: 'market-drivers', label: variant === 'state' ? 'Compliance Drivers' : variant === 'template' ? 'Why Clauses Matter' : 'Strategic Value' },
    { id: 'hubs-platforms', label: variant === 'state' ? 'Agencies & Hubs' : variant === 'template' ? 'State Variations' : 'US Hubs & Platforms' },
    { id: 'timelines-cycles', label: variant === 'state' ? 'Deadlines & Cadence' : variant === 'template' ? 'Issuance Timing' : 'Cadences & Lifecycle' },
    { id: 'stakeholders', label: variant === 'state' ? 'Who Must Comply' : variant === 'template' ? 'Review Roles' : 'Stakeholders' },
    { id: 'implementation', label: variant === 'state' ? 'Compliance Checklist' : variant === 'template' ? 'Drafting Checklist' : 'Implementation Guide' },
    { id: 'benefits-roi', label: variant === 'state' ? 'Business Impact' : variant === 'template' ? 'Risk Protection' : 'Benefits & ROI' },
    { id: 'risks-friction', label: 'Risks & Pitfalls' },
    { id: 'comparison', label: guide.tocLabels?.comparison ?? (variant === 'state' ? 'Jurisdiction Comparison' : 'Comparison Table') },
    { id: 'expert-views', label: 'Policy Debates' },
    { id: 'scenario-example', label: guide.tocLabels?.scenario ?? 'Illustrative Example' },
  ];

  if (variant === 'tool') {
    items.push({ id: 'emerging-shifts', label: 'Modern Stacks & Shifts' });
  }

  items.push({ id: 'faq-section', label: `FAQs (${faqCount})` });

  if (hasSources) {
    items.push({ id: 'official-sources', label: 'Official Sources' });
  }

  items.push({ id: 'next-steps', label: 'Next Steps' });
  return items;
}

const PHASE_LABELS: Record<GuideVariant, { a: string; b: string; c: string }> = {
  tool: {
    a: 'Prerequisites & Data Inputs',
    b: 'Calculation Steps & Technical Reference',
    c: 'Verification & Reconciliation Checks',
  },
  template: {
    a: 'Required Inputs & Jurisdiction Rules',
    b: 'Drafting & Approval Steps',
    c: 'Pre-Issue Compliance Checklist',
  },
  state: {
    a: 'Required Registrations & Records',
    b: 'Statutory Compliance Steps',
    c: 'Audit & Filing Checklist',
  },
};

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
      Key Takeaways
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

export const ToolSeoGuideRenderer: React.FC<{
  guide: ToolSeoGuideData;
  faqs: ToolFAQ[];
  variant?: GuideVariant;
  sources?: GuideSourceLink[];
  lastVerified?: string;
}> = ({ guide, faqs, variant = 'tool', sources = [], lastVerified }) => {
  const [copiedCode, setCopiedCode] = useState(false);
  const phases = PHASE_LABELS[variant];
  const isTextChecklist = guide.codeFilename.endsWith('.txt');
  const showCodeBlock = variant === 'tool' || (variant === 'template' && isTextChecklist);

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
      <div className="flex items-start gap-2.5 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed">
        <Info className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          <strong className="font-semibold text-slate-800">
            {variant === 'state'
              ? 'Educational Compliance Reference:'
              : variant === 'template'
                ? 'Template Scope Notice:'
                : 'Methodology & Scope Notice:'}
          </strong>{' '}
          {variant === 'state'
            ? 'Summarizes federal and state agency publications for HR planning and is not legal, tax, or accounting advice. Verify active statutory rates and filing rules with the official agencies linked below or qualified counsel.'
            : variant === 'template'
              ? 'Customizable starting drafts only—not legal advice. Required clauses, notice periods, and pay disclosures vary by state, city, headcount, and company policy. Review with counsel before issuing.'
              : 'Planning estimates and formulas vary by company policy, pay band, benefit structure, and jurisdiction. Verify active tax rates, thresholds, and statutory rules with official agency publications or qualified counsel.'}{' '}
          <a href="/disclaimer" className="text-blue-900 underline underline-offset-2">Read disclaimer</a>.
        </p>
      </div>
      {/* Definition & Scope */}
      <section id="def-scope" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          {guide.definitionHeading}
        </h2>
        {guide.definitionParagraphs.map((para, i) => (
          <p key={i} className="text-[15px]">
            {para}
          </p>
        ))}
        <DataTable table={guide.definitionTable} />
      </section>

      {/* Strategic Value & Drivers */}
      <section id="market-drivers" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          {guide.driversHeading}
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

      {/* Key US Locations, Corridors & Platforms */}
      <section id="hubs-platforms" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          {guide.hubsHeading}
        </h2>
        <p className="text-[15px]">{guide.hubsIntro}</p>
        <DataTable table={guide.hubsTable} />
        <p className="text-[15px]">
          <strong className="font-semibold text-slate-900">Primary Platforms &amp; Systems:</strong>{' '}
          {guide.platformsNote}
        </p>
      </section>

      {/* Timelines, Cadences & Lifecycle */}
      <section id="timelines-cycles" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          {guide.cyclesHeading}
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

      {/* Target Audience & Stakeholders */}
      <section id="stakeholders" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          {guide.stakeholdersHeading}
        </h2>
        <DataTable table={guide.stakeholdersTable} />
      </section>

      {/* Step-by-Step Implementation / Compliance Checklist */}
      <section id="implementation" className="scroll-mt-24 space-y-5">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          {guide.implementationHeading}
        </h2>

        <div className="space-y-2.5">
          <h3 className="text-base font-semibold text-slate-950">{phases.a}</h3>
          <ul className="space-y-1.5 list-disc pl-5 text-[15px]">
            {guide.prerequisites.map((pt) => (
              <li key={pt.lead}>
                <strong className="font-semibold text-slate-900">{pt.lead}</strong> {pt.body}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2.5">
          <h3 className="text-base font-semibold text-slate-950">{phases.b}</h3>
          <ol className="space-y-1.5 list-decimal pl-5 text-[15px]">
            {guide.executionSteps.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>

          {showCodeBlock && (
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
                  <span>{copiedCode ? 'Copied' : 'Copy Reference'}</span>
                </button>
              </div>
              <pre className="p-4 text-xs font-mono text-slate-100 overflow-x-auto leading-relaxed">
                <code>{guide.codeSnippet}</code>
              </pre>
            </div>
          )}
        </div>

        <div className="space-y-2.5">
          <h3 className="text-base font-semibold text-slate-950">{phases.c}</h3>
          <DataTable table={guide.qualityChecksTable} compact />
        </div>
      </section>

      {/* Benefits & ROI */}
      <section id="benefits-roi" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          {guide.benefitsHeading}
        </h2>
        <ul className="space-y-2.5 list-disc pl-5 text-[15px]">
          {guide.benefitsPoints.map((pt) => (
            <li key={pt.lead}>
              <strong className="font-semibold text-slate-900">{pt.lead}</strong> {pt.body}
            </li>
          ))}
        </ul>
      </section>

      {/* Risks & Friction Points */}
      <section id="risks-friction" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          {guide.risksHeading}
        </h2>
        <ul className="space-y-2.5 list-disc pl-5 text-[15px]">
          {guide.risksPoints.map((pt) => (
            <li key={pt.lead}>
              <strong className="font-semibold text-slate-900">{pt.lead}</strong> {pt.body}
            </li>
          ))}
        </ul>
      </section>

      {/* Comparative Breakdown */}
      <section id="comparison" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          {guide.comparisonHeading}
        </h2>
        <p className="text-[15px]">{guide.comparisonIntro}</p>
        <DataTable table={guide.comparisonTable} />
      </section>

      {/* Expert Perspectives & Counter-Arguments */}
      <section id="expert-views" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          {guide.expertsHeading}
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

      {/* Illustrative Worked Example */}
      <section id="scenario-example" className="scroll-mt-24 space-y-4">
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          {guide.scenarioHeading.startsWith('Illustrative')
            ? guide.scenarioHeading
            : `Illustrative Example: ${guide.scenarioHeading.replace(/^(Real-World Scenario|Worked Scenario|Scenario)[:\s-]*/i, '')}`}
        </h2>
        <div className="p-6 bg-white border border-slate-200 rounded-xl space-y-4">
          <div className="text-xs font-medium text-slate-500">
            Hypothetical worked example using sample figures to demonstrate the framework. Not a client case study or legal opinion.
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong className="font-semibold text-slate-950">Illustrative Baseline:</strong>{' '}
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
            <strong className="font-semibold text-slate-950">Takeaway:</strong>{' '}
            {guide.scenarioFinding}
          </p>
        </div>
      </section>

      {/* Modern Stacks & Current Shifts (tools only, keeps templates & state guides task-focused) */}
      {variant === 'tool' && (
        <section id="emerging-shifts" className="scroll-mt-24 space-y-4">
          <h2 className="font-display text-2xl font-semibold text-slate-950">
            {guide.emergingHeading}
          </h2>
          <ul className="space-y-2.5 list-disc pl-5 text-[15px]">
            {guide.emergingPoints.map((pt) => (
              <li key={pt.lead}>
                <strong className="font-semibold text-slate-900">{pt.lead}</strong> {pt.body}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Comprehensive FAQ */}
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
              <p className="text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <SourcesBlock sources={sources} lastVerified={lastVerified} />

      <RelatedLinksBlock pageId={guide.toolId} />

      {/* Wrap-Up & Actionable Next Steps */}
      <section
        id="next-steps"
        className="scroll-mt-24 p-6 sm:p-7 bg-slate-50 border border-slate-200 rounded-xl space-y-4"
      >
        <h2 className="font-display text-2xl font-semibold text-slate-950">
          Wrap-Up &amp; Next Steps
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
