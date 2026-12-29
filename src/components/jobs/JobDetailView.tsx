import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  Copy,
  ExternalLink,
  Flag,
  Link2,
} from 'lucide-react';
import { AdSenseConfig, JobPosting } from '../../types/jobs';
import {
  cacheJobPreview,
  formatEmploymentType,
  formatRelativeAge,
  formatSalary,
  getCachedJobPreview,
  hasReportedJob,
  markReportedJob,
} from '../../utils/jobHelpers';
import { cleanJobTitle, sanitizeExternalUrl } from '../../utils/jobSanitizer';
import { applyJobPortalSEO, buildJobDetailGraphJsonLd } from '../../utils/jobSchema';
import { CompanyLogo } from './CompanyLogo';
import { ShareControls } from './ShareControls';
import { SafeHtmlContent } from './SafeHtmlContent';
import { AdSlot } from './AdSlot';

interface JobDetailViewProps {
  jobId: string;
  allJobs: JobPosting[];
  savedJobIds: string[];
  onToggleSaveJob: (jobId: string) => void;
  onBackToJobs: () => void;
  onOpenJob: (job: JobPosting) => void;
  adsenseConfig: AdSenseConfig | null;
}

declare global {
  interface Window {
    __PRELOADED_JOB__?: JobPosting;
  }
}

export const JobDetailView: React.FC<JobDetailViewProps> = ({
  jobId,
  allJobs,
  savedJobIds,
  onToggleSaveJob,
  onBackToJobs,
  onOpenJob,
  adsenseConfig,
}) => {
  const initialJob = useMemo(() => {
    if (typeof window !== 'undefined' && window.__PRELOADED_JOB__?.id === jobId) {
      return window.__PRELOADED_JOB__;
    }
    const fromList = allJobs.find((j) => j.id === jobId);
    if (fromList) return fromList;
    return getCachedJobPreview(jobId);
  }, [jobId, allJobs]);

  const [job, setJob] = useState<JobPosting | null>(initialJob);
  const [loading, setLoading] = useState(!initialJob);
  const [hydrating, setHydrating] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedText, setCopiedText] = useState(false);
  const [reported, setReported] = useState(() => hasReportedJob(jobId));
  const [reporting, setReporting] = useState(false);
  const [reportNotice, setReportNotice] = useState<string | null>(null);

  useEffect(() => {
    setJob(initialJob);
    setNotFound(false);
    setReported(hasReportedJob(jobId));
    setReportNotice(null);
  }, [jobId, initialJob]);

  // Live ATS description hydration when missing or short (<250 chars) or job not yet loaded
  useEffect(() => {
    let active = true;
    const needsFetch = !job || !job.descriptionHtml || job.descriptionHtml.length < 250;
    if (!needsFetch) return;

    if (!job) setLoading(true);
    else setHydrating(true);

    fetch(`/api/jobs/${encodeURIComponent(jobId)}`)
      .then(async (res) => {
        if (!active) return;
        if (res.status === 404) {
          setNotFound(true);
          setJob(null);
          return;
        }
        if (!res.ok) return;
        const data = (await res.json()) as { job?: JobPosting };
        if (data.job) {
          setJob(data.job);
          cacheJobPreview(data.job);
          setNotFound(false);
        }
      })
      .catch(() => {
        if (!active) return;
        if (!job) setNotFound(true);
      })
      .finally(() => {
        if (!active) return;
        setLoading(false);
        setHydrating(false);
      });

    return () => {
      active = false;
    };
  }, [jobId]); // eslint-disable-line react-hooks/exhaustive-deps

  // Track view once per detail open
  useEffect(() => {
    if (!job || job.status !== 'ACTIVE') return;
    fetch(`/api/jobs/${encodeURIComponent(job.id)}/view`, { method: 'POST' }).catch(() => {});
  }, [job?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // Synchronize client-side SEO meta tags and JSON-LD on route change
  useEffect(() => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://peopleofficer.com';
    if (notFound) {
      applyJobPortalSEO({
        title: 'Job No Longer Available – PeopleOfficer US HR Jobs',
        description: 'This HR role is no longer available. Browse active US HR openings on PeopleOfficer.',
        canonicalUrl: `${origin}/job/${encodeURIComponent(jobId)}`,
        robots: 'noindex, follow',
      });
      return;
    }
    if (!job) return;
    const isExpired = job.status !== 'ACTIVE';
    const cleanTitle = cleanJobTitle(job.title);
    applyJobPortalSEO({
      title: isExpired
        ? `${cleanTitle} (Closed) – PeopleOfficer`
        : `${cleanTitle} at ${job.company} (${job.location}) – PeopleOfficer`,
      description: (job.description || `${cleanTitle} at ${job.company} in ${job.location}.`)
        .replace(/\s+/g, ' ')
        .slice(0, 158),
      canonicalUrl: `${origin}/job/${encodeURIComponent(job.id)}`,
      robots: isExpired ? 'noindex, follow' : 'index, follow',
      jsonLd: isExpired ? undefined : buildJobDetailGraphJsonLd(job, origin),
    });
  }, [job, notFound, jobId]);

  const similarJobs = useMemo(() => {
    if (!job) return [];
    return allJobs
      .filter((candidate) => candidate.id !== job.id && candidate.status === 'ACTIVE')
      .map((candidate) => {
        let score = 0;
        if (candidate.category === job.category) score += 3;
        if (candidate.experienceLevel === job.experienceLevel) score += 2;
        if (candidate.state && candidate.state === job.state) score += 1;
        if (candidate.workMode === job.workMode) score += 1;
        return { candidate, score };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((entry) => entry.candidate);
  }, [allJobs, job]);

  const handleCopyLink = async () => {
    const url = `${window.location.origin}/job/${encodeURIComponent(jobId)}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  const handleCopyPlainText = async () => {
    if (!job) return;
    const text = `${cleanJobTitle(job.title)} — ${job.company}\nLocation: ${job.location} (${job.workMode})\n\n${job.description}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  const handleReportExpired = async () => {
    if (!job || reported || reporting) return;
    setReporting(true);
    try {
      const res = await fetch(`/api/jobs/${encodeURIComponent(job.id)}/report`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reason: 'Candidate reported this listing as expired or invalid.' }),
      });
      if (res.ok) {
        const data = (await res.json()) as { closedReportCount: number; healthStatus: JobPosting['healthStatus'] };
        markReportedJob(job.id);
        setReported(true);
        setJob({
          ...job,
          closedReportCount: data.closedReportCount,
          healthStatus: data.healthStatus,
        });
        setReportNotice('Thank you. Your report was recorded for editorial review.');
      }
    } catch {
      setReportNotice('Unable to record report right now. Please try again later.');
    } finally {
      setReporting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-12 space-y-6">
        <div className="h-6 w-32 bg-slate-200 rounded animate-pulse" />
        <div className="h-44 bg-white border border-slate-200 rounded-xl animate-pulse" />
        <div className="h-72 bg-white border border-slate-200 rounded-xl animate-pulse" />
      </div>
    );
  }

  if (notFound || !job) {
    return (
      <div className="max-w-[760px] mx-auto px-6 lg:px-8 py-16 text-center space-y-5">
        <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 flex items-center justify-center mx-auto">
          <AlertTriangle className="w-6 h-6" aria-hidden="true" />
        </div>
        <h1 className="font-display text-3xl font-semibold text-slate-950">
          This position is no longer available
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          The HR listing you requested may have expired, been filled, or been removed by the employer.
        </p>
        <button
          type="button"
          onClick={onBackToJobs}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-950 hover:bg-blue-900 rounded-lg cursor-pointer"
        >
          <span>Browse Active HR Jobs</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    );
  }

  const isExpired = job.status !== 'ACTIVE';
  const salaryLabel = formatSalary(job.salary, job.salaryDisclosed);
  const safeApplyUrl = sanitizeExternalUrl(job.applyUrl);
  const isBookmarked = savedJobIds.includes(job.id);
  const displayTitle = cleanJobTitle(job.title);
  const canonicalUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/job/${encodeURIComponent(job.id)}`
      : `https://peopleofficer.com/job/${encodeURIComponent(job.id)}`;

  const hasEligibilityFlags = Boolean(
    (job.certifications && job.certifications.length > 0) ||
      job.multiStateCompliance ||
      job.unionLaborRelations ||
      job.visaSponsorship ||
      job.eVerify ||
      job.usCitizenOnly
  );

  return (
    <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-8 pb-24 lg:pb-12 space-y-6">
      <button
        type="button"
        onClick={onBackToJobs}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-950 cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Back to US HR Jobs</span>
      </button>

      {/* Expired / Closed Banner */}
      {isExpired && (
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-sm text-amber-950">
              <div className="font-semibold">This role is no longer accepting applications</div>
              <p className="text-xs text-amber-900 mt-0.5">
                This posting has been marked closed or expired. Explore similar active US HR opportunities below.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onBackToJobs}
            className="px-4 py-2 text-xs font-semibold text-white bg-amber-800 hover:bg-amber-900 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
          >
            Browse Active HR Jobs
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Column */}
        <article className="lg:col-span-8 space-y-6">
          <header className="p-6 bg-white border border-slate-200 rounded-xl space-y-5">
            <div className="flex items-start gap-4">
              <CompanyLogo company={job.company} logoUrl={job.companyLogo} companyWebsite={job.companyWebsite} size="lg" />
              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-slate-600">
                  <span className="font-semibold text-slate-900">{job.company}</span>
                  <span aria-hidden="true">·</span>
                  <span>{job.category}</span>
                </div>
                <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-950 text-balance leading-tight">
                  {displayTitle}
                </h1>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs text-slate-600 pt-1">
                  <span>{job.location}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-slate-900">{job.workMode}</span>
                  <span aria-hidden="true">·</span>
                  <span>{job.experienceLevel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{formatEmploymentType(job.employmentType)}</span>
                  {salaryLabel && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="px-2 py-0.5 rounded font-semibold tabular-nums text-emerald-800 bg-emerald-50">
                        {salaryLabel}
                      </span>
                    </>
                  )}
                </div>
                <div className="text-xs text-slate-500 tabular-nums pt-0.5">
                  Posted {job.datePosted} ({formatRelativeAge(job.postedAt || job.datePosted)}) · Valid through {job.validThrough}
                </div>
              </div>
            </div>

            {/* Primary Action Bar */}
            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2.5">
              {isExpired || !safeApplyUrl ? (
                <button
                  type="button"
                  disabled
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-slate-500 bg-slate-100 border border-slate-200 rounded-lg cursor-not-allowed whitespace-nowrap shrink-0"
                >
                  <span>Applications Closed</span>
                </button>
              ) : (
                <a
                  href={safeApplyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    fetch(`/api/jobs/${encodeURIComponent(job.id)}/view`, { method: 'POST' }).catch(() => {});
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-blue-950 hover:bg-blue-900 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Apply Now</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}

              <button
                type="button"
                onClick={() => onToggleSaveJob(job.id)}
                aria-pressed={isBookmarked}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isBookmarked
                    ? 'bg-blue-50 border-blue-200 text-blue-950'
                    : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" fill={isBookmarked ? 'currentColor' : 'none'} aria-hidden="true" />
                <span>{isBookmarked ? 'Saved' : 'Save Job'}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" /> : <Link2 className="w-3.5 h-3.5" aria-hidden="true" />}
                <span>{copiedLink ? 'Link Copied' : 'Copy Link'}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyPlainText}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedText ? <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
                <span>{copiedText ? 'Copied JD' : 'Copy Text JD'}</span>
              </button>
            </div>

            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
              <ShareControls url={canonicalUrl} title={displayTitle} company={job.company} mode="bar" />

              <button
                type="button"
                disabled={reported || reporting}
                onClick={handleReportExpired}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-amber-800 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap shrink-0"
              >
                <Flag className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{reported ? 'Listing Reported' : 'Report Expired / Invalid Listing'}</span>
              </button>
            </div>
            {reportNotice && (
              <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
                {reportNotice}
              </p>
            )}
          </header>

          {/* Job Description */}
          <section className="p-6 sm:p-8 bg-white border border-slate-200 rounded-xl space-y-5">
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3">
              <h2 className="font-display text-xl font-semibold text-slate-950">
                Position Description
              </h2>
              {hydrating && (
                <span className="text-xs text-slate-500">Refreshing full ATS description…</span>
              )}
            </div>

            <SafeHtmlContent html={job.descriptionHtml} plainText={job.description} />

            {job.skills.length > 0 && (
              <div className="pt-5 border-t border-slate-100 space-y-2">
                <h3 className="text-sm font-semibold text-slate-900">Key HR Tools &amp; Skills Mentioned</h3>
                <p className="text-sm text-slate-600">{job.skills.join(' · ')}</p>
              </div>
            )}
          </section>
        </article>

        {/* Right Sidebar */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="p-5 bg-white border border-slate-200 rounded-xl space-y-4">
            <h2 className="text-sm font-semibold text-slate-950 border-b border-slate-100 pb-2.5">
              Job Summary
            </h2>
            <dl className="space-y-3 text-xs">
              <div className="flex justify-between gap-3">
                <dt className="text-slate-500">Company</dt>
                <dd className="font-medium text-slate-900 text-right">{job.company}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-slate-500">Location</dt>
                <dd className="font-medium text-slate-900 text-right">{job.location}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-slate-500">Work Mode</dt>
                <dd className="font-medium text-slate-900 text-right">{job.workMode}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-slate-500">Category</dt>
                <dd className="font-medium text-slate-900 text-right">{job.category}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-slate-500">Experience</dt>
                <dd className="font-medium text-slate-900 text-right">{job.experienceLevel}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-slate-500">Employment Type</dt>
                <dd className="font-medium text-slate-900 text-right">{formatEmploymentType(job.employmentType)}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-slate-500">Disclosed Pay</dt>
                <dd className="font-semibold text-slate-900 text-right tabular-nums">
                  {salaryLabel || 'Not disclosed by employer'}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-slate-500">Posted Date</dt>
                <dd className="font-medium text-slate-900 text-right tabular-nums">{job.datePosted}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-slate-500">Valid Through</dt>
                <dd className="font-medium text-slate-900 text-right tabular-nums">{job.validThrough}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-slate-500">ATS Source</dt>
                <dd className="font-medium text-slate-900 text-right">{job.atsProvider || job.source}</dd>
              </div>
            </dl>
          </div>

          {hasEligibilityFlags && (
            <div className="p-5 bg-white border border-slate-200 rounded-xl space-y-3">
              <h2 className="text-sm font-semibold text-slate-950 border-b border-slate-100 pb-2.5">
                HR Eligibility &amp; Certifications
              </h2>
              <ul className="space-y-1.5 text-xs text-slate-700">
                {job.certifications?.map((cert) => (
                  <li key={cert}>Certification noted: <span className="font-semibold text-slate-900">{cert}</span></li>
                ))}
                {job.multiStateCompliance && <li>Multi-state US compliance scope</li>}
                {job.unionLaborRelations && <li>Union / labor relations environment</li>}
                {job.eVerify && <li>Employer participates in E-Verify</li>}
                {job.visaSponsorship && <li>Visa sponsorship mentioned</li>}
                {job.usCitizenOnly && <li>US citizenship requirement noted</li>}
              </ul>
            </div>
          )}

          <AdSlot config={adsenseConfig} slot="detailSidebarAd" />

          {similarJobs.length > 0 && (
            <div className="p-5 bg-white border border-slate-200 rounded-xl space-y-3.5">
              <h2 className="text-sm font-semibold text-slate-950 border-b border-slate-100 pb-2.5">
                Similar HR Jobs
              </h2>
              <div className="space-y-3">
                {similarJobs.map((sim) => {
                  const simPay = formatSalary(sim.salary, sim.salaryDisclosed);
                  return (
                    <a
                      key={sim.id}
                      href={`/job/${encodeURIComponent(sim.id)}`}
                      onClick={(e) => {
                        cacheJobPreview(sim);
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
                        e.preventDefault();
                        onOpenJob(sim);
                      }}
                      className="block pb-3 last:pb-0 border-b last:border-b-0 border-slate-100 hover:bg-slate-50/70 -mx-2 px-2 py-1 rounded-lg transition-colors"
                    >
                      <div className="text-xs font-semibold text-slate-900 leading-snug">
                        {cleanJobTitle(sim.title)}
                      </div>
                      <div className="text-[11px] text-slate-600 mt-0.5">
                        {sim.company} · {sim.location} · {sim.workMode}
                      </div>
                      {simPay && (
                        <div className="text-[11px] font-semibold text-emerald-700 tabular-nums mt-0.5">
                          {simPay}
                        </div>
                      )}
                    </a>
                  );
                })}
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* Sticky Mobile Bottom Action Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-slate-200 px-4 py-2.5 flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => onToggleSaveJob(job.id)}
          aria-pressed={isBookmarked}
          className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-lg border whitespace-nowrap shrink-0 cursor-pointer ${
            isBookmarked
              ? 'bg-blue-50 border-blue-200 text-blue-950'
              : 'bg-white border-slate-300 text-slate-800'
          }`}
        >
          <Bookmark className="w-4 h-4" fill={isBookmarked ? 'currentColor' : 'none'} aria-hidden="true" />
          <span>{isBookmarked ? 'Saved' : 'Save'}</span>
        </button>

        {isExpired || !safeApplyUrl ? (
          <button
            type="button"
            disabled
            className="flex-1 py-2.5 text-xs font-semibold text-slate-500 bg-slate-100 rounded-lg cursor-not-allowed"
          >
            Applications Closed
          </button>
        ) : (
          <a
            href={safeApplyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 text-xs font-semibold text-white bg-blue-950 hover:bg-blue-900 rounded-lg"
          >
            <span>Apply Now</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
};
