import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Check,
  Copy,
  Download,
  ExternalLink,
  Info,
} from 'lucide-react';
import { HrPulseSnapshot, PulseMetricRow, PulseSalaryRow } from '../../types/pulse';

interface HrPulseViewProps {
  pulse: HrPulseSnapshot | null;
  loading: boolean;
  onNavigateJobs: () => void;
  onNavigateEditorial: () => void;
}

type TechTab = 'all' | 'hrisPayroll' | 'atsRecruiting' | 'analyticsPerformance';
type SalaryTab = 'experience' | 'function';

function formatUsd(val: number | null | undefined): string {
  if (val === null || val === undefined || !Number.isFinite(val)) return '—';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(val);
}

function formatUsdShort(val: number): string {
  if (val >= 1000) return `$${Math.round(val / 1000)}k`;
  return `$${val}`;
}

function formatDelta(row: PulseMetricRow): string | null {
  if (row.deltaCount === null || row.deltaCount === undefined) return null;
  if (row.deltaCount === 0) return '0 wk/wk';
  return row.deltaCount > 0 ? `+${row.deltaCount} wk/wk` : `${row.deltaCount} wk/wk`;
}

function escapeCsvCell(v: string | number | null | undefined): string {
  const s = String(v ?? '');
  if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

const MetricBarList: React.FC<{
  rows: PulseMetricRow[];
  barColorClass?: string;
  showGroup?: boolean;
  maxVisible?: number;
}> = ({ rows, barColorClass = 'bg-blue-950', showGroup = false, maxVisible = 14 }) => {
  const visible = rows.slice(0, maxVisible);
  const maxCount = Math.max(...visible.map((r) => r.count), 1);

  if (!visible.length) {
    return <p className="text-sm text-slate-500">No verified mentions in the current snapshot.</p>;
  }

  return (
    <ul className="space-y-3">
      {visible.map((row) => {
        const widthPct = Math.max(2, Math.round((row.count / maxCount) * 100));
        const delta = formatDelta(row);
        return (
          <li key={row.label} className="space-y-1">
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <div className="min-w-0 flex items-baseline gap-2">
                <span className="font-medium text-slate-900 truncate">{row.label}</span>
                {showGroup && row.group && (
                  <span className="text-[11px] text-slate-400 whitespace-nowrap hidden sm:inline">
                    {row.group}
                  </span>
                )}
              </div>
              <div className="shrink-0 flex items-baseline gap-2.5 font-mono text-xs tabular-nums">
                {delta && (
                  <span
                    className={
                      row.deltaCount && row.deltaCount > 0
                        ? 'text-emerald-700'
                        : row.deltaCount && row.deltaCount < 0
                        ? 'text-rose-700'
                        : 'text-slate-400'
                    }
                  >
                    {delta}
                  </span>
                )}
                <span className="text-slate-900 font-semibold">{row.count}</span>
                <span className="text-slate-500 w-11 text-right">{row.sharePct.toFixed(1)}%</span>
              </div>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-sm overflow-hidden">
              <div
                className={`h-full ${barColorClass} rounded-sm transition-all duration-300`}
                style={{ width: `${widthPct}%` }}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
};

const SalaryRangeChart: React.FC<{ rows: PulseSalaryRow[] }> = ({ rows }) => {
  const globalMin = Math.min(...rows.map((r) => r.min), 50000);
  const globalMax = Math.max(...rows.map((r) => r.max), 250000);
  const scaleMin = Math.floor(globalMin / 25000) * 25000;
  const scaleMax = Math.ceil(globalMax / 25000) * 25000;
  const span = Math.max(scaleMax - scaleMin, 1);

  const ticks = [
    scaleMin,
    Math.round(scaleMin + span * 0.25),
    Math.round(scaleMin + span * 0.5),
    Math.round(scaleMin + span * 0.75),
    scaleMax,
  ];

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto">
        <div className="min-w-[540px] space-y-3.5">
          {rows.map((row) => {
            const leftPct = ((row.min - scaleMin) / span) * 100;
            const widthPct = Math.max(1.5, ((row.max - row.min) / span) * 100);
            const medPct = ((row.median - scaleMin) / span) * 100;
            return (
              <div
                key={row.label}
                className="grid grid-cols-[190px_1fr_115px] items-center gap-4 text-xs"
              >
                <div className="min-w-0">
                  <div className="font-medium text-slate-900 truncate" title={row.label}>
                    {row.label}
                  </div>
                  <div className="text-[11px] text-slate-500 font-mono tabular-nums">
                    n = {row.sampleSize} {row.sampleSize < 5 ? '(small sample)' : 'roles'}
                  </div>
                </div>
                <div className="relative h-6 flex items-center">
                  <div className="absolute inset-x-0 h-px bg-slate-200" />
                  <div
                    className="absolute h-2.5 bg-blue-950/15 border border-blue-950/35 rounded-sm"
                    style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                    title={`${formatUsd(row.min)} – ${formatUsd(row.max)}`}
                  />
                  <div
                    className="absolute w-3 h-3 -ml-1.5 rounded-full bg-blue-950 ring-2 ring-white"
                    style={{ left: `${medPct}%` }}
                    title={`Median midpoint: ${formatUsd(row.median)}`}
                  />
                </div>
                <div className="text-right font-mono tabular-nums">
                  <div className="font-semibold text-slate-950">{formatUsd(row.median)}</div>
                  <div className="text-[10px] text-slate-500">
                    {formatUsdShort(row.min)}–{formatUsdShort(row.max)}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Shared Axis */}
          <div className="grid grid-cols-[190px_1fr_115px] gap-4 pt-2 border-t border-slate-100">
            <div className="text-[11px] text-slate-400">Posted annual midpoint</div>
            <div className="flex items-center justify-between text-[10px] font-mono tabular-nums text-slate-400">
              {ticks.map((t) => (
                <span key={t}>{formatUsdShort(t)}</span>
              ))}
            </div>
            <div className="text-right text-[11px] text-slate-400">Median / range</div>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-5 text-[11px] text-slate-500 pt-1">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-950 inline-block" />
          Median posted base midpoint
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-5 h-2 bg-blue-950/15 border border-blue-950/35 rounded-sm inline-block" />
          Observed min-to-max midpoint spread
        </span>
      </div>
    </div>
  );
};

export const HrPulseView: React.FC<HrPulseViewProps> = ({
  pulse,
  loading,
  onNavigateJobs,
  onNavigateEditorial,
}) => {
  const [techTab, setTechTab] = useState<TechTab>('all');
  const [salaryTab, setSalaryTab] = useState<SalaryTab>('experience');
  const [copiedCitation, setCopiedCitation] = useState(false);

  const activeTechRows = useMemo(() => {
    if (!pulse) return [];
    return pulse.techStack[techTab] || [];
  }, [pulse, techTab]);

  const activeSalaryRows = useMemo(() => {
    if (!pulse) return [];
    return salaryTab === 'experience'
      ? pulse.salariesByExperience
      : pulse.salariesByFunction;
  }, [pulse, salaryTab]);

  const handleCopyCitation = async () => {
    if (!pulse) return;
    const topTool = pulse.techStack.hrisPayroll[0];
    const topAts = pulse.techStack.atsRecruiting[0];
    const citation = `Source: PeopleOfficer US HR Tech & Hiring Pulse (${pulse.weekLabel}, ${pulse.weekKey}). Based on ${pulse.headline.totalActive} active US HR postings across ${pulse.headline.uniqueCompanies} employers (${pulse.headline.disclosedPayCount} disclosed pay; median annual posted base ${formatUsd(pulse.headline.medianAnnualSalary)}). Top mentions: ${topTool ? `${topTool.label} (${topTool.sharePct}%)` : '—'}, ${topAts ? `${topAts.label} (${topAts.sharePct}%)` : '—'}. ${window.location.origin}/pulse`;
    try {
      await navigator.clipboard.writeText(citation);
      setCopiedCitation(true);
      setTimeout(() => setCopiedCitation(false), 2200);
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  };

  const handleDownloadCsv = () => {
    if (!pulse) return;
    const lines: string[] = [
      ['Section', 'Label', 'Group', 'Count', 'SharePct', 'MedianUSD', 'MinUSD', 'MaxUSD', 'WeekKey']
        .map(escapeCsvCell)
        .join(','),
    ];
    for (const t of pulse.techStack.all) {
      lines.push(
        ['Tech Stack', t.label, t.group || '', t.count, t.sharePct, '', '', '', pulse.weekKey]
          .map(escapeCsvCell)
          .join(',')
      );
    }
    for (const c of pulse.certifications) {
      lines.push(
        ['Certifications', c.label, '', c.count, c.sharePct, '', '', '', pulse.weekKey]
          .map(escapeCsvCell)
          .join(',')
      );
    }
    for (const f of pulse.functions) {
      lines.push(
        ['HR Function', f.label, '', f.count, f.sharePct, '', '', '', pulse.weekKey]
          .map(escapeCsvCell)
          .join(',')
      );
    }
    for (const s of pulse.salariesByExperience) {
      lines.push(
        ['Salary by Seniority', s.label, '', s.sampleSize, '', s.median, s.min, s.max, pulse.weekKey]
          .map(escapeCsvCell)
          .join(',')
      );
    }
    for (const s of pulse.salariesByFunction) {
      lines.push(
        ['Salary by Function', s.label, '', s.sampleSize, '', s.median, s.min, s.max, pulse.weekKey]
          .map(escapeCsvCell)
          .join(',')
      );
    }
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `peopleofficer-us-hr-pulse-${pulse.weekKey}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-14">
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-sm text-slate-600">
          Loading latest US HR Tech &amp; Hiring Pulse snapshot…
        </div>
      </div>
    );
  }

  if (!pulse) {
    return (
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-14">
        <div className="bg-white border border-slate-200 rounded-xl p-10 space-y-3">
          <h1 className="font-display text-2xl font-semibold text-slate-950">
            US HR Tech &amp; Hiring Pulse
          </h1>
          <p className="text-sm text-slate-600">
            Market pulse data is currently unavailable. Browse active US HR openings in the job directory while the next snapshot refreshes.
          </p>
          <button
            type="button"
            onClick={onNavigateJobs}
            className="px-4 py-2 text-xs font-semibold text-white bg-blue-950 hover:bg-blue-900 rounded-lg cursor-pointer"
          >
            Open US HR Jobs
          </button>
        </div>
      </div>
    );
  }

  const syncDateLabel = new Date(pulse.sourceLastSyncedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-10 space-y-10">
      {/* Masthead */}
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-slate-200 pb-8">
        <div className="max-w-3xl space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium">
            <BarChart3 className="w-3.5 h-3.5 text-blue-900" aria-hidden="true" />
            <span>Weekly Market Intelligence</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{pulse.weekLabel} ({pulse.weekKey})</span>
            <span aria-hidden="true">·</span>
            <span>Synced {syncDateLabel}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-slate-950 leading-[1.1] text-balance">
            US HR Tech &amp; Hiring Pulse
          </h1>
          <p className="text-[15px] text-slate-600 leading-relaxed max-w-2xl">
            Live demand signals extracted from verified public employer ATS postings across the United States—tracking which HRIS/ATS stacks, analytics tools, certifications, work modes, and disclosed pay bands employers actually request right now.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleCopyCitation}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
          >
            {copiedCitation ? (
              <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{copiedCitation ? 'Citation Copied' : 'Copy Citation'}</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadCsv}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-950 hover:bg-blue-900 rounded-lg transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Download CSV</span>
          </button>
        </div>
      </header>

      {/* Headline KPI Strip — Clean Hairline Grid */}
      <section aria-label="Snapshot summary metrics" className="grid grid-cols-2 lg:grid-cols-4 border border-slate-200 rounded-xl bg-white divide-y lg:divide-y-0 lg:divide-x divide-slate-200 overflow-hidden">
        <div className="p-5 sm:p-6 space-y-1.5 border-r border-slate-200 lg:border-r-0">
          <div className="text-xs font-medium text-slate-500">Active US HR Roles</div>
          <div className="font-display text-3xl font-semibold text-slate-950 tabular-nums">
            {pulse.headline.totalActive}
          </div>
          <div className="text-xs text-slate-500">
            Across {pulse.headline.uniqueCompanies} verified employers
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-1.5">
          <div className="text-xs font-medium text-slate-500">Disclosed Pay Share</div>
          <div className="font-display text-3xl font-semibold text-slate-950 tabular-nums">
            {pulse.headline.disclosedPayPct.toFixed(1)}%
          </div>
          <div className="text-xs text-slate-500">
            {pulse.headline.disclosedPayCount} roles publish USD pay
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-1.5 border-r border-slate-200 lg:border-r-0">
          <div className="text-xs font-medium text-slate-500">Median Posted Base</div>
          <div className="font-display text-3xl font-semibold text-slate-950 tabular-nums">
            {formatUsd(pulse.headline.medianAnnualSalary)}
          </div>
          <div className="text-xs text-slate-500">
            Annual midpoint · n = {pulse.headline.annualSalarySampleSize}
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-1.5">
          <div className="text-xs font-medium text-slate-500">Remote &amp; Hybrid Share</div>
          <div className="font-display text-3xl font-semibold text-slate-950 tabular-nums">
            {(pulse.headline.remotePct + pulse.headline.hybridPct).toFixed(1)}%
          </div>
          <div className="text-xs text-slate-500">
            {pulse.headline.remotePct.toFixed(1)}% remote · {pulse.headline.hybridPct.toFixed(1)}% hybrid
          </div>
        </div>
      </section>

      {/* Baseline / Tracking Note */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-600">
        <div className="flex items-start gap-2">
          <Info className="w-4 h-4 text-blue-900 shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            {pulse.hasWeekOverWeek
              ? `Showing week-over-week shifts compared with ${pulse.previousWeekKey}. Every snapshot updates automatically after the employer ATS sync runs.`
              : `Baseline week recorded (${pulse.weekKey}). Week-over-week delta indicators appear automatically once a second weekly sync completes—no historical figures are estimated or backfilled.`}
          </span>
        </div>
        <button
          type="button"
          onClick={onNavigateJobs}
          className="inline-flex items-center gap-1 font-semibold text-blue-950 hover:underline whitespace-nowrap cursor-pointer"
        >
          <span>Browse live postings</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Primary Section 1: HR Tech Stack Demand + Work Mode/Geography */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div className="space-y-1">
              <h2 className="font-display text-xl font-semibold text-slate-950">
                HR Tech &amp; Analytics Stack Demand
              </h2>
              <p className="text-xs text-slate-500">
                Mentions inside employer job descriptions (self-mentions excluded).
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'hrisPayroll', label: 'HRIS' },
                  { id: 'atsRecruiting', label: 'ATS' },
                  { id: 'analyticsPerformance', label: 'Analytics' },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTechTab(t.id)}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    techTab === t.id
                      ? 'bg-white text-slate-950 shadow-sm'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <MetricBarList
            rows={activeTechRows}
            barColorClass="bg-blue-950"
            showGroup={techTab === 'all'}
            maxVisible={12}
          />
        </section>

        <div className="lg:col-span-5 space-y-6">
          {/* Work Mode Split */}
          <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="space-y-1">
              <h2 className="font-display text-xl font-semibold text-slate-950">
                Work Mode Distribution
              </h2>
              <p className="text-xs text-slate-500">
                Share of active US HR openings by stated workplace model.
              </p>
            </div>
            <div
              className="h-4 w-full rounded-sm overflow-hidden flex bg-slate-100"
              role="img"
              aria-label={`Work modes: ${pulse.headline.onsitePct}% On-site, ${pulse.headline.remotePct}% Remote, ${pulse.headline.hybridPct}% Hybrid`}
            >
              <div
                className="bg-slate-900 h-full"
                style={{ width: `${pulse.headline.onsitePct}%` }}
                title={`On-site: ${pulse.headline.onsitePct}%`}
              />
              <div
                className="bg-blue-700 h-full"
                style={{ width: `${pulse.headline.remotePct}%` }}
                title={`Remote: ${pulse.headline.remotePct}%`}
              />
              <div
                className="bg-sky-400 h-full"
                style={{ width: `${pulse.headline.hybridPct}%` }}
                title={`Hybrid: ${pulse.headline.hybridPct}%`}
              />
            </div>
            <div className="grid grid-cols-3 gap-3 pt-1">
              {pulse.workModes.map((wm) => {
                const dotColor =
                  wm.label === 'On-site'
                    ? 'bg-slate-900'
                    : wm.label === 'Remote'
                    ? 'bg-blue-700'
                    : 'bg-sky-400';
                return (
                  <div key={wm.label} className="space-y-0.5">
                    <div className="flex items-center gap-1.5 text-xs text-slate-600">
                      <span className={`w-2 h-2 rounded-full ${dotColor}`} />
                      <span>{wm.label}</span>
                    </div>
                    <div className="font-mono text-sm font-semibold text-slate-950 tabular-nums">
                      {wm.sharePct.toFixed(1)}%
                    </div>
                    <div className="text-[11px] text-slate-500 font-mono tabular-nums">
                      {wm.count} roles
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Top Hiring Locations */}
          <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="space-y-1">
              <h2 className="font-display text-xl font-semibold text-slate-950">
                Where Employers Are Hiring
              </h2>
              <p className="text-xs text-slate-500">
                Top physical US states and nationwide remote requisitions.
              </p>
            </div>
            <MetricBarList
              rows={pulse.topStates}
              barColorClass="bg-slate-700"
              maxVisible={8}
            />
          </section>
        </div>
      </div>

      {/* Primary Section 2: Disclosed Pay Ranges */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-semibold text-slate-950">
              Disclosed US HR Compensation Bands
            </h2>
            <p className="text-xs text-slate-500">
              Calculated strictly from employer-posted annual USD base ranges (n = {pulse.headline.annualSalarySampleSize}; groups with n &lt; 2 omitted).
            </p>
          </div>
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start">
            <button
              type="button"
              onClick={() => setSalaryTab('experience')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                salaryTab === 'experience'
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              By Seniority
            </button>
            <button
              type="button"
              onClick={() => setSalaryTab('function')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                salaryTab === 'function'
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              By HR Function
            </button>
          </div>
        </div>

        <SalaryRangeChart rows={activeSalaryRows} />
      </section>

      {/* Primary Section 3: HR Function Demand + Certs + Compliance Signals */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="space-y-1 border-b border-slate-100 pb-3">
            <h2 className="font-display text-lg font-semibold text-slate-950">
              Demand by HR Function
            </h2>
            <p className="text-xs text-slate-500">Title-refined distribution across active roles.</p>
          </div>
          <MetricBarList rows={pulse.functions} barColorClass="bg-blue-900" maxVisible={11} />
        </section>

        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="space-y-1 border-b border-slate-100 pb-3">
            <h2 className="font-display text-lg font-semibold text-slate-950">
              Credentials Mentioned
            </h2>
            <p className="text-xs text-slate-500">Explicit certification keywords in job text.</p>
          </div>
          <MetricBarList rows={pulse.certifications} barColorClass="bg-slate-800" maxVisible={8} />
          <p className="text-[11px] text-slate-500 pt-2 border-t border-slate-100 leading-relaxed">
            Certification asks remain selectively concentrated in generalist, compliance, payroll, and total rewards requisitions rather than technical recruiting roles.
          </p>
        </section>

        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="space-y-1 border-b border-slate-100 pb-3">
            <h2 className="font-display text-lg font-semibold text-slate-950">
              Compliance Topics Referenced
            </h2>
            <p className="text-xs text-slate-500">Statutory terms excluding generic EEO footers.</p>
          </div>
          <MetricBarList rows={pulse.complianceSignals} barColorClass="bg-sky-800" maxVisible={10} />
        </section>
      </div>

      {/* Employer Panel Snapshot */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-100 pb-3">
          <div className="space-y-1">
            <h2 className="font-display text-xl font-semibold text-slate-950">
              Most Active Employers in Current Panel
            </h2>
            <p className="text-xs text-slate-500">
              Per-company sync caps keep any single employer from skewing market percentages.
            </p>
          </div>
          <button
            type="button"
            onClick={onNavigateJobs}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-950 hover:underline cursor-pointer"
          >
            <span>View all {pulse.headline.uniqueCompanies} employers</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse min-w-[520px]">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                <th className="py-2.5 pr-4">Employer</th>
                <th className="py-2.5 px-4 text-right">Active Roles</th>
                <th className="py-2.5 px-4 text-right">Remote Roles</th>
                <th className="py-2.5 pl-4 text-right">Disclosed Pay</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {pulse.topEmployers.map((emp) => (
                <tr key={emp.company} className="hover:bg-slate-50/70">
                  <td className="py-2.5 pr-4">
                    <div className="flex items-center gap-2.5">
                      {emp.companyLogo ? (
                        <img
                          src={emp.companyLogo}
                          alt=""
                          width={18}
                          height={18}
                          loading="lazy"
                          className="w-[18px] h-[18px] rounded-sm object-contain bg-white border border-slate-200 shrink-0"
                        />
                      ) : (
                        <span className="w-[18px] h-[18px] rounded-sm bg-slate-100 inline-block shrink-0" />
                      )}
                      <span className="font-medium text-slate-900">{emp.company}</span>
                    </div>
                  </td>
                  <td className="py-2.5 px-4 text-right font-mono tabular-nums text-slate-900 font-semibold">
                    {emp.activeRoles}
                  </td>
                  <td className="py-2.5 px-4 text-right font-mono tabular-nums text-slate-600">
                    {emp.remoteRoles}
                  </td>
                  <td className="py-2.5 pl-4 text-right font-mono tabular-nums text-slate-600">
                    {emp.disclosedPayRoles}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Methodology & Limitations */}
      <section className="bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-xl font-semibold text-slate-950">
            Methodology &amp; Sample Limitations
          </h2>
          <button
            type="button"
            onClick={onNavigateEditorial}
            className="text-xs font-semibold text-blue-950 underline underline-offset-2 cursor-pointer"
          >
            Read Editorial Policy
          </button>
        </div>
        <p className="text-sm text-slate-700 leading-relaxed">{pulse.methodology.sampleDescription}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 text-xs text-slate-600 leading-relaxed">
          <div className="space-y-2">
            <h3 className="font-semibold text-slate-900">Data Hygiene Rules Applied</h3>
            <ul className="list-disc pl-4 space-y-1.5">
              {pulse.methodology.filtersApplied.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold text-slate-900">Important Limitations</h3>
            <ul className="list-disc pl-4 space-y-1.5">
              {pulse.methodology.limitations.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};
