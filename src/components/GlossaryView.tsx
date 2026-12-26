import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Globe2, Search } from 'lucide-react';
import { COUNTRY_LIST, COUNTRY_PACKS } from '../data/countries';
import { GLOSSARY_ENTRIES, GlossaryEntry } from '../data/glossary';
import { CountryCode } from '../types/hr';

interface GlossaryViewProps {
  activeCountry: CountryCode;
  onOpenTool: (toolId: string) => void;
  onOpenCountry: (code: CountryCode) => void;
}

const CATEGORIES: Array<'All' | GlossaryEntry['category']> = [
  'All',
  'HR Analytics Formula',
  'Compensation',
  'Statutory & State Law',
];

export const GlossaryView: React.FC<GlossaryViewProps> = ({
  activeCountry,
  onOpenTool,
  onOpenCountry,
}) => {
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const [countryFilter, setCountryFilter] = useState<'ALL' | CountryCode>(
    activeCountry === 'US_FED' ? 'ALL' : activeCountry
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_ENTRIES.filter((entry) => {
      const matchesCat = categoryFilter === 'All' || entry.category === categoryFilter;
      const matchesCountry =
        countryFilter === 'ALL' || entry.country === countryFilter || entry.country === 'US_FED';
      const matchesSearch =
        !q ||
        entry.term.toLowerCase().includes(q) ||
        entry.definition.toLowerCase().includes(q) ||
        (entry.formula?.toLowerCase().includes(q) ?? false);
      return matchesCat && matchesCountry && matchesSearch;
    });
  }, [query, categoryFilter, countryFilter]);

  return (
    <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-8">
        <div className="max-w-2xl">
          <div className="text-xs text-slate-500 mb-2">
            HR Reference Bible · {GLOSSARY_ENTRIES.length} Verified Formulas &amp; Statutory Terms
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 text-balance">
            HR Formula Bible &amp; US Statutory Glossary
          </h1>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Canonical definitions, Excel-ready formulas, and US federal and state labor law terms linked directly to interactive PeopleOfficer calculators and playbooks.
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search formulas (e.g., Compa-Ratio, FLSA, WARN)..."
            className="w-full pl-9 pr-3 py-2 text-xs text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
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

        <select
          aria-label="Filter glossary by US jurisdiction"
          value={countryFilter}
          onChange={(e) => setCountryFilter(e.target.value as 'ALL' | CountryCode)}
          className="px-3 py-2 text-xs font-semibold text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
        >
          <option value="ALL">All US Jurisdictions (Federal + State Laws)</option>
          {COUNTRY_LIST.map((c) => (
            <option key={c.code} value={c.code}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* Entries */}
      {filtered.length === 0 ? (
        <div className="p-10 bg-white border border-slate-200 rounded-xl text-center space-y-3">
          <p className="text-sm text-slate-600">No glossary entries match your current filter.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategoryFilter('All');
              setCountryFilter('ALL');
            }}
            className="px-4 py-2 text-xs font-semibold text-white bg-blue-950 rounded-lg cursor-pointer"
          >
            Reset Glossary Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((entry) => (
            <article
              key={entry.id}
              className="p-6 bg-white border border-slate-200 rounded-xl flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2.5">
                <div className="text-xs text-slate-500">
                  {entry.category} · {COUNTRY_PACKS[entry.country]?.shortLabel ?? entry.country}
                </div>
                <h2 className="font-display text-xl font-semibold text-slate-950 leading-snug flex items-start gap-2">
                  <BookOpen className="w-4 h-4 text-blue-900 shrink-0 mt-1" aria-hidden="true" />
                  <span>{entry.term}</span>
                </h2>
                {entry.formula && (
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg font-mono text-xs text-slate-900">
                    {entry.formula}
                  </div>
                )}
                <p className="text-sm text-slate-600 leading-relaxed">{entry.definition}</p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                <button
                  type="button"
                  onClick={() => onOpenCountry(entry.country)}
                  className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-slate-950 hover:underline cursor-pointer"
                >
                  <Globe2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{COUNTRY_PACKS[entry.country]?.shortLabel ?? 'US Federal'} Playbook</span>
                </button>

                {entry.relatedToolId && (
                  <button
                    type="button"
                    onClick={() => onOpenTool(entry.relatedToolId!)}
                    className="inline-flex items-center gap-1 font-semibold text-blue-900 hover:underline cursor-pointer"
                  >
                    <span>Open Interactive Calculator</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
