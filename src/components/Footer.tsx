import React from 'react';
import { CountryCode, NavSection } from '../types/hr';

interface FooterProps {
  onNavigate: (section: NavSection) => void;
  onOpenTool: (toolId: string) => void;
  onSelectCountry: (code: CountryCode) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenTool,
  onSelectCountry,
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
            US State Playbooks
          </h3>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-slate-600">
            <li>
              <button type="button" onClick={() => { onSelectCountry('US_FED'); onNavigate('countries'); }} className="hover:text-blue-900 hover:underline cursor-pointer">
                US Federal Baseline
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
                Massachusetts (MA)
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
        </div>

        <div className="space-y-2.5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
            Workspace &amp; Governance
          </h3>
          <ul className="space-y-1.5 text-xs text-slate-600">
            <li>
              <button type="button" onClick={() => onNavigate('jobs')} className="hover:text-blue-900 hover:underline cursor-pointer">
                US HR Jobs Directory
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('jobs-admin')} className="hover:text-blue-900 hover:underline cursor-pointer">
                Job Portal Admin
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('mis')} className="hover:text-blue-900 hover:underline cursor-pointer">
                HR Dashboard &amp; Monthly MIS
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('templates')} className="hover:text-blue-900 hover:underline cursor-pointer">
                HR Document Templates
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('benchmarks')} className="hover:text-blue-900 hover:underline cursor-pointer">
                You vs. Industry Benchmarks
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('glossary')} className="hover:text-blue-900 hover:underline cursor-pointer">
                HR Formula Bible &amp; Glossary
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('saved')} className="hover:text-blue-900 hover:underline cursor-pointer">
                Saved HR Toolkit
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('about')} className="hover:text-blue-900 hover:underline cursor-pointer">
                About &amp; Verification Methodology
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('contact')} className="hover:text-blue-900 hover:underline cursor-pointer">
                Contact &amp; Statutory Corrections
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('privacy')} className="hover:text-blue-900 hover:underline cursor-pointer">
                Privacy &amp; Cookie Policy
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('disclaimer')} className="hover:text-blue-900 hover:underline cursor-pointer">
                Terms of Use &amp; Legal Disclaimer
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-100 bg-slate-50/70">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <span>&copy; {new Date().getFullYear()} PeopleOfficer. Independent US HR Reference.</span>
          <span>Browser-Local Calculations · Official US Federal &amp; State Sources</span>
        </div>
      </div>
    </footer>
  );
};
