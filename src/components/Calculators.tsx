import React, { useState, useEffect, useMemo } from 'react';
import { COUNTRY_PACKS } from '../data/countries';
import { CountryCode } from '../types/hr';
import { downloadCSV, formatMoney } from '../utils/export';
import { Copy, Check, Download, Upload, RotateCcw, ShieldCheck, Printer } from 'lucide-react';
import {
  DonutSplitChartSVG,
  RecruitingFunnelChartSVG,
  SalaryBandBulletChartSVG,
  SegmentedCostBar,
  TenureCurveChartSVG,
  WaterfallChartSVG,
} from './HrCharts';

interface CalculatorProps {
  toolId: string;
  country: CountryCode;
}

const SAMPLE_ROSTER_CSV = `Department,Gender,Salary,BandMidpoint,Status
Engineering,F,98000,100000,Active
Engineering,M,104000,100000,Active
Engineering,F,112000,115000,Active
Engineering,M,115000,115000,Exited
Engineering,F,92000,95000,Active
Engineering,M,96000,95000,Active
Product,F,108000,105000,Active
Product,M,106000,105000,Active
Product,F,89000,90000,Exited
Product,M,91000,90000,Active
People Ops,F,78000,76000,Active
People Ops,M,76000,76000,Active
People Ops,F,68000,70000,Active
People Ops,M,70000,70000,Active
Sales,F,84000,85000,Active
Sales,M,89000,85000,Active
Sales,F,76000,80000,Exited
Sales,M,82000,80000,Exited
Sales,F,93000,90000,Active
Sales,M,95000,90000,Active
Finance,F,94000,92000,Active
Finance,M,95000,92000,Active
Finance,F,81000,82000,Active
Finance,M,83000,82000,Active`;

function CopyResultButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
    >
      {copied ? <Check className="w-3.5 h-3.5 text-teal-700" /> : <Copy className="w-3.5 h-3.5" />}
      <span>{copied ? 'Copied' : 'Copy Summary'}</span>
    </button>
  );
}

export const HRCalculatorRunner: React.FC<CalculatorProps> = ({ toolId, country }) => {
  const pack = COUNTRY_PACKS[country];

  switch (toolId) {
    case 'attrition-turnover':
      return <AttritionCalculator pack={pack} />;
    case 'country-gratuity-severance':
      return <GratuitySeveranceCalculator pack={pack} />;
    case 'employer-burden-cost':
      return <EmployerBurdenCalculator pack={pack} />;
    case 'compa-ratio-merit':
      return <CompaRatioCalculator pack={pack} />;
    case 'cost-per-hire':
      return <CostPerHireCalculator pack={pack} />;
    case 'overtime-proration':
      return <OvertimeProrationCalculator pack={pack} />;
    case 'enps-bradford':
      return <EnpsBradfordCalculator />;
    case 'local-csv-audit':
      return <LocalCsvRosterAnalyzer pack={pack} />;
    case 'contractor-vs-fte':
      return <ContractorVsFteCalculator pack={pack} />;
    case 'pto-accrual-fte':
      return <PtoAccrualFteCalculator pack={pack} />;
    case 'pay-compression-bands':
      return <PayCompressionBandsCalculator pack={pack} />;
    case 'hr-roi-ratio':
      return <HrRoiRatioCalculator pack={pack} />;
    case 'notice-buyout':
      return <NoticeBuyoutCalculator pack={pack} />;
    case 'ta-funnel-qoh':
      return <TaFunnelQohCalculator />;
    case 'hcroi-absenteeism':
      return <HcroiAbsenteeismCalculator pack={pack} />;
    case 'full-final-settlement':
      return <FullFinalSettlementCalculator pack={pack} />;
    default:
      return null;
  }
};

/* 1. Attrition & Turnover Calculator */
function AttritionCalculator({ pack }: { pack: typeof COUNTRY_PACKS['US_FED'] }) {
  const [startHeadcount, setStartHeadcount] = useState(240);
  const [endHeadcount, setEndHeadcount] = useState(260);
  const [voluntaryExits, setVoluntaryExits] = useState(9);
  const [involuntaryExits, setInvoluntaryExits] = useState(2);
  const [monthsInPeriod, setMonthsInPeriod] = useState(3);
  const [avgAnnualSalary, setAvgAnnualSalary] = useState(pack.defaultAnnualSalary);
  const [replacementPct, setReplacementPct] = useState(50);

  useEffect(() => {
    setAvgAnnualSalary(pack.defaultAnnualSalary);
  }, [pack.code, pack.defaultAnnualSalary]);

  const avgHeadcount = Math.max((startHeadcount + endHeadcount) / 2, 1);
  const totalExits = voluntaryExits + involuntaryExits;
  const periodTurnover = (totalExits / avgHeadcount) * 100;
  const voluntaryTurnover = (voluntaryExits / avgHeadcount) * 100;
  const annualizedRate = periodTurnover * (12 / Math.max(monthsInPeriod, 1));
  const estTurnoverCost = totalExits * avgAnnualSalary * (replacementPct / 100);

  const summaryText = `PeopleOfficer Attrition Report (${pack.shortLabel}): Period Turnover ${periodTurnover.toFixed(2)}% | Annualized ${annualizedRate.toFixed(2)}% | Voluntary ${voluntaryTurnover.toFixed(2)}% | Est. Replacement Cost ${formatMoney(estTurnoverCost, pack.currencySymbol)}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <NumberField label="Starting Headcount" value={startHeadcount} onChange={setStartHeadcount} min={1} />
        <NumberField label="Ending Headcount" value={endHeadcount} onChange={setEndHeadcount} min={1} />
        <NumberField label="Period Length (Months)" value={monthsInPeriod} onChange={setMonthsInPeriod} min={1} max={12} />
        <NumberField label="Voluntary Separations" value={voluntaryExits} onChange={setVoluntaryExits} min={0} />
        <NumberField label="Involuntary Separations" value={involuntaryExits} onChange={setInvoluntaryExits} min={0} />
        <NumberField label={`Avg. Annual Salary (${pack.currencyCode})`} value={avgAnnualSalary} onChange={setAvgAnnualSalary} min={0} step={1000} />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-3 text-xs font-medium text-slate-600">
          <span>Replacement Cost Assumption:</span>
          <select
            value={replacementPct}
            onChange={(e) => setReplacementPct(Number(e.target.value))}
            className="px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-900"
          >
            <option value={30}>30% (Frontline / Entry)</option>
            <option value={50}>50% (Mid-Level Corporate)</option>
            <option value={100}>100% (Specialized Tech)</option>
            <option value={150}>150% (Senior / Leadership)</option>
          </select>
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 border-t border-slate-200">
        <StatResult label="Period Turnover Rate" value={`${periodTurnover.toFixed(2)}%`} sub={`${totalExits} exits / ${avgHeadcount.toFixed(0)} avg FTE`} highlight />
        <StatResult label="Annualized Turnover" value={`${annualizedRate.toFixed(2)}%`} sub={`Projected over 12 months`} />
        <StatResult label="Voluntary Attrition" value={`${voluntaryTurnover.toFixed(2)}%`} sub={`${voluntaryExits} resignations`} />
        <StatResult label="Est. Replacement Cost" value={formatMoney(estTurnoverCost, pack.currencySymbol)} sub={`${replacementPct}% of annual pay/exit`} />
      </div>

      <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
        <div className="text-xs font-semibold text-slate-800">Separation Mix Split</div>
        <SegmentedCostBar
          title="Voluntary vs Involuntary Separation Split"
          segments={[
            { label: 'Voluntary Separations', value: voluntaryExits, formattedValue: `${voluntaryExits} exits`, colorClass: 'bg-blue-950' },
            { label: 'Involuntary Separations', value: involuntaryExits, formattedValue: `${involuntaryExits} exits`, colorClass: 'bg-amber-600' },
          ]}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <CopyResultButton text={summaryText} />
        <button
          type="button"
          onClick={() =>
            downloadCSV(
              `peopleofficer-attrition-${pack.code.toLowerCase()}.csv`,
              ['Metric', 'Value', 'Country'],
              [
                ['Average Headcount', avgHeadcount.toFixed(1), pack.name],
                ['Total Separations', totalExits, pack.name],
                ['Period Turnover (%)', periodTurnover.toFixed(2), pack.name],
                ['Annualized Turnover (%)', annualizedRate.toFixed(2), pack.name],
                ['Voluntary Rate (%)', voluntaryTurnover.toFixed(2), pack.name],
                [`Estimated Replacement Cost (${pack.currencyCode})`, Math.round(estTurnoverCost), pack.name],
              ]
            )
          }
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-950 hover:bg-blue-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export CSV</span>
        </button>
      </div>
    </div>
  );
}

/* 2. US Severance & WARN Act Notice Pay Calculator */
function GratuitySeveranceCalculator({ pack }: { pack: typeof COUNTRY_PACKS['US_FED'] }) {
  const defaultAnnual = pack.defaultAnnualSalary;
  const [annualSalary, setAnnualSalary] = useState(defaultAnnual);
  const [years, setYears] = useState(6);
  const [extraMonths, setExtraMonths] = useState(6);
  const [weeksPerYear, setWeeksPerYear] = useState(pack.code === 'NJ' ? 1 : 2);
  const [includeWarnNotice, setIncludeWarnNotice] = useState(false);

  useEffect(() => {
    setAnnualSalary(pack.defaultAnnualSalary);
    if (pack.code === 'NJ') setWeeksPerYear(1);
  }, [pack.code, pack.defaultAnnualSalary]);

  const weeklyPay = annualSalary / 52;
  const totalYearsExact = years + extraMonths / 12;
  const warnDays = pack.code === 'NY' || pack.code === 'NJ' ? 90 : 60;
  const warnPay = includeWarnNotice ? (annualSalary / 365) * warnDays : 0;

  const isNjMandatory = pack.code === 'NJ';
  const severanceBase = isNjMandatory
    ? weeklyPay * Math.max(weeksPerYear, 1) * years
    : weeklyPay * weeksPerYear * totalYearsExact;
  const payout = severanceBase + warnPay;

  const ruleExplanation = isNjMandatory
    ? `NJ Mini-WARN (100+ FTE layoffs): Mandatory 1 week base pay per full year of service (${years} full yrs) plus 90-day advance notice (or pay-in-lieu).`
    : pack.code === 'NY'
    ? `New York Baseline: No general severance mandate. Typical US policy: ${weeksPerYear} wks/yr base pay. NY WARN requires 90-day notice for covered layoffs (50+ FTE).`
    : pack.code === 'CA' || pack.code === 'IL'
    ? `${pack.name} Baseline: No general severance mandate. Typical US policy: ${weeksPerYear} wks/yr base pay. State Mini-WARN requires 60-day notice (75+ FTE).`
    : `${pack.name} Baseline: No general severance mandate. Typical US policy: ${weeksPerYear} wks/yr base pay. Federal WARN requires 60-day notice (100+ FTE).`;

  const summaryText = `${pack.name} Severance & WARN Estimate: ${formatMoney(payout, '$')} (Severance ${formatMoney(severanceBase, '$')} + WARN Notice ${formatMoney(warnPay, '$')} on ${formatMoney(annualSalary, '$')}/yr).`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <NumberField label="Annual Base Salary (USD)" value={annualSalary} onChange={setAnnualSalary} min={0} step={2500} />
        <NumberField label="Completed Years" value={years} onChange={setYears} min={0} max={45} />
        <NumberField label="Additional Months" value={extraMonths} onChange={setExtraMonths} min={0} max={11} />
        <NumberField label="Weeks per Year of Service" value={weeksPerYear} onChange={setWeeksPerYear} min={0} max={8} step={0.5} />
      </div>

      <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
        <input
          type="checkbox"
          checked={includeWarnNotice}
          onChange={(e) => setIncludeWarnNotice(e.target.checked)}
          className="rounded border-slate-300"
        />
        <span>Include {warnDays}-day {pack.code === 'NY' || pack.code === 'NJ' ? `${pack.shortLabel} Mini-WARN` : 'WARN Act'} pay-in-lieu notice reserve (+{formatMoney((annualSalary / 365) * warnDays, '$')})</span>
      </label>

      <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700 leading-relaxed">
        <span className="font-semibold text-slate-900">Active Jurisdiction Rule ({pack.name}): </span>
        {ruleExplanation}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-200">
        <StatResult label="Estimated Total Payout" value={formatMoney(payout, '$')} sub={`${years} yrs ${extraMonths} mos service`} highlight />
        <StatResult label="Base Severance Component" value={formatMoney(severanceBase, '$')} sub={`${weeksPerYear} wk(s)/yr · ${formatMoney(weeklyPay, '$')}/wk`} />
        <StatResult label="WARN Notice Horizon" value={`${warnDays} days`} sub={includeWarnNotice ? `Included: ${formatMoney(warnPay, '$')}` : 'Optional toggle above'} />
      </div>

      <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
        <div className="text-xs font-semibold text-slate-800">
          15-Year Severance Trajectory ({pack.shortLabel} · {weeksPerYear} wk/yr)
        </div>
        <TenureCurveChartSVG
          title={`${pack.name} 15-Year Severance Curve`}
          currencySymbol="$"
          currentYear={Math.max(1, totalYearsExact)}
          currentAmount={payout}
          milestoneYear={isNjMandatory ? 1 : undefined}
          milestoneLabel={isNjMandatory ? 'NJ Mandatory Base' : undefined}
          points={Array.from({ length: 15 }, (_, idx) => {
            const yr = idx + 1;
            const base = weeklyPay * (isNjMandatory ? Math.max(weeksPerYear, 1) : weeksPerYear) * yr;
            return { year: yr, amount: base + warnPay };
          })}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <CopyResultButton text={summaryText} />
        <button
          type="button"
          onClick={() =>
            downloadCSV(
              `peopleofficer-us-severance-${pack.code.toLowerCase()}.csv`,
              ['US Jurisdiction', 'Rule', 'Annual Salary (USD)', 'Tenure', 'Weeks/Yr', 'WARN Included', 'Estimated Payout (USD)'],
              [[pack.name, pack.severanceLabel, annualSalary, `${years}y ${extraMonths}m`, weeksPerYear, includeWarnNotice ? `${warnDays}d` : 'No', Math.round(payout)]]
            )
          }
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-950 hover:bg-blue-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export CSV</span>
        </button>
      </div>
    </div>
  );
}

/* 3. Employer Cost & Burden Calculator */
function EmployerBurdenCalculator({ pack }: { pack: typeof COUNTRY_PACKS['US_FED'] }) {
  const [annualGross, setAnnualGross] = useState(pack.defaultAnnualSalary);
  const [fixedBenefits, setFixedBenefits] = useState(2400);
  const [headcount, setHeadcount] = useState(1);

  useEffect(() => {
    setAnnualGross(pack.defaultAnnualSalary);
    setFixedBenefits(2400);
  }, [pack.code, pack.defaultAnnualSalary]);

  const statutoryLoad = annualGross * (pack.employerBurdenPct / 100);
  const totalPerEmployee = annualGross + statutoryLoad + fixedBenefits;
  const totalCohort = totalPerEmployee * Math.max(headcount, 1);

  const summaryText = `${pack.name} Employer Cost: Gross ${formatMoney(annualGross, pack.currencySymbol)} + Burden (${pack.employerBurdenPct}%) ${formatMoney(statutoryLoad, pack.currencySymbol)} + Benefits ${formatMoney(fixedBenefits, pack.currencySymbol)} = ${formatMoney(totalPerEmployee, pack.currencySymbol)}/FTE.`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <NumberField label={`Annual Gross Salary (${pack.currencyCode})`} value={annualGross} onChange={setAnnualGross} min={0} step={1000} />
        <NumberField label={`Annual Health / Perks (${pack.currencyCode})`} value={fixedBenefits} onChange={setFixedBenefits} min={0} step={500} />
        <NumberField label="Number of Hires (FTE)" value={headcount} onChange={setHeadcount} min={1} max={1000} />
      </div>

      <div className="overflow-x-auto border border-slate-200 rounded-lg">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
            <tr>
              <th className="py-2.5 px-4 font-semibold">Statutory / Employer Component</th>
              <th className="py-2.5 px-4 font-semibold text-right">Rate</th>
              <th className="py-2.5 px-4 font-semibold text-right">Annual Cost / FTE</th>
              <th className="py-2.5 px-4 font-semibold">Rule Note</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {pack.employerBurdenBreakdown.map((item) => (
              <tr key={item.name}>
                <td className="py-2.5 px-4 font-medium text-slate-900">{item.name}</td>
                <td className="py-2.5 px-4 text-right tabular-nums text-slate-700">{item.ratePct.toFixed(2)}%</td>
                <td className="py-2.5 px-4 text-right tabular-nums font-semibold text-slate-900">
                  {formatMoney(annualGross * (item.ratePct / 100), pack.currencySymbol)}
                </td>
                <td className="py-2.5 px-4 text-slate-500">{item.capNote}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-200">
        <StatResult label="Fully-Loaded Cost / FTE" value={formatMoney(totalPerEmployee, pack.currencySymbol)} sub={`${formatMoney(totalPerEmployee / 12, pack.currencySymbol)} per month`} highlight />
        <StatResult label="Statutory Employer Load" value={formatMoney(statutoryLoad, pack.currencySymbol)} sub={`+${pack.employerBurdenPct}% on gross salary`} />
        <StatResult label={`Total Budget (${headcount} FTE)`} value={formatMoney(totalCohort, pack.currencySymbol)} sub={`Includes ${formatMoney(fixedBenefits, pack.currencySymbol)}/yr benefits`} />
      </div>

      <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
        <div className="text-xs font-semibold text-slate-800">Total Employer Cost Composition per FTE</div>
        <SegmentedCostBar
          title="Employer Cost Breakdown Bar"
          segments={[
            { label: 'Base Salary', value: annualGross, formattedValue: formatMoney(annualGross, pack.currencySymbol), colorClass: 'bg-blue-950' },
            { label: 'Statutory Employer Load', value: statutoryLoad, formattedValue: formatMoney(statutoryLoad, pack.currencySymbol), colorClass: 'bg-amber-600' },
            { label: 'Health & Perks', value: fixedBenefits, formattedValue: formatMoney(fixedBenefits, pack.currencySymbol), colorClass: 'bg-teal-700' },
          ]}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <CopyResultButton text={summaryText} />
        <button
          type="button"
          onClick={() =>
            downloadCSV(
              `peopleofficer-employer-cost-${pack.code.toLowerCase()}.csv`,
              ['Item', 'Annual Amount', 'Currency'],
              [
                ['Base Gross Salary', annualGross, pack.currencyCode],
                [`Statutory Employer Burden (${pack.employerBurdenPct}%)`, Math.round(statutoryLoad), pack.currencyCode],
                ['Fixed Benefits / Insurance', fixedBenefits, pack.currencyCode],
                ['Total Cost per FTE', Math.round(totalPerEmployee), pack.currencyCode],
                [`Total Cohort (${headcount} FTE)`, Math.round(totalCohort), pack.currencyCode],
              ]
            )
          }
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-950 hover:bg-blue-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export CSV</span>
        </button>
      </div>
    </div>
  );
}

/* 4. Compa-Ratio & Merit Increase Calculator */
function CompaRatioCalculator({ pack }: { pack: typeof COUNTRY_PACKS['US_FED'] }) {
  const base = pack.defaultAnnualSalary;
  const [actualSalary, setActualSalary] = useState(Math.round(base * 0.9));
  const [bandMin, setBandMin] = useState(Math.round(base * 0.8));
  const [bandMid, setBandMid] = useState(base);
  const [bandMax, setBandMax] = useState(Math.round(base * 1.2));
  const [meritPct, setMeritPct] = useState(6);

  useEffect(() => {
    const b = pack.defaultAnnualSalary;
    setActualSalary(Math.round(b * 0.9));
    setBandMin(Math.round(b * 0.8));
    setBandMid(b);
    setBandMax(Math.round(b * 1.2));
  }, [pack.code, pack.defaultAnnualSalary]);

  const compaRatio = bandMid > 0 ? (actualSalary / bandMid) * 100 : 0;
  const rangeSpan = Math.max(bandMax - bandMin, 1);
  const rangePenetration = ((actualSalary - bandMin) / rangeSpan) * 100;
  const proposedSalary = actualSalary * (1 + meritPct / 100);
  const newCompaRatio = bandMid > 0 ? (proposedSalary / bandMid) * 100 : 0;

  const zoneLabel =
    compaRatio < 85
      ? 'Below Range Entry (Retention Risk)'
      : compaRatio < 95
      ? 'Developing / Below Midpoint'
      : compaRatio <= 105
      ? 'Market Target Zone'
      : compaRatio <= 120
      ? 'Upper Quartile / Experienced'
      : 'Red-Circled (Above Band Max)';

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <NumberField label={`Current Salary (${pack.currencyCode})`} value={actualSalary} onChange={setActualSalary} min={0} step={1000} />
        <NumberField label="Band Minimum" value={bandMin} onChange={setBandMin} min={0} step={1000} />
        <NumberField label="Band Midpoint" value={bandMid} onChange={setBandMid} min={1} step={1000} />
        <NumberField label="Band Maximum" value={bandMax} onChange={setBandMax} min={1} step={1000} />
        <NumberField label="Proposed Merit (%)" value={meritPct} onChange={setMeritPct} min={0} max={50} step={0.5} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 border-t border-slate-200">
        <StatResult label="Current Compa-Ratio" value={`${compaRatio.toFixed(1)}%`} sub={zoneLabel} highlight />
        <StatResult label="Range Penetration" value={`${rangePenetration.toFixed(1)}%`} sub="Position from Min to Max" />
        <StatResult label="Proposed New Salary" value={formatMoney(proposedSalary, pack.currencySymbol)} sub={`+${formatMoney(proposedSalary - actualSalary, pack.currencySymbol)}/yr`} />
        <StatResult label="Post-Merit Compa-Ratio" value={`${newCompaRatio.toFixed(1)}%`} sub={`Midpoint: ${formatMoney(bandMid, pack.currencySymbol)}`} />
      </div>

      <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
        <div className="text-xs font-semibold text-slate-800">Salary Band Positioning Visual</div>
        <SalaryBandBulletChartSVG
          title="Salary Band Range & Merit Positioning Chart"
          bandMin={bandMin}
          bandMid={bandMid}
          bandMax={bandMax}
          currencySymbol={pack.currencySymbol}
          markers={[
            { label: 'Current', value: actualSalary, color: '#D97706' },
            { label: 'Post-Merit', value: proposedSalary, color: '#0F766E' },
          ]}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <CopyResultButton
          text={`Compa-Ratio: ${compaRatio.toFixed(1)}% (${zoneLabel}) | Range Penetration: ${rangePenetration.toFixed(1)}% | Post-${meritPct}% Merit: ${formatMoney(proposedSalary, pack.currencySymbol)} (${newCompaRatio.toFixed(1)}%)`}
        />
      </div>
    </div>
  );
}

/* 5. Cost-per-Hire & Funnel Yield Calculator */
function CostPerHireCalculator({ pack }: { pack: typeof COUNTRY_PACKS['US_FED'] }) {
  const [internalCost, setInternalCost] = useState(48000);
  const [externalCost, setExternalCost] = useState(42000);
  const [totalHires, setTotalHires] = useState(20);
  const [offersExtended, setOffersExtended] = useState(23);
  const [avgDaysToFill, setAvgDaysToFill] = useState(38);

  useEffect(() => {
    setInternalCost(48000);
    setExternalCost(42000);
  }, [pack.code]);

  const cph = totalHires > 0 ? (internalCost + externalCost) / totalHires : 0;
  const oar = offersExtended > 0 ? (totalHires / offersExtended) * 100 : 0;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <NumberField label={`Internal TA Costs (${pack.currencyCode})`} value={internalCost} onChange={setInternalCost} min={0} step={1000} />
        <NumberField label={`External Agency/Ads (${pack.currencyCode})`} value={externalCost} onChange={setExternalCost} min={0} step={1000} />
        <NumberField label="Total Hires Joined" value={totalHires} onChange={setTotalHires} min={1} />
        <NumberField label="Formal Offers Made" value={offersExtended} onChange={setOffersExtended} min={1} />
        <NumberField label="Avg. Days to Fill" value={avgDaysToFill} onChange={setAvgDaysToFill} min={1} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-200">
        <StatResult label="Cost-per-Hire (ANSI/SHRM)" value={formatMoney(cph, pack.currencySymbol)} sub={`${formatMoney(internalCost + externalCost, pack.currencySymbol)} total spend`} highlight />
        <StatResult label="Offer Acceptance Rate" value={`${Math.min(oar, 100).toFixed(1)}%`} sub={`${totalHires} accepted of ${offersExtended} offers`} />
        <StatResult label="Time-to-Fill Pace" value={`${avgDaysToFill} days`} sub={avgDaysToFill <= 42 ? 'Within healthy enterprise window' : 'Review interview SLA bottlenecks'} />
      </div>

      <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
        <div className="text-xs font-semibold text-slate-800">Internal vs. External Recruiting Spend Split</div>
        <DonutSplitChartSVG
          title="Recruiting Spend Composition Donut"
          centerLabel={`${totalHires}`}
          centerSub="Hires"
          segments={[
            { label: 'Internal TA Costs', value: internalCost, color: '#172554' },
            { label: 'External Agency / Ads', value: externalCost, color: '#0F766E' },
          ]}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <CopyResultButton text={`Cost-per-Hire: ${formatMoney(cph, pack.currencySymbol)} | OAR: ${oar.toFixed(1)}% | Time-to-Fill: ${avgDaysToFill} days`} />
      </div>
    </div>
  );
}

/* 6. Statutory Overtime & Prorated Salary Calculator */
function OvertimeProrationCalculator({ pack }: { pack: typeof COUNTRY_PACKS['US_FED'] }) {
  const [monthlySalary, setMonthlySalary] = useState(Math.round(pack.defaultAnnualSalary / 12));
  const [daysInMonth, setDaysInMonth] = useState(30);
  const [daysWorked, setDaysWorked] = useState(20);
  const [overtimeHours, setOvertimeHours] = useState(8);
  const [multiplier, setMultiplier] = useState(pack.overtimeMultiplier);

  useEffect(() => {
    setMonthlySalary(Math.round(pack.defaultAnnualSalary / 12));
    setMultiplier(pack.overtimeMultiplier);
  }, [pack.code, pack.defaultAnnualSalary, pack.overtimeMultiplier]);

  const monthlyStandardHours = pack.standardWorkweekHours * 4.333;
  const hourlyRate = monthlyStandardHours > 0 ? monthlySalary / monthlyStandardHours : 0;
  const proratedPay = daysInMonth > 0 ? (monthlySalary / daysInMonth) * Math.min(daysWorked, daysInMonth) : 0;
  const overtimePay = hourlyRate * multiplier * overtimeHours;
  const grossPayout = proratedPay + overtimePay;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <NumberField label={`Monthly Base Pay (${pack.currencyCode})`} value={monthlySalary} onChange={setMonthlySalary} min={0} step={250} />
        <NumberField label="Calendar Days in Month" value={daysInMonth} onChange={setDaysInMonth} min={28} max={31} />
        <NumberField label="Payable Days Worked" value={daysWorked} onChange={setDaysWorked} min={0} max={31} />
        <NumberField label="Overtime Hours" value={overtimeHours} onChange={setOvertimeHours} min={0} step={0.5} />
        <NumberField label={`OT Multiplier (${pack.shortLabel})`} value={multiplier} onChange={setMultiplier} min={1} max={3} step={0.25} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 border-t border-slate-200">
        <StatResult label="Total Gross Payout" value={formatMoney(grossPayout, pack.currencySymbol, 2)} sub="Prorated base + statutory OT" highlight />
        <StatResult label="Prorated Base Salary" value={formatMoney(proratedPay, pack.currencySymbol, 2)} sub={`${daysWorked} / ${daysInMonth} calendar days`} />
        <StatResult label="Statutory Overtime Pay" value={formatMoney(overtimePay, pack.currencySymbol, 2)} sub={`${overtimeHours} hrs @ ${multiplier}x`} />
        <StatResult label="Hourly Regular Rate" value={formatMoney(hourlyRate, pack.currencySymbol, 2)} sub={`Based on ${pack.standardWorkweekHours}h/wk`} />
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <CopyResultButton text={`${pack.name} Payroll Calc: Prorated Base ${formatMoney(proratedPay, pack.currencySymbol, 2)} + OT ${formatMoney(overtimePay, pack.currencySymbol, 2)} = ${formatMoney(grossPayout, pack.currencySymbol, 2)}`} />
      </div>
    </div>
  );
}

/* 7. eNPS & Bradford Factor Calculator */
function EnpsBradfordCalculator() {
  const [promoters, setPromoters] = useState(90);
  const [passives, setPassives] = useState(70);
  const [detractors, setDetractors] = useState(40);
  const [spells, setSpells] = useState(4);
  const [daysAbsent, setDaysAbsent] = useState(6);

  const totalResp = Math.max(promoters + passives + detractors, 1);
  const enps = ((promoters - detractors) / totalResp) * 100;
  const bradford = spells * spells * daysAbsent;

  const bradfordBand =
    bradford < 50
      ? 'Normal Attendance Pattern'
      : bradford < 125
      ? 'Informal Check-In Recommended'
      : bradford < 400
      ? 'Structured Support / Review'
      : 'High Disruption Threshold';

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <NumberField label="Promoters (9–10)" value={promoters} onChange={setPromoters} min={0} />
        <NumberField label="Passives (7–8)" value={passives} onChange={setPassives} min={0} />
        <NumberField label="Detractors (0–6)" value={detractors} onChange={setDetractors} min={0} />
        <NumberField label="Absence Spells (52w)" value={spells} onChange={setSpells} min={0} />
        <NumberField label="Total Days Absent (52w)" value={daysAbsent} onChange={setDaysAbsent} min={0} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-200">
        <StatResult label="Employee NPS (eNPS)" value={`${enps >= 0 ? '+' : ''}${enps.toFixed(1)}`} sub={`${totalResp} survey responses`} highlight />
        <StatResult label="Promoter vs. Detractor" value={`${((promoters / totalResp) * 100).toFixed(0)}% / ${((detractors / totalResp) * 100).toFixed(0)}%`} sub="Passives neutral in score" />
        <StatResult label="Bradford Factor (S² × D)" value={`${bradford}`} sub={bradfordBand} />
      </div>

      <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
        <div className="text-xs font-semibold text-slate-800">Survey Sentiment Breakdown</div>
        <DonutSplitChartSVG
          title="eNPS Survey Sentiment Mix"
          centerLabel={`${enps >= 0 ? '+' : ''}${enps.toFixed(0)}`}
          centerSub="eNPS"
          segments={[
            { label: 'Promoters (9–10)', value: promoters, color: '#0F766E' },
            { label: 'Passives (7–8)', value: passives, color: '#94A3B8' },
            { label: 'Detractors (0–6)', value: detractors, color: '#D97706' },
          ]}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <CopyResultButton text={`eNPS: ${enps.toFixed(1)} (${totalResp} responses) | Bradford Factor: ${bradford} (${bradfordBand})`} />
      </div>
    </div>
  );
}

/* 8. Browser-Only CSV Roster Attrition & Pay-Equity Analyzer */
interface RosterRow {
  department: string;
  gender: string;
  salary: number;
  midpoint: number;
  status: string;
}

function parseRosterCsv(text: string): RosterRow[] {
  const lines = text.trim().split(/\r?\n/);
  if (lines.length < 2) return [];
  const headers = lines[0].split(',').map((h) => h.trim().toLowerCase());
  const deptIdx = headers.findIndex((h) => h.includes('dept') || h.includes('department'));
  const genIdx = headers.findIndex((h) => h.includes('gender') || h.includes('sex'));
  const salIdx = headers.findIndex((h) => h.includes('salary') || h.includes('pay') || h.includes('comp'));
  const midIdx = headers.findIndex((h) => h.includes('mid'));
  const statIdx = headers.findIndex((h) => h.includes('status'));

  return lines.slice(1).map((line) => {
    const cols = line.split(',').map((c) => c.trim());
    const salary = parseFloat(cols[salIdx] || '0') || 0;
    const midpoint = parseFloat(cols[midIdx] || String(salary)) || salary;
    return {
      department: cols[deptIdx] || 'General',
      gender: (cols[genIdx] || 'U').toUpperCase(),
      salary,
      midpoint,
      status: (cols[statIdx] || 'Active').toLowerCase(),
    };
  }).filter((r) => r.salary > 0);
}

function median(values: number[]): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

function LocalCsvRosterAnalyzer({ pack }: { pack: typeof COUNTRY_PACKS['US_FED'] }) {
  const [csvText, setCsvText] = useState(SAMPLE_ROSTER_CSV);
  const [fileName, setFileName] = useState('sample-hr-roster-24.csv');

  const rows = useMemo(() => parseRosterCsv(csvText), [csvText]);

  const stats = useMemo(() => {
    const total = rows.length;
    const exited = rows.filter((r) => r.status.includes('exit') || r.status.includes('left') || r.status.includes('term')).length;
    const maleSalaries = rows.filter((r) => r.gender.startsWith('M')).map((r) => r.salary);
    const femaleSalaries = rows.filter((r) => r.gender.startsWith('F')).map((r) => r.salary);
    const medM = median(maleSalaries);
    const medF = median(femaleSalaries);
    const gapPct = medM > 0 ? ((medM - medF) / medM) * 100 : 0;
    const avgCompa =
      rows.length > 0
        ? (rows.reduce((acc, r) => acc + (r.midpoint > 0 ? (r.salary / r.midpoint) * 100 : 100), 0) / rows.length)
        : 0;

    const deptMap = new Map<string, RosterRow[]>();
    rows.forEach((r) => {
      const list = deptMap.get(r.department) || [];
      list.push(r);
      deptMap.set(r.department, list);
    });

    const departments = Array.from(deptMap.entries()).map(([dept, items]) => {
      const exits = items.filter((i) => i.status.includes('exit') || i.status.includes('left')).length;
      const compa = items.reduce((acc, i) => acc + (i.midpoint > 0 ? (i.salary / i.midpoint) * 100 : 100), 0) / items.length;
      return {
        dept,
        count: items.length,
        exits,
        attritionPct: (exits / items.length) * 100,
        medianSalary: median(items.map((i) => i.salary)),
        avgCompa: compa,
      };
    });

    return { total, exited, turnoverPct: total > 0 ? (exited / total) * 100 : 0, medM, medF, gapPct, avgCompa, departments };
  }, [rows]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === 'string') {
        setCsvText(ev.target.result);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-teal-50/70 border border-teal-200 rounded-lg">
        <div className="flex items-start gap-2.5 text-xs text-teal-950">
          <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <span className="font-semibold">100% Browser-Processed Privacy Sandbox:</span>{' '}
            Your CSV stays in local browser memory and is never transmitted to any server. Currently loaded: <span className="font-mono">{fileName}</span> ({rows.length} rows).
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <label className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-blue-950 hover:bg-blue-900 rounded-lg cursor-pointer transition-colors">
            <Upload className="w-3.5 h-3.5" />
            <span>Upload CSV</span>
            <input type="file" accept=".csv,text/csv" onChange={handleFileUpload} className="sr-only" />
          </label>
          <button
            type="button"
            onClick={() => {
              setCsvText(SAMPLE_ROSTER_CSV);
              setFileName('sample-hr-roster-24.csv');
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Sample</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatResult label="Roster Headcount" value={`${stats.total}`} sub={`${stats.exited} exited (${stats.turnoverPct.toFixed(1)}% attrition)`} highlight />
        <StatResult label="Median Pay Gap (M vs F)" value={`${stats.gapPct.toFixed(1)}%`} sub={`M: ${formatMoney(stats.medM, pack.currencySymbol)} · F: ${formatMoney(stats.medF, pack.currencySymbol)}`} />
        <StatResult label="Avg. Compa-Ratio" value={`${stats.avgCompa.toFixed(1)}%`} sub="Across loaded roster bands" />
        <StatResult label="Departments Detected" value={`${stats.departments.length}`} sub="Aggregated locally" />
      </div>

      {stats.departments.length > 0 && (
        <div className="overflow-x-auto border border-slate-200 rounded-lg">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
              <tr>
                <th className="py-2.5 px-4 font-semibold">Department</th>
                <th className="py-2.5 px-4 font-semibold text-right">Headcount</th>
                <th className="py-2.5 px-4 font-semibold text-right">Exits</th>
                <th className="py-2.5 px-4 font-semibold text-right">Attrition %</th>
                <th className="py-2.5 px-4 font-semibold text-right">Median Pay</th>
                <th className="py-2.5 px-4 font-semibold text-right">Avg Compa-Ratio</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {stats.departments.map((d) => (
                <tr key={d.dept}>
                  <td className="py-2.5 px-4 font-medium text-slate-900">{d.dept}</td>
                  <td className="py-2.5 px-4 text-right tabular-nums">{d.count}</td>
                  <td className="py-2.5 px-4 text-right tabular-nums">{d.exits}</td>
                  <td className="py-2.5 px-4 text-right tabular-nums">{d.attritionPct.toFixed(1)}%</td>
                  <td className="py-2.5 px-4 text-right tabular-nums">{formatMoney(d.medianSalary, pack.currencySymbol)}</td>
                  <td className="py-2.5 px-4 text-right tabular-nums">{d.avgCompa.toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button
          type="button"
          onClick={() =>
            downloadCSV(
              'peopleofficer-department-audit-summary.csv',
              ['Department', 'Headcount', 'Exits', 'Attrition %', 'Median Salary', 'Avg Compa-Ratio %'],
              stats.departments.map((d) => [
                d.dept,
                d.count,
                d.exits,
                d.attritionPct.toFixed(1),
                Math.round(d.medianSalary),
                d.avgCompa.toFixed(1),
              ])
            )
          }
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-950 hover:bg-blue-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export Aggregated Summary (No PII)</span>
        </button>
      </div>
    </div>
  );
}

/* 9. Contractor vs Full-Time Employee & Misclassification Calculator */
function ContractorVsFteCalculator({ pack }: { pack: typeof COUNTRY_PACKS['US_FED'] }) {
  const [fteAnnualSalary, setFteAnnualSalary] = useState(pack.defaultAnnualSalary);
  const [fteBenefitsAnnual, setFteBenefitsAnnual] = useState(Math.round(pack.defaultAnnualSalary * 0.06));
  const [contractorHourlyRate, setContractorHourlyRate] = useState(
    Math.max(Math.round((pack.defaultAnnualSalary / 1920) * 1.35), 15)
  );
  const [annualWorkingHours, setAnnualWorkingHours] = useState(1920);
  const [fixedSchedule, setFixedSchedule] = useState(true);
  const [exclusiveClient, setExclusiveClient] = useState(false);
  const [companyEquipment, setCompanyEquipment] = useState(true);

  useEffect(() => {
    setFteAnnualSalary(pack.defaultAnnualSalary);
    setFteBenefitsAnnual(Math.round(pack.defaultAnnualSalary * 0.06));
    setContractorHourlyRate(Math.max(Math.round((pack.defaultAnnualSalary / 1920) * 1.35), 15));
  }, [pack.code, pack.defaultAnnualSalary]);

  const fteStatutoryLoad = fteAnnualSalary * (pack.employerBurdenPct / 100);
  const totalFteCost = fteAnnualSalary + fteStatutoryLoad + fteBenefitsAnnual;
  const effectiveFteHourly = annualWorkingHours > 0 ? totalFteCost / annualWorkingHours : 0;
  const totalContractorCost = contractorHourlyRate * annualWorkingHours;
  const annualDiff = totalContractorCost - totalFteCost;

  const riskFlags = [fixedSchedule, exclusiveClient, companyEquipment].filter(Boolean).length;
  const riskLabel =
    riskFlags === 0
      ? 'Low Misclassification Risk'
      : riskFlags === 1
      ? 'Moderate Risk (Review SOW)'
      : 'High Risk (Consider FTE / EOR)';

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <NumberField label={`FTE Base Salary (${pack.currencyCode})`} value={fteAnnualSalary} onChange={setFteAnnualSalary} min={0} step={1000} />
        <NumberField label={`FTE Benefits / Perks (${pack.currencyCode})`} value={fteBenefitsAnnual} onChange={setFteBenefitsAnnual} min={0} step={500} />
        <NumberField label={`Contractor Hourly Rate (${pack.currencyCode})`} value={contractorHourlyRate} onChange={setContractorHourlyRate} min={1} step={1} />
        <NumberField label="Productive Hours / Year" value={annualWorkingHours} onChange={setAnnualWorkingHours} min={100} max={2500} step={40} />
      </div>

      <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
        <div className="text-xs font-semibold text-slate-900">US Worker Classification Check (IRS Common Law &amp; State ABC Test)</div>
        <div className="flex flex-wrap gap-5 text-xs text-slate-700 pt-1">
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={fixedSchedule} onChange={(e) => setFixedSchedule(e.target.checked)} className="rounded border-slate-300" />
            <span>Fixed work hours set by company</span>
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={exclusiveClient} onChange={(e) => setExclusiveClient(e.target.checked)} className="rounded border-slate-300" />
            <span>Works exclusively for your company (&gt;80% income)</span>
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={companyEquipment} onChange={(e) => setCompanyEquipment(e.target.checked)} className="rounded border-slate-300" />
            <span>Uses company laptop &amp; core manager oversight</span>
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 border-t border-slate-200">
        <StatResult label="Total FTE Cost / Yr" value={formatMoney(totalFteCost, pack.currencySymbol)} sub={`Effective ${formatMoney(effectiveFteHourly, pack.currencySymbol, 2)}/hr incl. +${pack.employerBurdenPct}% load`} highlight />
        <StatResult label="Total Contractor Cost / Yr" value={formatMoney(totalContractorCost, pack.currencySymbol)} sub={`${annualWorkingHours} hrs @ ${formatMoney(contractorHourlyRate, pack.currencySymbol)}/hr`} />
        <StatResult
          label="Annual Cost Delta"
          value={`${annualDiff >= 0 ? '+' : '−'}${formatMoney(Math.abs(annualDiff), pack.currencySymbol)}`}
          sub={annualDiff >= 0 ? 'Contractor costs more annually' : 'FTE costs more annually'}
        />
        <StatResult label="Classification Risk" value={`${riskFlags} / 3 Flags`} sub={riskLabel} />
      </div>

      <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2.5 text-xs">
        <div className="font-semibold text-slate-800">Annual Total Cost Comparison (FTE Loaded vs. Contractor)</div>
        {(() => {
          const maxCost = Math.max(1, totalFteCost, totalContractorCost);
          return (
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="w-24 text-slate-600 shrink-0">Loaded FTE</span>
                <div className="flex-1 h-3 bg-slate-200 rounded-sm overflow-hidden flex">
                  <div className="h-full bg-blue-950" style={{ width: `${(fteAnnualSalary / maxCost) * 100}%` }} />
                  <div className="h-full bg-amber-600" style={{ width: `${((fteStatutoryLoad + fteBenefitsAnnual) / maxCost) * 100}%` }} />
                </div>
                <span className="w-24 text-right font-bold tabular-nums text-slate-950">
                  {formatMoney(totalFteCost, pack.currencySymbol)}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-24 text-slate-600 shrink-0">Contractor</span>
                <div className="flex-1 h-3 bg-slate-200 rounded-sm overflow-hidden">
                  <div className="h-full bg-teal-700" style={{ width: `${(totalContractorCost / maxCost) * 100}%` }} />
                </div>
                <span className="w-24 text-right font-bold tabular-nums text-slate-950">
                  {formatMoney(totalContractorCost, pack.currencySymbol)}
                </span>
              </div>
            </div>
          );
        })()}
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <CopyResultButton
          text={`${pack.shortLabel} Contractor vs FTE: FTE Total ${formatMoney(totalFteCost, pack.currencySymbol)}/yr (${formatMoney(effectiveFteHourly, pack.currencySymbol, 2)}/hr) vs Contractor ${formatMoney(totalContractorCost, pack.currencySymbol)}/yr | ${riskLabel}`}
        />
      </div>
    </div>
  );
}

/* 10. PTO Leave Accrual, Encashment Liability & FTE Calculator */
function PtoAccrualFteCalculator({ pack }: { pack: typeof COUNTRY_PACKS['US_FED'] }) {
  const defaultPto = pack.mandatoryPaidLeaveDays > 0 ? pack.mandatoryPaidLeaveDays : 15;
  const [annualPtoDays, setAnnualPtoDays] = useState(defaultPto);
  const [payPeriodsPerYear, setPayPeriodsPerYear] = useState(12);
  const [periodsWorked, setPeriodsWorked] = useState(8);
  const [daysUsed, setDaysUsed] = useState(4);
  const [monthlySalary, setMonthlySalary] = useState(Math.round(pack.defaultAnnualSalary / 12));
  const [fullTimeCount, setFullTimeCount] = useState(12);
  const [partTimeWeeklyHoursTotal, setPartTimeWeeklyHoursTotal] = useState(144);

  useEffect(() => {
    setAnnualPtoDays(pack.mandatoryPaidLeaveDays > 0 ? pack.mandatoryPaidLeaveDays : 15);
    setMonthlySalary(Math.round(pack.defaultAnnualSalary / 12));
  }, [pack.code, pack.mandatoryPaidLeaveDays, pack.defaultAnnualSalary]);

  const accrualPerPeriod = payPeriodsPerYear > 0 ? annualPtoDays / payPeriodsPerYear : 0;
  const accruedToDate = accrualPerPeriod * periodsWorked;
  const remainingBalanceDays = Math.max(accruedToDate - daysUsed, 0);
  const dailyRate = monthlySalary / 22;
  const encashmentLiability = remainingBalanceDays * dailyRate;
  const totalFte = fullTimeCount + partTimeWeeklyHoursTotal / Math.max(pack.standardWorkweekHours, 1);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <NumberField label={`Annual Leave Days (${pack.shortLabel})`} value={annualPtoDays} onChange={setAnnualPtoDays} min={0} max={60} />
        <NumberField label="Pay Cycles / Year (12 or 26)" value={payPeriodsPerYear} onChange={setPayPeriodsPerYear} min={1} max={52} />
        <NumberField label="Pay Cycles Completed" value={periodsWorked} onChange={setPeriodsWorked} min={0} max={52} />
        <NumberField label="Leave Days Already Taken" value={daysUsed} onChange={setDaysUsed} min={0} step={0.5} />
        <NumberField label={`Monthly Base Pay (${pack.currencyCode})`} value={monthlySalary} onChange={setMonthlySalary} min={0} step={250} />
        <NumberField label="Full-Time Staff Count" value={fullTimeCount} onChange={setFullTimeCount} min={0} />
        <NumberField label="Total Part-Time Hours / Wk" value={partTimeWeeklyHoursTotal} onChange={setPartTimeWeeklyHoursTotal} min={0} step={4} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 border-t border-slate-200">
        <StatResult label="Unused Accrued Balance" value={`${remainingBalanceDays.toFixed(2)} days`} sub={`${accrualPerPeriod.toFixed(2)} days accrued per cycle`} highlight />
        <StatResult label="Leave Encashment Value" value={formatMoney(encashmentLiability, pack.currencySymbol)} sub="22-working-day month valuation" />
        <StatResult label="Accrued Year-to-Date" value={`${accruedToDate.toFixed(2)} days`} sub={`${daysUsed} days utilized`} />
        <StatResult label="Total Workforce FTE" value={`${totalFte.toFixed(2)} FTE`} sub={`Based on ${pack.standardWorkweekHours}h/wk standard`} />
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <CopyResultButton
          text={`${pack.shortLabel} PTO & FTE: Balance ${remainingBalanceDays.toFixed(2)} days | Encashment ${formatMoney(encashmentLiability, pack.currencySymbol)} | Total Capacity ${totalFte.toFixed(2)} FTE`}
        />
      </div>
    </div>
  );
}

/* 11. Salary Band Architect & Pay Compression Risk Checker */
function PayCompressionBandsCalculator({ pack }: { pack: typeof COUNTRY_PACKS['US_FED'] }) {
  const [midpoint, setMidpoint] = useState(pack.defaultAnnualSalary);
  const [halfSpreadPct, setHalfSpreadPct] = useState(20);
  const [newHireOffer, setNewHireOffer] = useState(Math.round(pack.defaultAnnualSalary * 0.98));
  const [tenuredPeerPay, setTenuredPeerPay] = useState(Math.round(pack.defaultAnnualSalary * 1.01));
  const [supervisorPay, setSupervisorPay] = useState(Math.round(pack.defaultAnnualSalary * 1.18));

  useEffect(() => {
    setMidpoint(pack.defaultAnnualSalary);
    setNewHireOffer(Math.round(pack.defaultAnnualSalary * 0.98));
    setTenuredPeerPay(Math.round(pack.defaultAnnualSalary * 1.01));
    setSupervisorPay(Math.round(pack.defaultAnnualSalary * 1.18));
  }, [pack.code, pack.defaultAnnualSalary]);

  const bandMin = midpoint / (1 + halfSpreadPct / 100);
  const bandMax = midpoint * (1 + halfSpreadPct / 100);
  const rangeSpreadPct = bandMin > 0 ? ((bandMax - bandMin) / bandMin) * 100 : 0;
  const peerCompression = tenuredPeerPay > 0 ? (newHireOffer / tenuredPeerPay) * 100 : 0;
  const mgrCompression = supervisorPay > 0 ? (newHireOffer / supervisorPay) * 100 : 0;
  const riskStatus =
    peerCompression >= 95 || mgrCompression >= 90
      ? 'Critical Compression Risk'
      : peerCompression >= 90
      ? 'Moderate Watchlist'
      : 'Healthy Pay Differentiation';

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <NumberField label={`Target Midpoint (${pack.currencyCode})`} value={midpoint} onChange={setMidpoint} min={100} step={1000} />
        <NumberField label="Band ± Spread (%)" value={halfSpreadPct} onChange={setHalfSpreadPct} min={5} max={45} step={2.5} />
        <NumberField label="Incoming Offer Pay" value={newHireOffer} onChange={setNewHireOffer} min={0} step={1000} />
        <NumberField label="Tenured Peer Salary" value={tenuredPeerPay} onChange={setTenuredPeerPay} min={1} step={1000} />
        <NumberField label="Supervisor Base Salary" value={supervisorPay} onChange={setSupervisorPay} min={1} step={1000} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 border-t border-slate-200">
        <StatResult label="Designed Salary Range" value={`${formatMoney(bandMin, pack.currencySymbol)} – ${formatMoney(bandMax, pack.currencySymbol)}`} sub={`Total Range Spread: ${rangeSpreadPct.toFixed(1)}%`} highlight />
        <StatResult label="Peer Compression Ratio" value={`${peerCompression.toFixed(1)}%`} sub={riskStatus} />
        <StatResult label="Supervisor Spread" value={`${(100 - mgrCompression).toFixed(1)}% gap`} sub={`Offer is ${mgrCompression.toFixed(1)}% of manager pay`} />
        <StatResult label="Offer Compa-Ratio" value={`${((newHireOffer / Math.max(midpoint, 1)) * 100).toFixed(1)}%`} sub={`Midpoint: ${formatMoney(midpoint, pack.currencySymbol)}`} />
      </div>

      <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
        <div className="text-xs font-semibold text-slate-800">Offer vs. Peer &amp; Supervisor Band Map</div>
        <SalaryBandBulletChartSVG
          title="Pay Compression Salary Band Map"
          bandMin={bandMin}
          bandMid={midpoint}
          bandMax={bandMax}
          currencySymbol={pack.currencySymbol}
          markers={[
            { label: 'Offer', value: newHireOffer, color: '#D97706' },
            { label: 'Peer', value: tenuredPeerPay, color: '#0F766E' },
            { label: 'Supervisor', value: supervisorPay, color: '#172554' },
          ]}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <CopyResultButton
          text={`${pack.shortLabel} Band: ${formatMoney(bandMin, pack.currencySymbol)}–${formatMoney(bandMax, pack.currencySymbol)} (${rangeSpreadPct.toFixed(1)}% spread) | Peer Compression: ${peerCompression.toFixed(1)}% (${riskStatus})`}
        />
      </div>
    </div>
  );
}

/* 12. HR-to-Employee Ratio, Revenue-per-FTE & Training ROI Calculator */
function HrRoiRatioCalculator({ pack }: { pack: typeof COUNTRY_PACKS['US_FED'] }) {
  const [totalEmployees, setTotalEmployees] = useState(450);
  const [hrStaffCount, setHrStaffCount] = useState(6);
  const [annualRevenue, setAnnualRevenue] = useState(pack.defaultAnnualSalary * 650);
  const [trainingCost, setTrainingCost] = useState(Math.round(pack.defaultAnnualSalary * 0.4));
  const [trainingGain, setTrainingGain] = useState(Math.round(pack.defaultAnnualSalary * 1.1));

  useEffect(() => {
    setAnnualRevenue(pack.defaultAnnualSalary * 650);
    setTrainingCost(Math.round(pack.defaultAnnualSalary * 0.4));
    setTrainingGain(Math.round(pack.defaultAnnualSalary * 1.1));
  }, [pack.code, pack.defaultAnnualSalary]);

  const hrPer100 = totalEmployees > 0 ? (hrStaffCount / totalEmployees) * 100 : 0;
  const employeesPerHr = hrStaffCount > 0 ? totalEmployees / hrStaffCount : 0;
  const revenuePerFte = totalEmployees > 0 ? annualRevenue / totalEmployees : 0;
  const trainingRoi = trainingCost > 0 ? ((trainingGain - trainingCost) / trainingCost) * 100 : 0;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <NumberField label="Total Company Employees" value={totalEmployees} onChange={setTotalEmployees} min={1} />
        <NumberField label="Dedicated HR FTEs" value={hrStaffCount} onChange={setHrStaffCount} min={0.5} step={0.5} />
        <NumberField label={`Annual Revenue (${pack.currencyCode})`} value={annualRevenue} onChange={setAnnualRevenue} min={0} step={10000} />
        <NumberField label={`L&D Program Cost (${pack.currencyCode})`} value={trainingCost} onChange={setTrainingCost} min={1} step={1000} />
        <NumberField label={`Measured Business Gain (${pack.currencyCode})`} value={trainingGain} onChange={setTrainingGain} min={0} step={1000} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 border-t border-slate-200">
        <StatResult label="HR Staffing Ratio" value={`1 : ${employeesPerHr.toFixed(0)}`} sub={`${hrPer100.toFixed(2)} HR FTE per 100 staff`} highlight />
        <StatResult label="Revenue per Employee" value={formatMoney(revenuePerFte, pack.currencySymbol)} sub={`${totalEmployees} total workforce`} />
        <StatResult label="Training Program ROI" value={`${trainingRoi >= 0 ? '+' : ''}${trainingRoi.toFixed(1)}%`} sub={`Net value: ${formatMoney(trainingGain - trainingCost, pack.currencySymbol)}`} />
        <StatResult label="Staffing Benchmark" value={hrPer100 < 0.8 ? 'Lean / Stretched' : hrPer100 <= 1.6 ? 'Balanced Norm' : 'High-Touch HR'} sub="Target 1.0–1.5 per 100 staff" />
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <CopyResultButton
          text={`HR Ratio: 1:${employeesPerHr.toFixed(0)} (${hrPer100.toFixed(2)}/100) | Revenue/FTE: ${formatMoney(revenuePerFte, pack.currencySymbol)} | Training ROI: ${trainingRoi.toFixed(1)}%`}
        />
      </div>
    </div>
  );
}

/* 13. Notice Period Buyout & Leave Offset Calculator */
function NoticeBuyoutCalculator({ pack }: { pack: typeof COUNTRY_PACKS['US_FED'] }) {
  const [monthlyPay, setMonthlyPay] = useState(Math.round(pack.defaultAnnualSalary / 12));
  const [requiredDays, setRequiredDays] = useState(pack.defaultNoticeDays);
  const [servedDays, setServedDays] = useState(Math.max(Math.round(pack.defaultNoticeDays * 0.5), 0));
  const [leaveOffsetDays, setLeaveOffsetDays] = useState(0);
  const [monthDivisor, setMonthDivisor] = useState(30);

  useEffect(() => {
    setMonthlyPay(Math.round(pack.defaultAnnualSalary / 12));
    setRequiredDays(pack.defaultNoticeDays);
    setServedDays(Math.max(Math.round(pack.defaultNoticeDays * 0.5), 0));
  }, [pack.code, pack.defaultAnnualSalary, pack.defaultNoticeDays]);

  const rawShortfall = Math.max(requiredDays - servedDays, 0);
  const netShortfall = Math.max(rawShortfall - leaveOffsetDays, 0);
  const dailyRate = monthDivisor > 0 ? monthlyPay / monthDivisor : 0;
  const buyoutAmount = dailyRate * netShortfall;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <NumberField label={`Monthly Pay Basis (${pack.currencyCode})`} value={monthlyPay} onChange={setMonthlyPay} min={0} step={250} />
        <NumberField label={`Contract Notice Days (${pack.shortLabel})`} value={requiredDays} onChange={setRequiredDays} min={0} max={180} />
        <NumberField label="Notice Days Served" value={servedDays} onChange={setServedDays} min={0} max={180} />
        <NumberField label="Approved Leave Offset (Days)" value={leaveOffsetDays} onChange={setLeaveOffsetDays} min={0} max={60} />
        <NumberField label="Month Divisor (30 or 26)" value={monthDivisor} onChange={setMonthDivisor} min={20} max={31} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 border-t border-slate-200">
        <StatResult label="Net Notice Buyout / PILON" value={formatMoney(buyoutAmount, pack.currencySymbol)} sub={`${netShortfall} net unserved days`} highlight />
        <StatResult label="Daily Settlement Rate" value={formatMoney(dailyRate, pack.currencySymbol, 2)} sub={`Based on ${monthDivisor}-day divisor`} />
        <StatResult label="Gross Notice Shortfall" value={`${rawShortfall} days`} sub={`${servedDays} of ${requiredDays} days served`} />
        <StatResult label="Leave Days Applied" value={`${Math.min(leaveOffsetDays, rawShortfall)} days`} sub="Reduces buyout liability" />
      </div>

      <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
        <div className="text-xs font-semibold text-slate-800">Notice Settlement Step-Down Waterfall (Days)</div>
        <WaterfallChartSVG
          title="Notice Period Buyout & Leave Offset Waterfall"
          unit="d"
          steps={[
            { label: 'Required Notice', value: requiredDays, kind: 'total', displayValue: `${requiredDays}d` },
            { label: '− Days Served', value: Math.min(servedDays, requiredDays), kind: 'negative', displayValue: `−${Math.min(servedDays, requiredDays)}d` },
            { label: '− Leave Offset', value: Math.min(leaveOffsetDays, rawShortfall), kind: 'negative', displayValue: `−${Math.min(leaveOffsetDays, rawShortfall)}d` },
            { label: 'Net Buyout', value: netShortfall, kind: 'total', displayValue: `${netShortfall}d` },
          ]}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <CopyResultButton
          text={`${pack.shortLabel} Notice Buyout: ${formatMoney(buyoutAmount, pack.currencySymbol)} (${netShortfall} net shortfall days @ ${formatMoney(dailyRate, pack.currencySymbol, 2)}/day)`}
        />
        <button
          type="button"
          onClick={() =>
            downloadCSV(
              `peopleofficer-notice-buyout-${pack.code.toLowerCase()}.csv`,
              ['US Jurisdiction', 'Monthly Pay Basis', 'Required Notice Days', 'Days Served', 'Leave Offset', 'Net Shortfall Days', 'Buyout Amount'],
              [[pack.name, monthlyPay, requiredDays, servedDays, leaveOffsetDays, netShortfall, Math.round(buyoutAmount)]]
            )
          }
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-950 hover:bg-blue-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export CSV</span>
        </button>
      </div>
    </div>
  );
}

/* 14. Recruiting Funnel Yield, Time-to-Fill & Quality of Hire Calculator */
function TaFunnelQohCalculator() {
  const [timeToFillDays, setTimeToFillDays] = useState(44);
  const [timeToHireDays, setTimeToHireDays] = useState(29);
  const [applicants, setApplicants] = useState(180);
  const [screens, setScreens] = useState(42);
  const [interviews, setInterviews] = useState(14);
  const [offers, setOffers] = useState(5);
  const [accepted, setAccepted] = useState(4);
  const [firstYearRetentionPct, setFirstYearRetentionPct] = useState(88);
  const [managerSatPct, setManagerSatPct] = useState(85);
  const [rampAttainmentPct, setRampAttainmentPct] = useState(82);

  const safeAccepted = Math.max(accepted, 0);
  const offerAcceptRate = offers > 0 ? (safeAccepted / offers) * 100 : 0;
  const applicantsPerHire = safeAccepted > 0 ? applicants / safeAccepted : 0;
  const qohScore = (firstYearRetentionPct + managerSatPct + rampAttainmentPct) / 3;
  const sourcingLeadDays = Math.max(0, timeToFillDays - timeToHireDays);

  const summaryText = `PeopleOfficer TA Funnel & QoH: OAR ${offerAcceptRate.toFixed(1)}% | QoH ${qohScore.toFixed(1)}/100 | Time-to-Fill ${timeToFillDays}d vs Time-to-Hire ${timeToHireDays}d | ${applicantsPerHire.toFixed(1)} applicants/hire.`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <NumberField label="Time-to-Fill (Req → Accept Days)" value={timeToFillDays} onChange={setTimeToFillDays} min={1} max={365} />
        <NumberField label="Time-to-Hire (Apply → Accept Days)" value={timeToHireDays} onChange={setTimeToHireDays} min={1} max={365} />
        <NumberField label="Total Applicants" value={applicants} onChange={setApplicants} min={1} />
        <NumberField label="Recruiter Screens" value={screens} onChange={setScreens} min={0} />
        <NumberField label="Final / Panel Interviews" value={interviews} onChange={setInterviews} min={0} />
        <NumberField label="Formal Offers Extended" value={offers} onChange={setOffers} min={0} />
        <NumberField label="Offers Accepted (Joined)" value={accepted} onChange={setAccepted} min={0} />
        <NumberField label="1st-Yr New Hire Retention (%)" value={firstYearRetentionPct} onChange={setFirstYearRetentionPct} min={0} max={100} />
        <NumberField label="Hiring Manager Satisfaction (%)" value={managerSatPct} onChange={setManagerSatPct} min={0} max={100} />
        <NumberField label="90-Day Ramp Attainment (%)" value={rampAttainmentPct} onChange={setRampAttainmentPct} min={0} max={100} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 border-t border-slate-200">
        <StatResult label="Offer Acceptance Rate" value={`${offerAcceptRate.toFixed(1)}%`} sub={`${safeAccepted} accepted of ${offers} offers`} highlight />
        <StatResult label="Quality of Hire (QoH)" value={`${qohScore.toFixed(1)} / 100`} sub={qohScore >= 85 ? 'High-performing cohort' : qohScore >= 75 ? 'Healthy onboarding norm' : 'Audit rubric & ramp'} />
        <StatResult label="TTF vs. TTH Gap" value={`${timeToFillDays}d / ${timeToHireDays}d`} sub={`${sourcingLeadDays}d pre-apply intake & sourcing`} />
        <StatResult label="Applicants per Hire" value={applicantsPerHire > 0 ? `${applicantsPerHire.toFixed(1)} : 1` : '—'} sub={`${applicants} total candidates reviewed`} />
      </div>

      <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2.5">
        <div className="text-xs font-semibold text-slate-800">Recruiting Pipeline Conversion Funnel</div>
        <RecruitingFunnelChartSVG
          title="Recruiting Funnel Pass-Through Yield"
          stages={[
            { label: '01. Applicants', count: applicants, colorClass: 'bg-slate-400' },
            { label: '02. Recruiter Screens', count: screens, colorClass: 'bg-blue-900' },
            { label: '03. Final Interviews', count: interviews, colorClass: 'bg-blue-950' },
            { label: '04. Offers Extended', count: offers, colorClass: 'bg-amber-600' },
            { label: '05. Offers Accepted', count: accepted, colorClass: 'bg-teal-700' },
          ]}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <CopyResultButton text={summaryText} />
        <button
          type="button"
          onClick={() =>
            downloadCSV(
              'peopleofficer-ta-funnel-qoh.csv',
              ['Stage / Metric', 'Value'],
              [
                ['Applicants', applicants],
                ['Recruiter Screens', screens],
                ['Final Interviews', interviews],
                ['Offers Extended', offers],
                ['Offers Accepted', accepted],
                ['Offer Acceptance Rate (%)', offerAcceptRate.toFixed(1)],
                ['Time-to-Fill (Days)', timeToFillDays],
                ['Time-to-Hire (Days)', timeToHireDays],
                ['Quality of Hire Score (/100)', qohScore.toFixed(1)],
              ]
            )
          }
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-950 hover:bg-blue-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export CSV</span>
        </button>
      </div>
    </div>
  );
}

/* 15. Human Capital ROI (HCROI), Revenue/FTE, Absenteeism & Internal Mobility Calculator */
function HcroiAbsenteeismCalculator({ pack }: { pack: typeof COUNTRY_PACKS['US_FED'] }) {
  const defaultTotalLabor = pack.defaultAnnualSalary * 250;
  const [totalFte, setTotalFte] = useState(250);
  const [annualRevenue, setAnnualRevenue] = useState(Math.round(defaultTotalLabor * 3));
  const [nonWageOpex, setNonWageOpex] = useState(Math.round(defaultTotalLabor * 1.2));
  const [totalEmploymentCost, setTotalEmploymentCost] = useState(defaultTotalLabor);
  const [scheduledWorkdays, setScheduledWorkdays] = useState(22);
  const [unplannedAbsentDays, setUnplannedAbsentDays] = useState(145);
  const [totalRolesFilled, setTotalRolesFilled] = useState(40);
  const [internalFills, setInternalFills] = useState(11);

  useEffect(() => {
    const base = pack.defaultAnnualSalary * 250;
    setTotalEmploymentCost(base);
    setAnnualRevenue(Math.round(base * 3));
    setNonWageOpex(Math.round(base * 1.2));
  }, [pack.code, pack.defaultAnnualSalary]);

  const safeLabor = Math.max(totalEmploymentCost, 1);
  const safeFte = Math.max(totalFte, 1);
  const hcroi = (annualRevenue - nonWageOpex) / safeLabor;
  const hcvaPerFte = (annualRevenue - nonWageOpex - totalEmploymentCost) / safeFte;
  const scheduledPersonDays = Math.max(safeFte * scheduledWorkdays, 1);
  const absenteeismRate = (unplannedAbsentDays / scheduledPersonDays) * 100;
  const internalMobilityRate = totalRolesFilled > 0 ? (internalFills / totalRolesFilled) * 100 : 0;
  const externalHires = Math.max(0, totalRolesFilled - internalFills);

  const summaryText = `PeopleOfficer Executive Scorecard (${pack.shortLabel}): HCROI ${hcroi.toFixed(2)}x | HCVA/FTE ${formatMoney(hcvaPerFte, pack.currencySymbol)} | Absenteeism ${absenteeismRate.toFixed(2)}% | Internal Mobility ${internalMobilityRate.toFixed(1)}%.`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <NumberField label="Total Active FTE" value={totalFte} onChange={setTotalFte} min={1} />
        <NumberField label={`Annual Revenue (${pack.currencyCode})`} value={annualRevenue} onChange={setAnnualRevenue} min={0} step={50000} />
        <NumberField label={`Non-Wage OpEx (${pack.currencyCode})`} value={nonWageOpex} onChange={setNonWageOpex} min={0} step={50000} />
        <NumberField label={`Total Employment Cost (${pack.currencyCode})`} value={totalEmploymentCost} onChange={setTotalEmploymentCost} min={1} step={50000} />
        <NumberField label="Scheduled Workdays / Month" value={scheduledWorkdays} onChange={setScheduledWorkdays} min={1} max={31} />
        <NumberField label="Unplanned Absent Days (Month)" value={unplannedAbsentDays} onChange={setUnplannedAbsentDays} min={0} />
        <NumberField label="Total Roles Filled (Year)" value={totalRolesFilled} onChange={setTotalRolesFilled} min={0} />
        <NumberField label="Internal Transfers / Promotions" value={internalFills} onChange={setInternalFills} min={0} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 border-t border-slate-200">
        <StatResult label="Human Capital ROI" value={`${hcroi.toFixed(2)}x`} sub={`${formatMoney(hcroi, pack.currencySymbol, 2)} return per 1 unit spent`} highlight />
        <StatResult label="Human Capital Value Added" value={formatMoney(hcvaPerFte, pack.currencySymbol)} sub="Net value added per FTE" />
        <StatResult label="Workforce Absenteeism" value={`${absenteeismRate.toFixed(2)}%`} sub={`${unplannedAbsentDays} of ${scheduledPersonDays.toLocaleString()} workdays`} />
        <StatResult label="Internal Mobility Rate" value={`${internalMobilityRate.toFixed(1)}%`} sub={`${internalFills} internal vs ${externalHires} external`} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
          <div className="text-xs font-semibold text-slate-800">Revenue Allocation: OpEx vs. Talent Cost vs. Net HCVA</div>
          <SegmentedCostBar
            title="Revenue Value Allocation"
            segments={[
              {
                label: 'Non-Wage OpEx',
                value: Math.max(0, nonWageOpex),
                formattedValue: formatMoney(nonWageOpex, pack.currencySymbol),
                colorClass: 'bg-slate-400',
              },
              {
                label: 'Total Labor Cost',
                value: Math.max(0, totalEmploymentCost),
                formattedValue: formatMoney(totalEmploymentCost, pack.currencySymbol),
                colorClass: 'bg-amber-600',
              },
              {
                label: 'Net Pre-Tax Profit (HCVA)',
                value: Math.max(0, annualRevenue - nonWageOpex - totalEmploymentCost),
                formattedValue: formatMoney(Math.max(0, annualRevenue - nonWageOpex - totalEmploymentCost), pack.currencySymbol),
                colorClass: 'bg-teal-700',
              },
            ]}
          />
        </div>

        <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
          <div className="text-xs font-semibold text-slate-800">Talent Fill Source: Internal Mobility vs. External Hires</div>
          <DonutSplitChartSVG
            title="Internal Mobility vs External Hiring Split"
            centerLabel={`${internalMobilityRate.toFixed(0)}%`}
            centerSub="Internal Fill"
            segments={[
              { label: 'Internal Transfers & Promotions', value: internalFills, color: '#0F766E' },
              { label: 'External Hires', value: externalHires, color: '#172554' },
            ]}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <CopyResultButton text={summaryText} />
        <button
          type="button"
          onClick={() =>
            downloadCSV(
              `peopleofficer-hcroi-scorecard-${pack.code.toLowerCase()}.csv`,
              ['Metric', 'Value', 'Country Baseline'],
              [
                ['Human Capital ROI (x)', hcroi.toFixed(2), pack.name],
                [`Human Capital Value Added / FTE (${pack.currencyCode})`, Math.round(hcvaPerFte), pack.name],
                ['Absenteeism Rate (%)', absenteeismRate.toFixed(2), pack.name],
                ['Internal Mobility Rate (%)', internalMobilityRate.toFixed(1), pack.name],
              ]
            )
          }
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-950 hover:bg-blue-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export CSV</span>
        </button>
      </div>
    </div>
  );
}

/* 16. US Final Paycheck & Exit Settlement Builder */
function FullFinalSettlementCalculator({ pack }: { pack: typeof COUNTRY_PACKS['US_FED'] }) {
  const defaultGrossMonthly = Math.round(pack.defaultAnnualSalary / 12);
  const [monthlyGross, setMonthlyGross] = useState(defaultGrossMonthly);
  const [workedFinalDays, setWorkedFinalDays] = useState(18);
  const [monthDays, setMonthDays] = useState(30);
  const [unusedPtoDays, setUnusedPtoDays] = useState(10);
  const [serviceYears, setServiceYears] = useState(5);
  const [weeksPerYear, setWeeksPerYear] = useState(pack.code === 'NJ' ? 1 : 0);
  const [bonusOrWarn, setBonusOrWarn] = useState(0);
  const [authorizedDeductions, setAuthorizedDeductions] = useState(0);

  useEffect(() => {
    setMonthlyGross(Math.round(pack.defaultAnnualSalary / 12));
    setWeeksPerYear(pack.code === 'NJ' ? 1 : 0);
  }, [pack.code, pack.defaultAnnualSalary]);

  const safeMonthDays = Math.max(monthDays, 1);
  const dailyGross = monthlyGross / safeMonthDays;
  const proratedFinalPay = dailyGross * Math.max(0, workedFinalDays);
  const ptoPayout = dailyGross * Math.max(0, unusedPtoDays);
  const weeklyBase = (monthlyGross * 12) / 52;
  const severanceEstimate = weeklyBase * Math.max(0, weeksPerYear) * Math.max(0, serviceYears);

  const totalEarnings = proratedFinalPay + ptoPayout + severanceEstimate + Math.max(0, bonusOrWarn);
  const totalDeductions = Math.max(0, authorizedDeductions);
  const netFinalPay = totalEarnings - totalDeductions;

  const deadlineNote =
    pack.code === 'CA' || pack.code === 'CO' || pack.code === 'MA'
      ? 'Same day on involuntary termination (strict state penalty applies for late paychecks).'
      : pack.code === 'TX'
      ? '6 calendar days for involuntary discharge; next regular payday if voluntary quit.'
      : 'Next regular scheduled payday (check state PTO payout policy).';

  const summaryText = `${pack.name} Final Paycheck & Exit Settlement: Net Payable ${formatMoney(netFinalPay, '$')} (Final Wages ${formatMoney(proratedFinalPay, '$')} + PTO ${formatMoney(ptoPayout, '$')} + Severance ${formatMoney(severanceEstimate, '$')} − Deductions ${formatMoney(totalDeductions, '$')}).`;

  return (
    <div className="space-y-6">
      <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700 leading-relaxed">
        <span className="font-semibold text-slate-900">{pack.name} Final Paycheck Rule: </span>
        {deadlineNote}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <NumberField label="Monthly Gross Salary (USD)" value={monthlyGross} onChange={setMonthlyGross} min={0} step={250} />
        <NumberField label="Days Worked (Final Month)" value={workedFinalDays} onChange={setWorkedFinalDays} min={0} max={31} />
        <NumberField label="Month Calendar Days" value={monthDays} onChange={setMonthDays} min={26} max={31} />
        <NumberField label="Accrued Unused PTO (Days)" value={unusedPtoDays} onChange={setUnusedPtoDays} min={0} max={120} />
        <NumberField label="Completed Service (Years)" value={serviceYears} onChange={setServiceYears} min={0} max={45} step={0.5} />
        <NumberField label="Severance (Weeks / Year)" value={weeksPerYear} onChange={setWeeksPerYear} min={0} max={8} step={0.5} />
        <NumberField label="Bonus / WARN Notice Pay (USD)" value={bonusOrWarn} onChange={setBonusOrWarn} min={0} step={250} />
        <NumberField label="Authorized Deductions (USD)" value={authorizedDeductions} onChange={setAuthorizedDeductions} min={0} step={100} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 border-t border-slate-200">
        <StatResult
          label="Net Final Paycheck (Pre-Tax)"
          value={formatMoney(netFinalPay, '$')}
          sub={`Earnings ${formatMoney(totalEarnings, '$')} − Deductions ${formatMoney(totalDeductions, '$')}`}
          highlight
        />
        <StatResult label="Prorated Final Wages" value={formatMoney(proratedFinalPay, '$')} sub={`${workedFinalDays} of ${safeMonthDays} days worked`} />
        <StatResult label="Accrued PTO Payout" value={formatMoney(ptoPayout, '$')} sub={`${unusedPtoDays} unused days`} />
        <StatResult label="Severance / WARN" value={formatMoney(severanceEstimate + bonusOrWarn, '$')} sub={`${weeksPerYear} wk/yr × ${serviceYears.toFixed(1)} yrs`} />
      </div>

      <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
        <div className="text-xs font-semibold text-slate-800">Final Paycheck Settlement Bridge ({pack.shortLabel})</div>
        <WaterfallChartSVG
          title={`${pack.name} Final Paycheck Settlement Waterfall`}
          steps={[
            { label: 'Final Wages', value: Math.round(proratedFinalPay), kind: 'total', displayValue: formatMoney(proratedFinalPay, '$') },
            { label: '+ PTO Payout', value: Math.round(ptoPayout), kind: 'positive', displayValue: `+${formatMoney(ptoPayout, '$')}` },
            { label: '+ Sev/WARN', value: Math.round(severanceEstimate + bonusOrWarn), kind: 'positive', displayValue: `+${formatMoney(severanceEstimate + bonusOrWarn, '$')}` },
            { label: '− Deductions', value: Math.round(totalDeductions), kind: 'negative', displayValue: `−${formatMoney(totalDeductions, '$')}` },
            { label: 'Net Pay', value: Math.round(Math.max(0, netFinalPay)), kind: 'total', displayValue: formatMoney(netFinalPay, '$') },
          ]}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2 no-print">
        <CopyResultButton text={summaryText} />
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Printer className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Print Exit Summary (PDF)</span>
        </button>
        <button
          type="button"
          onClick={() =>
            downloadCSV(
              `peopleofficer-us-final-paycheck-${pack.code.toLowerCase()}.csv`,
              ['Settlement Line Item', 'Amount (USD)', 'Rule / Basis'],
              [
                ['Prorated Final Month Wages', Math.round(proratedFinalPay), `${workedFinalDays}/${safeMonthDays} days on ${monthlyGross}`],
                ['Accrued PTO Payout', Math.round(ptoPayout), `${unusedPtoDays} days`],
                ['Severance Estimate', Math.round(severanceEstimate), `${weeksPerYear} wk/yr × ${serviceYears} yrs`],
                ['Bonus / WARN Notice Pay', Math.round(bonusOrWarn), 'Additional earnings'],
                ['Less: Authorized Deductions', -Math.round(totalDeductions), 'Lawful payroll deduction'],
                ['NET FINAL PAYABLE (PRE-TAX)', Math.round(netFinalPay), pack.name],
              ]
            )
          }
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-950 hover:bg-blue-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export Final Pay CSV</span>
        </button>
      </div>
    </div>
  );
}

/* Shared Form & Stat Building Blocks */
function NumberField({
  label,
  value,
  onChange,
  min = 0,
  max,
  step = 1,
}: {
  label: string;
  value: number;
  onChange: (val: number) => void;
  min?: number;
  max?: number;
  step?: number;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="block text-xs font-medium text-slate-600">{label}</span>
      <input
        type="number"
        value={Number.isNaN(value) ? '' : value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => {
          const parsed = parseFloat(e.target.value);
          onChange(Number.isNaN(parsed) ? 0 : parsed);
        }}
        className="w-full px-3 py-2 text-sm font-medium text-slate-900 bg-white border border-slate-300 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
      />
    </label>
  );
}

function StatResult({
  label,
  value,
  sub,
  highlight = false,
}: {
  label: string;
  value: string;
  sub: string;
  highlight?: boolean;
}) {
  return (
    <div className={`p-4 rounded-lg border ${highlight ? 'bg-blue-950 text-white border-blue-950' : 'bg-slate-50 text-slate-900 border-slate-200'}`}>
      <div className={`text-xs font-medium ${highlight ? 'text-blue-200' : 'text-slate-500'}`}>{label}</div>
      <div className="mt-1 text-2xl font-bold tracking-tight tabular-nums">{value}</div>
      <div className={`mt-1 text-xs ${highlight ? 'text-blue-100/90' : 'text-slate-600'}`}>{sub}</div>
    </div>
  );
}
