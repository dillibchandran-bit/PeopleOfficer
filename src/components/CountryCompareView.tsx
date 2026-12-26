import React, { useState } from 'react';
import { COUNTRY_LIST, COUNTRY_PACKS } from '../data/countries';
import { CountryCode } from '../types/hr';
import { downloadCSV, formatMoney } from '../utils/export';
import { Download } from 'lucide-react';
import {
  GroupedCountryCostChartSVG,
  LeaveAndNoticeComparisonSVG,
} from './HrCharts';

export const CountryCompareView: React.FC = () => {
  const [stateA, setStateA] = useState<CountryCode>('CA');
  const [stateB, setStateB] = useState<CountryCode>('NY');
  const [stateC, setStateC] = useState<CountryCode>('TX');
  const [usdBudgetBase, setUsdBudgetBase] = useState(110000);

  const selected = [COUNTRY_PACKS[stateA], COUNTRY_PACKS[stateB], COUNTRY_PACKS[stateC]];

  return (
    <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-10 space-y-8">
      <div className="max-w-3xl">
        <div className="text-xs text-slate-500 mb-2">
          US Multi-State Hiring &amp; Compensation · Side-by-Side Comparison (USD)
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 text-balance">
          US State-by-State Hiring Cost &amp; Labor Law Comparator
        </h1>
        <p className="mt-3 text-base text-slate-600 leading-relaxed">
          Compare employer payroll taxes (FICA, FUTA, SUTA, PFML/SDI), paid sick leave mandates, daily overtime rules, WARN Act thresholds, and final paycheck deadlines before opening a US requisition.
        </p>
      </div>

      {/* Controls */}
      <div className="p-6 bg-white border border-slate-200 rounded-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StateSelect label="US Jurisdiction A" value={stateA} onChange={setStateA} />
        <StateSelect label="US Jurisdiction B" value={stateB} onChange={setStateB} />
        <StateSelect label="US Jurisdiction C" value={stateC} onChange={setStateC} />
        <label className="block space-y-1.5">
          <span className="block text-xs font-medium text-slate-600">Benchmark W-2 Base Salary (USD)</span>
          <input
            type="number"
            value={usdBudgetBase}
            min={20000}
            step={5000}
            onChange={(e) => setUsdBudgetBase(Number(e.target.value) || 0)}
            className="w-full px-3 py-2 text-sm font-medium text-slate-900 bg-white border border-slate-300 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
          />
        </label>
      </div>

      {/* Visual Cost & Leave/Notice Comparison Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 bg-white border border-slate-200 rounded-xl space-y-3">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-950">
              Fully-Loaded W-2 Hiring Cost (USD)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Base salary stacked with employer FICA, FUTA, SUTA, PFML &amp; benefits load
            </p>
          </div>
          <GroupedCountryCostChartSVG
            title="Side-by-Side US State W-2 Hiring Cost Comparison"
            items={selected.map((p) => ({
              label: p.shortLabel,
              baseUsd: usdBudgetBase,
              burdenUsd: usdBudgetBase * (p.employerBurdenPct / 100),
              burdenPct: p.employerBurdenPct,
            }))}
          />
        </div>

        <div className="p-6 bg-white border border-slate-200 rounded-xl space-y-3">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-950">
              Mandated Sick Leave, Holidays &amp; Notice Horizon
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              State paid sick leave + 11 US holidays vs. standard courtesy notice (days)
            </p>
          </div>
          <LeaveAndNoticeComparisonSVG
            title="State Paid Leave, US Holidays and Notice Comparison"
            items={selected.map((p) => ({
              label: p.shortLabel,
              paidLeaveDays: p.mandatoryPaidLeaveDays,
              holidaysCount: p.publicHolidaysCount,
              noticeDays: p.defaultNoticeDays,
            }))}
          />
        </div>
      </div>

      {/* Comparison Matrix */}
      <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
            <tr>
              <th className="py-3.5 px-5 font-semibold w-56">Employment Dimension</th>
              {selected.map((p, idx) => (
                <th key={`${p.code}-${idx}`} className="py-3.5 px-5 font-semibold">
                  {p.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            <tr>
              <td className="py-3.5 px-5 font-medium text-slate-600">Est. Employer Burden Load</td>
              {selected.map((p, idx) => (
                <td key={idx} className="py-3.5 px-5 font-semibold text-slate-950 tabular-nums">
                  +{p.employerBurdenPct}%
                </td>
              ))}
            </tr>
            <tr>
              <td className="py-3.5 px-5 font-medium text-slate-600">Est. Fully-Loaded Annual Cost</td>
              {selected.map((p, idx) => {
                const totalUsd = usdBudgetBase * (1 + p.employerBurdenPct / 100);
                return (
                  <td key={idx} className="py-3.5 px-5 tabular-nums">
                    <div className="font-semibold text-slate-950">{formatMoney(totalUsd, '$')} / yr</div>
                    <div className="text-xs text-slate-500">{formatMoney(totalUsd / 12, '$')} / month</div>
                  </td>
                );
              })}
            </tr>
            <tr>
              <td className="py-3.5 px-5 font-medium text-slate-600">Standard Workweek</td>
              {selected.map((p, idx) => (
                <td key={idx} className="py-3.5 px-5 tabular-nums text-slate-900">
                  {p.standardWorkweekHours} hours ({p.workdaysPerWeek} days)
                </td>
              ))}
            </tr>
            <tr>
              <td className="py-3.5 px-5 font-medium text-slate-600">Overtime Rule</td>
              {selected.map((p, idx) => (
                <td key={idx} className="py-3.5 px-5 tabular-nums text-slate-900">
                  {p.code === 'CA' ? '1.5x >8h/day · 2.0x >12h' : p.code === 'CO' ? '1.5x >12h/day or 40h/wk' : `${p.overtimeMultiplier}x over 40 hrs/wk`}
                </td>
              ))}
            </tr>
            <tr>
              <td className="py-3.5 px-5 font-medium text-slate-600">Mandated Paid Sick Leave</td>
              {selected.map((p, idx) => (
                <td key={idx} className="py-3.5 px-5 tabular-nums text-slate-900">
                  {p.mandatoryPaidLeaveDays > 0 ? `${p.mandatoryPaidLeaveDays} days min.` : 'No state mandate'} + {p.publicHolidaysCount} US holidays
                </td>
              ))}
            </tr>
            <tr>
              <td className="py-3.5 px-5 font-medium text-slate-600">Employment Model</td>
              {selected.map((p, idx) => (
                <td key={idx} className="py-3.5 px-5 text-slate-900">
                  {p.probationPeriod}
                </td>
              ))}
            </tr>
            <tr>
              <td className="py-3.5 px-5 font-medium text-slate-600">Final Paycheck Rule (Involuntary)</td>
              {selected.map((p, idx) => (
                <td key={idx} className="py-3.5 px-5 text-slate-900">
                  {p.code === 'CA' || p.code === 'CO' || p.code === 'MA'
                    ? 'Same day (immediate)'
                    : p.code === 'TX'
                    ? '6 calendar days'
                    : 'Next regular payday'}
                </td>
              ))}
            </tr>
            <tr>
              <td className="py-3.5 px-5 font-medium text-slate-600">Severance / WARN Act Rule</td>
              {selected.map((p, idx) => (
                <td key={idx} className="py-3.5 px-5 text-xs text-slate-700 leading-relaxed">
                  <div className="font-semibold text-slate-900 mb-0.5">{p.severanceLabel}</div>
                  {p.severanceFormulaSummary}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 no-print">
        <p className="text-xs text-slate-500">
          All figures in USD ($). City and county ordinances (e.g., NYC, San Francisco, Chicago, Seattle) may impose stricter paid leave or minimum wage rules. Confirm exact SUTA experience rates and annual wage caps with payroll counsel.
        </p>
        <button
          type="button"
          onClick={() =>
            downloadCSV(
              'peopleofficer-us-state-comparison.csv',
              ['Dimension', selected[0].name, selected[1].name, selected[2].name],
              [
                ['Est. Employer Burden %', `${selected[0].employerBurdenPct}%`, `${selected[1].employerBurdenPct}%`, `${selected[2].employerBurdenPct}%`],
                ['Loaded Annual Cost (USD)', Math.round(usdBudgetBase * (1 + selected[0].employerBurdenPct / 100)), Math.round(usdBudgetBase * (1 + selected[1].employerBurdenPct / 100)), Math.round(usdBudgetBase * (1 + selected[2].employerBurdenPct / 100))],
                ['Standard Workweek', `${selected[0].standardWorkweekHours}h`, `${selected[1].standardWorkweekHours}h`, `${selected[2].standardWorkweekHours}h`],
                ['Mandated Paid Sick Leave', `${selected[0].mandatoryPaidLeaveDays}d`, `${selected[1].mandatoryPaidLeaveDays}d`, `${selected[2].mandatoryPaidLeaveDays}d`],
                ['Severance / WARN Label', selected[0].severanceLabel, selected[1].severanceLabel, selected[2].severanceLabel],
              ]
            )
          }
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-950 hover:bg-blue-900 rounded-lg cursor-pointer whitespace-nowrap"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export Comparison CSV</span>
        </button>
      </div>
    </div>
  );
};

function StateSelect({
  label,
  value,
  onChange,
}: {
  label: string;
  value: CountryCode;
  onChange: (c: CountryCode) => void;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="block text-xs font-medium text-slate-600">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as CountryCode)}
        className="w-full px-3 py-2 text-sm font-medium text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
      >
        {COUNTRY_LIST.map((c) => (
          <option key={c.code} value={c.code}>
            {c.name}
          </option>
        ))}
      </select>
    </label>
  );
}
