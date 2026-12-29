import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  LayoutGrid,
  List,
  MapPin,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  AdSenseConfig,
  HR_EXPERIENCE_LEVELS,
  HR_JOB_CATEGORIES,
  HRExperienceLevel,
  HRJobCategory,
  JobPosting,
  JobsSnapshot,
  US_LOCATION_HUBS,
  WorkMode,
} from '../../types/jobs';
import {
  annualizedSalaryValue,
  cacheJobPreview,
  formatRelativeAge,
  formatSalary,
  isNewPosting,
  isWithinDays,
  matchesLocationHub,
} from '../../utils/jobHelpers';
import { buildCleanExcerpt, cleanJobTitle } from '../../utils/jobSanitizer';
import { CompanyLogo } from './CompanyLogo';
import { ShareControls } from './ShareControls';
import { AdSlot } from './AdSlot';
import { JobBoardOverview } from './JobBoardOverview';

interface JobDirectoryViewProps {
  snapshot: JobsSnapshot | null;
  loading: boolean;
  savedJobIds: string[];
  onToggleSaveJob: (jobId: string) => void;
  onOpenJob: (job: JobPosting) => void;
  onOpenAdmin: () => void;
  adsenseConfig: AdSenseConfig | null;
}

type SortOption = 'latest' | 'oldest' | 'company_asc' | 'title_asc' | 'highest_salary';
type CertFilter =
  | 'All'
  | 'SHRM-CP / SCP'
  | 'PHR / SPHR'
  | 'Disclosed Pay Only'
  | 'E-Verify'
  | 'Visa Sponsorship'
  | 'US Citizen Only';
type PostedFilter = 'any' | '1' | '3' | '7' | '30';

const PAGE_SIZE = 15;

const WORK_MODE_STYLES: Record<WorkMode, string> = {
  Remote: 'text-emerald-800 bg-emerald-50',
  Hybrid: 'text-sky-900 bg-sky-50',
  'On-site': 'text-slate-700 bg-slate-100',
};

function buildPageWindow(current: number, total: number): Array<number | 'ellipsis'> {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages: Array<number | 'ellipsis'> = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (start > 2) pages.push('ellipsis');
  for (let i = start; i <= end; i++) pages.push(i);
  if (end < total - 1) pages.push('ellipsis');
  pages.push(total);
  return pages;
}

export const JobDirectoryView: React.FC<JobDirectoryViewProps> = ({
  snapshot,
  loading,
  savedJobIds,
  onToggleSaveJob,
  onOpenJob,
  onOpenAdmin,
  adsenseConfig,
}) => {
  const listTopRef = useRef<HTMLDivElement>(null);

  const [query, setQuery] = useState('');
  const [workMode, setWorkMode] = useState<'All' | WorkMode>('All');
  const [experience, setExperience] = useState<'All' | HRExperienceLevel>('All');
  const [category, setCategory] = useState<'All' | HRJobCategory>('All');
  const [locationHub, setLocationHub] = useState<string>('All');
  const [certFilter, setCertFilter] = useState<CertFilter>('All');
  const [postedWithin, setPostedWithin] = useState<PostedFilter>('any');
  const [savedOnly, setSavedOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('latest');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [page, setPage] = useState(1);

  const jobs = snapshot?.jobs || [];

  const filteredJobs = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = jobs.filter((job) => {
      if (job.status !== 'ACTIVE') return false;
      if (savedOnly && !savedJobIds.includes(job.id)) return false;
      if (workMode !== 'All' && job.workMode !== workMode) return false;
      if (experience !== 'All' && job.experienceLevel !== experience) return false;
      if (category !== 'All' && job.category !== category) return false;
      if (locationHub !== 'All' && !matchesLocationHub(job, locationHub)) return false;
      if (postedWithin !== 'any' && !isWithinDays(job.postedAt || job.datePosted, Number(postedWithin))) {
        return false;
      }
      if (certFilter === 'SHRM-CP / SCP') {
        if (!job.certifications?.some((c) => c === 'SHRM-CP' || c === 'SHRM-SCP')) return false;
      } else if (certFilter === 'PHR / SPHR') {
        if (!job.certifications?.some((c) => c === 'PHR' || c === 'SPHR')) return false;
      } else if (certFilter === 'Disclosed Pay Only') {
        if (!job.salaryDisclosed || !formatSalary(job.salary, job.salaryDisclosed)) return false;
      } else if (certFilter === 'E-Verify') {
        if (!job.eVerify) return false;
      } else if (certFilter === 'Visa Sponsorship') {
        if (!job.visaSponsorship) return false;
      } else if (certFilter === 'US Citizen Only') {
        if (!job.usCitizenOnly) return false;
      }

      if (q) {
        const haystack = [
          job.title,
          job.company,
          job.location,
          job.category,
          job.skills.join(' '),
          (job.certifications || []).join(' '),
          job.description,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    sorted.sort((a, b) => {
      if (sortBy === 'oldest') {
        return Date.parse(a.postedAt || a.datePosted) - Date.parse(b.postedAt || b.datePosted);
      }
      if (sortBy === 'company_asc') {
        return a.company.localeCompare(b.company);
      }
      if (sortBy === 'title_asc') {
        return a.title.localeCompare(b.title);
      }
      if (sortBy === 'highest_salary') {
        const av = annualizedSalaryValue(a.salary, a.salaryDisclosed);
        const bv = annualizedSalaryValue(b.salary, b.salaryDisclosed);
        if (bv !== av) return bv - av;
        return Date.parse(b.postedAt || b.datePosted) - Date.parse(a.postedAt || a.datePosted);
      }
      // Latest first (with featured first if active)
      if (Boolean(b.featured) !== Boolean(a.featured)) return b.featured ? 1 : -1;
      return Date.parse(b.postedAt || b.datePosted) - Date.parse(a.postedAt || a.datePosted);
    });
    return sorted;
  }, [
    jobs,
    query,
    savedOnly,
    savedJobIds,
    workMode,
    experience,
    category,
    locationHub,
    certFilter,
    postedWithin,
    sortBy,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredJobs.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageJobs = filteredJobs.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const resetPage = () => setPage(1);

  const activeChips: { key: string; label: string; onClear: () => void }[] = [];
  if (query.trim()) activeChips.push({ key: 'q', label: `Search: "${query.trim()}"`, onClear: () => { setQuery(''); resetPage(); } });
  if (workMode !== 'All') activeChips.push({ key: 'wm', label: workMode, onClear: () => { setWorkMode('All'); resetPage(); } });
  if (experience !== 'All') activeChips.push({ key: 'exp', label: experience, onClear: () => { setExperience('All'); resetPage(); } });
  if (category !== 'All') activeChips.push({ key: 'cat', label: category, onClear: () => { setCategory('All'); resetPage(); } });
  if (locationHub !== 'All') activeChips.push({ key: 'loc', label: locationHub, onClear: () => { setLocationHub('All'); resetPage(); } });
  if (certFilter !== 'All') activeChips.push({ key: 'cert', label: certFilter, onClear: () => { setCertFilter('All'); resetPage(); } });
  if (postedWithin !== 'any') activeChips.push({ key: 'date', label: `Last ${postedWithin}d`, onClear: () => { setPostedWithin('any'); resetPage(); } });
  if (savedOnly) activeChips.push({ key: 'saved', label: 'Saved Jobs', onClear: () => { setSavedOnly(false); resetPage(); } });

  const clearAllFilters = () => {
    setQuery('');
    setWorkMode('All');
    setExperience('All');
    setCategory('All');
    setLocationHub('All');
    setCertFilter('All');
    setPostedWithin('any');
    setSavedOnly(false);
    setPage(1);
  };

  const goToPage = (nextPage: number) => {
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    setPage(clamped);
    listTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const siteOrigin = typeof window !== 'undefined' ? window.location.origin : 'https://peopleofficer.com';

  const handleCardLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, job: JobPosting) => {
    cacheJobPreview(job);
    // Preserve native middle-click / Ctrl+click / Cmd+click new tab behavior
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
    e.preventDefault();
    onOpenJob(job);
  };

  return (
    <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-10 space-y-6">
      {/* Header */}
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-slate-200 pb-6">
        <div className="max-w-2xl space-y-2">
          <div className="text-xs text-slate-500 tabular-nums">
            United States HR Jobs ·{' '}
            {loading
              ? 'Loading live roles…'
              : `${snapshot?.totalActive ?? 0} Active Roles · ${snapshot?.uniqueCompanies ?? 0} Employers · ${snapshot?.disclosedPayCount ?? 0} With Disclosed USD Pay`}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 text-balance">
            US Human Resources Job Board
          </h1>
          <p className="text-[15px] text-slate-600 leading-relaxed">
            Direct employer ATS openings across Recruiting, HRBP, People Operations, Total Rewards, HRIS, Employee Relations, and Payroll. Salaries are displayed strictly when disclosed by the employer.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-blue-900" aria-hidden="true" />
            <span>Admin Portal</span>
          </button>
        </div>
      </header>

      <AdSlot config={adsenseConfig} slot="headerAd" />

      {/* Search Bar */}
      <div className="relative">
        <Search
          className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            resetPage();
          }}
          placeholder="Search US HR titles, companies, skills (Workday, ADP, Greenhouse), certifications (SHRM-CP, PHR), or cities…"
          aria-label="Search HR jobs"
          className="w-full pl-10 pr-20 py-3 text-sm text-slate-900 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              resetPage();
            }}
            aria-label="Clear search query"
            className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-slate-600 hover:text-slate-950 rounded-md hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Clear</span>
          </button>
        )}
      </div>

      {/* Sticky Multi-Facet Filter Bar */}
      <div
        ref={listTopRef}
        className="sticky top-16 z-20 bg-[#F8FAFC]/95 backdrop-blur-sm border border-slate-200 rounded-xl p-3 space-y-3"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5">
          <select
            aria-label="Filter by work mode"
            value={workMode}
            onChange={(e) => { setWorkMode(e.target.value as 'All' | WorkMode); resetPage(); }}
            className="px-3 py-2 text-xs font-medium text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20"
          >
            <option value="All">Work Mode: All</option>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
            <option value="On-site">On-site</option>
          </select>

          <select
            aria-label="Filter by experience level"
            value={experience}
            onChange={(e) => { setExperience(e.target.value as 'All' | HRExperienceLevel); resetPage(); }}
            className="px-3 py-2 text-xs font-medium text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20"
          >
            <option value="All">Experience: All Tiers</option>
            {HR_EXPERIENCE_LEVELS.map((tier) => (
              <option key={tier} value={tier}>{tier}</option>
            ))}
          </select>

          <select
            aria-label="Filter by HR role category"
            value={category}
            onChange={(e) => { setCategory(e.target.value as 'All' | HRJobCategory); resetPage(); }}
            className="px-3 py-2 text-xs font-medium text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20"
          >
            <option value="All">Category: All HR</option>
            {HR_JOB_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <select
            aria-label="Filter by US location hub"
            value={locationHub}
            onChange={(e) => { setLocationHub(e.target.value); resetPage(); }}
            className="px-3 py-2 text-xs font-medium text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20"
          >
            <option value="All">Location: All US</option>
            {US_LOCATION_HUBS.map((hub) => (
              <option key={hub} value={hub}>{hub}</option>
            ))}
          </select>

          <select
            aria-label="Filter by certification or eligibility"
            value={certFilter}
            onChange={(e) => { setCertFilter(e.target.value as CertFilter); resetPage(); }}
            className="px-3 py-2 text-xs font-medium text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20"
          >
            <option value="All">Cert / Eligibility: All</option>
            <option value="SHRM-CP / SCP">SHRM-CP / SCP</option>
            <option value="PHR / SPHR">PHR / SPHR</option>
            <option value="Disclosed Pay Only">Disclosed Pay Only</option>
            <option value="E-Verify">E-Verify</option>
            <option value="Visa Sponsorship">Visa Sponsorship</option>
            <option value="US Citizen Only">US Citizen Only</option>
          </select>

          <select
            aria-label="Filter by posted date"
            value={postedWithin}
            onChange={(e) => { setPostedWithin(e.target.value as PostedFilter); resetPage(); }}
            className="px-3 py-2 text-xs font-medium text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20"
          >
            <option value="any">Posted: Any Time</option>
            <option value="1">Last 24 hours</option>
            <option value="3">Last 3 days</option>
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
            <span className="tabular-nums font-medium text-slate-900">
              {filteredJobs.length} {filteredJobs.length === 1 ? 'role' : 'roles'}
            </span>
            {savedJobIds.length > 0 && (
              <button
                type="button"
                onClick={() => { setSavedOnly((prev) => !prev); resetPage(); }}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  savedOnly
                    ? 'bg-blue-950 text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="tabular-nums">Saved ({savedJobIds.length})</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Sort jobs"
              value={sortBy}
              onChange={(e) => { setSortBy(e.target.value as SortOption); resetPage(); }}
              className="px-2.5 py-1.5 text-xs font-medium text-slate-900 bg-white border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900/20"
            >
              <option value="latest">Sort: Latest First</option>
              <option value="oldest">Sort: Oldest First</option>
              <option value="company_asc">Sort: Company A–Z</option>
              <option value="title_asc">Sort: Title A–Z</option>
              <option value="highest_salary">Sort: Highest Salary</option>
            </select>

            <div className="inline-flex items-center p-0.5 bg-slate-200/70 rounded-lg" role="group" aria-label="Toggle view mode">
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-pressed={viewMode === 'list'}
                className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  viewMode === 'list' ? 'bg-white text-slate-950 font-semibold shadow-xs' : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                <List className="w-3.5 h-3.5" aria-hidden="true" />
                <span>List</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-pressed={viewMode === 'grid'}
                className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  viewMode === 'grid' ? 'bg-white text-slate-950 font-semibold shadow-xs' : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Grid</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Dismissible Active Filter Chips */}
      {activeChips.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {activeChips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={chip.onClear}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-800 bg-white border border-slate-200 hover:border-slate-300 rounded-md cursor-pointer"
            >
              <span>{chip.label}</span>
              <X className="w-3 h-3 text-slate-500" aria-hidden="true" />
            </button>
          ))}
          <button
            type="button"
            onClick={clearAllFilters}
            className="text-xs font-semibold text-blue-900 hover:underline px-2 py-1 cursor-pointer"
          >
            Clear all filters
          </button>
        </div>
      )}

      {/* Results Area */}
      {loading ? (
        <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4' : 'space-y-3'}>
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="h-32 bg-white border border-slate-200 rounded-xl animate-pulse"
              aria-hidden="true"
            />
          ))}
        </div>
      ) : filteredJobs.length === 0 ? (
        <div className="p-12 bg-white border border-slate-200 rounded-xl text-center space-y-4">
          <h2 className="font-display text-2xl font-semibold text-slate-950">
            No matching US HR jobs found
          </h2>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            Try broadening your search terms, switching work mode back to All, or resetting your active filters.
          </p>
          <button
            type="button"
            onClick={clearAllFilters}
            className="px-4 py-2 text-xs font-semibold text-white bg-blue-950 hover:bg-blue-900 rounded-lg cursor-pointer"
          >
            Reset all filters
          </button>
        </div>
      ) : viewMode === 'list' ? (
        <div className="space-y-3">
          {pageJobs.map((job, idx) => {
            const salaryLabel = formatSalary(job.salary, job.salaryDisclosed);
            const isBookmarked = savedJobIds.includes(job.id);
            const isFresh = isNewPosting(job.postedAt || job.datePosted);
            const displayTitle = cleanJobTitle(job.title);
            const excerpt = buildCleanExcerpt(job.description, 165);
            const flags = [
              ...(job.certifications || []).slice(0, 2),
              ...(job.eVerify ? ['E-Verify'] : []),
              ...(job.visaSponsorship ? ['Visa Sponsorship'] : []),
              ...(job.usCitizenOnly ? ['US Citizen Only'] : []),
            ];

            return (
              <React.Fragment key={job.id}>
                <article className="p-5 bg-white border border-slate-200 hover:border-slate-300 rounded-xl transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5 min-w-0 flex-1">
                      <CompanyLogo company={job.company} logoUrl={job.companyLogo} companyWebsite={job.companyWebsite} size="md" />
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-600">
                          <span className="font-semibold text-slate-900">{job.company}</span>
                          <span aria-hidden="true">·</span>
                          <span>{job.category}</span>
                          {isFresh && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-semibold text-emerald-700">New</span>
                            </>
                          )}
                          <span aria-hidden="true">·</span>
                          <time
                            dateTime={job.datePosted}
                            title={`Posted ${job.datePosted}`}
                            className="tabular-nums text-slate-500"
                          >
                            {formatRelativeAge(job.postedAt || job.datePosted)}
                          </time>
                        </div>

                        <h2 className="font-display text-lg font-semibold text-slate-950 leading-snug">
                          <a
                            href={`/job/${encodeURIComponent(job.id)}`}
                            onClick={(e) => handleCardLinkClick(e, job)}
                            className="hover:text-blue-900 hover:underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-blue-900 rounded-sm"
                          >
                            {displayTitle}
                          </a>
                        </h2>

                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-600">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                            <span>{job.location}</span>
                          </span>
                          <span className={`px-1.5 py-0.5 rounded font-medium ${WORK_MODE_STYLES[job.workMode]}`}>
                            {job.workMode}
                          </span>
                          <span>{job.experienceLevel}</span>
                          {salaryLabel && (
                            <span className="px-1.5 py-0.5 rounded font-semibold tabular-nums text-emerald-800 bg-emerald-50">
                              {salaryLabel}
                            </span>
                          )}
                          {flags.map((f) => (
                            <span key={f} className="text-slate-700 font-medium">
                              · {f}
                            </span>
                          ))}
                        </div>

                        {excerpt && (
                          <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 pt-0.5">
                            {excerpt}
                          </p>
                        )}

                        {job.skills.length > 0 && (
                          <div className="text-xs text-slate-500 pt-0.5">
                            Skills: {job.skills.slice(0, 4).join(' · ')}
                            {job.skills.length > 4 && ` · +${job.skills.length - 4}`}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0">
                      <a
                        href={`/job/${encodeURIComponent(job.id)}`}
                        onClick={(e) => handleCardLinkClick(e, job)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-950 hover:bg-blue-900 rounded-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() => onToggleSaveJob(job.id)}
                        aria-pressed={isBookmarked}
                        className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isBookmarked
                            ? 'bg-blue-50 border-blue-200 text-blue-950'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <Bookmark className="w-3.5 h-3.5" fill={isBookmarked ? 'currentColor' : 'none'} aria-hidden="true" />
                        <span>{isBookmarked ? 'Saved' : 'Save'}</span>
                      </button>
                    </div>
                  </div>
                </article>
                {idx === 4 && <AdSlot config={adsenseConfig} slot="inFeedAd" />}
              </React.Fragment>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {pageJobs.map((job) => {
            const salaryLabel = formatSalary(job.salary, job.salaryDisclosed);
            const isBookmarked = savedJobIds.includes(job.id);
            const isFresh = isNewPosting(job.postedAt || job.datePosted);
            const displayTitle = cleanJobTitle(job.title);
            const excerpt = buildCleanExcerpt(job.description, 130);
            const jobUrl = `${siteOrigin}/job/${encodeURIComponent(job.id)}`;
            const flags = [
              ...(job.certifications || []).slice(0, 2),
              ...(job.eVerify ? ['E-Verify'] : []),
              ...(job.visaSponsorship ? ['Visa'] : []),
              ...(job.usCitizenOnly ? ['US Citizen'] : []),
            ];

            return (
              <article
                key={job.id}
                className="p-5 bg-white border border-slate-200 hover:border-slate-300 rounded-xl flex flex-col justify-between gap-4 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <CompanyLogo company={job.company} logoUrl={job.companyLogo} companyWebsite={job.companyWebsite} size="sm" />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-slate-900 truncate">
                          {job.company}
                        </div>
                        <div className="text-[11px] text-slate-500 tabular-nums">
                          <time dateTime={job.datePosted} title={`Posted ${job.datePosted}`}>
                            {formatRelativeAge(job.postedAt || job.datePosted)}
                          </time>
                          {isFresh && <span className="text-emerald-700 font-semibold"> · New</span>}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onToggleSaveJob(job.id)}
                        aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark job'}
                        aria-pressed={isBookmarked}
                        className={`inline-flex items-center justify-center w-8 h-8 rounded-md border transition-colors cursor-pointer ${
                          isBookmarked
                            ? 'bg-blue-50 border-blue-200 text-blue-950'
                            : 'bg-white border-slate-200 text-slate-600 hover:text-slate-950'
                        }`}
                      >
                        <Bookmark className="w-3.5 h-3.5" fill={isBookmarked ? 'currentColor' : 'none'} aria-hidden="true" />
                      </button>
                      <ShareControls url={jobUrl} title={displayTitle} company={job.company} mode="popover" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <h2 className="font-display text-lg font-semibold text-slate-950 leading-snug line-clamp-2">
                      <a
                        href={`/job/${encodeURIComponent(job.id)}`}
                        onClick={(e) => handleCardLinkClick(e, job)}
                        className="hover:text-blue-900 hover:underline underline-offset-2"
                      >
                        {displayTitle}
                      </a>
                    </h2>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600">
                      <span>{job.location}</span>
                      <span className={`px-1.5 py-0.5 rounded font-medium ${WORK_MODE_STYLES[job.workMode]}`}>
                        {job.workMode}
                      </span>
                      <span>{job.experienceLevel}</span>
                    </div>
                    {salaryLabel && (
                      <div className="inline-block px-2 py-0.5 rounded text-xs font-semibold tabular-nums text-emerald-800 bg-emerald-50">
                        {salaryLabel}
                      </div>
                    )}
                  </div>

                  {excerpt && (
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                      {excerpt}
                    </p>
                  )}

                  {(flags.length > 0 || job.skills.length > 0) && (
                    <div className="text-[11px] text-slate-500 leading-relaxed">
                      {flags.length > 0 && (
                        <div className="font-medium text-slate-700">{flags.join(' · ')}</div>
                      )}
                      {job.skills.length > 0 && (
                        <div>
                          {job.skills.slice(0, 4).join(' · ')}
                          {job.skills.length > 4 && ` · +${job.skills.length - 4}`}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <a
                  href={`/job/${encodeURIComponent(job.id)}`}
                  onClick={(e) => handleCardLinkClick(e, job)}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-950 hover:bg-blue-900 rounded-lg transition-colors"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <nav
          aria-label="Job listings pagination"
          className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200"
        >
          <div className="text-xs text-slate-500 tabular-nums">
            Showing {(safePage - 1) * PAGE_SIZE + 1}–{Math.min(safePage * PAGE_SIZE, filteredJobs.length)} of{' '}
            {filteredJobs.length} roles
          </div>
          <div className="flex flex-wrap items-center gap-1">
            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => goToPage(1)}
              aria-label="First page"
              className="p-2 rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronsLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => goToPage(safePage - 1)}
              aria-label="Previous page"
              className="p-2 rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>

            {buildPageWindow(safePage, totalPages).map((entry, idx) =>
              entry === 'ellipsis' ? (
                <span key={`e-${idx}`} className="px-2 text-xs text-slate-400">
                  …
                </span>
              ) : (
                <button
                  key={entry}
                  type="button"
                  onClick={() => goToPage(entry)}
                  aria-current={entry === safePage ? 'page' : undefined}
                  className={`min-w-8 h-8 px-2 text-xs font-medium rounded-md border tabular-nums cursor-pointer ${
                    entry === safePage
                      ? 'bg-blue-950 border-blue-950 text-white font-semibold'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {entry}
                </button>
              )
            )}

            <button
              type="button"
              disabled={safePage === totalPages}
              onClick={() => goToPage(safePage + 1)}
              aria-label="Next page"
              className="p-2 rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              disabled={safePage === totalPages}
              onClick={() => goToPage(totalPages)}
              aria-label="Last page"
              className="p-2 rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronsRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </nav>
      )}

      <AdSlot config={adsenseConfig} slot="footerAd" />

      <JobBoardOverview snapshot={snapshot} />
    </div>
  );
};
