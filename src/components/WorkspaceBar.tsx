import React from 'react';
import { COUNTRY_LIST, COUNTRY_PACKS } from '../data/countries';
import { CountryCode, NavSection } from '../types/hr';
import { Globe2, ArrowRightLeft, Calendar, BookOpen, Bookmark, LayoutDashboard } from 'lucide-react';

interface WorkspaceBarProps {
  activeCountry: CountryCode;
  activeSection: NavSection;
  savedCount: number;
  onSelectCountry: (code: CountryCode) => void;
  onNavigate: (section: NavSection) => void;
}

export const WorkspaceBar: React.FC<WorkspaceBarProps> = ({
  activeCountry,
  activeSection,
  savedCount,
  onSelectCountry,
  onNavigate,
}) => {
  const currentPack = COUNTRY_PACKS[activeCountry];

  return (
    <div className="no-print bg-slate-50 border-b border-slate-200">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600 shrink-0">
            <Globe2 className="w-3.5 h-3.5 text-blue-900" aria-hidden="true" />
            <span>US State:</span>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg"
            role="group"
            aria-label="Select US federal or state jurisdiction"
          >
            {COUNTRY_LIST.map((pack) => {
              const selected = activeCountry === pack.code;
              return (
                <button
                  key={pack.code}
                  type="button"
                  onClick={() => onSelectCountry(pack.code)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-900 ${
                    selected
                      ? 'bg-white text-slate-950 font-semibold shadow-xs'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {pack.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
          <span className="hidden xl:inline tabular-nums whitespace-nowrap">
            {currentPack.currencyCode} ({currentPack.currencySymbol}) · {currentPack.standardWorkweekHours}h/wk · +{currentPack.employerBurdenPct}%
          </span>

          <button
            type="button"
            onClick={() => onNavigate('mis')}
            className={`inline-flex items-center gap-1 font-semibold hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer ${
              activeSection === 'mis' ? 'text-blue-950 underline' : 'text-blue-900'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" aria-hidden="true" />
            <span>MIS Dashboard</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('compare')}
            className={`inline-flex items-center gap-1 font-semibold hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer ${
              activeSection === 'compare' ? 'text-blue-950 underline' : 'text-slate-700 hover:text-blue-900'
            }`}
          >
            <ArrowRightLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Compare</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('calendar')}
            className={`inline-flex items-center gap-1 font-semibold hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer ${
              activeSection === 'calendar' ? 'text-blue-950 underline' : 'text-slate-700 hover:text-blue-900'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Calendar</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('glossary')}
            className={`inline-flex items-center gap-1 font-semibold hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer ${
              activeSection === 'glossary' ? 'text-blue-950 underline' : 'text-slate-700 hover:text-blue-900'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Glossary</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('saved')}
            className={`inline-flex items-center gap-1 font-semibold hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
              activeSection === 'saved' ? 'text-blue-950 underline' : 'text-slate-700 hover:text-blue-900'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Saved ({savedCount})</span>
          </button>
        </div>
      </div>
    </div>
  );
};
