import React, { useMemo, useState } from 'react';
import { BarChart3, Download, Printer } from 'lucide-react';
import {
  COMPANY_SIZE_MODIFIERS,
  CompanySizeTier,
  INDUSTRY_BENCHMARKS,
} from '../data/benchmarks';
import { COUNTRY_PACKS } from '../data/countries';
import { CountryCode } from '../types/hr';
import { downloadCSV, formatMoney } from '../utils/export';

interface BenchmarksViewProps {
  activeCountry: CountryCode;
}

const SIZE_TIERS = Object.keys(COMPANY_SIZE_MODIFIERS) as CompanySizeTier[];

interface MetricComparison {
  key: string;
  label: string;
  unit: string;
  yourValue: number;
  industryMedian: number;
  maxScale: number;
  lowerIsBetter: boolean;
  formattedYours: string;
  formattedIndustry: string;
  status: 'Outperforming' | 'Within Market Norm' | 'Action Needed';
  statusClass: string;
  guidance: string;
}

export const BenchmarksView: React.FC<BenchmarksViewProps> = ({ activeCountry }) => {
  const pack = COUNTRY_PACKS[activeCountry];
  const [industryId, setIndustryId] = useState<string>(INDUSTRY_BENCHMARKS[0].id);
  const [sizeTier, setSizeTier] = useState<CompanySizeTier>('100–500 FTE');

  // Interactive user metrics
  const [yourAttrition, setYourAttrition] = useState<number>(15.8);
  const [yourTimeToHire, setYourTimeToHire] = useState<number>(39);
  const [yourCostPerHire, setYourCostPerHire] = useState<number>(4800);
  const [yourOfferAcceptance, setYourOfferAcceptance] = useState<number>(82.0);

  const selectedIndustry = useMemo(
    () => INDUSTRY_BENCHMARKS.find((b) => b.id === industryId) ?? INDUSTRY_BENCHMARKS[0],
    [industryId]
  );

  const adjustedBenchmarks = useMemo(() => {
    const mod = COMPANY_SIZE_MODIFIERS[sizeTier];
    return {
      attritionPct: Math.max(4, +(selectedIndustry.attritionPct + mod.attritionDelta).toFixed(1)),
      timeToHireDays: Math.max(10, Math.round(selectedIndustry.timeToHireDays + mod.timeToHireDelta)),
      costPerHireUsd: Math.round(selectedIndustry.costPerHireUsd * mod.cphMultiplier),
      offerAcceptancePct: Math.min(98, Math.max(55, +(selectedIndustry.offerAcceptancePct + mod.oarDelta).toFixed(1))),
    };
  }, [selectedIndustry, sizeTier]);

  const rows: MetricComparison[] = useMemo(() => {
    const evaluateLowerBetter = (yours: number, median: number): MetricComparison['status'] => {
      if (yours <= median * 0.92) return 'Outperforming';
      if (yours <= median * 1.12) return 'Within Market Norm';
      return 'Action Needed';
    };

    const evaluateHigherBetter = (yours: number, median: number): MetricComparison['status'] => {
      if (yours >= median + 3) return 'Outperforming';
      if (yours >= median - 4) return 'Within Market Norm';
      return 'Action Needed';
    };

    const getBadgeClass = (status: MetricComparison['status']) => {
      if (status === 'Outperforming') return 'text-emerald-800 bg-emerald-50 border-emerald-200';
      if (status === 'Within Market Norm') return 'text-slate-700 bg-slate-100 border-slate-200';
      return 'text-amber-900 bg-amber-50 border-amber-200';
    };

    const attritionStatus = evaluateLowerBetter(yourAttrition, adjustedBenchmarks.attritionPct);
    const tthStatus = evaluateLowerBetter(yourTimeToHire, adjustedBenchmarks.timeToHireDays);
    const cphStatus = evaluateLowerBetter(yourCostPerHire, adjustedBenchmarks.costPerHireUsd);
    const oarStatus = evaluateHigherBetter(yourOfferAcceptance, adjustedBenchmarks.offerAcceptancePct);

    return [
      {
        key: 'attrition',
        label: 'Annualized Voluntary & Total Attrition',
        unit: '%',
        yourValue: yourAttrition,
        industryMedian: adjustedBenchmarks.attritionPct,
        maxScale: Math.max(yourAttrition, adjustedBenchmarks.attritionPct, 40) * 1.15,
        lowerIsBetter: true,
        formattedYours: `${yourAttrition.toFixed(1)}%`,
        formattedIndustry: `${adjustedBenchmarks.attritionPct.toFixed(1)}%`,
        status: attritionStatus,
        statusClass: getBadgeClass(attritionStatus),
        guidance:
          attritionStatus === 'Action Needed'
            ? 'Segment exits by manager & 90-day tenure; run compa-ratio equity checks.'
            : 'Retention tracks favorably against peer cohort baselines.',
      },
      {
        key: 'tth',
        label: 'Average Time-to-Hire (Approval to Accept)',
        unit: 'days',
        yourValue: yourTimeToHire,
        industryMedian: adjustedBenchmarks.timeToHireDays,
        maxScale: Math.max(yourTimeToHire, adjustedBenchmarks.timeToHireDays, 70) * 1.15,
        lowerIsBetter: true,
        formattedYours: `${yourTimeToHire} days`,
        formattedIndustry: `${adjustedBenchmarks.timeToHireDays} days`,
        status: tthStatus,
        statusClass: getBadgeClass(tthStatus),
        guidance:
          tthStatus === 'Action Needed'
            ? 'Audit interview loop SLA bottlenecks and pre-approve salary bands before opening requisitions.'
            : 'Recruiting velocity aligns cleanly with market hiring timelines.',
      },
      {
        key: 'cph',
        label: 'Blended Cost-per-Hire (USD Baseline)',
        unit: 'USD',
        yourValue: yourCostPerHire,
        industryMedian: adjustedBenchmarks.costPerHireUsd,
        maxScale: Math.max(yourCostPerHire, adjustedBenchmarks.costPerHireUsd, 8500) * 1.15,
        lowerIsBetter: true,
        formattedYours: formatMoney(yourCostPerHire, '$'),
        formattedIndustry: formatMoney(adjustedBenchmarks.costPerHireUsd, '$'),
        status: cphStatus,
        statusClass: getBadgeClass(cphStatus),
        guidance:
          cphStatus === 'Action Needed'
            ? 'Review external agency share vs. employee referral & direct sourcing yield.'
            : 'Acquisition spend per joined employee stays within disciplined budget norms.',
      },
      {
        key: 'oar',
        label: 'Offer Acceptance Rate (OAR)',
        unit: '%',
        yourValue: yourOfferAcceptance,
        industryMedian: adjustedBenchmarks.offerAcceptancePct,
        maxScale: 100,
        lowerIsBetter: false,
        formattedYours: `${yourOfferAcceptance.toFixed(1)}%`,
        formattedIndustry: `${adjustedBenchmarks.offerAcceptancePct.toFixed(1)}%`,
        status: oarStatus,
        statusClass: getBadgeClass(oarStatus),
        guidance:
          oarStatus === 'Action Needed'
            ? 'Benchmark total rewards competitiveness & shorten final-round-to-offer turnaround.'
            : 'Candidate closing conversion outperforms or meets market expectations.',
      },
    ];
  }, [
    yourAttrition,
    yourTimeToHire,
    yourCostPerHire,
    yourOfferAcceptance,
    adjustedBenchmarks,
  ]);

  const handleExport = () => {
    downloadCSV(
      `peopleofficer-benchmarks-${industryId}.csv`,
      ['Metric', 'Your Organization', `${selectedIndustry.name} (${sizeTier})`, 'Assessment'],
      rows.map((r) => [r.label, r.formattedYours, r.formattedIndustry, r.status])
    );
  };

  return (
    <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-8">
        <div className="max-w-2xl">
          <div className="text-xs text-slate-500 mb-2">
            HR Benchmark Explorer · {selectedIndustry.name} · {sizeTier}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 text-balance">
            &ldquo;You vs. Industry&rdquo; HR &amp; Talent Benchmarks
          </h1>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Enter your company’s live attrition, recruiting speed, cost-per-hire, and offer acceptance rates to benchmark directly against size-adjusted industry medians.
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Export CSV</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-950 hover:bg-blue-900 rounded-lg cursor-pointer whitespace-nowrap"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Print / PDF</span>
          </button>
        </div>
      </div>

      {/* Filters & User Inputs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="no-print lg:col-span-5 p-6 bg-white border border-slate-200 rounded-xl space-y-5">
          <div className="space-y-3">
            <h2 className="font-display text-lg font-semibold text-slate-950">
              1. Select Cohort &amp; Enter Your Metrics
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="block text-[11px] font-medium text-slate-600">Industry Sector</span>
                <select
                  value={industryId}
                  onChange={(e) => setIndustryId(e.target.value)}
                  className="w-full px-3 py-2 text-xs font-semibold text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
                >
                  {INDUSTRY_BENCHMARKS.map((ind) => (
                    <option key={ind.id} value={ind.id}>
                      {ind.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1">
                <span className="block text-[11px] font-medium text-slate-600">Organization Size</span>
                <select
                  value={sizeTier}
                  onChange={(e) => setSizeTier(e.target.value as CompanySizeTier)}
                  className="w-full px-3 py-2 text-xs font-semibold text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
                >
                  {SIZE_TIERS.map((tier) => (
                    <option key={tier} value={tier}>
                      {tier}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <label className="block space-y-1">
              <span className="block text-[11px] font-medium text-slate-600">Your Attrition Rate (%)</span>
              <input
                type="number"
                step={0.5}
                min={0}
                max={100}
                value={yourAttrition}
                onChange={(e) => setYourAttrition(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 text-xs font-semibold tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
              />
            </label>

            <label className="block space-y-1">
              <span className="block text-[11px] font-medium text-slate-600">Your Time-to-Hire (Days)</span>
              <input
                type="number"
                min={1}
                value={yourTimeToHire}
                onChange={(e) => setYourTimeToHire(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 text-xs font-semibold tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
              />
            </label>

            <label className="block space-y-1">
              <span className="block text-[11px] font-medium text-slate-600">Your Cost-per-Hire (USD)</span>
              <input
                type="number"
                step={100}
                min={0}
                value={yourCostPerHire}
                onChange={(e) => setYourCostPerHire(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 text-xs font-semibold tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
              />
            </label>

            <label className="block space-y-1">
              <span className="block text-[11px] font-medium text-slate-600">Offer Acceptance (%)</span>
              <input
                type="number"
                step={0.5}
                min={0}
                max={100}
                value={yourOfferAcceptance}
                onChange={(e) => setYourOfferAcceptance(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 text-xs font-semibold tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
              />
            </label>
          </div>

          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-600 space-y-1">
            <div className="font-semibold text-slate-900">Benchmark Source &amp; Context</div>
            <p>{selectedIndustry.sourceNote}</p>
            <p className="text-[11px] text-slate-500">
              Active Workspace Jurisdiction: {pack.name} (Employer Statutory Load +{pack.employerBurdenPct}%)
            </p>
          </div>
        </div>

        {/* Right: Visual Comparison Bars */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 px-1">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-950">
              <BarChart3 className="w-4 h-4 text-blue-900" aria-hidden="true" />
              <span>Visual Variance vs. {selectedIndustry.name} ({sizeTier})</span>
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-2 rounded-xs bg-blue-950 inline-block" aria-hidden="true" />
                <span>Your Company</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-2 rounded-xs bg-slate-400 inline-block" aria-hidden="true" />
                <span>Industry Median</span>
              </span>
            </div>
          </div>

          <div className="space-y-4">
            {rows.map((row) => {
              const yourPctWidth = Math.min(100, Math.max(3, (row.yourValue / row.maxScale) * 100));
              const indPctWidth = Math.min(100, Math.max(3, (row.industryMedian / row.maxScale) * 100));

              return (
                <div
                  key={row.key}
                  className="p-5 bg-white border border-slate-200 rounded-xl space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-slate-950">{row.label}</h3>
                    <span
                      className={`px-2.5 py-0.5 text-[11px] font-semibold border rounded-md ${row.statusClass}`}
                    >
                      {row.status}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="w-28 text-xs text-slate-600 shrink-0">Your Company</span>
                      <div className="flex-1 h-3 bg-slate-100 rounded-sm overflow-hidden">
                        <div
                          className="h-full bg-blue-950 rounded-sm transition-all duration-200"
                          style={{ width: `${yourPctWidth}%` }}
                        />
                      </div>
                      <span className="w-20 text-right text-xs font-bold text-slate-950 tabular-nums shrink-0">
                        {row.formattedYours}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="w-28 text-xs text-slate-500 shrink-0">Peer Median</span>
                      <div className="flex-1 h-3 bg-slate-100 rounded-sm overflow-hidden">
                        <div
                          className="h-full bg-slate-400 rounded-sm transition-all duration-200"
                          style={{ width: `${indPctWidth}%` }}
                        />
                      </div>
                      <span className="w-20 text-right text-xs font-semibold text-slate-600 tabular-nums shrink-0">
                        {row.formattedIndustry}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 pt-1 border-t border-slate-100">
                    {row.guidance}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
