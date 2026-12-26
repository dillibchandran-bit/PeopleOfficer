import React, { useState } from 'react';
import { COMPLIANCE_DEADLINES, COUNTRY_LIST } from '../data/countries';
import { CountryCode } from '../types/hr';
import { downloadDeadlineICS } from '../utils/export';
import { Calendar, ExternalLink } from 'lucide-react';

interface ComplianceCalendarViewProps {
  activeCountry: CountryCode;
}

export const ComplianceCalendarView: React.FC<ComplianceCalendarViewProps> = ({ activeCountry }) => {
  const [filter, setFilter] = useState<'ALL' | CountryCode>(
    activeCountry === 'US_FED' ? 'ALL' : activeCountry
  );

  const visibleDeadlines = COMPLIANCE_DEADLINES.filter(
    (d) => filter === 'ALL' || d.country === filter
  );

  return (
    <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-8">
        <div className="max-w-2xl">
          <div className="text-xs text-slate-500 mb-2">
            Statutory Payroll &amp; Filing Schedule · Exportable .ics Reminders
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 text-balance">
            US HR &amp; Payroll Compliance Calendar
          </h1>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Track recurring quarterly and annual IRS, EEOC, DOL, and state payroll deadlines and export .ics reminders directly to Google Calendar or Outlook.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg shrink-0">
          <button
            type="button"
            onClick={() => setFilter('ALL')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
              filter === 'ALL' ? 'bg-white text-slate-950 font-semibold shadow-xs' : 'text-slate-600 hover:text-slate-950'
            }`}
          >
            All US
          </button>
          {COUNTRY_LIST.map((c) => (
            <button
              key={c.code}
              type="button"
              onClick={() => setFilter(c.code)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                filter === c.code ? 'bg-white text-slate-950 font-semibold shadow-xs' : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              {c.shortLabel}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
            <tr>
              <th className="py-3.5 px-5 font-semibold">Jurisdiction</th>
              <th className="py-3.5 px-5 font-semibold">Statutory Obligation</th>
              <th className="py-3.5 px-5 font-semibold">Cadence &amp; Rule</th>
              <th className="py-3.5 px-5 font-semibold">Next Due Date</th>
              <th className="py-3.5 px-5 font-semibold text-right">Calendar Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {visibleDeadlines.map((d) => (
              <tr key={d.id} className="hover:bg-slate-50/70">
                <td className="py-4 px-5 font-mono font-semibold text-slate-900">{d.country}</td>
                <td className="py-4 px-5 space-y-1">
                  <div className="font-semibold text-slate-950">{d.title}</div>
                  <div className="text-xs text-slate-600 max-w-md">{d.summary}</div>
                  <a
                    href={d.authorityUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-blue-900 hover:underline"
                  >
                    <span>{d.authority}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </td>
                <td className="py-4 px-5 text-xs text-slate-700">
                  <div className="font-semibold text-slate-900">{d.cadence}</div>
                  <div>{d.dueRule}</div>
                </td>
                <td className="py-4 px-5 font-mono text-xs font-semibold text-slate-900 tabular-nums">
                  {d.nextDueIso}
                </td>
                <td className="py-4 px-5 text-right">
                  <button
                    type="button"
                    onClick={() => downloadDeadlineICS(d)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer whitespace-nowrap"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Export .ics</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
