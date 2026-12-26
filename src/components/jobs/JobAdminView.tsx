import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Download,
  Lock,
  LogOut,
  RefreshCw,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  AdSenseConfig,
  DEFAULT_ADSENSE_CONFIG,
  EmploymentType,
  HR_CERTIFICATIONS,
  HR_EXPERIENCE_LEVELS,
  HR_JOB_CATEGORIES,
  HRExperienceLevel,
  HRJobCategory,
  IndexingStatus,
  InquiryTicket,
  JobPosting,
  JobStatus,
  SchemaValidationResult,
  SyncLog,
  WorkMode,
} from '../../types/jobs';
import { validateJobPostingSchema } from '../../utils/jobSchema';

interface JobAdminViewProps {
  onBackToJobs: () => void;
  onJobsChanged: () => void;
}

type AdminTab =
  | 'post'
  | 'sync'
  | 'manage'
  | 'schema-tester'
  | 'inbox'
  | 'google-indexing'
  | 'adsense';

const EMPTY_FORM: Partial<JobPosting> = {
  title: '',
  company: '',
  companyLogo: '',
  companyWebsite: '',
  location: 'US Remote',
  city: '',
  state: '',
  postalCode: '',
  workMode: 'Remote',
  isRemote: true,
  applicantLocationRequirements: 'US',
  category: 'People Operations / Generalist',
  experienceLevel: 'Mid-Level',
  employmentType: 'FULL_TIME',
  salaryDisclosed: false,
  salary: { min: 0, max: 0, currency: 'USD', unit: 'YEAR' },
  description: '',
  skills: [],
  certifications: [],
  multiStateCompliance: false,
  unionLaborRelations: false,
  visaSponsorship: false,
  eVerify: false,
  usCitizenOnly: false,
  applyUrl: '',
  datePosted: new Date().toISOString().slice(0, 10),
  validThrough: new Date(Date.now() + 60 * 86400000).toISOString().slice(0, 10),
  status: 'ACTIVE',
  source: 'MANUAL_ADMIN',
  featured: false,
};

export const JobAdminView: React.FC<JobAdminViewProps> = ({
  onBackToJobs,
  onJobsChanged,
}) => {
  // Token kept strictly in JS memory (never localStorage/sessionStorage)
  const [token, setToken] = useState<string | null>(null);
  const [userLabel, setUserLabel] = useState<string | null>(null);
  const [setupRequired, setSetupRequired] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [authPassword, setAuthPassword] = useState('');
  const [authLabel, setAuthLabel] = useState('PeopleOfficer Admin');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSubmitting, setAuthSubmitting] = useState(false);

  const [tab, setTab] = useState<AdminTab>('manage');
  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [syncLogs, setSyncLogs] = useState<SyncLog[]>([]);
  const [inquiries, setInquiries] = useState<InquiryTicket[]>([]);
  const [indexing, setIndexing] = useState<IndexingStatus | null>(null);
  const [adsense, setAdsense] = useState<AdSenseConfig>(DEFAULT_ADSENSE_CONFIG);
  const [notice, setNotice] = useState<string | null>(null);

  // Post/Edit form state
  const [form, setForm] = useState<Partial<JobPosting>>(EMPTY_FORM);
  const [skillsText, setSkillsText] = useState('');
  const [importUrl, setImportUrl] = useState('');
  const [importingUrl, setImportingUrl] = useState(false);
  const [savingJob, setSavingJob] = useState(false);

  // Manage tab state
  const [manageQuery, setManageQuery] = useState('');
  const [manageStatus, setManageStatus] = useState<'ALL' | JobStatus | 'DEAD_LINK' | 'CANDIDATE_REPORTED'>('ALL');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [bulkJsonText, setBulkJsonText] = useState('');

  // Sync tab state
  const [syncDryRun, setSyncDryRun] = useState(false);
  const [syncing, setSyncing] = useState(false);

  // Schema tester state
  const [schemaTargetId, setSchemaTargetId] = useState('');
  const [schemaJsonInput, setSchemaJsonInput] = useState('');
  const [schemaResult, setSchemaResult] = useState<SchemaValidationResult | null>(null);
  const [copiedLd, setCopiedLd] = useState(false);

  const apiFetch = useCallback(
    async (url: string, init?: RequestInit) => {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        ...((init?.headers as Record<string, string>) || {}),
      };
      if (token) headers.Authorization = `Bearer ${token}`;
      const res = await fetch(url, { ...init, headers });
      if (res.status === 401) {
        setToken(null);
      }
      return res;
    },
    [token]
  );

  // Check initial session / first-run setup requirement
  useEffect(() => {
    fetch('/api/admin/session')
      .then((r) => r.json())
      .then((data) => {
        setSetupRequired(Boolean(data.setupRequired));
      })
      .catch(() => {})
      .finally(() => setCheckingSession(false));
  }, []);

  const loadAllAdminData = useCallback(async () => {
    if (!token) return;
    try {
      const [jobsRes, logsRes, inqRes, idxRes, adRes] = await Promise.all([
        apiFetch('/api/admin/jobs'),
        apiFetch('/api/admin/sync-logs'),
        apiFetch('/api/admin/inquiries'),
        apiFetch('/api/admin/indexing'),
        apiFetch('/api/admin/adsense'),
      ]);
      if (jobsRes.ok) {
        const d = await jobsRes.json();
        setJobs(d.jobs || []);
      }
      if (logsRes.ok) {
        const d = await logsRes.json();
        setSyncLogs(d.logs || []);
      }
      if (inqRes.ok) {
        const d = await inqRes.json();
        setInquiries(d.inquiries || []);
      }
      if (idxRes.ok) {
        setIndexing(await idxRes.json());
      }
      if (adRes.ok) {
        setAdsense(await adRes.json());
      }
    } catch {
      setNotice('Unable to load some admin data right now.');
    }
  }, [token, apiFetch]);

  useEffect(() => {
    if (token) loadAllAdminData();
  }, [token, loadAllAdminData]);

  const liveValidation = useMemo(
    () =>
      validateJobPostingSchema(
        form,
        typeof window !== 'undefined' ? window.location.origin : 'https://peopleofficer.com'
      ),
    [form]
  );

  const filteredManageJobs = useMemo(() => {
    const q = manageQuery.trim().toLowerCase();
    return jobs.filter((j) => {
      if (manageStatus === 'DEAD_LINK' && j.healthStatus !== 'DEAD_LINK') return false;
      else if (manageStatus === 'CANDIDATE_REPORTED' && j.healthStatus !== 'CANDIDATE_REPORTED') return false;
      else if (
        manageStatus !== 'ALL' &&
        manageStatus !== 'DEAD_LINK' &&
        manageStatus !== 'CANDIDATE_REPORTED' &&
        j.status !== manageStatus
      ) {
        return false;
      }
      if (q && !`${j.title} ${j.company} ${j.location} ${j.category}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [jobs, manageQuery, manageStatus]);

  const handleBootstrap = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/admin/bootstrap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: authPassword, label: authLabel }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Setup failed.');
        return;
      }
      setToken(data.token);
      setUserLabel(data.userLabel);
      setSetupRequired(false);
      setAuthPassword('');
    } catch {
      setAuthError('Unable to reach authentication server.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: authPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Invalid credentials.');
        return;
      }
      setToken(data.token);
      setUserLabel(data.userLabel);
      setAuthPassword('');
    } catch {
      setAuthError('Unable to reach authentication server.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await apiFetch('/api/admin/logout', { method: 'POST' }).catch(() => {});
    setToken(null);
    setUserLabel(null);
  };

  const handleParseUrl = async () => {
    if (!importUrl.trim()) return;
    setImportingUrl(true);
    setNotice(null);
    try {
      const res = await apiFetch('/api/admin/parse-url', {
        method: 'POST',
        body: JSON.stringify({ url: importUrl.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        setNotice(data.error || 'Unable to parse ATS URL.');
        return;
      }
      setForm((prev) => ({
        ...prev,
        ...data.parsed,
      }));
      setNotice(data.note || 'ATS job fields imported into the form.');
    } catch {
      setNotice('Failed to contact ATS URL parser.');
    } finally {
      setImportingUrl(false);
    }
  };

  const handleSaveJob = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingJob(true);
    setNotice(null);
    try {
      const skills = skillsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const res = await apiFetch('/api/admin/jobs', {
        method: 'POST',
        body: JSON.stringify({ ...form, skills }),
      });
      const data = await res.json();
      if (!res.ok) {
        setNotice(data.error || 'Failed to save job.');
        return;
      }
      setNotice(`Saved "${data.job.title}" and updated public snapshot (${data.snapshotStats.totalActive} active).`);
      setForm(EMPTY_FORM);
      setSkillsText('');
      await loadAllAdminData();
      onJobsChanged();
    } catch {
      setNotice('Error saving job posting.');
    } finally {
      setSavingJob(false);
    }
  };

  const handleEditJob = (job: JobPosting) => {
    setForm(job);
    setSkillsText((job.skills || []).join(', '));
    setTab('post');
  };

  const handleDeleteJob = async (id: string) => {
    const res = await apiFetch(`/api/admin/jobs/${encodeURIComponent(id)}`, { method: 'DELETE' });
    if (res.ok) {
      setNotice('Job removed and public snapshot rebuilt.');
      await loadAllAdminData();
      onJobsChanged();
    }
  };

  const handleBulkAction = async (action: 'approve' | 'expire' | 'feature' | 'reset_health' | 'delete') => {
    if (selectedIds.length === 0) return;
    const res = await apiFetch('/api/admin/jobs/bulk', {
      method: 'POST',
      body: JSON.stringify({ action, ids: selectedIds }),
    });
    if (res.ok) {
      const d = await res.json();
      setNotice(`Bulk ${action} applied to ${d.updated} job(s).`);
      setSelectedIds([]);
      await loadAllAdminData();
      onJobsChanged();
    }
  };

  const handleBulkImportJson = async () => {
    try {
      const parsed = JSON.parse(bulkJsonText);
      const list = Array.isArray(parsed) ? parsed : parsed.jobs;
      if (!Array.isArray(list)) {
        setNotice('JSON must be an array of JobPosting objects.');
        return;
      }
      const res = await apiFetch('/api/admin/jobs/bulk', {
        method: 'POST',
        body: JSON.stringify({ action: 'import', jobs: list }),
      });
      const d = await res.json();
      if (res.ok) {
        setNotice(`Imported ${d.imported} new job(s). Duplicates were skipped automatically.`);
        setBulkJsonText('');
        await loadAllAdminData();
        onJobsChanged();
      }
    } catch {
      setNotice('Invalid JSON payload.');
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(jobs, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `peopleofficer-jobs-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleRunSync = async () => {
    setSyncing(true);
    setNotice(null);
    try {
      const res = await apiFetch('/api/admin/sync', {
        method: 'POST',
        body: JSON.stringify({ dryRun: syncDryRun }),
      });
      const data = await res.json();
      if (res.ok) {
        setNotice(
          syncDryRun
            ? `Dry run finished: ${data.log.passedRelevancyCount} matched US HR roles across ${data.log.rawJobsCount} scanned.`
            : `Live sync complete: ${data.log.savedCount} new US HR roles added, ${data.log.duplicatesSkippedCount} duplicates skipped.`
        );
        await loadAllAdminData();
        if (!syncDryRun) onJobsChanged();
      } else {
        setNotice(data.error || 'Sync failed.');
      }
    } catch {
      setNotice('Unable to run sync right now.');
    } finally {
      setSyncing(false);
    }
  };

  const handleToggleInquiry = async (ticket: InquiryTicket) => {
    const nextStatus = ticket.status === 'OPEN' ? 'RESOLVED' : 'OPEN';
    const res = await apiFetch(`/api/admin/inquiries/${encodeURIComponent(ticket.id)}`, {
      method: 'PATCH',
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) {
      await loadAllAdminData();
    }
  };

  const handlePingSitemap = async () => {
    const res = await apiFetch('/api/admin/indexing/ping', { method: 'POST' });
    if (res.ok) {
      setIndexing(await res.json());
      setNotice('Sitemap ping logged.');
    }
  };

  const handleSaveAdsense = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await apiFetch('/api/admin/adsense', {
      method: 'PUT',
      body: JSON.stringify(adsense),
    });
    if (res.ok) {
      setAdsense(await res.json());
      setNotice('Ad placement settings saved.');
    }
  };

  const handleRunSchemaTest = () => {
    try {
      const obj = schemaJsonInput.trim()
        ? JSON.parse(schemaJsonInput)
        : jobs.find((j) => j.id === schemaTargetId) || {};
      const res = validateJobPostingSchema(
        obj,
        typeof window !== 'undefined' ? window.location.origin : 'https://peopleofficer.com'
      );
      setSchemaResult(res);
    } catch {
      setNotice('Invalid JSON in Schema Tester.');
    }
  };

  if (checkingSession) {
    return (
      <div className="max-w-[720px] mx-auto px-6 py-20 text-center text-sm text-slate-500">
        Checking admin session…
      </div>
    );
  }

  // Authenticated Gate (First-Run Claim Form OR Login Form)
  if (!token) {
    return (
      <div className="max-w-[460px] mx-auto px-6 py-16 space-y-6">
        <button
          type="button"
          onClick={onBackToJobs}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-950 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to US HR Jobs</span>
        </button>

        <div className="p-8 bg-white border border-slate-200 rounded-xl space-y-5">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-900">
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>PeopleOfficer Job Portal Admin</span>
            </div>
            <h1 className="font-display text-2xl font-semibold text-slate-950">
              {setupRequired ? 'Set Up Admin Password' : 'Sign In to Admin Portal'}
            </h1>
            <p className="text-xs text-slate-600 leading-relaxed">
              {setupRequired
                ? 'First-run setup: create an admin password (8+ characters). It is salted and hashed on the server and locks once claimed. You can also override it with ADMIN_PASSCODE in environment secrets.'
                : 'Enter your admin password or server passcode to manage job listings, sync feeds, schema validation, and flagged reports.'}
            </p>
          </div>

          <form onSubmit={setupRequired ? handleBootstrap : handleLogin} className="space-y-4">
            {setupRequired && (
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Admin Display Label</span>
                <input
                  type="text"
                  value={authLabel}
                  onChange={(e) => setAuthLabel(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20"
                />
              </label>
            )}
            <label className="block space-y-1">
              <span className="text-xs font-medium text-slate-700">
                {setupRequired ? 'New Admin Password' : 'Admin Password / Passcode'}
              </span>
              <input
                type="password"
                required
                minLength={setupRequired ? 8 : 1}
                value={authPassword}
                onChange={(e) => setAuthPassword(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20"
              />
            </label>

            {authError && (
              <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={authSubmitting}
              className="w-full py-2.5 text-xs font-semibold text-white bg-blue-950 hover:bg-blue-900 rounded-lg disabled:opacity-50 cursor-pointer"
            >
              {authSubmitting
                ? 'Verifying…'
                : setupRequired
                ? 'Claim Admin Access'
                : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const TABS: { id: AdminTab; label: string }[] = [
    { id: 'manage', label: `Manage (${jobs.length})` },
    { id: 'post', label: 'Post / Edit Job' },
    { id: 'sync', label: 'Automated Sync' },
    { id: 'schema-tester', label: 'Schema Tester' },
    { id: 'inbox', label: `Inbox (${inquiries.filter((i) => i.status === 'OPEN').length})` },
    { id: 'google-indexing', label: 'Google Indexing' },
    { id: 'adsense', label: 'Ad Settings' },
  ];

  return (
    <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="space-y-1">
          <button
            type="button"
            onClick={onBackToJobs}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-950 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Public Job Directory</span>
          </button>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-slate-950">
            Job Portal Admin Console
          </h1>
          <p className="text-xs text-slate-500">
            Signed in as {userLabel || 'Admin'} · Live server snapshot management
          </p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Tabs */}
      <nav className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg" aria-label="Admin tabs">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === t.id
                ? 'bg-white text-slate-950 font-semibold shadow-xs'
                : 'text-slate-600 hover:text-slate-950'
            }`}
          >
            {t.label}
          </button>
        ))}
      </nav>

      {notice && (
        <div className="px-4 py-2.5 bg-blue-50 border border-blue-200 rounded-lg text-xs text-blue-950 flex items-center justify-between gap-3">
          <span>{notice}</span>
          <button type="button" onClick={() => setNotice(null)} className="font-semibold hover:underline cursor-pointer">
            Dismiss
          </button>
        </div>
      )}

      {/* TAB 1: Post / Edit Job */}
      {tab === 'post' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-5">
            <div className="p-5 bg-white border border-slate-200 rounded-xl space-y-3">
              <div className="text-xs font-semibold text-slate-900">URL Auto-Import Parser (Greenhouse, Ashby, Lever, SmartRecruiters, Workday, Oracle)</div>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="url"
                  value={importUrl}
                  onChange={(e) => setImportUrl(e.target.value)}
                  placeholder="https://boards.greenhouse.io/company/jobs/123456"
                  className="flex-1 px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
                />
                <button
                  type="button"
                  disabled={importingUrl}
                  onClick={handleParseUrl}
                  className="px-4 py-2 text-xs font-semibold text-white bg-blue-950 hover:bg-blue-900 rounded-lg disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {importingUrl ? 'Parsing…' : 'Import from URL'}
                </button>
              </div>
            </div>

            <form onSubmit={handleSaveJob} className="p-6 bg-white border border-slate-200 rounded-xl space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-slate-700">Job Title *</span>
                  <input required type="text" value={form.title || ''} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-slate-700">Company *</span>
                  <input required type="text" value={form.company || ''} onChange={(e) => setForm({ ...form, company: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-slate-700">Location Display *</span>
                  <input required type="text" value={form.location || ''} onChange={(e) => setForm({ ...form, location: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-slate-700">Direct ATS Apply URL *</span>
                  <input required type="url" value={form.applyUrl || ''} onChange={(e) => setForm({ ...form, applyUrl: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-slate-700">Work Mode</span>
                  <select
                    value={form.workMode || 'Remote'}
                    onChange={(e) => {
                      const wm = e.target.value as WorkMode;
                      setForm({ ...form, workMode: wm, isRemote: wm === 'Remote' });
                    }}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  >
                    <option value="Remote">Remote</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="On-site">On-site</option>
                  </select>
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-slate-700">Employment Type</span>
                  <select value={form.employmentType || 'FULL_TIME'} onChange={(e) => setForm({ ...form, employmentType: e.target.value as EmploymentType })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg">
                    <option value="FULL_TIME">Full-Time</option>
                    <option value="PART_TIME">Part-Time</option>
                    <option value="CONTRACT">Contract</option>
                    <option value="INTERN">Internship</option>
                  </select>
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-slate-700">HR Role Category</span>
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as HRJobCategory })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg">
                    {HR_JOB_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-slate-700">Experience Level</span>
                  <select value={form.experienceLevel} onChange={(e) => setForm({ ...form, experienceLevel: e.target.value as HRExperienceLevel })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg">
                    {HR_EXPERIENCE_LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
                  </select>
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-slate-700">City / State / Postal Code</span>
                  <div className="grid grid-cols-3 gap-2">
                    <input type="text" placeholder="City" value={form.city || ''} onChange={(e) => setForm({ ...form, city: e.target.value })} className="px-2 py-2 text-xs border border-slate-300 rounded-lg" />
                    <input type="text" placeholder="ST" maxLength={2} value={form.state || ''} onChange={(e) => setForm({ ...form, state: e.target.value.toUpperCase() })} className="px-2 py-2 text-xs border border-slate-300 rounded-lg" />
                    <input type="text" placeholder="ZIP" value={form.postalCode || ''} onChange={(e) => setForm({ ...form, postalCode: e.target.value })} className="px-2 py-2 text-xs border border-slate-300 rounded-lg" />
                  </div>
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-slate-700">Status</span>
                  <select value={form.status || 'ACTIVE'} onChange={(e) => setForm({ ...form, status: e.target.value as JobStatus })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg">
                    <option value="ACTIVE">ACTIVE</option>
                    <option value="DRAFT">DRAFT</option>
                    <option value="EXPIRED">EXPIRED</option>
                  </select>
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-slate-700">Date Posted</span>
                  <input type="date" value={form.datePosted || ''} onChange={(e) => setForm({ ...form, datePosted: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-slate-700">Valid Through</span>
                  <input type="date" value={form.validThrough || ''} onChange={(e) => setForm({ ...form, validThrough: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
                </label>
              </div>

              {/* Salary Disclosure */}
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-3">
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(form.salaryDisclosed)}
                    onChange={(e) => setForm({ ...form, salaryDisclosed: e.target.checked })}
                  />
                  <span>Employer explicitly disclosed salary (USD)</span>
                </label>
                {form.salaryDisclosed && (
                  <div className="grid grid-cols-3 gap-3">
                    <input type="number" placeholder="Min USD" value={form.salary?.min || ''} onChange={(e) => setForm({ ...form, salary: { min: Number(e.target.value), max: form.salary?.max || 0, currency: 'USD', unit: form.salary?.unit || 'YEAR' } })} className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg" />
                    <input type="number" placeholder="Max USD" value={form.salary?.max || ''} onChange={(e) => setForm({ ...form, salary: { min: form.salary?.min || 0, max: Number(e.target.value), currency: 'USD', unit: form.salary?.unit || 'YEAR' } })} className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg" />
                    <select value={form.salary?.unit || 'YEAR'} onChange={(e) => setForm({ ...form, salary: { min: form.salary?.min || 0, max: form.salary?.max || 0, currency: 'USD', unit: e.target.value as 'YEAR' | 'MONTH' | 'HOUR' } })} className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg">
                      <option value="YEAR">Per Year</option>
                      <option value="MONTH">Per Month</option>
                      <option value="HOUR">Per Hour</option>
                    </select>
                  </div>
                )}
              </div>

              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">HR Skills / Tools (comma-separated)</span>
                <input type="text" value={skillsText} onChange={(e) => setSkillsText(e.target.value)} placeholder="Workday, ADP, FMLA/ADA, ER Investigations" className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
              </label>

              {/* HR Certifications & Compliance Flags */}
              <div className="space-y-2">
                <span className="text-xs font-medium text-slate-700 block">Verified Certifications &amp; Flags</span>
                <div className="flex flex-wrap gap-3 text-xs text-slate-700">
                  {HR_CERTIFICATIONS.map((cert) => (
                    <label key={cert} className="inline-flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(form.certifications?.includes(cert))}
                        onChange={(e) => {
                          const prev = form.certifications || [];
                          setForm({
                            ...form,
                            certifications: e.target.checked ? [...prev, cert] : prev.filter((c) => c !== cert),
                          });
                        }}
                      />
                      <span>{cert}</span>
                    </label>
                  ))}
                  {([
                    ['multiStateCompliance', 'Multi-State Compliance'],
                    ['unionLaborRelations', 'Union/Labor'],
                    ['eVerify', 'E-Verify'],
                    ['visaSponsorship', 'Visa Sponsorship'],
                    ['usCitizenOnly', 'US Citizen Only'],
                    ['featured', 'Featured'],
                  ] as const).map(([key, label]) => (
                    <label key={key} className="inline-flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(form[key])}
                        onChange={(e) => setForm({ ...form, [key]: e.target.checked })}
                      />
                      <span>{label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Full Job Description (Plain Text or HTML) *</span>
                <textarea required rows={7} value={form.description || ''} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
              </label>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button type="submit" disabled={savingJob} className="px-5 py-2.5 text-xs font-semibold text-white bg-blue-950 hover:bg-blue-900 rounded-lg disabled:opacity-50 cursor-pointer">
                  {savingJob ? 'Saving…' : form.id ? 'Update Job Posting' : 'Publish Job Posting'}
                </button>
                <button type="button" onClick={() => { setForm(EMPTY_FORM); setSkillsText(''); }} className="px-4 py-2.5 text-xs font-medium text-slate-700 border border-slate-300 rounded-lg cursor-pointer">
                  Reset Form
                </button>
              </div>
            </form>
          </div>

          <aside className="lg:col-span-4 p-5 bg-white border border-slate-200 rounded-xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-950">Live Google JobPosting Check</h2>
              <span className={`text-xs font-semibold ${liveValidation.isValid ? 'text-emerald-700' : 'text-amber-700'}`}>
                {liveValidation.isValid ? 'Valid' : 'Needs fields'}
              </span>
            </div>
            {liveValidation.missingFields.length > 0 && (
              <ul className="text-xs text-red-700 space-y-1 list-disc pl-4">
                {liveValidation.missingFields.map((f) => <li key={f}>Missing: {f}</li>)}
              </ul>
            )}
            {liveValidation.warnings.length > 0 && (
              <ul className="text-xs text-amber-800 space-y-1 list-disc pl-4">
                {liveValidation.warnings.map((w) => <li key={w}>{w}</li>)}
              </ul>
            )}
            <pre className="p-3 bg-slate-950 text-slate-100 rounded-lg text-[11px] overflow-x-auto max-h-80 font-mono">
              {JSON.stringify(liveValidation.jsonLd, null, 2)}
            </pre>
            <button
              type="button"
              onClick={async () => {
                await navigator.clipboard.writeText(JSON.stringify(liveValidation.jsonLd, null, 2));
                setCopiedLd(true);
                setTimeout(() => setCopiedLd(false), 1800);
              }}
              className="w-full py-2 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
            >
              {copiedLd ? 'Copied JSON-LD' : 'Copy JSON-LD Snippet'}
            </button>
          </aside>
        </div>
      )}

      {/* TAB 2: Automated Sync */}
      {tab === 'sync' && (
        <div className="space-y-6">
          <div className="p-6 bg-white border border-slate-200 rounded-xl flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1 max-w-xl">
              <h2 className="font-display text-xl font-semibold text-slate-950">Run Multi-ATS US HR Sync</h2>
              <p className="text-xs text-slate-600">
                Pulls live US HR openings from Greenhouse, Ashby, Lever, and SmartRecruiters with strict US location &amp; HR title filtering, fingerprint deduplication, and manual override preservation.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <label className="inline-flex items-center gap-1.5 text-xs text-slate-700 cursor-pointer">
                <input type="checkbox" checked={syncDryRun} onChange={(e) => setSyncDryRun(e.target.checked)} />
                <span>Dry run</span>
              </label>
              <button
                type="button"
                disabled={syncing}
                onClick={handleRunSync}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-950 hover:bg-blue-900 rounded-lg disabled:opacity-50 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} aria-hidden="true" />
                <span>{syncing ? 'Syncing…' : 'Trigger Sync Now'}</span>
              </button>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <tr>
                  <th className="px-4 py-3 font-semibold">Timestamp</th>
                  <th className="px-4 py-3 font-semibold">Source</th>
                  <th className="px-4 py-3 font-semibold text-right">Raw</th>
                  <th className="px-4 py-3 font-semibold text-right">Matched</th>
                  <th className="px-4 py-3 font-semibold text-right">Dupes</th>
                  <th className="px-4 py-3 font-semibold text-right">Protected</th>
                  <th className="px-4 py-3 font-semibold text-right">Saved</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {syncLogs.length === 0 ? (
                  <tr><td colSpan={7} className="px-4 py-8 text-center text-slate-500">No sync logs recorded yet.</td></tr>
                ) : (
                  syncLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3 tabular-nums whitespace-nowrap">{log.timestamp.slice(0, 19).replace('T', ' ')}</td>
                      <td className="px-4 py-3">{log.sourceName}<div className="text-[11px] text-slate-500">{log.details}</div></td>
                      <td className="px-4 py-3 text-right tabular-nums">{log.rawJobsCount}</td>
                      <td className="px-4 py-3 text-right tabular-nums">{log.passedRelevancyCount}</td>
                      <td className="px-4 py-3 text-right tabular-nums">{log.duplicatesSkippedCount}</td>
                      <td className="px-4 py-3 text-right tabular-nums">{log.manualOverridesCount}</td>
                      <td className="px-4 py-3 text-right font-semibold tabular-nums text-emerald-700">{log.savedCount}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: Manage Inventory */}
      {tab === 'manage' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="search"
                value={manageQuery}
                onChange={(e) => setManageQuery(e.target.value)}
                placeholder="Filter inventory…"
                className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
              />
              <select
                value={manageStatus}
                onChange={(e) => setManageStatus(e.target.value as typeof manageStatus)}
                className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
              >
                <option value="ALL">All Statuses</option>
                <option value="ACTIVE">ACTIVE</option>
                <option value="EXPIRED">EXPIRED</option>
                <option value="DRAFT">DRAFT</option>
                <option value="DEAD_LINK">DEAD_LINK</option>
                <option value="CANDIDATE_REPORTED">CANDIDATE_REPORTED</option>
              </select>
            </div>
            <button type="button" onClick={handleExportJson} className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer">
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Export JSON</span>
            </button>
          </div>

          {selectedIds.length > 0 && (
            <div className="p-3 bg-slate-100 border border-slate-200 rounded-lg flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-slate-900 mr-2 tabular-nums">{selectedIds.length} selected:</span>
              <button type="button" onClick={() => handleBulkAction('approve')} className="px-2.5 py-1 bg-white border border-slate-300 rounded cursor-pointer">Approve</button>
              <button type="button" onClick={() => handleBulkAction('expire')} className="px-2.5 py-1 bg-white border border-slate-300 rounded cursor-pointer">Expire</button>
              <button type="button" onClick={() => handleBulkAction('feature')} className="px-2.5 py-1 bg-white border border-slate-300 rounded cursor-pointer">Toggle Featured</button>
              <button type="button" onClick={() => handleBulkAction('reset_health')} className="px-2.5 py-1 bg-white border border-slate-300 rounded cursor-pointer">Mark Healthy</button>
              <button type="button" onClick={() => handleBulkAction('delete')} className="px-2.5 py-1 bg-red-50 text-red-700 border border-red-200 rounded cursor-pointer">Delete</button>
            </div>
          )}

          <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <tr>
                  <th className="px-3 py-3 w-8">
                    <input
                      type="checkbox"
                      aria-label="Select all visible jobs"
                      checked={filteredManageJobs.length > 0 && selectedIds.length === filteredManageJobs.length}
                      onChange={(e) => setSelectedIds(e.target.checked ? filteredManageJobs.map((j) => j.id) : [])}
                    />
                  </th>
                  <th className="px-3 py-3 font-semibold">Role</th>
                  <th className="px-3 py-3 font-semibold">Company</th>
                  <th className="px-3 py-3 font-semibold">Status</th>
                  <th className="px-3 py-3 font-semibold">Health</th>
                  <th className="px-3 py-3 font-semibold text-right">Posted</th>
                  <th className="px-3 py-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredManageJobs.map((job) => (
                  <tr key={job.id} className="hover:bg-slate-50">
                    <td className="px-3 py-2.5">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(job.id)}
                        onChange={(e) =>
                          setSelectedIds((prev) =>
                            e.target.checked ? [...prev, job.id] : prev.filter((id) => id !== job.id)
                          )
                        }
                      />
                    </td>
                    <td className="px-3 py-2.5 font-medium text-slate-900">
                      {job.title} {job.featured && <span className="text-amber-700 font-semibold">· Featured</span>}
                    </td>
                    <td className="px-3 py-2.5 text-slate-700">{job.company}</td>
                    <td className="px-3 py-2.5 font-medium">{job.status}</td>
                    <td className="px-3 py-2.5">
                      <span className={job.healthStatus === 'HEALTHY' ? 'text-emerald-700' : 'text-amber-700 font-semibold'}>
                        {job.healthStatus}{job.closedReportCount > 0 ? ` (${job.closedReportCount})` : ''}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 text-right tabular-nums text-slate-500 whitespace-nowrap">{job.datePosted}</td>
                    <td className="px-3 py-2.5 text-right whitespace-nowrap space-x-2">
                      <button type="button" onClick={() => handleEditJob(job)} className="text-blue-900 font-semibold hover:underline cursor-pointer">Edit</button>
                      <button type="button" onClick={() => { setSchemaTargetId(job.id); setSchemaJsonInput(JSON.stringify(job, null, 2)); setTab('schema-tester'); }} className="text-slate-600 hover:underline cursor-pointer">Schema</button>
                      <button type="button" onClick={() => handleDeleteJob(job.id)} className="text-red-700 hover:underline cursor-pointer" aria-label={`Delete ${job.title}`}>
                        <Trash2 className="w-3.5 h-3.5 inline" aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-5 bg-white border border-slate-200 rounded-xl space-y-3">
            <div className="text-xs font-semibold text-slate-900">Bulk JSON Import</div>
            <textarea rows={3} value={bulkJsonText} onChange={(e) => setBulkJsonText(e.target.value)} placeholder='[{"title":"HRBP","company":"Acme","location":"US Remote",...}]' className="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-lg" />
            <button type="button" onClick={handleBulkImportJson} className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-950 rounded-lg cursor-pointer">
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Import Jobs JSON</span>
            </button>
          </div>
        </div>
      )}

      {/* TAB 4: Schema Tester */}
      {tab === 'schema-tester' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-5 bg-white border border-slate-200 rounded-xl space-y-3">
            <label className="block space-y-1">
              <span className="text-xs font-semibold text-slate-900">Select Job to Inspect</span>
              <select
                value={schemaTargetId}
                onChange={(e) => {
                  const id = e.target.value;
                  setSchemaTargetId(id);
                  const found = jobs.find((j) => j.id === id);
                  if (found) setSchemaJsonInput(JSON.stringify(found, null, 2));
                }}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
              >
                <option value="">Choose a listing…</option>
                {jobs.map((j) => <option key={j.id} value={j.id}>{j.title} — {j.company}</option>)}
              </select>
            </label>
            <textarea
              rows={14}
              value={schemaJsonInput}
              onChange={(e) => setSchemaJsonInput(e.target.value)}
              placeholder="Paste a JobPosting JSON object to validate Google for Jobs requirements…"
              className="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-lg"
            />
            <button type="button" onClick={handleRunSchemaTest} className="px-4 py-2 text-xs font-semibold text-white bg-blue-950 rounded-lg cursor-pointer">
              Validate Google JobPosting Schema
            </button>
          </div>

          <div className="p-5 bg-white border border-slate-200 rounded-xl space-y-4">
            <h2 className="text-sm font-semibold text-slate-950">Validation Output</h2>
            {!schemaResult ? (
              <p className="text-xs text-slate-500">Select a listing or paste JSON and click Validate.</p>
            ) : (
              <>
                <div className={`inline-flex items-center gap-1.5 text-xs font-semibold ${schemaResult.isValid ? 'text-emerald-700' : 'text-red-700'}`}>
                  {schemaResult.isValid ? <CheckCircle2 className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
                  <span>{schemaResult.isValid ? 'All required Google for Jobs fields present' : 'Missing required fields'}</span>
                </div>
                {schemaResult.missingFields.length > 0 && (
                  <ul className="text-xs text-red-700 list-disc pl-4 space-y-1">
                    {schemaResult.missingFields.map((m) => <li key={m}>{m}</li>)}
                  </ul>
                )}
                {schemaResult.warnings.length > 0 && (
                  <ul className="text-xs text-amber-800 list-disc pl-4 space-y-1">
                    {schemaResult.warnings.map((w) => <li key={w}>{w}</li>)}
                  </ul>
                )}
                <pre className="p-3 bg-slate-950 text-slate-100 rounded-lg text-[11px] overflow-x-auto max-h-96 font-mono">
                  {JSON.stringify(schemaResult.jsonLd, null, 2)}
                </pre>
              </>
            )}
          </div>
        </div>
      )}

      {/* TAB 5: Inquiries & Flagged Listings */}
      {tab === 'inbox' && (
        <div className="space-y-3">
          {inquiries.length === 0 ? (
            <div className="p-10 bg-white border border-slate-200 rounded-xl text-center text-sm text-slate-500">
              No inquiries or flagged listings right now.
            </div>
          ) : (
            inquiries.map((ticket) => (
              <div key={ticket.id} className="p-5 bg-white border border-slate-200 rounded-xl flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs text-slate-500 tabular-nums">
                    {ticket.type} · {ticket.status} · {ticket.createdAt.slice(0, 16).replace('T', ' ')}
                  </div>
                  <div className="text-sm font-semibold text-slate-900">
                    {ticket.jobTitle || `${ticket.name} (${ticket.email})`}
                  </div>
                  <p className="text-xs text-slate-600">{ticket.message}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggleInquiry(ticket)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{ticket.status === 'OPEN' ? 'Mark Resolved' : 'Reopen'}</span>
                </button>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 6: Google Indexing API */}
      {tab === 'google-indexing' && (
        <div className="space-y-5">
          <div className="p-6 bg-white border border-slate-200 rounded-xl flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-display text-xl font-semibold text-slate-950">Google Indexing API Status</h2>
              <p className="text-xs text-slate-600 tabular-nums">
                Service Account: <span className="font-semibold text-slate-900">{indexing?.configured ? 'Configured' : 'Not set (GOOGLE_INDEXING_SERVICE_ACCOUNT)'}</span> · Free Daily Quota: {indexing?.usedToday ?? 0} / {indexing?.dailyQuota ?? 200} URLs
              </p>
              {indexing?.lastSitemapPingAt && (
                <p className="text-xs text-slate-500 tabular-nums">Last sitemap ping: {indexing.lastSitemapPingAt.slice(0, 19).replace('T', ' ')}</p>
              )}
            </div>
            <button type="button" onClick={handlePingSitemap} className="px-4 py-2 text-xs font-semibold text-white bg-blue-950 hover:bg-blue-900 rounded-lg cursor-pointer">
              Ping Sitemap Now
            </button>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
            <h3 className="text-xs font-semibold text-slate-900">Recent Submission History</h3>
            {(indexing?.recentSubmissions || []).length === 0 ? (
              <p className="text-xs text-slate-500">No Indexing API deltas submitted yet.</p>
            ) : (
              <ul className="divide-y divide-slate-100 text-xs">
                {indexing?.recentSubmissions.map((entry, idx) => (
                  <li key={`${entry.url}-${idx}`} className="py-2 flex flex-wrap justify-between gap-2">
                    <span className="font-mono text-slate-800">{entry.url}</span>
                    <span className="text-slate-600 tabular-nums">{entry.type} · {entry.status} · {entry.updatedAt.slice(0, 16).replace('T', ' ')}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {/* TAB 7: Ad Settings */}
      {tab === 'adsense' && (
        <form onSubmit={handleSaveAdsense} className="max-w-xl p-6 bg-white border border-slate-200 rounded-xl space-y-4">
          <h2 className="font-display text-xl font-semibold text-slate-950">Optional Ad Placement Settings</h2>
          <p className="text-xs text-slate-600">Disabled by default until explicitly enabled with a publisher ID.</p>
          <label className="block space-y-1">
            <span className="text-xs font-medium text-slate-700">AdSense Publisher ID</span>
            <input type="text" value={adsense.publisherId} onChange={(e) => setAdsense({ ...adsense, publisherId: e.target.value })} placeholder="ca-pub-XXXXXXXXXXXXXXXX" className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg font-mono" />
          </label>
          <div className="space-y-2 text-xs text-slate-700">
            {([
              ['enabled', 'Enable Ad Placements Globally'],
              ['testMode', 'Test Mode (label slots as Test)'],
              ['headerAd', 'Header Ad Slot (/jobs)'],
              ['inFeedAd', 'In-Feed Ad Slot (/jobs list)'],
              ['detailSidebarAd', 'Detail Sidebar Ad Slot (/job/:id)'],
              ['footerAd', 'Footer Ad Slot (/jobs)'],
            ] as const).map(([key, label]) => (
              <label key={key} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={Boolean(adsense[key])} onChange={(e) => setAdsense({ ...adsense, [key]: e.target.checked })} />
                <span>{label}</span>
              </label>
            ))}
          </div>
          <button type="submit" className="px-4 py-2 text-xs font-semibold text-white bg-blue-950 hover:bg-blue-900 rounded-lg cursor-pointer">
            Save Ad Settings
          </button>
        </form>
      )}
    </div>
  );
};
