import React, { useState } from 'react';
import { Search, Menu, X } from 'lucide-react';
import { NavSection } from '../types/hr';

interface HeaderProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  onOpenSearch: () => void;
}

const NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: 'jobs', label: 'Jobs' },
  { id: 'pulse', label: 'Pulse' },
  { id: 'tools', label: 'Tools' },
  { id: 'templates', label: 'Templates' },
  { id: 'countries', label: 'States' },
  { id: 'guides', label: 'Guides' },
  { id: 'benchmarks', label: 'Benchmarks' },
  { id: 'updates', label: 'Updates' },
];

const MOBILE_SECONDARY_ITEMS: { id: NavSection; label: string }[] = [
  { id: 'mis', label: 'HR Dashboard & MIS' },
  { id: 'compare', label: 'Compare States' },
  { id: 'calendar', label: 'Compliance Calendar' },
  { id: 'glossary', label: 'HR Formula Glossary' },
  { id: 'saved', label: 'Saved Toolkit' },
];

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  onNavigate,
  onOpenSearch,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: NavSection) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="no-print sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleNav('tools')}
          className="font-display text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-900 rounded-sm cursor-pointer"
        >
          PeopleOfficer
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive =
              activeSection === item.id ||
              (item.id === 'jobs' && (activeSection === 'job-detail' || activeSection === 'jobs-admin')) ||
              (item.id === 'guides' && activeSection === 'guide-detail');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`py-1 whitespace-nowrap shrink-0 transition-colors duration-150 border-b-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-900 ${
                  isActive
                    ? 'text-blue-950 border-blue-900 font-semibold'
                    : 'text-slate-600 border-transparent hover:text-slate-950 hover:border-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-950 hover:bg-blue-900 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
          >
            <Search className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Search</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 text-slate-700 hover:text-slate-950 rounded-lg border border-slate-200 cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav className="md:hidden border-t border-slate-200 bg-white px-6 py-4 space-y-1.5" aria-label="Mobile navigation">
          {[...NAV_ITEMS, ...MOBILE_SECONDARY_ITEMS].map((item) => {
            const isActive =
              activeSection === item.id ||
              (item.id === 'guides' && activeSection === 'guide-detail');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-slate-100 text-blue-950 font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
};
