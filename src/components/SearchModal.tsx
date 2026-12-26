import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, Calculator, Globe2, Newspaper, Calendar, FileText, BookOpen, LayoutDashboard } from 'lucide-react';
import { HR_TOOLS } from '../data/tools';
import { HR_TEMPLATES } from '../data/templates';
import { GLOSSARY_ENTRIES } from '../data/glossary';
import { MIS_FORMULAS, STARTER_CSV_SCHEMAS } from '../data/mis';
import { COMPLIANCE_DEADLINES, COUNTRY_LIST } from '../data/countries';
import { CountryCode, HRUpdateItem, NavSection } from '../types/hr';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  updates: HRUpdateItem[];
  onSelectTool: (toolId: string) => void;
  onSelectCountry: (code: CountryCode) => void;
  onNavigate: (section: NavSection) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  updates,
  onSelectTool,
  onSelectCountry,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      const timer = setTimeout(() => inputRef.current?.focus(), 40);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();

    const matchedTools = HR_TOOLS.filter(
      (t) =>
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.primaryFormula.toLowerCase().includes(q)
    ).slice(0, 6);

    const matchedCountries = COUNTRY_LIST.filter(
      (c) =>
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.currencyCode.toLowerCase().includes(q) ||
        c.severanceLabel.toLowerCase().includes(q)
    );

    const matchedUpdates = updates
      .filter(
        (u) =>
          !q ||
          u.title.toLowerCase().includes(q) ||
          u.whatChanged.toLowerCase().includes(q) ||
          u.country.toLowerCase().includes(q) ||
          u.authority.toLowerCase().includes(q)
      )
      .slice(0, 4);

    const matchedDeadlines = COMPLIANCE_DEADLINES.filter(
      (d) =>
        !q ||
        d.title.toLowerCase().includes(q) ||
        d.country.toLowerCase().includes(q) ||
        d.authority.toLowerCase().includes(q)
    ).slice(0, 3);

    const matchedTemplates = HR_TEMPLATES.filter(
      (t) =>
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
    ).slice(0, 4);

    const matchedGlossary = GLOSSARY_ENTRIES.filter(
      (g) =>
        !q ||
        g.term.toLowerCase().includes(q) ||
        g.definition.toLowerCase().includes(q) ||
        (g.formula?.toLowerCase().includes(q) ?? false)
    ).slice(0, 4);

    const matchedMis = [
      ...MIS_FORMULAS.map((f) => ({ id: f.id, title: f.name, sub: `${f.cadence} MIS · ${f.standard}` })),
      ...STARTER_CSV_SCHEMAS.map((s) => ({ id: s.id, title: s.title, sub: `Starter CSV Schema · ${s.filename}` })),
    ]
      .filter(
        (m) =>
          !q ||
          m.title.toLowerCase().includes(q) ||
          m.sub.toLowerCase().includes(q) ||
          'mis dashboard'.includes(q)
      )
      .slice(0, 4);

    return {
      matchedTools,
      matchedMis,
      matchedTemplates,
      matchedCountries,
      matchedGlossary,
      matchedUpdates,
      matchedDeadlines,
    };
  }, [query, updates]);

  if (!isOpen) return null;

  const hasAny =
    results.matchedTools.length > 0 ||
    results.matchedMis.length > 0 ||
    results.matchedTemplates.length > 0 ||
    results.matchedCountries.length > 0 ||
    results.matchedGlossary.length > 0 ||
    results.matchedUpdates.length > 0 ||
    results.matchedDeadlines.length > 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-950/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Search PeopleOfficer tools, US state laws, and updates"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white border border-slate-200 rounded-xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200">
          <Search className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search calculators, formulas, US states (CA, NY, TX, WA, CO), or IRS/DOL filings..."
            className="w-full text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-slate-500 hover:text-slate-900 rounded-md cursor-pointer"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-5">
          {!hasAny && (
            <div className="py-10 text-center text-sm text-slate-500">
              No matching HR tools, state playbooks, or regulatory briefs found for &ldquo;{query}&rdquo;.
            </div>
          )}

          {results.matchedTools.length > 0 && (
            <div className="space-y-1.5">
              <div className="px-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Calculators &amp; Formulas
              </div>
              {results.matchedTools.map((tool) => (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => {
                    onSelectTool(tool.id);
                    onClose();
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-slate-50 flex items-start gap-3 transition-colors cursor-pointer"
                >
                  <Calculator className="w-4 h-4 text-blue-900 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-sm font-semibold text-slate-900">{tool.title}</div>
                    <div className="text-xs text-slate-500">{tool.category} · {tool.primaryFormula}</div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {results.matchedCountries.length > 0 && (
            <div className="space-y-1.5">
              <div className="px-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                US Federal &amp; State Playbooks
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {results.matchedCountries.map((country) => (
                  <button
                    key={country.code}
                    type="button"
                    onClick={() => {
                      onSelectCountry(country.code);
                      onNavigate('countries');
                      onClose();
                    }}
                    className="text-left px-3 py-2.5 rounded-lg hover:bg-slate-50 flex items-start gap-2.5 transition-colors cursor-pointer"
                  >
                    <Globe2 className="w-4 h-4 text-blue-900 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <div className="text-sm font-semibold text-slate-900">{country.name}</div>
                      <div className="text-xs text-slate-500">
                        {country.currencyCode} · Burden +{country.employerBurdenPct}%
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.matchedUpdates.length > 0 && (
            <div className="space-y-1.5">
              <div className="px-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Regulatory Briefs
              </div>
              {results.matchedUpdates.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onNavigate('updates');
                    onClose();
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-slate-50 flex items-start gap-3 transition-colors cursor-pointer"
                >
                  <Newspaper className="w-4 h-4 text-blue-900 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-sm font-semibold text-slate-900">{item.title}</div>
                    <div className="text-xs text-slate-500">{item.country} · {item.authority}</div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {results.matchedMis.length > 0 && (
            <div className="space-y-1.5">
              <div className="px-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                HR Dashboard, MIS Formulas &amp; CSV Schemas
              </div>
              {results.matchedMis.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    onNavigate('mis');
                    onClose();
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-slate-50 flex items-start gap-3 transition-colors cursor-pointer"
                >
                  <LayoutDashboard className="w-4 h-4 text-blue-900 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-sm font-semibold text-slate-900">{m.title}</div>
                    <div className="text-xs text-slate-500">{m.sub}</div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {results.matchedTemplates.length > 0 && (
            <div className="space-y-1.5">
              <div className="px-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                US State-Aligned HR Templates
              </div>
              {results.matchedTemplates.map((tpl) => (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => {
                    onNavigate('templates');
                    onClose();
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-slate-50 flex items-start gap-3 transition-colors cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-blue-900 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-sm font-semibold text-slate-900">{tpl.title}</div>
                    <div className="text-xs text-slate-500">{tpl.category}</div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {results.matchedGlossary.length > 0 && (
            <div className="space-y-1.5">
              <div className="px-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                HR Formula Bible &amp; Glossary
              </div>
              {results.matchedGlossary.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => {
                    onNavigate('glossary');
                    onClose();
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-slate-50 flex items-start gap-3 transition-colors cursor-pointer"
                >
                  <BookOpen className="w-4 h-4 text-blue-900 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-sm font-semibold text-slate-900">{g.term}</div>
                    <div className="text-xs text-slate-500">
                      {g.category} · {g.formula ?? g.country}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {results.matchedDeadlines.length > 0 && (
            <div className="space-y-1.5">
              <div className="px-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Compliance Calendar Filings
              </div>
              {results.matchedDeadlines.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => {
                    onNavigate('calendar');
                    onClose();
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-slate-50 flex items-start gap-3 transition-colors cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-blue-900 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-sm font-semibold text-slate-900">{d.title}</div>
                    <div className="text-xs text-slate-500">{d.country} · {d.cadence} · Next: {d.nextDueIso}</div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
          <span>Press Esc to close</span>
          <span>Ctrl / Cmd + K to search anytime</span>
        </div>
      </div>
    </div>
  );
};
