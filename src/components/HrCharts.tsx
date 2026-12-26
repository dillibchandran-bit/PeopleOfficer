import React from 'react';

export interface WaterfallStep {
  label: string;
  value: number;
  kind: 'total' | 'positive' | 'negative';
  displayValue?: string;
}

/**
 * Reusable SVG Waterfall Chart for Headcount Bridges & Notice/Settlement Step-Downs.
 */
export const WaterfallChartSVG: React.FC<{
  title: string;
  steps: WaterfallStep[];
  unit?: string;
}> = ({ title, steps, unit = '' }) => {
  if (steps.length === 0) return null;

  // Compute cumulative floating ranges
  let running = 0;
  const computed = steps.map((step, idx) => {
    if (step.kind === 'total') {
      const start = 0;
      const end = step.value;
      if (idx === 0) running = step.value;
      return { ...step, start, end };
    }
    const start = running;
    const delta = step.kind === 'negative' ? -Math.abs(step.value) : Math.abs(step.value);
    const end = Math.max(0, running + delta);
    running = end;
    return { ...step, start, end };
  });

  const maxVal = Math.max(
    1,
    ...computed.map((c) => Math.max(c.start, c.end))
  ) * 1.18;

  const width = 560;
  const height = 210;
  const padLeft = 28;
  const padRight = 20;
  const padTop = 28;
  const padBottom = 42;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const slotW = plotW / computed.length;
  const barW = Math.min(58, slotW * 0.56);

  const yFor = (val: number) => padTop + plotH - (val / maxVal) * plotH;

  return (
    <div className="space-y-2">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label={title}
      >
        <title>{title}</title>
        {/* Subtle horizontal baseline gridlines */}
        {[0, 0.5, 1].map((frac) => {
          const y = padTop + plotH * (1 - frac);
          return (
            <line
              key={frac}
              x1={padLeft}
              y1={y}
              x2={width - padRight}
              y2={y}
              stroke="#E2E8F0"
              strokeWidth="1"
              strokeDasharray={frac === 0 ? undefined : '3 3'}
            />
          );
        })}

        {computed.map((item, idx) => {
          const xCenter = padLeft + idx * slotW + slotW / 2;
          const x = xCenter - barW / 2;
          const yTop = yFor(Math.max(item.start, item.end));
          const yBot = yFor(Math.min(item.start, item.end));
          const h = Math.max(4, yBot - yTop);

          const fill =
            item.kind === 'total'
              ? '#172554'
              : item.kind === 'positive'
              ? '#0F766E'
              : '#D97706';

          const prev = idx > 0 ? computed[idx - 1] : null;
          const prevXRight = idx > 0 ? padLeft + (idx - 1) * slotW + slotW / 2 + barW / 2 : 0;
          const connectorY = prev ? yFor(prev.end) : 0;

          const labelNum =
            item.displayValue ??
            `${item.kind === 'positive' ? '+' : item.kind === 'negative' ? '−' : ''}${item.value}${unit}`;

          return (
            <g key={`${item.label}-${idx}`}>
              {prev && (
                <line
                  x1={prevXRight}
                  y1={connectorY}
                  x2={x}
                  y2={connectorY}
                  stroke="#94A3B8"
                  strokeWidth="1"
                  strokeDasharray="2 2"
                />
              )}
              <rect
                x={x}
                y={yTop}
                width={barW}
                height={h}
                rx={4}
                fill={fill}
              />
              <text
                x={xCenter}
                y={yTop - 7}
                textAnchor="middle"
                className="fill-slate-900 text-[11px] font-bold tabular-nums"
              >
                {labelNum}
              </text>
              <text
                x={xCenter}
                y={height - 16}
                textAnchor="middle"
                className="fill-slate-600 text-[10px] font-medium"
              >
                {item.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export interface DonutSegment {
  label: string;
  value: number;
  color: string;
}

/**
 * Clean SVG Donut Proportion Chart with center KPI and accessible legend.
 */
export const DonutSplitChartSVG: React.FC<{
  title: string;
  centerLabel: string;
  centerSub: string;
  segments: DonutSegment[];
}> = ({ title, centerLabel, centerSub, segments }) => {
  const total = segments.reduce((s, item) => s + Math.max(0, item.value), 0);
  const radius = 44;
  const circumference = 2 * Math.PI * radius;

  let cumulativeOffset = 0;

  return (
    <div className="flex flex-col sm:flex-row items-center gap-5">
      <svg
        viewBox="0 0 120 120"
        className="w-28 h-28 shrink-0"
        role="img"
        aria-label={title}
      >
        <title>{title}</title>
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="#F1F5F9"
          strokeWidth="14"
        />
        {total > 0 &&
          segments.map((seg) => {
            const val = Math.max(0, seg.value);
            if (val === 0) return null;
            const dash = (val / total) * circumference;
            const offset = -cumulativeOffset;
            cumulativeOffset += dash;
            return (
              <circle
                key={seg.label}
                cx="60"
                cy="60"
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth="14"
                strokeDasharray={`${dash} ${circumference}`}
                strokeDashoffset={offset}
                transform="rotate(-90 60 60)"
              />
            );
          })}
        <text
          x="60"
          y="58"
          textAnchor="middle"
          className="fill-slate-950 text-[15px] font-bold tabular-nums"
        >
          {centerLabel}
        </text>
        <text
          x="60"
          y="72"
          textAnchor="middle"
          className="fill-slate-500 text-[9px] font-medium"
        >
          {centerSub}
        </text>
      </svg>

      <div className="flex-1 w-full space-y-2 text-xs">
        {segments.map((seg) => {
          const pct = total > 0 ? (seg.value / total) * 100 : 0;
          return (
            <div key={seg.label} className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="w-2.5 h-2.5 rounded-xs shrink-0 inline-block"
                  style={{ backgroundColor: seg.color }}
                  aria-hidden="true"
                />
                <span className="text-slate-700 truncate">{seg.label}</span>
              </div>
              <span className="font-semibold text-slate-950 tabular-nums shrink-0">
                {seg.value} ({pct.toFixed(0)}%)
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/**
 * Stacked Horizontal Cost Composition Bar (Base + Statutory Burden + Benefits).
 */
export const SegmentedCostBar: React.FC<{
  title: string;
  segments: { label: string; value: number; formattedValue: string; colorClass: string }[];
}> = ({ title, segments }) => {
  const total = Math.max(1, segments.reduce((s, item) => s + Math.max(0, item.value), 0));

  return (
    <div className="space-y-2.5" role="region" aria-label={title}>
      <div className="h-3.5 w-full rounded-md overflow-hidden bg-slate-100 flex">
        {segments.map((seg) => {
          const pct = (Math.max(0, seg.value) / total) * 100;
          if (pct <= 0) return null;
          return (
            <div
              key={seg.label}
              className={`${seg.colorClass} h-full transition-all duration-200`}
              style={{ width: `${pct}%` }}
              title={`${seg.label}: ${seg.formattedValue} (${pct.toFixed(1)}%)`}
            />
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-600">
        {segments.map((seg) => {
          const pct = (Math.max(0, seg.value) / total) * 100;
          return (
            <span key={seg.label} className="inline-flex items-center gap-1.5 tabular-nums">
              <span className={`w-2.5 h-2.5 rounded-xs inline-block ${seg.colorClass}`} aria-hidden="true" />
              <span>
                {seg.label}: <strong className="text-slate-900">{seg.formattedValue}</strong> ({pct.toFixed(1)}%)
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
};

/**
 * Tenure Payout Trajectory Line/Area Chart (Years 1 to 15) for Gratuity & Severance.
 */
export const TenureCurveChartSVG: React.FC<{
  title: string;
  points: { year: number; amount: number }[];
  currentYear: number;
  currentAmount: number;
  currencySymbol: string;
  milestoneYear?: number;
  milestoneLabel?: string;
}> = ({
  title,
  points,
  currentYear,
  currentAmount,
  currencySymbol,
  milestoneYear,
  milestoneLabel,
}) => {
  if (points.length === 0) return null;

  const width = 600;
  const height = 190;
  const padL = 56;
  const padR = 24;
  const padT = 22;
  const padB = 34;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const maxY = Math.max(1, ...points.map((p) => p.amount), currentAmount) * 1.15;
  const maxX = Math.max(...points.map((p) => p.year), 15);

  const xFor = (yr: number) => padL + ((yr - 1) / Math.max(maxX - 1, 1)) * plotW;
  const yFor = (amt: number) => padT + plotH - (amt / maxY) * plotH;

  const pathD = points
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${xFor(pt.year).toFixed(1)} ${yFor(pt.amount).toFixed(1)}`)
    .join(' ');

  const areaD = `${pathD} L ${xFor(points[points.length - 1].year).toFixed(1)} ${(padT + plotH).toFixed(1)} L ${xFor(points[0].year).toFixed(1)} ${(padT + plotH).toFixed(1)} Z`;

  const clampedCurrX = xFor(Math.min(Math.max(currentYear, 1), maxX));
  const currY = yFor(currentAmount);

  const compactFormat = (val: number) => {
    if (val >= 1000000) return `${currencySymbol}${(val / 1000000).toFixed(1)}M`;
    if (val >= 1000) return `${currencySymbol}${Math.round(val / 1000)}k`;
    return `${currencySymbol}${Math.round(val)}`;
  };

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" role="img" aria-label={title}>
      <title>{title}</title>
      <defs>
        <linearGradient id="poTenureGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#172554" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#172554" stopOpacity="0.01" />
        </linearGradient>
      </defs>

      {[0, 0.5, 1].map((frac) => {
        const y = padT + plotH * (1 - frac);
        const val = maxY * frac;
        return (
          <g key={frac}>
            <line
              x1={padL}
              y1={y}
              x2={width - padR}
              y2={y}
              stroke="#E2E8F0"
              strokeWidth="1"
              strokeDasharray={frac === 0 ? undefined : '3 3'}
            />
            <text
              x={padL - 8}
              y={y + 3}
              textAnchor="end"
              className="fill-slate-500 text-[10px] tabular-nums"
            >
              {compactFormat(val)}
            </text>
          </g>
        );
      })}

      {/* Statutory Milestone Line (e.g. 5-Year Cliff) */}
      {milestoneYear && milestoneYear <= maxX && (
        <g>
          <line
            x1={xFor(milestoneYear)}
            y1={padT}
            x2={xFor(milestoneYear)}
            y2={padT + plotH}
            stroke="#D97706"
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />
          {milestoneLabel && (
            <text
              x={xFor(milestoneYear) + 4}
              y={padT + 10}
              className="fill-amber-700 text-[9px] font-semibold"
            >
              {milestoneLabel}
            </text>
          )}
        </g>
      )}

      <path d={areaD} fill="url(#poTenureGrad)" />
      <path d={pathD} fill="none" stroke="#172554" strokeWidth="2.2" strokeLinejoin="round" />

      {/* Current Selected Tenure Marker */}
      <circle cx={clampedCurrX} cy={currY} r="5" fill="#0F766E" stroke="#FFFFFF" strokeWidth="2" />
      <text
        x={Math.min(clampedCurrX, width - 85)}
        y={Math.max(padT + 12, currY - 10)}
        className="fill-teal-800 text-[10px] font-bold tabular-nums"
      >
        Selected ({currentYear.toFixed(1)}y): {compactFormat(currentAmount)}
      </text>

      {/* X-axis Year Labels */}
      {[1, 3, 5, 8, 10, 12, 15].map((yr) => (
        <text
          key={yr}
          x={xFor(yr)}
          y={height - 10}
          textAnchor="middle"
          className="fill-slate-500 text-[10px] tabular-nums"
        >
          Yr {yr}
        </text>
      ))}
    </svg>
  );
};

/**
 * Horizontal Salary Band Bullet & Marker Track for Compa-Ratio & Pay Compression.
 */
export const SalaryBandBulletChartSVG: React.FC<{
  title: string;
  bandMin: number;
  bandMid: number;
  bandMax: number;
  currencySymbol: string;
  markers: { label: string; value: number; color: string }[];
}> = ({ title, bandMin, bandMid, bandMax, currencySymbol, markers }) => {
  const allVals = [bandMin, bandMax, ...markers.map((m) => m.value)];
  const domainMin = Math.min(...allVals) * 0.92;
  const domainMax = Math.max(...allVals) * 1.06;
  const span = Math.max(1, domainMax - domainMin);

  const width = 620;
  const height = 108;
  const padL = 24;
  const padR = 24;
  const plotW = width - padL - padR;

  const xFor = (val: number) => padL + ((val - domainMin) / span) * plotW;

  const xMin = xFor(bandMin);
  const xMid = xFor(bandMid);
  const xMax = xFor(bandMax);

  const compactMoney = (n: number) =>
    n >= 1000 ? `${currencySymbol}${Math.round(n / 1000)}k` : `${currencySymbol}${Math.round(n)}`;

  return (
    <div className="space-y-2">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" role="img" aria-label={title}>
        <title>{title}</title>

        {/* Full domain baseline */}
        <rect x={padL} y={44} width={plotW} height={14} rx={7} fill="#F1F5F9" />

        {/* Approved Salary Band Zone (Min to Max) */}
        <rect
          x={xMin}
          y={44}
          width={Math.max(8, xMax - xMin)}
          height={14}
          rx={7}
          fill="#DBEAFE"
          stroke="#93C5FD"
          strokeWidth="1"
        />

        {/* Midpoint Target Line (100% Compa-Ratio) */}
        <line x1={xMid} y1={36} x2={xMid} y2={66} stroke="#172554" strokeWidth="2" />
        <text x={xMid} y={79} textAnchor="middle" className="fill-slate-700 text-[10px] font-semibold tabular-nums">
          Mid {compactMoney(bandMid)}
        </text>
        <text x={xMin} y={79} textAnchor="middle" className="fill-slate-500 text-[10px] tabular-nums">
          Min {compactMoney(bandMin)}
        </text>
        <text x={xMax} y={79} textAnchor="middle" className="fill-slate-500 text-[10px] tabular-nums">
          Max {compactMoney(bandMax)}
        </text>

        {/* Plotted Salary Markers */}
        {markers.map((m, idx) => {
          const cx = xFor(m.value);
          const staggerY = idx % 2 === 0 ? 22 : 11;
          return (
            <g key={m.label}>
              <line x1={cx} y1={staggerY + 4} x2={cx} y2={51} stroke={m.color} strokeWidth="1.5" />
              <circle cx={cx} cy={51} r="5.5" fill={m.color} stroke="#FFFFFF" strokeWidth="1.5" />
              <text
                x={cx}
                y={staggerY}
                textAnchor="middle"
                fill={m.color}
                className="text-[10px] font-bold tabular-nums"
              >
                {m.label}: {compactMoney(m.value)}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/**
 * Dynamic Organizational Span-of-Control Tree Diagram from MIS Roster Managers.
 */
export const OrgTreeDiagramSVG: React.FC<{
  title: string;
  nodes: { managerId: string; department: string; directReports: number }[];
  totalActiveFte: number;
}> = ({ title, nodes, totalActiveFte }) => {
  const visibleNodes = nodes.slice(0, 6);
  if (visibleNodes.length === 0) return null;

  const width = 620;
  const height = 185;
  const rootX = width / 2;
  const rootY = 30;
  const childY = 128;
  const slotW = (width - 40) / visibleNodes.length;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" role="img" aria-label={title}>
      <title>{title}</title>

      {/* Connector lines */}
      {visibleNodes.map((n, idx) => {
        const cx = 20 + idx * slotW + slotW / 2;
        return (
          <path
            key={n.managerId}
            d={`M ${rootX} ${rootY + 18} C ${rootX} 75, ${cx} 75, ${cx} ${childY - 22}`}
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="1.5"
          />
        );
      })}

      {/* Executive / Org Root Node */}
      <rect x={rootX - 88} y={rootY - 16} width={176} height={36} rx={8} fill="#172554" />
      <text x={rootX} y={rootY} textAnchor="middle" className="fill-white text-[11px] font-semibold">
        Executive / Leadership
      </text>
      <text x={rootX} y={rootY + 13} textAnchor="middle" className="fill-blue-200 text-[9px] tabular-nums">
        {totalActiveFte} Total Active FTE
      </text>

      {/* Manager Nodes */}
      {visibleNodes.map((n, idx) => {
        const cx = 20 + idx * slotW + slotW / 2;
        const boxW = Math.min(92, slotW - 10);
        return (
          <g key={n.managerId}>
            <rect
              x={cx - boxW / 2}
              y={childY - 22}
              width={boxW}
              height={54}
              rx={7}
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="1.2"
            />
            <text x={cx} y={childY - 6} textAnchor="middle" className="fill-slate-950 text-[10px] font-bold">
              {n.managerId}
            </text>
            <text x={cx} y={childY + 7} textAnchor="middle" className="fill-slate-500 text-[9px]">
              {n.department.slice(0, 12)}
            </text>
            <text x={cx} y={childY + 21} textAnchor="middle" className="fill-teal-700 text-[10px] font-semibold tabular-nums">
              {n.directReports} Reports
            </text>
          </g>
        );
      })}
    </svg>
  );
};

/**
 * 4-Stage Monthly HR-to-Finance Close Process Flowchart Diagram.
 */
export const MisCadenceFlowSVG: React.FC = () => {
  const steps = [
    { day: 'T+0 Cutoff', title: 'HRIS Roster Freeze', note: 'Verify joiners, exits & transfers' },
    { day: 'T+2 Privacy', title: 'PII De-Identification', note: 'Strip names & SSNs (CCPA/CPRA)' },
    { day: 'T+3 HR Close', title: 'Attrition & Burden Calc', note: 'Compute regrettable % & accruals' },
    { day: 'T+5 CFO Pack', title: 'Finance Sign-Off', note: 'Tie General Ledger & Board MIS' },
  ];

  const width = 720;
  const height = 104;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-auto"
      role="img"
      aria-label="4-Stage Monthly HR-to-Finance MIS Close Workflow"
    >
      <title>4-Stage Monthly HR-to-Finance MIS Close Workflow</title>
      {steps.map((s, idx) => {
        const x = 10 + idx * 178;
        return (
          <g key={s.day}>
            <rect
              x={x}
              y={14}
              width={156}
              height={76}
              rx={8}
              fill="#FFFFFF"
              stroke={idx === 3 ? '#172554' : '#CBD5E1'}
              strokeWidth={idx === 3 ? '1.6' : '1.2'}
            />
            <text x={x + 12} y={33} className="fill-blue-900 text-[10px] font-bold font-mono">
              {s.day}
            </text>
            <text x={x + 12} y={51} className="fill-slate-950 text-[11px] font-bold">
              {s.title}
            </text>
            <text x={x + 12} y={68} className="fill-slate-600 text-[9.5px]">
              {s.note}
            </text>
            {idx < steps.length - 1 && (
              <path
                d={`M ${x + 160} 52 L ${x + 174} 52 M ${x + 170} 48 L ${x + 174} 52 L ${x + 170} 56`}
                fill="none"
                stroke="#64748B"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
          </g>
        );
      })}
    </svg>
  );
};

/**
 * Side-by-Side Country Loaded Cost Comparison Chart (Base Gross USD + Statutory Burden USD).
 */
export const GroupedCountryCostChartSVG: React.FC<{
  title: string;
  items: { label: string; baseUsd: number; burdenUsd: number; burdenPct: number }[];
}> = ({ title, items }) => {
  if (items.length === 0) return null;
  const maxTotal = Math.max(1, ...items.map((i) => i.baseUsd + i.burdenUsd));

  const formatCompactUsd = (n: number) =>
    n >= 1000 ? `$${(n / 1000).toFixed(1)}k` : `$${Math.round(n)}`;

  return (
    <div className="space-y-4" role="region" aria-label={title}>
      <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-600">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-xs bg-blue-950 inline-block" aria-hidden="true" />
          <span>Gross Base (USD)</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-xs bg-amber-600 inline-block" aria-hidden="true" />
          <span>Employer Statutory Load</span>
        </span>
      </div>

      <div className="space-y-3.5">
        {items.map((item, idx) => {
          const total = item.baseUsd + item.burdenUsd;
          const basePct = (item.baseUsd / maxTotal) * 100;
          const burdenWidthPct = (item.burdenUsd / maxTotal) * 100;
          return (
            <div key={`${item.label}-${idx}`} className="space-y-1.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-slate-900">{item.label}</span>
                <span className="font-semibold text-slate-950 tabular-nums">
                  {formatCompactUsd(total)}/yr{' '}
                  <span className="text-amber-700 font-medium">(+{item.burdenPct}%)</span>
                </span>
              </div>
              <div className="h-4 w-full bg-slate-100 rounded-md overflow-hidden flex">
                <div
                  className="bg-blue-950 h-full transition-all duration-200"
                  style={{ width: `${basePct}%` }}
                  title={`Base Gross: ${formatCompactUsd(item.baseUsd)}`}
                />
                <div
                  className="bg-amber-600 h-full transition-all duration-200"
                  style={{ width: `${burdenWidthPct}%` }}
                  title={`Employer Statutory Load: ${formatCompactUsd(item.burdenUsd)}`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/**
 * Side-by-Side Country Leave, Public Holidays & Default Notice Comparison Bars.
 */
export const LeaveAndNoticeComparisonSVG: React.FC<{
  title: string;
  items: { label: string; paidLeaveDays: number; holidaysCount: number; noticeDays: number }[];
}> = ({ title, items }) => {
  if (items.length === 0) return null;
  const maxDays = Math.max(
    1,
    ...items.map((i) => Math.max(i.paidLeaveDays + i.holidaysCount, i.noticeDays))
  );

  return (
    <div className="space-y-4" role="region" aria-label={title}>
      <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-600">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-xs bg-teal-700 inline-block" aria-hidden="true" />
          <span>Paid Annual Leave</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-xs bg-slate-400 inline-block" aria-hidden="true" />
          <span>Public Holidays</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-xs bg-blue-950 inline-block" aria-hidden="true" />
          <span>Default Notice (Days)</span>
        </span>
      </div>

      <div className="space-y-3.5">
        {items.map((item, idx) => {
          const leavePct = (item.paidLeaveDays / maxDays) * 100;
          const holidayPct = (item.holidaysCount / maxDays) * 100;
          const noticePct = (item.noticeDays / maxDays) * 100;
          return (
            <div key={`${item.label}-${idx}`} className="space-y-1.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-slate-900">{item.label}</span>
                <span className="text-[11px] text-slate-600 tabular-nums">
                  {item.paidLeaveDays}d + {item.holidaysCount}h leave · {item.noticeDays}d notice
                </span>
              </div>
              <div className="space-y-1">
                <div className="h-2.5 w-full bg-slate-100 rounded-sm overflow-hidden flex">
                  <div
                    className="bg-teal-700 h-full transition-all duration-200"
                    style={{ width: `${leavePct}%` }}
                  />
                  <div
                    className="bg-slate-400 h-full transition-all duration-200"
                    style={{ width: `${holidayPct}%` }}
                  />
                </div>
                <div className="h-2.5 w-full bg-slate-100 rounded-sm overflow-hidden flex">
                  <div
                    className="bg-blue-950 h-full transition-all duration-200"
                    style={{ width: `${noticePct}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/**
 * Single-Country Employer Statutory Burden Component Chart for Country Playbooks.
 */
export const BurdenComponentsBarSVG: React.FC<{
  title: string;
  components: { name: string; ratePct: number; estCostFormatted: string }[];
  totalBurdenPct: number;
}> = ({ title, components, totalBurdenPct }) => {
  if (components.length === 0) return null;
  const maxRate = Math.max(1, ...components.map((c) => c.ratePct));

  return (
    <div className="p-5 bg-white border border-slate-200 rounded-xl space-y-3.5" role="region" aria-label={title}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-800">{title}</span>
        <span className="text-xs font-bold text-amber-700 tabular-nums">
          Total Load: +{totalBurdenPct}% above Gross Base
        </span>
      </div>

      <div className="space-y-2.5">
        {components.map((comp) => {
          const widthPct = Math.max(4, (comp.ratePct / maxRate) * 100);
          return (
            <div key={comp.name} className="space-y-1">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="text-slate-700 font-medium truncate">{comp.name}</span>
                <span className="font-semibold text-slate-950 tabular-nums shrink-0">
                  {comp.ratePct.toFixed(2)}% ({comp.estCostFormatted})
                </span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-950 rounded-full transition-all duration-200"
                  style={{ width: `${widthPct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/**
 * Neutral ER Investigation & PIP Escalation Governance Flowchart SVG.
 */
export const ErGovernanceFlowSVG: React.FC<{
  mode: 'er-investigation' | 'pip-workflow';
  countryLabel: string;
  noticeDays: number;
}> = ({ mode, countryLabel, noticeDays }) => {
  const isInvestigation = mode === 'er-investigation';
  const nodes = isInvestigation
    ? [
        { step: '01 · Intake', title: 'Fact & Log Capture', sub: 'Freeze records & dates', gate: false, final: false },
        { step: '02 · Parity', title: 'Dual-Account Review', sub: 'Account A = Account B', gate: false, final: false },
        { step: '03 · Counsel Gate', title: 'Protected Risk Check', sub: 'Bias / Retaliation / Law', gate: true, final: false },
        { step: '04 · Sign-Off', title: 'Human Decision Only', sub: 'Authorized HR/Legal', gate: false, final: true },
      ]
    : [
        { step: '01 · Baseline', title: 'Objective Gap Facts', sub: 'SLA & measurable dates', gate: false, final: false },
        { step: '02 · Coaching', title: '30-Day Support Plan', sub: 'Weekly review check-ins', gate: false, final: false },
        { step: '03 · Law Check', title: `${countryLabel} Safeguard`, sub: 'Check FMLA/ADA/Title VII', gate: true, final: false },
        { step: '04 · Outcome', title: 'Close or Exit Action', sub: `${noticeDays}d courtesy notice`, gate: false, final: true },
      ];

  const width = 720;
  const height = 148;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-auto"
      role="img"
      aria-label={isInvestigation ? 'Neutral ER Investigation Governance Decision Flow' : 'Structured PIP & Compliance Decision Flow'}
    >
      <title>
        {isInvestigation
          ? 'Neutral ER Investigation Governance Decision Flow'
          : 'Structured PIP & Compliance Decision Flow'}
      </title>

      {/* Counsel Escalation Callout above Node 3 */}
      <line x1={444} y1={42} x2={444} y2={24} stroke="#D97706" strokeWidth="1.4" strokeDasharray="3 2" />
      <rect x={356} y={4} width={176} height={22} rx={6} fill="#FFFBEB" stroke="#D97706" strokeWidth="1" />
      <text x={444} y={18} textAnchor="middle" className="fill-amber-900 text-[9px] font-bold">
        If Yes → Escalate to Employment Counsel
      </text>

      {nodes.map((n, idx) => {
        const x = 10 + idx * 178;
        const stroke = n.gate ? '#D97706' : n.final ? '#172554' : '#CBD5E1';
        const fill = n.final ? '#F8FAFC' : '#FFFFFF';
        return (
          <g key={n.step}>
            <rect
              x={x}
              y={42}
              width={156}
              height={84}
              rx={8}
              fill={fill}
              stroke={stroke}
              strokeWidth={n.gate || n.final ? '1.6' : '1.2'}
            />
            <text
              x={x + 12}
              y={62}
              className={`text-[9.5px] font-bold font-mono ${n.gate ? 'fill-amber-700' : 'fill-blue-900'}`}
            >
              {n.step}
            </text>
            <text x={x + 12} y={82} className="fill-slate-950 text-[11px] font-bold">
              {n.title}
            </text>
            <text x={x + 12} y={100} className="fill-slate-600 text-[9.5px]">
              {n.sub}
            </text>
            {idx < nodes.length - 1 && (
              <path
                d={`M ${x + 160} 84 L ${x + 174} 84 M ${x + 170} 80 L ${x + 174} 84 L ${x + 170} 88`}
                fill="none"
                stroke="#64748B"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
          </g>
        );
      })}
    </svg>
  );
};

/**
 * Multi-Stage Talent Acquisition Recruiting Funnel Yield SVG Chart.
 */
export const RecruitingFunnelChartSVG: React.FC<{
  title: string;
  stages: { label: string; count: number; colorClass: string }[];
}> = ({ title, stages }) => {
  if (stages.length === 0) return null;
  const topCount = Math.max(1, stages[0].count);

  return (
    <div className="space-y-3" role="region" aria-label={title}>
      {stages.map((stage, idx) => {
        const pctOfTop = Math.min(100, Math.max(3, (stage.count / topCount) * 100));
        const prevCount = idx > 0 ? stages[idx - 1].count : stage.count;
        const stepPassPct = prevCount > 0 ? (stage.count / prevCount) * 100 : 0;

        return (
          <div key={stage.label} className="space-y-1">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-slate-800">{stage.label}</span>
              <span className="tabular-nums text-slate-600">
                <strong className="text-slate-950">{stage.count.toLocaleString('en-US')}</strong>{' '}
                {idx === 0 ? '(100% baseline)' : `(${stepPassPct.toFixed(1)}% stage pass · ${((stage.count / topCount) * 100).toFixed(1)}% of total)`}
              </span>
            </div>
            <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-200 ${stage.colorClass}`}
                style={{ width: `${pctOfTop}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
