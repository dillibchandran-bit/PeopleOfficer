import React from 'react';
import { CountryCode, NavSection } from '../types/hr';

interface FooterProps {
  onNavigate: (section: NavSection) => void;
  onOpenTool: (toolId: string) => void;
  onSelectCountry: (code: CountryCode) => void;
  onOpenCookiePreferences?: () => void;
}

const TRUST_LINKS: Array<{ section: NavSection; href: string; label: string }> = [
  { section: 'about', href: '/about', label: 'About Us' },
  { section: 'editorial', href: '/editorial-policy', label: 'Editorial Policy' },
  { section: 'contact', href: '/contact', label: 'Contact & Corrections' },
  { section: 'privacy', href: '/privacy-policy', label: 'Privacy Policy' },
  { section: 'cookies', href: '/cookie-policy', label: 'Cookie Policy' },
  { section: 'terms', href: '/terms', label: 'Terms of Service' },
  { section: 'disclaimer', href: '/disclaimer', label: 'Legal Disclaimer' },
  { section: 'accessibility', href: '/accessibility', label: 'Accessibility Statement' },
];

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenTool,
  onSelectCountry,
  onOpenCookiePreferences,
}) => {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="space-y-3">
          <div className="font-display text-lg font-bold text-slate-950">PeopleOfficer</div>
          <p className="text-xs text-slate-600 leading-relaxed">
            US HR tools, spreadsheet formulas, federal and state compliance guides, and official DOL, IRS, and EEOC regulatory briefs for US People Operations teams.
          </p>
          <p className="text-[11px] text-slate-500">
            Informational resource only · Verify with US employment counsel for binding filings.
          </p>
        </div>

        <div className="space-y-2.5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
            Core HR Calculators
          </h3>
          <ul className="space-y-1.5 text-xs text-slate-600">
            <li>
              <button type="button" onClick={() => onOpenTool('attrition-turnover')} className="hover:text-blue-900 hover:underline cursor-pointer">
                Attrition &amp; Turnover Cost
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onOpenTool('country-gratuity-severance')} className="hover:text-blue-900 hover:underline cursor-pointer">
                US Severance &amp; WARN Pay
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onOpenTool('employer-burden-cost')} className="hover:text-blue-900 hover:underline cursor-pointer">
                Employer Burden &amp; Total Cost
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onOpenTool('contractor-vs-fte')} className="hover:text-blue-900 hover:underline cursor-pointer">
                Contractor vs. FTE &amp; Risk
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onOpenTool('pto-accrual-fte')} className="hover:text-blue-900 hover:underline cursor-pointer">
                PTO Accrual &amp; FTE Planner
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onOpenTool('pay-compression-bands')} className="hover:text-blue-900 hover:underline cursor-pointer">
                Pay Compression &amp; Bands
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onOpenTool('notice-buyout')} className="hover:text-blue-900 hover:underline cursor-pointer">
                US Notice &amp; WARN Notice Pay
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onOpenTool('local-csv-audit')} className="hover:text-blue-900 hover:underline cursor-pointer">
                Browser-Only CSV Roster Audit
              </button>
            </li>
          </ul>
        </div>

        <div className="space-y-2.5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
            US State Playbooks &amp; Tools
          </h3>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-slate-600">
            <li>
              <button type="button" onClick={() => { onSelectCountry('US_FED'); onNavigate('countries'); }} className="hover:text-blue-900 hover:underline cursor-pointer">
                US Federal
              </button>
            </li>
            <li>
              <button type="button" onClick={() => { onSelectCountry('CA'); onNavigate('countries'); }} className="hover:text-blue-900 hover:underline cursor-pointer">
                California (CA)
              </button>
            </li>
            <li>
              <button type="button" onClick={() => { onSelectCountry('NY'); onNavigate('countries'); }} className="hover:text-blue-900 hover:underline cursor-pointer">
                New York (NY)
              </button>
            </li>
            <li>
              <button type="button" onClick={() => { onSelectCountry('TX'); onNavigate('countries'); }} className="hover:text-blue-900 hover:underline cursor-pointer">
                Texas (TX)
              </button>
            </li>
            <li>
              <button type="button" onClick={() => { onSelectCountry('WA'); onNavigate('countries'); }} className="hover:text-blue-900 hover:underline cursor-pointer">
                Washington (WA)
              </button>
            </li>
            <li>
              <button type="button" onClick={() => { onSelectCountry('MA'); onNavigate('countries'); }} className="hover:text-blue-900 hover:underline cursor-pointer">
                Massachusetts
              </button>
            </li>
            <li>
              <button type="button" onClick={() => { onSelectCountry('FL'); onNavigate('countries'); }} className="hover:text-blue-900 hover:underline cursor-pointer">
                Florida (FL)
              </button>
            </li>
            <li>
              <button type="button" onClick={() => { onSelectCountry('IL'); onNavigate('countries'); }} className="hover:text-blue-900 hover:underline cursor-pointer">
                Illinois (IL)
              </button>
            </li>
            <li>
              <button type="button" onClick={() => { onSelectCountry('CO'); onNavigate('countries'); }} className="hover:text-blue-900 hover:underline cursor-pointer">
                Colorado (CO)
              </button>
            </li>
            <li>
              <button type="button" onClick={() => { onSelectCountry('NJ'); onNavigate('countries'); }} className="hover:text-blue-900 hover:underline cursor-pointer">
                New Jersey (NJ)
              </button>
            </li>
          </ul>
          <ul className="pt-2 border-t border-slate-100 grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-slate-600">
            <li>
              <a
                href="/jobs"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onNavigate('jobs');
                }}
                className="hover:text-blue-900 hover:underline"
              >
                US HR Jobs
              </a>
            </li>
            <li>
              <a
                href="/pulse"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onNavigate('pulse');
                }}
                className="hover:text-blue-900 hover:underline"
              >
                HR Tech Pulse
              </a>
            </li>
            <li>
              <a
                href="/guides"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onNavigate('guides');
                }}
                className="hover:text-blue-900 hover:underline"
              >
                HR Guides
              </a>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('templates')} className="hover:text-blue-900 hover:underline cursor-pointer">
                HR Templates
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('benchmarks')} className="hover:text-blue-900 hover:underline cursor-pointer">
                Benchmarks
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('glossary')} className="hover:text-blue-900 hover:underline cursor-pointer">
                HR Glossary
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('mis')} className="hover:text-blue-900 hover:underline cursor-pointer">
                MIS Dashboard
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('saved')} className="hover:text-blue-900 hover:underline cursor-pointer">
                Saved Toolkit
              </button>
            </li>
          </ul>
        </div>

        <div className="space-y-2.5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
            Policies, Trust &amp; Legal
          </h3>
          <ul className="space-y-1.5 text-xs text-slate-600">
            {TRUST_LINKS.map((item) => (
              <li key={item.section}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigate(item.section);
                  }}
                  className="hover:text-blue-900 hover:underline"
                >
                  {item.label}
                </a>
              </li>
            ))}
            {onOpenCookiePreferences && (
              <li className="pt-1">
                <button
                  type="button"
                  onClick={onOpenCookiePreferences}
                  className="text-blue-900 font-medium hover:underline cursor-pointer"
                >
                  Cookie Preferences
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-100 bg-slate-50/70">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <span>&copy; {new Date().getFullYear()} PeopleOfficer. Independent US HR Reference.</span>
          <div className="flex flex-wrap items-center gap-3">
            <span>Browser-Local Calculations · Official US Federal &amp; State Sources</span>
            <a
              href="/privacy-policy"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onNavigate('privacy');
              }}
              className="hover:text-blue-900 hover:underline"
            >
              Privacy
            </a>
            <a
              href="/terms"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onNavigate('terms');
              }}
              className="hover:text-blue-900 hover:underline"
            >
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
