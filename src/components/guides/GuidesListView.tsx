import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Search, X } from 'lucide-react';
import { EDITORIAL_GUIDES, GUIDE_CATEGORIES } from '../../data/guides';
import { EditorialGuide, GuideCategory } from '../../types/guides';

interface GuidesListViewProps {
  onOpenGuide: (guide: EditorialGuide) => void;
}

export const GuidesListView: React.FC<GuidesListViewProps> = ({ onOpenGuide }) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | GuideCategory>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EDITORIAL_GUIDES.filter((g) => {
      if (category !== 'All' && g.category !== category) return false;
      if (!q) return true;
      return (
        g.title.toLowerCase().includes(q) ||
        g.excerpt.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q) ||
        g.quickAnswer.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  const handleCardClick = (e: React.MouseEvent<HTMLAnchorElement>, guide: EditorialGuide) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onOpenGuide(guide);
  };

  return (
    <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-10 space-y-8">
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-slate-200 pb-7">
        <div className="max-w-2xl space-y-2.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <BookOpen className="w-3.5 h-3.5 text-blue-900" aria-hidden="true" />
            <span>PeopleOfficer Editorial Guides · {EDITORIAL_GUIDES.length} Published Guides</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 text-balance">
            US HR Practical Guides
          </h1>
          <p className="text-[15px] text-slate-600 leading-relaxed">
            Actionable field guides written for US People Operations, Payroll, Recruiting, and Total Rewards teams—grounded in official government publications and linked directly to matching calculators and templates. Read our{' '}
            <a href="/editorial-policy" className="text-blue-900 underline underline-offset-2">
              Editorial Policy
            </a>.
          </p>
        </div>

        <div className="relative w-full lg:w-80 shrink-0">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides…"
            aria-label="Search HR guides"
            className="w-full pl-9 pr-9 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </header>

      <nav aria-label="Guide categories" className="flex flex-wrap items-center gap-2">
        {GUIDE_CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                active
                  ? 'bg-blue-950 border-blue-950 text-white'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </nav>

      {filtered.length === 0 ? (
        <div className="p-10 bg-white border border-slate-200 rounded-xl text-center space-y-3">
          <p className="text-sm text-slate-600">No guides match your current search or category filter.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('All');
            }}
            className="px-4 py-2 text-xs font-semibold text-white bg-blue-950 hover:bg-blue-900 rounded-lg cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((guide) => (
            <article
              key={guide.slug}
              className="group bg-white border border-slate-200 hover:border-slate-300 rounded-xl p-6 flex flex-col justify-between gap-5 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="font-medium text-blue-900">{guide.category}</span>
                  <span className="font-mono tabular-nums">{guide.readTime}</span>
                </div>
                <h2 className="font-display text-xl font-semibold text-slate-950 leading-snug group-hover:text-blue-900 transition-colors">
                  <a
                    href={`/guides/${encodeURIComponent(guide.slug)}`}
                    onClick={(e) => handleCardClick(e, guide)}
                    className="hover:underline underline-offset-2"
                  >
                    {guide.title}
                  </a>
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">{guide.excerpt}</p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3 text-xs">
                <span className="text-slate-500 font-mono tabular-nums">
                  Updated {guide.updatedDate}
                </span>
                <a
                  href={`/guides/${encodeURIComponent(guide.slug)}`}
                  onClick={(e) => handleCardClick(e, guide)}
                  className="inline-flex items-center gap-1 font-semibold text-blue-950 hover:text-blue-800"
                >
                  <span>Read Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
