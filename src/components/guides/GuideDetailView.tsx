import React from 'react';
import { ArrowLeft, ArrowRight, CheckSquare, ExternalLink, Info } from 'lucide-react';
import { EditorialGuide } from '../../types/guides';

interface GuideDetailViewProps {
  guide: EditorialGuide;
  onBack: () => void;
}

export const GuideDetailView: React.FC<GuideDetailViewProps> = ({ guide, onBack }) => {
  const tocItems = [
    ...guide.sections.map((s) => ({ id: s.id, label: s.heading })),
    ...(guide.scenarios.length > 0 ? [{ id: 'illustrative-scenarios', label: 'Illustrative Scenarios' }] : []),
    ...(guide.faqs.length > 0 ? [{ id: 'guide-faqs', label: `FAQs (${guide.faqs.length})` }] : []),
    { id: 'guide-sources', label: 'Sources & References' },
  ];

  return (
    <article className="max-w-[1280px] mx-auto px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-4 border-b border-slate-200 pb-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-950 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>All Guides</span>
        </button>

        <div className="max-w-3xl space-y-3">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
            <span className="font-semibold text-blue-900">{guide.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{guide.readTime}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">Updated {guide.updatedDate}</span>
            <span aria-hidden="true">·</span>
            <a href="/editorial-policy" className="text-blue-900 hover:underline">
              Editorial Policy
            </a>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 text-balance leading-tight">
            {guide.title}
          </h1>

          <p className="text-base text-slate-700 leading-relaxed">{guide.quickAnswer}</p>
        </div>

        <div className="max-w-3xl flex items-start gap-2.5 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed">
          <Info className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <strong className="font-semibold text-slate-800">Scope Notice:</strong> {guide.scopeNotice}{' '}
            <a href="/disclaimer" className="text-blue-900 underline underline-offset-2">
              Read disclaimer
            </a>.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8 space-y-12 text-slate-700 leading-relaxed">
          {guide.sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-24 space-y-4">
              <h2 className="font-display text-2xl font-semibold text-slate-950">
                {section.heading}
              </h2>

              {section.directAnswer && (
                <p className="text-[15px] font-medium text-slate-900 leading-relaxed">
                  {section.directAnswer}
                </p>
              )}

              {section.paragraphs?.map((para, i) => (
                <p key={i} className="text-[15px] text-slate-700 leading-relaxed">
                  {para}
                </p>
              ))}

              {section.bullets && (
                <ul className="space-y-2.5 list-disc pl-5 text-[15px]">
                  {section.bullets.map((b) => (
                    <li key={b.lead}>
                      <strong className="font-semibold text-slate-900">{b.lead}</strong> {b.body}
                    </li>
                  ))}
                </ul>
              )}

              {section.table && (
                <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                      <tr>
                        {section.table.headers.map((h, i) => (
                          <th
                            key={h}
                            className={`py-3 px-4 font-semibold ${
                              section.table?.numericCols?.includes(i) ? 'text-right' : ''
                            }`}
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {section.table.rows.map((row, rIdx) => (
                        <tr key={`${row[0]}-${rIdx}`}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={`${rIdx}-${cIdx}`}
                              className={`py-3 px-4 ${
                                cIdx === 0 ? 'font-medium text-slate-900' : 'text-slate-600'
                              } ${
                                section.table?.numericCols?.includes(cIdx)
                                  ? 'text-right tabular-nums'
                                  : ''
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {section.checklist && (
                <ul className="border border-slate-200 rounded-xl bg-white divide-y divide-slate-100">
                  {section.checklist.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 px-4 py-3 text-sm text-slate-800">
                      <CheckSquare
                        className="w-4 h-4 text-blue-900 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {guide.scenarios.length > 0 && (
            <section id="illustrative-scenarios" className="scroll-mt-24 space-y-4">
              <h2 className="font-display text-2xl font-semibold text-slate-950">
                Illustrative Scenarios
              </h2>
              {guide.scenarios.map((sc) => (
                <div
                  key={sc.title}
                  className="p-6 bg-white border border-slate-200 rounded-xl space-y-3"
                >
                  <div className="text-xs font-medium text-slate-500">
                    Hypothetical walkthrough illustrating the process; not a client case study.
                  </div>
                  <h3 className="text-base font-semibold text-slate-950">{sc.title}</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    <strong className="font-semibold text-slate-900">Situation:</strong>{' '}
                    {sc.baseline}
                  </p>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    <strong className="font-semibold text-slate-900">Outcome:</strong>{' '}
                    {sc.outcome}
                  </p>
                </div>
              ))}
            </section>
          )}

          {guide.faqs.length > 0 && (
            <section id="guide-faqs" className="scroll-mt-24 space-y-4">
              <h2 className="font-display text-2xl font-semibold text-slate-950">
                Frequently Asked Questions
              </h2>
              <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white">
                {guide.faqs.map((faq) => (
                  <div key={faq.question} className="p-5 space-y-2">
                    <h3 className="text-base font-semibold text-slate-950 leading-snug">
                      {faq.question}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section id="guide-sources" className="scroll-mt-24 space-y-4 pt-4 border-t border-slate-200">
            <h2 className="font-display text-xl font-semibold text-slate-950">
              Sources &amp; References
            </h2>
            {guide.primarySources.length > 0 && (
              <div className="space-y-2">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Primary Government &amp; Statutory Sources
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {guide.primarySources.map((src) => (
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
              </div>
            )}

            {guide.secondarySources.length > 0 && (
              <div className="space-y-2">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Industry Standards &amp; Secondary References
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {guide.secondarySources.map((src) => (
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
              </div>
            )}
          </section>

          {guide.relatedLinks.length > 0 && (
            <section className="space-y-3 pt-4 border-t border-slate-200">
              <h2 className="font-display text-xl font-semibold text-slate-950">
                Related Tools, Templates &amp; Guides
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {guide.relatedLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="group p-4 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 rounded-xl transition-colors space-y-1"
                  >
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      {item.kind}
                    </div>
                    <div className="text-sm font-semibold text-slate-950 group-hover:text-blue-900 flex items-center justify-between gap-2">
                      <span>{item.label}</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-900 shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                  </a>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          <nav
            aria-label="Guide table of contents"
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

          <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs text-slate-600 leading-relaxed">
            <div className="font-semibold text-slate-900">Editorial Accountability</div>
            <p>
              Published by PeopleOfficer and cross-checked against official government agencies. Last updated{' '}
              <span className="font-mono text-slate-900">{guide.updatedDate}</span>.
            </p>
            <p className="pt-1">
              Spot an outdated rule?{' '}
              <a href="/contact" className="text-blue-900 underline underline-offset-2">
                Send a correction
              </a>.
            </p>
          </div>
        </aside>
      </div>
    </article>
  );
};
