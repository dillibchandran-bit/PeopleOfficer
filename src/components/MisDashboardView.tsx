import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Check,
  Copy,
  Download,
  FileSpreadsheet,
  FileText,
  Printer,
  RotateCcw,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import { COUNTRY_PACKS } from '../data/countries';
import {
  BASELINE_MIS_ROSTER,
  MIS_CADENCES,
  MIS_FORMULAS,
  MIS_GOVERNANCE_DOCS,
  MisRosterRecord,
  STARTER_CSV_SCHEMAS,
} from '../data/mis';
import { CountryCode } from '../types/hr';
import { downloadCSV, downloadTextFile, formatMoney } from '../utils/export';
import {
  DonutSplitChartSVG,
  MisCadenceFlowSVG,
  OrgTreeDiagramSVG,
  WaterfallChartSVG,
} from './HrCharts';

interface MisDashboardViewProps {
  activeCountry: CountryCode;
  onOpenTool: (toolId: string) => void;
  onOpenCountry: (code: CountryCode) => void;
}

type StudioTab = 'dashboard' | 'cadence' | 'governance';
type CadenceFilter = 'All' | 'Weekly' | 'Monthly' | 'Quarterly' | 'Annual';

function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

function normalizeCountry(raw: string): CountryCode {
  const upper = raw.trim().toUpperCase();
  if (upper in COUNTRY_PACKS) return upper as CountryCode;
  if (upper === 'CALIFORNIA') return 'CA';
  if (upper === 'NEW YORK') return 'NY';
  if (upper === 'TEXAS') return 'TX';
  if (upper === 'WASHINGTON') return 'WA';
  if (upper === 'MASSACHUSETTS') return 'MA';
  if (upper === 'FLORIDA') return 'FL';
  if (upper === 'ILLINOIS') return 'IL';
  if (upper === 'COLORADO') return 'CO';
  if (upper === 'NEW JERSEY') return 'NJ';
  return 'US_FED';
}

function parseRosterCsv(csvText: string): MisRosterRecord[] {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length < 2) return [];

  const headers = parseCsvLine(lines[0]).map((h) => h.toLowerCase().replace(/[^a-z0-9]/g, ''));
  const findCol = (aliases: string[]) => headers.findIndex((h) => aliases.includes(h));

  const idxId = findCol(['empid', 'employeeid', 'id']);
  const idxDept = findCol(['department', 'dept', 'team', 'costcenter']);
  const idxLevel = findCol(['rolelevel', 'level', 'grade', 'band']);
  const idxCountry = findCol(['state', 'statecode', 'country', 'countrycode', 'jurisdiction', 'location']);
  const idxGender = findCol(['gender', 'sex']);
  const idxType = findCol(['employmenttype', 'workertype', 'type']);
  const idxStatus = findCol(['status', 'employmentstatus']);
  const idxHire = findCol(['hiredate', 'doj', 'startdate', 'joindate']);
  const idxExit = findCol(['exitdate', 'lwd', 'terminationdate', 'lastworkingday']);
  const idxExitCat = findCol(['exitcategory', 'exittype', 'separationtype']);
  const idxSalary = findCol(['annualbaseusd', 'annualsalary', 'basesalary', 'salary', 'ctc']);
  const idxMid = findCol(['bandmidpointusd', 'bandmidpoint', 'midpoint']);
  const idxMgr = findCol(['managerid', 'manager']);

  const records: MisRosterRecord[] = [];
  for (let i = 1; i < lines.length; i++) {
    const cols = parseCsvLine(lines[i]);
    if (cols.length < 2) continue;

    const rawSal = idxSalary >= 0 ? parseFloat(cols[idxSalary].replace(/[^0-9.]/g, '')) : 0;
    const annualBaseUsd = Number.isFinite(rawSal) && rawSal > 0 ? rawSal : 60000;
    const rawMid = idxMid >= 0 ? parseFloat(cols[idxMid].replace(/[^0-9.]/g, '')) : 0;
    const bandMidpointUsd = Number.isFinite(rawMid) && rawMid > 0 ? rawMid : annualBaseUsd;

    const rawLevel = (idxLevel >= 0 ? cols[idxLevel] : '').toLowerCase();
    let roleLevel: MisRosterRecord['roleLevel'] = 'IC-1/2';
    if (rawLevel.includes('dir') || rawLevel.includes('vp') || rawLevel.includes('exec')) {
      roleLevel = 'Director+';
    } else if (rawLevel.includes('mgr') || rawLevel.includes('manager')) {
      roleLevel = 'Manager';
    } else if (rawLevel.includes('sr') || rawLevel.includes('senior') || rawLevel.includes('lead')) {
      roleLevel = 'Senior/Lead';
    }

    const rawGender = (idxGender >= 0 ? cols[idxGender] : '').toLowerCase();
    let gender: MisRosterRecord['gender'] = 'Non-Binary / Undisclosed';
    if (rawGender.startsWith('f')) gender = 'Female';
    else if (rawGender.startsWith('m')) gender = 'Male';

    const rawStatus = (idxStatus >= 0 ? cols[idxStatus] : 'Active').toLowerCase();
    const exitDateVal = idxExit >= 0 ? cols[idxExit] : '';
    const status: MisRosterRecord['status'] =
      rawStatus.includes('exit') || rawStatus.includes('term') || rawStatus.includes('inactive') || Boolean(exitDateVal)
        ? 'Exited'
        : 'Active';

    const rawExitCat = (idxExitCat >= 0 ? cols[idxExitCat] : '').toLowerCase();
    let exitCategory: MisRosterRecord['exitCategory'] | undefined;
    if (status === 'Exited') {
      if (rawExitCat.includes('invol')) exitCategory = 'Involuntary';
      else if (rawExitCat.includes('other') || rawExitCat.includes('non')) exitCategory = 'Voluntary-Other';
      else exitCategory = 'Voluntary-Regrettable';
    }

    const rawType = (idxType >= 0 ? cols[idxType] : 'FTE').toLowerCase();
    const employmentType: MisRosterRecord['employmentType'] =
      rawType.includes('contract') || rawType.includes('1099') ? 'Contractor' : 'FTE';

    records.push({
      empId: (idxId >= 0 && cols[idxId]) || `ROW-${i}`,
      department: (idxDept >= 0 && cols[idxDept]) || 'General',
      roleLevel,
      country: idxCountry >= 0 ? normalizeCountry(cols[idxCountry]) : 'US_FED',
      gender,
      employmentType,
      status,
      hireDate: (idxHire >= 0 && cols[idxHire]) || '2024-01-01',
      exitDate: exitDateVal || undefined,
      exitCategory,
      annualBaseUsd,
      bandMidpointUsd,
      managerId: (idxMgr >= 0 && cols[idxMgr]) || 'EXEC-01',
    });
  }

  return records;
}

function daysBetween(startIso: string, endIso: string): number {
  const s = new Date(startIso).getTime();
  const e = new Date(endIso).getTime();
  if (!Number.isFinite(s) || !Number.isFinite(e)) return 365;
  return Math.max(0, Math.round((e - s) / 86400000));
}

export const MisDashboardView: React.FC<MisDashboardViewProps> = ({
  activeCountry,
  onOpenTool,
  onOpenCountry,
}) => {
  const [studioTab, setStudioTab] = useState<StudioTab>('dashboard');
  const [roster, setRoster] = useState<MisRosterRecord[]>(BASELINE_MIS_ROSTER);
  const [isCustomRoster, setIsCustomRoster] = useState(false);
  const [deptFilter, setDeptFilter] = useState<string>('All');
  const [countryFilter, setCountryFilter] = useState<'ALL' | CountryCode>('ALL');
  const [showPasteBox, setShowPasteBox] = useState(false);
  const [csvInput, setCsvInput] = useState('');
  const [csvError, setCsvError] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [cadenceFilter, setCadenceFilter] = useState<CadenceFilter>('All');
  const [selectedDocId, setSelectedDocId] = useState<string>(MIS_GOVERNANCE_DOCS[0].id);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const markCopied = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleCsvApply = (raw: string) => {
    const parsed = parseRosterCsv(raw);
    if (parsed.length === 0) {
      setCsvError('Could not detect valid roster rows. Ensure a header row with at least Department and Salary/Status is included.');
      return;
    }
    setCsvError(null);
    setRoster(parsed);
    setIsCustomRoster(true);
    setDeptFilter('All');
    setCountryFilter('ALL');
    setShowPasteBox(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        handleCsvApply(reader.result);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleResetBaseline = () => {
    setRoster(BASELINE_MIS_ROSTER);
    setIsCustomRoster(false);
    setDeptFilter('All');
    setCountryFilter('ALL');
    setCsvError(null);
  };

  const departments = useMemo(
    () => ['All', ...Array.from(new Set(roster.map((r) => r.department))).sort()],
    [roster]
  );

  const filteredRoster = useMemo(
    () =>
      roster.filter((r) => {
        const dMatch = deptFilter === 'All' || r.department === deptFilter;
        const cMatch = countryFilter === 'ALL' || r.country === countryFilter;
        return dMatch && cMatch;
      }),
    [roster, deptFilter, countryFilter]
  );

  const refDateIso = '2026-11-16';

  const metrics = useMemo(() => {
    const fteRecords = filteredRoster.filter((r) => r.employmentType === 'FTE');
    const activeFte = fteRecords.filter((r) => r.status === 'Active');
    const exitedFte = fteRecords.filter((r) => r.status === 'Exited');
    const contractors = filteredRoster.filter((r) => r.employmentType === 'Contractor' && r.status === 'Active');

    const totalActive = activeFte.length;
    const totalExited = exitedFte.length;
    const regrettableExits = exitedFte.filter((r) => r.exitCategory === 'Voluntary-Regrettable').length;
    const otherVolExits = exitedFte.filter((r) => r.exitCategory === 'Voluntary-Other').length;
    const involExits = exitedFte.filter((r) => r.exitCategory === 'Involuntary').length;

    const avgHeadcount = Math.max(1, (totalActive + (totalActive + totalExited)) / 2);
    const totalTurnoverPct = (totalExited / avgHeadcount) * 100;
    const regrettablePct = (regrettableExits / avgHeadcount) * 100;

    const earlyExits = exitedFte.filter((r) => daysBetween(r.hireDate, r.exitDate ?? refDateIso) < 365).length;
    const earlyExitSharePct = totalExited > 0 ? (earlyExits / totalExited) * 100 : 0;

    const tenuresYrs = activeFte.map((r) => daysBetween(r.hireDate, refDateIso) / 365);
    const avgTenureYrs = tenuresYrs.length > 0 ? tenuresYrs.reduce((a, b) => a + b, 0) / tenuresYrs.length : 0;

    const tenureBuckets = {
      under1: tenuresYrs.filter((t) => t < 1).length,
      oneToThree: tenuresYrs.filter((t) => t >= 1 && t < 3).length,
      threePlus: tenuresYrs.filter((t) => t >= 3).length,
    };

    const distinctManagers = new Set(activeFte.map((r) => r.managerId).filter(Boolean)).size;
    const spanOfControl = distinctManagers > 0 ? totalActive / distinctManagers : totalActive;

    const recentHires = fteRecords.filter((r) => daysBetween(r.hireDate, refDateIso) <= 365).length;
    const openingHeadcount = Math.max(0, totalActive - recentHires + totalExited);

    const mgrMap = new Map<string, { managerId: string; department: string; directReports: number }>();
    for (const r of activeFte) {
      const mId = r.managerId || 'EXEC-01';
      const existing = mgrMap.get(mId) ?? { managerId: mId, department: r.department, directReports: 0 };
      existing.directReports += 1;
      mgrMap.set(mId, existing);
    }
    const managerNodes = Array.from(mgrMap.values()).sort((a, b) => b.directReports - a.directReports);

    const annualBaseTotal = activeFte.reduce((s, r) => s + r.annualBaseUsd, 0);
    const annualBurdenTotal = activeFte.reduce((s, r) => {
      const burdenPct = COUNTRY_PACKS[r.country]?.employerBurdenPct ?? 16.5;
      return s + r.annualBaseUsd * (burdenPct / 100);
    }, 0);
    const loadedPayrollTotal = annualBaseTotal + annualBurdenTotal;

    const compaRatios = activeFte.map((r) => (r.bandMidpointUsd > 0 ? (r.annualBaseUsd / r.bandMidpointUsd) * 100 : 100));
    const avgCompaRatio = compaRatios.length > 0 ? compaRatios.reduce((a, b) => a + b, 0) / compaRatios.length : 100;
    const underBandCount = compaRatios.filter((c) => c < 85).length;
    const overBandCount = compaRatios.filter((c) => c > 115).length;

    // Department aggregation
    const deptMap = new Map<
      string,
      { dept: string; active: number; exited: number; baseUsd: number; loadedUsd: number }
    >();
    for (const r of fteRecords) {
      const curr = deptMap.get(r.department) ?? {
        dept: r.department,
        active: 0,
        exited: 0,
        baseUsd: 0,
        loadedUsd: 0,
      };
      if (r.status === 'Active') {
        const burdenPct = COUNTRY_PACKS[r.country]?.employerBurdenPct ?? 16.5;
        curr.active += 1;
        curr.baseUsd += r.annualBaseUsd;
        curr.loadedUsd += r.annualBaseUsd * (1 + burdenPct / 100);
      } else {
        curr.exited += 1;
      }
      deptMap.set(r.department, curr);
    }
    const deptBreakdown = Array.from(deptMap.values()).sort((a, b) => b.loadedUsd - a.loadedUsd);
    const maxDeptLoaded = Math.max(1, ...deptBreakdown.map((d) => d.loadedUsd));

    // Gender pay check by active FTE
    const femalePay = activeFte.filter((r) => r.gender === 'Female').map((r) => r.annualBaseUsd);
    const malePay = activeFte.filter((r) => r.gender === 'Male').map((r) => r.annualBaseUsd);
    const femaleSharePct = totalActive > 0 ? (femalePay.length / totalActive) * 100 : 0;
    const avgCompaFemale =
      activeFte.filter((r) => r.gender === 'Female').length > 0
        ? activeFte
            .filter((r) => r.gender === 'Female')
            .reduce((s, r) => s + (r.annualBaseUsd / Math.max(1, r.bandMidpointUsd)) * 100, 0) /
          activeFte.filter((r) => r.gender === 'Female').length
        : 100;
    const avgCompaMale =
      activeFte.filter((r) => r.gender === 'Male').length > 0
        ? activeFte
            .filter((r) => r.gender === 'Male')
            .reduce((s, r) => s + (r.annualBaseUsd / Math.max(1, r.bandMidpointUsd)) * 100, 0) /
          activeFte.filter((r) => r.gender === 'Male').length
        : 100;

    return {
      totalActive,
      totalExited,
      recentHires,
      openingHeadcount,
      managerNodes,
      contractors: contractors.length,
      regrettableExits,
      otherVolExits,
      involExits,
      totalTurnoverPct,
      regrettablePct,
      earlyExits,
      earlyExitSharePct,
      avgTenureYrs,
      tenureBuckets,
      spanOfControl,
      annualBaseTotal,
      annualBurdenTotal,
      loadedPayrollTotal,
      avgCompaRatio,
      underBandCount,
      overBandCount,
      deptBreakdown,
      maxDeptLoaded,
      femaleCount: femalePay.length,
      maleCount: malePay.length,
      femaleSharePct,
      avgCompaFemale,
      avgCompaMale,
    };
  }, [filteredRoster]);

  const handleCopyBoardNarrative = () => {
    const summary = [
      `EXECUTIVE HR & WORKFORCE MIS BRIEF (${isCustomRoster ? 'Uploaded Local Roster' : 'Baseline Cohort'})`,
      `Filter: ${deptFilter} · ${countryFilter} | Report Date: ${refDateIso}`,
      '',
      `1. Headcount & Org Shape: ${metrics.totalActive} Active FTE (${metrics.contractors} Contractors), Avg Tenure ${metrics.avgTenureYrs.toFixed(1)} yrs, Manager Span ${metrics.spanOfControl.toFixed(1)}:1.`,
      `2. Attrition Split: Total Turnover ${metrics.totalTurnoverPct.toFixed(1)}% | Voluntary Regrettable ${metrics.regrettablePct.toFixed(1)}% (${metrics.regrettableExits} exits) | <1-Yr Early Attrition Share ${metrics.earlyExitSharePct.toFixed(0)}%.`,
      `3. Payroll & Statutory Load: Annual Base ${formatMoney(metrics.annualBaseTotal, '$')} + Est. Federal/State Employer Burden ${formatMoney(metrics.annualBurdenTotal, '$')} = Total Loaded Cost ${formatMoney(metrics.loadedPayrollTotal, '$')}.`,
      `4. Pay Band Health: Mean Compa-Ratio ${metrics.avgCompaRatio.toFixed(1)}% (${metrics.underBandCount} FTE below 85% band floor).`,
      '',
      'Prepared via PeopleOfficer Browser-Only HR MIS Studio',
    ].join('\n');
    markCopied('board-summary', summary);
  };

  const handleExportMisCsv = () => {
    downloadCSV(
      'peopleofficer-executive-mis-summary.csv',
      ['Department', 'Active FTE', 'Exits', 'Attrition Rate (%)', 'Annual Base (USD)', 'Loaded Payroll w/ Country Burden (USD)'],
      metrics.deptBreakdown.map((d) => {
        const avgDeptHc = Math.max(1, (d.active + d.active + d.exited) / 2);
        return [
          d.dept,
          d.active,
          d.exited,
          +((d.exited / avgDeptHc) * 100).toFixed(1),
          Math.round(d.baseUsd),
          Math.round(d.loadedUsd),
        ];
      })
    );
  };

  const filteredFormulas = useMemo(
    () =>
      cadenceFilter === 'All'
        ? MIS_FORMULAS
        : MIS_FORMULAS.filter((f) => f.cadence === cadenceFilter),
    [cadenceFilter]
  );

  const selectedGovDoc =
    MIS_GOVERNANCE_DOCS.find((d) => d.id === selectedDocId) ?? MIS_GOVERNANCE_DOCS[0];

  const handleDownloadGovWord = () => {
    const escaped = selectedGovDoc.content
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\n/g, '<br/>');
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${selectedGovDoc.title}</title></head><body style="font-family: Calibri, Arial, sans-serif; font-size: 11pt; line-height: 1.5; max-width: 720px; margin: 40px auto;">${escaped}</body></html>`;
    downloadTextFile(`${selectedGovDoc.id}.doc`, html, 'application/msword;charset=utf-8;');
  };

  return (
    <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-10 space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-8">
        <div className="max-w-2xl">
          <div className="text-xs text-slate-500 mb-2">
            HR Analytics &amp; Management Information Systems · ISO 30414 Standard · Browser-Memory Processing
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 text-balance">
            Zero-Upload HR Dashboard, Monthly MIS &amp; Governance Docs
          </h1>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Turn anonymized workforce rosters into executive headcount, attrition, statutory payroll burden, and pay-equity MIS packs—paired with standardized CSV schemas, DAX/Excel formulas, and PII governance SOPs.
          </p>
        </div>

        <div className="no-print flex items-center gap-2 text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 px-3.5 py-2 rounded-lg shrink-0">
          <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="font-semibold">100% Client-Side RAM (No Server Upload)</span>
        </div>
      </div>

      {/* Top Studio Tabs */}
      <div className="no-print flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 rounded-xl">
          <button
            type="button"
            onClick={() => setStudioTab('dashboard')}
            className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
              studioTab === 'dashboard'
                ? 'bg-white text-slate-950 font-semibold shadow-xs'
                : 'text-slate-600 hover:text-slate-950'
            }`}
          >
            01. Live Executive HR &amp; MIS Dashboard
          </button>
          <button
            type="button"
            onClick={() => setStudioTab('cadence')}
            className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
              studioTab === 'cadence'
                ? 'bg-white text-slate-950 font-semibold shadow-xs'
                : 'text-slate-600 hover:text-slate-950'
            }`}
          >
            02. MIS Cadences &amp; Excel / DAX Formulas
          </button>
          <button
            type="button"
            onClick={() => setStudioTab('governance')}
            className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
              studioTab === 'governance'
                ? 'bg-white text-slate-950 font-semibold shadow-xs'
                : 'text-slate-600 hover:text-slate-950'
            }`}
          >
            03. Starter CSV Schemas &amp; Governance SOPs
          </button>
        </div>

        {studioTab === 'dashboard' && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyBoardNarrative}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-blue-950 hover:bg-blue-900 rounded-lg cursor-pointer whitespace-nowrap"
            >
              {copiedKey === 'board-summary' ? (
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{copiedKey === 'board-summary' ? 'Board Summary Copied' : 'Copy Board Summary'}</span>
            </button>
            <button
              type="button"
              onClick={handleExportMisCsv}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Export MIS (.csv)</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Print / PDF Pack</span>
            </button>
          </div>
        )}
      </div>

      {/* TAB 1: LIVE EXECUTIVE HR & MIS DASHBOARD */}
      {studioTab === 'dashboard' && (
        <div className="space-y-8">
          {/* Dataset Source & Local Ingestion Bar */}
          <div className="no-print p-4 sm:p-5 bg-white border border-slate-200 rounded-xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-0.5">
                <div className="text-xs font-semibold text-slate-950">
                  Active Dataset: {isCustomRoster ? `Your Local Roster (${roster.length} rows in browser memory)` : `Baseline Multi-State US Cohort (${roster.length} rows · Interactive Sandbox)`}
                </div>
                <p className="text-xs text-slate-500">
                  Drop an anonymized HRIS CSV (EmpID, Department, State, Status, HireDate, ExitDate, AnnualBaseUSD) or filter the baseline cohort below.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".csv,text/csv"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-950 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer whitespace-nowrap"
                >
                  <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Upload Anonymized .CSV</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowPasteBox((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer whitespace-nowrap"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{showPasteBox ? 'Hide Paste Box' : 'Paste CSV Rows'}</span>
                </button>
                {isCustomRoster && (
                  <button
                    type="button"
                    onClick={handleResetBaseline}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reset Baseline</span>
                  </button>
                )}
              </div>
            </div>

            {showPasteBox && (
              <div className="pt-3 border-t border-slate-100 space-y-2">
                <textarea
                  rows={4}
                  value={csvInput}
                  onChange={(e) => setCsvInput(e.target.value)}
                  placeholder="EmpID,Department,RoleLevel,State,Gender,EmploymentType,Status,HireDate,ExitDate,ExitCategory,AnnualBaseUSD,BandMidpointUSD,ManagerID"
                  className="w-full p-3 font-mono text-xs text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
                />
                {csvError && <p className="text-xs text-red-700">{csvError}</p>}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCsvApply(csvInput)}
                    className="px-3.5 py-1.5 text-xs font-semibold text-white bg-blue-950 hover:bg-blue-900 rounded-lg cursor-pointer"
                  >
                    Load Into MIS Dashboard
                  </button>
                  <button
                    type="button"
                    onClick={() => setStudioTab('governance')}
                    className="text-xs font-semibold text-blue-900 hover:underline cursor-pointer"
                  >
                    Download Blank CSV Starter Schema →
                  </button>
                </div>
              </div>
            )}

            {/* Filters */}
            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-3 text-xs">
              <label className="inline-flex items-center gap-2">
                <span className="font-medium text-slate-600">Department:</span>
                <select
                  value={deptFilter}
                  onChange={(e) => setDeptFilter(e.target.value)}
                  className="px-2.5 py-1.5 font-semibold text-slate-900 bg-slate-50 border border-slate-300 rounded-md"
                >
                  {departments.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </label>

              <label className="inline-flex items-center gap-2">
                <span className="font-medium text-slate-600">US State:</span>
                <select
                  value={countryFilter}
                  onChange={(e) => setCountryFilter(e.target.value as 'ALL' | CountryCode)}
                  className="px-2.5 py-1.5 font-semibold text-slate-900 bg-slate-50 border border-slate-300 rounded-md"
                >
                  <option value="ALL">All US Jurisdictions ({roster.length} rows)</option>
                  {Array.from(new Set(roster.map((r) => r.country))).map((code) => (
                    <option key={code} value={code}>
                      {COUNTRY_PACKS[code]?.name ?? code}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {/* 4-Card Top Executive KPI Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 bg-white border border-slate-200 rounded-xl">
              <div className="text-xs text-slate-500">Active FTE · Span of Control</div>
              <div className="mt-1 text-2xl font-bold text-slate-950 tabular-nums">
                {metrics.totalActive} FTE · {metrics.spanOfControl.toFixed(1)}:1
              </div>
              <div className="mt-1 text-xs text-slate-600 tabular-nums">
                Avg Tenure {metrics.avgTenureYrs.toFixed(1)} yrs · {metrics.contractors} Contractors
              </div>
            </div>

            <div className="p-5 bg-white border border-slate-200 rounded-xl">
              <div className="text-xs text-slate-500">Regrettable Attrition · Early Churn</div>
              <div className="mt-1 text-2xl font-bold text-slate-950 tabular-nums">
                {metrics.regrettablePct.toFixed(1)}% Regrettable
              </div>
              <div className="mt-1 text-xs text-slate-600 tabular-nums">
                Total Turnover {metrics.totalTurnoverPct.toFixed(1)}% · {metrics.earlyExitSharePct.toFixed(0)}% &lt;1 yr exits
              </div>
            </div>

            <div className="p-5 bg-white border border-slate-200 rounded-xl">
              <div className="text-xs text-slate-500">Fully-Loaded Annual Payroll (Total Cost)</div>
              <div className="mt-1 text-2xl font-bold text-slate-950 tabular-nums">
                {formatMoney(metrics.loadedPayrollTotal, '$')}
              </div>
              <div className="mt-1 text-xs text-slate-600 tabular-nums">
                Base {formatMoney(metrics.annualBaseTotal, '$')} + Statutory {formatMoney(metrics.annualBurdenTotal, '$')}
              </div>
            </div>

            <div className="p-5 bg-white border border-slate-200 rounded-xl">
              <div className="text-xs text-slate-500">Pay Band Health (Compa-Ratio)</div>
              <div className="mt-1 text-2xl font-bold text-slate-950 tabular-nums">
                {metrics.avgCompaRatio.toFixed(1)}% Avg
              </div>
              <div className="mt-1 text-xs text-slate-600 tabular-nums">
                {metrics.underBandCount} below 85% floor · {metrics.overBandCount} above 115%
              </div>
            </div>
          </div>

          {/* Visual Executive Charts Row: Headcount Bridge Waterfall + Attrition Donut */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-lg font-semibold text-slate-950">
                    12-Month Headcount Movement Bridge
                  </h2>
                  <p className="text-xs text-slate-500">
                    Waterfall from estimated opening cohort through hires and separations to closing active FTE.
                  </p>
                </div>
                <span className="text-[11px] font-mono text-slate-500 tabular-nums">
                  Net {metrics.recentHires - metrics.totalExited >= 0 ? '+' : ''}
                  {metrics.recentHires - metrics.totalExited} FTE
                </span>
              </div>
              <WaterfallChartSVG
                title="12-Month Workforce Headcount Bridge Waterfall"
                steps={[
                  { label: 'Opening HC', value: metrics.openingHeadcount, kind: 'total', displayValue: `${metrics.openingHeadcount}` },
                  { label: '+ Hires (12m)', value: metrics.recentHires, kind: 'positive', displayValue: `+${metrics.recentHires}` },
                  { label: '− Voluntary', value: metrics.regrettableExits + metrics.otherVolExits, kind: 'negative', displayValue: `−${metrics.regrettableExits + metrics.otherVolExits}` },
                  { label: '− Involuntary', value: metrics.involExits, kind: 'negative', displayValue: `−${metrics.involExits}` },
                  { label: 'Closing FTE', value: metrics.totalActive, kind: 'total', displayValue: `${metrics.totalActive}` },
                ]}
              />
            </div>

            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-4">
              <div>
                <h2 className="font-display text-lg font-semibold text-slate-950">
                  Attrition Classification Mix
                </h2>
                <p className="text-xs text-slate-500">
                  Voluntary regrettable resignations separated from involuntary &amp; planned exits.
                </p>
              </div>
              <DonutSplitChartSVG
                title="Attrition Classification Donut Chart"
                centerLabel={`${metrics.totalTurnoverPct.toFixed(1)}%`}
                centerSub="Total Rate"
                segments={[
                  { label: 'Voluntary Regrettable', value: metrics.regrettableExits, color: '#D97706' },
                  { label: 'Voluntary Other', value: metrics.otherVolExits, color: '#172554' },
                  { label: 'Involuntary', value: metrics.involExits, color: '#64748B' },
                ]}
              />
            </div>
          </div>

          {/* Middle Grid: Department Payroll & Attrition Table + Splits */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Department Cost & Statutory Burden MIS + Org Span Tree */}
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-lg font-semibold text-slate-950">
                      Department Headcount, Attrition &amp; Loaded Payroll MIS
                    </h2>
                    <p className="text-xs text-slate-500">
                      Stacked bar separates Base Payroll (Navy) vs. Country Statutory Burden (Amber).
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenTool('employer-burden-cost')}
                    className="text-xs font-semibold text-blue-900 hover:underline cursor-pointer"
                  >
                    Open Burden Calculator →
                  </button>
                </div>

                <div className="overflow-x-auto border border-slate-200 rounded-lg">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                      <tr>
                        <th className="py-2.5 px-3 font-semibold">Department</th>
                        <th className="py-2.5 px-3 font-semibold text-right">Active FTE</th>
                        <th className="py-2.5 px-3 font-semibold text-right">Exits</th>
                        <th className="py-2.5 px-3 font-semibold text-right">Base Payroll</th>
                        <th className="py-2.5 px-3 font-semibold text-right">Loaded Cost</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {metrics.deptBreakdown.map((d) => {
                        const basePct = (d.baseUsd / metrics.maxDeptLoaded) * 100;
                        const burdenPct = Math.max(0, ((d.loadedUsd - d.baseUsd) / metrics.maxDeptLoaded) * 100);
                        return (
                          <tr key={d.dept}>
                            <td className="py-2.5 px-3 font-medium text-slate-900">
                              <div>{d.dept}</div>
                              <div className="mt-1 w-32 h-1.5 bg-slate-100 rounded-xs overflow-hidden flex">
                                <div className="h-full bg-blue-950" style={{ width: `${Math.max(3, basePct)}%` }} />
                                <div className="h-full bg-amber-600" style={{ width: `${burdenPct}%` }} />
                              </div>
                            </td>
                            <td className="py-2.5 px-3 text-right tabular-nums text-slate-800">{d.active}</td>
                            <td className="py-2.5 px-3 text-right tabular-nums text-slate-600">{d.exited}</td>
                            <td className="py-2.5 px-3 text-right tabular-nums text-slate-700">
                              {formatMoney(d.baseUsd, '$')}
                            </td>
                            <td className="py-2.5 px-3 text-right tabular-nums font-semibold text-slate-950">
                              {formatMoney(d.loadedUsd, '$')}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="font-display text-lg font-semibold text-slate-950">
                      Org Span-of-Control Reporting Map
                    </h2>
                    <p className="text-xs text-slate-500">
                      Auto-generated reporting hierarchy from ManagerID keys across active FTE.
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-blue-950 tabular-nums">
                    Avg Span {metrics.spanOfControl.toFixed(1)} : 1
                  </span>
                </div>
                <OrgTreeDiagramSVG
                  title="Organizational Span of Control Hierarchy Diagram"
                  nodes={metrics.managerNodes}
                  totalActiveFte={metrics.totalActive}
                />
              </div>
            </div>

            {/* Right Column: Attrition Split + Tenure + Pay Equity Check */}
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-950">
                  <BarChart3 className="w-4 h-4 text-blue-900" aria-hidden="true" />
                  <span>Attrition Breakdown &amp; Tenure Profile</span>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Voluntary Regrettable Exits</span>
                    <span className="font-semibold text-slate-950 tabular-nums">{metrics.regrettableExits}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Voluntary Other (Relocation / Study)</span>
                    <span className="font-semibold text-slate-950 tabular-nums">{metrics.otherVolExits}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Involuntary Separations</span>
                    <span className="font-semibold text-slate-950 tabular-nums">{metrics.involExits}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
                  <div className="font-semibold text-slate-900">Active Workforce Tenure</div>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
                      <div className="text-base font-bold text-slate-950 tabular-nums">{metrics.tenureBuckets.under1}</div>
                      <div className="text-[11px] text-slate-500">&lt; 1 Year</div>
                    </div>
                    <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
                      <div className="text-base font-bold text-slate-950 tabular-nums">{metrics.tenureBuckets.oneToThree}</div>
                      <div className="text-[11px] text-slate-500">1–3 Years</div>
                    </div>
                    <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
                      <div className="text-base font-bold text-slate-950 tabular-nums">{metrics.tenureBuckets.threePlus}</div>
                      <div className="text-[11px] text-slate-500">3+ Years</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-slate-950">Pay Equity &amp; Gender Split Check</h3>
                  <button
                    type="button"
                    onClick={() => onOpenTool('local-csv-audit')}
                    className="text-xs font-semibold text-blue-900 hover:underline cursor-pointer"
                  >
                    Deep Equity Audit →
                  </button>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Female Workforce Share (Active FTE)</span>
                    <span className="font-semibold text-slate-950 tabular-nums">
                      {metrics.femaleSharePct.toFixed(1)}% ({metrics.femaleCount} / {metrics.totalActive})
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Mean Band Compa-Ratio (Female vs. Male)</span>
                    <span className="font-semibold text-slate-950 tabular-nums">
                      {metrics.avgCompaFemale.toFixed(1)}% vs. {metrics.avgCompaMale.toFixed(1)}%
                    </span>
                  </div>
                </div>
                {(metrics.femaleCount < 5 || metrics.maleCount < 5) && (
                  <p className="text-[11px] text-amber-900 bg-amber-50 border border-amber-200 p-2.5 rounded-lg leading-relaxed">
                    Governance Note: At least one subgroup in the current filter has &lt; 5 FTE. Per k-anonymity privacy SOPs, do not publish subgroup median tables externally until cell size ≥ 5.
                  </p>
                )}
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500">Active Country Pack Reference:</span>
                  <button
                    type="button"
                    onClick={() => onOpenCountry(activeCountry)}
                    className="font-semibold text-blue-900 hover:underline cursor-pointer"
                  >
                    {COUNTRY_PACKS[activeCountry].name} Playbook →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MIS CADENCE PLAYBOOKS & COPYABLE FORMULAS */}
      {studioTab === 'cadence' && (
        <div className="space-y-10">
          {/* Monthly Close Process Diagram */}
          <section className="p-6 bg-white border border-slate-200 rounded-xl space-y-3">
            <div>
              <h2 className="font-display text-lg font-semibold text-slate-950">
                Monthly HR-to-Finance MIS Close Workflow
              </h2>
              <p className="text-xs text-slate-500">
                Standard 5-business-day reconciliation loop preventing conflicting headcount or payroll accruals.
              </p>
            </div>
            <MisCadenceFlowSVG />
          </section>

          {/* Reporting Cadences */}
          <section className="space-y-4">
            <div>
              <h2 className="font-display text-2xl font-semibold text-slate-950">
                Standardized HR MIS Reporting Cadences
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Operating rhythm aligning Talent Acquisition, Payroll, Finance, and the Executive Board.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {MIS_CADENCES.map((c) => (
                <div key={c.id} className="p-6 bg-white border border-slate-200 rounded-xl space-y-3">
                  <div className="text-xs text-slate-500">
                    {c.cadence} Cadence · {c.audience}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-slate-950">{c.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{c.purpose}</p>
                  <div className="pt-2 border-t border-slate-100 space-y-1.5">
                    <div className="text-xs font-semibold text-slate-900">Required MIS Tables</div>
                    <ul className="list-disc list-inside text-xs text-slate-700 space-y-1">
                      {c.requiredTables.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="text-[11px] text-slate-500 pt-1">
                    Sign-off Owner: <span className="font-semibold text-slate-800">{c.signOffOwner}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Formula Pack */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-semibold text-slate-950">
                  Audited MIS Formula Pack (Excel &amp; Power BI DAX)
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Copy exact spreadsheet and BI expressions together with audit rules to prevent HR–Finance discrepancies.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
                {(['All', 'Weekly', 'Monthly', 'Quarterly', 'Annual'] as CadenceFilter[]).map((cad) => (
                  <button
                    key={cad}
                    type="button"
                    onClick={() => setCadenceFilter(cad)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer transition-colors ${
                      cadenceFilter === cad
                        ? 'bg-white text-slate-950 font-semibold shadow-xs'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {cad}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {filteredFormulas.map((f) => (
                <article key={f.id} className="p-6 bg-white border border-slate-200 rounded-xl flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="text-xs text-slate-500">
                      {f.cadence} · {f.standard}
                    </div>
                    <h3 className="font-display text-lg font-semibold text-slate-950">{f.name}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{f.definition}</p>

                    <div className="space-y-2 pt-1">
                      <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-between gap-2">
                        <code className="font-mono text-[11px] text-slate-900 break-all">
                          Excel: {f.excelFormula}
                        </code>
                        <button
                          type="button"
                          onClick={() => markCopied(`${f.id}-xls`, f.excelFormula)}
                          className="px-2 py-1 text-[11px] font-semibold text-slate-700 bg-white border border-slate-300 rounded cursor-pointer shrink-0"
                        >
                          {copiedKey === `${f.id}-xls` ? 'Copied' : 'Copy'}
                        </button>
                      </div>

                      <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-between gap-2">
                        <code className="font-mono text-[11px] text-blue-950 break-all">
                          DAX: {f.daxOrSql}
                        </code>
                        <button
                          type="button"
                          onClick={() => markCopied(`${f.id}-dax`, f.daxOrSql)}
                          className="px-2 py-1 text-[11px] font-semibold text-slate-700 bg-white border border-slate-300 rounded cursor-pointer shrink-0"
                        >
                          {copiedKey === `${f.id}-dax` ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                    </div>

                    <div className="text-xs text-slate-600 pt-1">
                      <span className="font-semibold text-slate-900">Audit Pitfall: </span>
                      {f.auditPitfall}
                    </div>
                  </div>

                  {f.relatedToolId && (
                    <div className="pt-3 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => onOpenTool(f.relatedToolId!)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-blue-900 hover:underline cursor-pointer"
                      >
                        <span>Run Interactive Calculator</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 3: STARTER CSV SCHEMAS & GOVERNANCE SOPS */}
      {studioTab === 'governance' && (
        <div className="space-y-12">
          {/* Starter CSV Schemas */}
          <section className="space-y-5">
            <div>
              <h2 className="font-display text-2xl font-semibold text-slate-950">
                Downloadable Starter CSV Schemas &amp; Data Dictionaries
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Ready-to-use pseudonymized CSV workbooks with field validation rules for teams building clean HR MIS tracking.
              </p>
            </div>

            <div className="space-y-5">
              {STARTER_CSV_SCHEMAS.map((schema) => (
                <div key={schema.id} className="p-6 bg-white border border-slate-200 rounded-xl space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="max-w-2xl space-y-1">
                      <div className="text-xs font-mono text-slate-500">{schema.filename}</div>
                      <h3 className="font-display text-lg font-semibold text-slate-950">{schema.title}</h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{schema.description}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => downloadTextFile(schema.filename, schema.csvContent, 'text/csv;charset=utf-8;')}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-950 hover:bg-blue-900 rounded-lg cursor-pointer shrink-0 whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Download Starter .CSV</span>
                    </button>
                  </div>

                  <div className="overflow-x-auto border border-slate-200 rounded-lg">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                        <tr>
                          <th className="py-2 px-3 font-semibold">Column Header</th>
                          <th className="py-2 px-3 font-semibold">Requirement</th>
                          <th className="py-2 px-3 font-semibold">Format &amp; Governance Rule</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {schema.columns.map((col) => (
                          <tr key={col.name}>
                            <td className="py-2 px-3 font-mono font-semibold text-slate-950">{col.name}</td>
                            <td className="py-2 px-3 text-slate-700">
                              {col.required ? 'Required' : 'Optional'}
                            </td>
                            <td className="py-2 px-3 text-slate-600">{col.formatRule}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Governance SOPs */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-semibold text-slate-950">
                  MIS Metric Charter &amp; PII Anonymization SOP
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Institutional documentation ready for Finance sign-off and CCPA/CPRA privacy audits.
                </p>
              </div>

              <div className="no-print flex flex-wrap gap-1.5 p-1 bg-slate-100 rounded-lg">
                {MIS_GOVERNANCE_DOCS.map((doc) => (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => setSelectedDocId(doc.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer transition-colors ${
                      selectedDocId === doc.id
                        ? 'bg-white text-slate-950 font-semibold shadow-xs'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {doc.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="no-print flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <FileText className="w-4 h-4 text-blue-900" aria-hidden="true" />
                  <span>{selectedGovDoc.subtitle}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => markCopied(`gov-${selectedGovDoc.id}`, selectedGovDoc.content)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-blue-950 hover:bg-blue-900 rounded-lg cursor-pointer"
                  >
                    {copiedKey === `gov-${selectedGovDoc.id}` ? (
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>{copiedKey === `gov-${selectedGovDoc.id}` ? 'Copied Charter' : 'Copy Document'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadGovWord}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Word (.doc)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadTextFile(`${selectedGovDoc.id}.txt`, selectedGovDoc.content)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Text (.txt)</span>
                  </button>
                </div>
              </div>

              <pre className="whitespace-pre-wrap font-sans text-sm text-slate-800 leading-relaxed">
                {selectedGovDoc.content}
              </pre>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
