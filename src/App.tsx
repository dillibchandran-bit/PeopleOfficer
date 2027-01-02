import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Header } from './components/Header';
import { WorkspaceBar } from './components/WorkspaceBar';
import { HomeView } from './components/HomeView';
import { ToolArticleView } from './components/ToolArticleView';
import { CountryGuideView } from './components/CountryGuideView';
import { CountryCompareView } from './components/CountryCompareView';
import { UpdatesRadarView } from './components/UpdatesRadarView';
import { ComplianceCalendarView } from './components/ComplianceCalendarView';
import { MisDashboardView } from './components/MisDashboardView';
import { HR_TEMPLATES } from './data/templates';
import { TemplatesView } from './components/TemplatesView';
import { BenchmarksView } from './components/BenchmarksView';
import { GlossaryView } from './components/GlossaryView';
import { SavedToolkitView } from './components/SavedToolkitView';
import { TrustPageView, TrustSection } from './components/TrustPages';
import { CookieConsentBanner } from './components/CookieConsentBanner';
import { useCookieConsent } from './hooks/useCookieConsent';
import { SearchModal } from './components/SearchModal';
import { Footer } from './components/Footer';
import { JobDirectoryView } from './components/jobs/JobDirectoryView';
import { JobDetailView } from './components/jobs/JobDetailView';
import { JobAdminView } from './components/jobs/JobAdminView';
import { GuidesListView } from './components/guides/GuidesListView';
import { GuideDetailView } from './components/guides/GuideDetailView';
import { HrPulseView } from './components/pulse/HrPulseView';
import { COUNTRY_PACKS } from './data/countries';
import { EDITORIAL_GUIDES, getGuideBySlug } from './data/guides';
import { HR_TOOLS } from './data/tools';
import { useSavedItems } from './hooks/useSavedItems';
import { EditorialGuide } from './types/guides';
import {
  CountryCode,
  HRUpdatesFeed,
  NavSection,
  SavedItem,
  ToolCategory,
} from './types/hr';
import { AdSenseConfig, JobPosting, JobsSnapshot } from './types/jobs';
import { HrPulseSnapshot } from './types/pulse';
import { getSavedJobIds, setSavedJobIds as persistSavedJobIds } from './utils/jobHelpers';
import { applyJobPortalSEO, buildJobsDirectoryGraphJsonLd } from './utils/jobSchema';
import { updatePageSEO } from './utils/seo';

const VALID_SECTIONS: NavSection[] = [
  'tools',
  'jobs',
  'job-detail',
  'jobs-admin',
  'pulse',
  'guides',
  'guide-detail',
  'mis',
  'templates',
  'countries',
  'benchmarks',
  'updates',
  'compare',
  'calendar',
  'glossary',
  'saved',
  'about',
  'editorial',
  'contact',
  'privacy',
  'cookies',
  'terms',
  'disclaimer',
  'accessibility',
];

const TRUST_PATH_MAP: Record<TrustSection, string> = {
  about: '/about',
  editorial: '/editorial-policy',
  contact: '/contact',
  privacy: '/privacy-policy',
  cookies: '/cookie-policy',
  terms: '/terms',
  disclaimer: '/disclaimer',
  accessibility: '/accessibility',
};

const TRUST_SEO_META: Record<
  TrustSection,
  { title: string; description: string; breadcrumbLabel: string; type?: 'WebPage' | 'AboutPage' | 'ContactPage' }
> = {
  about: {
    title: 'About PeopleOfficer – Independent US HR Reference Platform',
    description:
      'Learn about PeopleOfficer’s mission, zero-upload US HR calculators, state compliance playbooks, primary .gov sources, and transparent funding model.',
    breadcrumbLabel: 'About Us',
    type: 'AboutPage',
  },
  editorial: {
    title: 'Editorial Policy & Fact-Checking Standards – PeopleOfficer',
    description:
      'How PeopleOfficer verifies US HR formulas, federal and state statutory rates, regulatory updates, and HR job listings with editorial independence.',
    breadcrumbLabel: 'Editorial Policy',
  },
  contact: {
    title: 'Contact PeopleOfficer – Corrections, Privacy & Support',
    description:
      'Submit statutory corrections with .gov citations, privacy/data rights requests, accessibility feedback, or partnership inquiries to PeopleOfficer.',
    breadcrumbLabel: 'Contact Us',
    type: 'ContactPage',
  },
  privacy: {
    title: 'Privacy Policy (AdSense, CCPA/CPRA & GDPR) – PeopleOfficer',
    description:
      'Complete Privacy Policy covering zero-upload browser-local calculators, Google AdSense advertising cookies, US state privacy rights, GPC, and GDPR.',
    breadcrumbLabel: 'Privacy Policy',
  },
  cookies: {
    title: 'Cookie Policy & Ad Preferences – PeopleOfficer',
    description:
      'Full inventory of PeopleOfficer browser storage keys and third-party Google AdSense cookies, with live consent preference controls.',
    breadcrumbLabel: 'Cookie Policy',
  },
  terms: {
    title: 'Terms of Service – PeopleOfficer',
    description:
      'Terms governing access to PeopleOfficer HR calculators, compliance guides, customizable templates, and the US HR Job Portal.',
    breadcrumbLabel: 'Terms of Service',
  },
  disclaimer: {
    title: 'Legal, Tax, HR & Advertising Disclaimer – PeopleOfficer',
    description:
      'Important YMYL disclaimer clarifying that PeopleOfficer calculators and guides are informational only—not legal, tax, or payroll advice.',
    breadcrumbLabel: 'Legal Disclaimer',
  },
  accessibility: {
    title: 'Accessibility Statement (WCAG 2.1 AA) – PeopleOfficer',
    description:
      'PeopleOfficer’s commitment to WCAG 2.1 Level AA web accessibility, implemented measures, known limitations, and feedback channel.',
    breadcrumbLabel: 'Accessibility Statement',
  },
};

const VALID_COUNTRIES: CountryCode[] = [
  'US_FED',
  'CA',
  'NY',
  'TX',
  'WA',
  'MA',
  'FL',
  'IL',
  'CO',
  'NJ',
];

const FALLBACK_FEED: HRUpdatesFeed = {
  lastSyncedAt: '2026-12-01T06:00:00Z',
  syncCadence: 'Every 6 hours from official US federal & state labor bulletins',
  items: [
    {
      id: 'seed-us-flsa',
      country: 'US_FED',
      category: 'Compliance',
      title: 'US DOL Wage & Hour Division Focuses on FLSA Exempt Classification Audits',
      authority: 'U.S. Department of Labor (WHD)',
      sourceUrl: 'https://www.dol.gov/agencies/whd/flsa',
      effectiveDate: '2026-11-01',
      publishedDate: '2026-11-28',
      whatChanged:
        'Federal enforcement guidance reiterates that job titles alone never confer FLSA overtime exemption; employers must pass both salary threshold and primary duties tests.',
      whoAffected: 'US HRBPs, Compensation teams, and multi-state employers managing exempt vs. non-exempt roles.',
      actionChecklist: [
        'Audit borderline salaried roles against FLSA duties tests and state salary thresholds.',
        'Include non-discretionary bonuses when computing regular rate of pay for overtime.',
      ],
    },
  ],
};

function readInitialRoute(): {
  section: NavSection;
  toolId: string | null;
  templateId: string;
  jobId: string | null;
  guideSlug: string | null;
  country: CountryCode;
} {
  if (typeof window === 'undefined') {
    return { section: 'tools', toolId: null, templateId: HR_TEMPLATES[0].id, jobId: null, guideSlug: null, country: 'US_FED' };
  }
  const pathname = window.location.pathname;
  if (pathname === '/jobs') {
    return { section: 'jobs', toolId: null, templateId: HR_TEMPLATES[0].id, jobId: null, guideSlug: null, country: 'US_FED' };
  }
  const jobMatch = pathname.match(/^\/jobs?\/([^/]+)$/);
  if (jobMatch) {
    return {
      section: 'job-detail',
      toolId: null,
      templateId: HR_TEMPLATES[0].id,
      jobId: decodeURIComponent(jobMatch[1]),
      guideSlug: null,
      country: 'US_FED',
    };
  }
  if (pathname === '/admin/jobs') {
    return { section: 'jobs-admin', toolId: null, templateId: HR_TEMPLATES[0].id, jobId: null, guideSlug: null, country: 'US_FED' };
  }
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  if (cleanPath === '/pulse') {
    return { section: 'pulse', toolId: null, templateId: HR_TEMPLATES[0].id, jobId: null, guideSlug: null, country: 'US_FED' };
  }
  if (cleanPath === '/guides' || cleanPath === '/blog') {
    return { section: 'guides', toolId: null, templateId: HR_TEMPLATES[0].id, jobId: null, guideSlug: null, country: 'US_FED' };
  }
  const guideMatch = cleanPath.match(/^\/guides\/([^/]+)$/);
  if (guideMatch) {
    const slug = decodeURIComponent(guideMatch[1]);
    return {
      section: getGuideBySlug(slug) ? 'guide-detail' : 'guides',
      toolId: null,
      templateId: HR_TEMPLATES[0].id,
      jobId: null,
      guideSlug: getGuideBySlug(slug) ? slug : null,
      country: 'US_FED',
    };
  }
  const matchedTrustEntry = (Object.entries(TRUST_PATH_MAP) as Array<[TrustSection, string]>).find(
    ([, path]) => path === cleanPath
  );
  if (matchedTrustEntry) {
    return {
      section: matchedTrustEntry[0],
      toolId: null,
      templateId: HR_TEMPLATES[0].id,
      jobId: null,
      guideSlug: null,
      country: 'US_FED',
    };
  }

  const params = new URLSearchParams(window.location.search);
  const tab = params.get('tab') as NavSection | null;
  const tool = params.get('tool');
  const template = params.get('template');
  const country = params.get('country')?.toUpperCase() as CountryCode | undefined;

  return {
    section: tab && VALID_SECTIONS.includes(tab) ? tab : 'tools',
    toolId: tool && HR_TOOLS.some((t) => t.id === tool) ? tool : null,
    templateId: template && HR_TEMPLATES.some((t) => t.id === template) ? template : HR_TEMPLATES[0].id,
    jobId: null,
    guideSlug: null,
    country: country && VALID_COUNTRIES.includes(country) ? country : 'US_FED',
  };
}

export default function App() {
  const initial = useMemo(() => readInitialRoute(), []);

  const [activeSection, setActiveSection] = useState<NavSection>(initial.section);
  const [selectedToolId, setSelectedToolId] = useState<string | null>(initial.toolId);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>(initial.templateId);
  const [selectedJobId, setSelectedJobId] = useState<string | null>(initial.jobId);
  const [selectedGuideSlug, setSelectedGuideSlug] = useState<string | null>(initial.guideSlug);
  const [activeCountry, setActiveCountry] = useState<CountryCode>(initial.country);
  const [categoryFilter, setCategoryFilter] = useState<ToolCategory>('All');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const [feed, setFeed] = useState<HRUpdatesFeed>(FALLBACK_FEED);
  const [isRefreshingFeed, setIsRefreshingFeed] = useState(false);
  const [jobsSnapshot, setJobsSnapshot] = useState<JobsSnapshot | null>(null);
  const [jobsLoading, setJobsLoading] = useState(true);
  const [pulseSnapshot, setPulseSnapshot] = useState<HrPulseSnapshot | null>(null);
  const [pulseLoading, setPulseLoading] = useState(true);
  const [savedJobIds, setSavedJobIdsState] = useState<string[]>(() => getSavedJobIds());
  const [adsenseConfig, setAdsenseConfig] = useState<AdSenseConfig | null>(null);
  const { savedItems, isSaved, toggleSave, removeSaved, clearSaved } = useSavedItems();
  const {
    record: consentRecord,
    effectiveStatus: effectiveConsentStatus,
    hasGpcSignal,
    isBannerOpen: isCookieBannerOpen,
    acceptAll: acceptAllCookies,
    essentialOnly: essentialCookiesOnly,
    openPreferences: openCookiePreferences,
    closeBanner: closeCookieBanner,
  } = useCookieConsent();

  const toggleSaveJob = useCallback((jobId: string) => {
    setSavedJobIdsState((prev) => {
      const next = prev.includes(jobId) ? prev.filter((id) => id !== jobId) : [...prev, jobId];
      persistSavedJobIds(next);
      return next;
    });
  }, []);

  const loadJobsSnapshot = useCallback(async () => {
    setJobsLoading(true);
    try {
      // CDN-first static snapshot read path (zero database reads per page view)
      const staticRes = await fetch('/data/jobs.json', { cache: 'no-store' });
      if (staticRes.ok) {
        const data = (await staticRes.json()) as JobsSnapshot;
        if (Array.isArray(data?.jobs)) {
          setJobsSnapshot(data);
          return;
        }
      }
      const apiRes = await fetch('/api/jobs', { cache: 'no-store' });
      if (apiRes.ok) {
        const data = (await apiRes.json()) as JobsSnapshot;
        if (Array.isArray(data?.jobs)) {
          setJobsSnapshot(data);
        }
      }
    } catch {
      // Keep empty snapshot gracefully
    } finally {
      setJobsLoading(false);
    }
  }, []);

  const loadUpdatesFeed = useCallback(async () => {
    setIsRefreshingFeed(true);
    try {
      const staticRes = await fetch('/data/hr-updates.json', { cache: 'no-store' });
      if (staticRes.ok) {
        const data = (await staticRes.json()) as HRUpdatesFeed;
        if (Array.isArray(data?.items) && data.items.length > 0) {
          setFeed(data);
          return;
        }
      }
      const apiRes = await fetch('/api/hr-updates', { cache: 'no-store' });
      if (apiRes.ok) {
        const data = (await apiRes.json()) as HRUpdatesFeed;
        if (Array.isArray(data?.items) && data.items.length > 0) {
          setFeed(data);
        }
      }
    } catch {
      // Retain seeded fallback feed when offline
    } finally {
      setIsRefreshingFeed(false);
    }
  }, []);

  const loadPulseSnapshot = useCallback(async () => {
    setPulseLoading(true);
    try {
      const res = await fetch('/data/hr-pulse.json', { cache: 'no-store' });
      if (res.ok) {
        const data = (await res.json()) as HrPulseSnapshot;
        if (data?.headline) setPulseSnapshot(data);
      }
    } catch {
      // Keep null gracefully
    } finally {
      setPulseLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUpdatesFeed();
    loadJobsSnapshot();
    loadPulseSnapshot();
    fetch('/api/adsense-config')
      .then((r) => (r.ok ? r.json() : null))
      .then((cfg) => {
        if (cfg) setAdsenseConfig(cfg);
      })
      .catch(() => {});
  }, [loadUpdatesFeed, loadJobsSnapshot, loadPulseSnapshot]);

  // Handle browser Back/Forward across /jobs, /job/:id, /admin/jobs, and ?tab=
  useEffect(() => {
    const onPopState = () => {
      const next = readInitialRoute();
      setActiveSection(next.section);
      setSelectedToolId(next.toolId);
      setSelectedTemplateId(next.templateId);
      setSelectedJobId(next.jobId);
      setActiveCountry(next.country);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Global keyboard shortcut: Cmd/Ctrl + K or "/" opens SearchModal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT' ||
        target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      } else if (!isInput && e.key === '/') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Sync URL and dynamic document title / Schema.org JSON-LD
  useEffect(() => {
    if (activeSection === 'job-detail' && selectedJobId) {
      // JobDetailView manages its own canonical, robots, and JobPosting JSON-LD
      return;
    }
    if (activeSection === 'jobs') {
      const origin = window.location.origin;
      if (window.location.pathname !== '/jobs') {
        window.history.replaceState(null, '', '/jobs');
      }
      const activeList = jobsSnapshot?.jobs || [];
      applyJobPortalSEO({
        title: `US HR Jobs (${jobsSnapshot?.totalActive ?? activeList.length} Active Roles) – PeopleOfficer`,
        description: `Browse ${jobsSnapshot?.totalActive ?? activeList.length} active United States HR openings across Recruiting, HRBP, People Ops, Total Rewards, HRIS, and Payroll.`,
        canonicalUrl: `${origin}/jobs`,
        robots: 'index, follow',
        jsonLd: buildJobsDirectoryGraphJsonLd(activeList, origin),
      });
      return;
    }
    if (activeSection === 'jobs-admin') {
      if (window.location.pathname !== '/admin/jobs') {
        window.history.replaceState(null, '', '/admin/jobs');
      }
      applyJobPortalSEO({
        title: 'Job Portal Admin Console – PeopleOfficer',
        description: 'Authenticated administration panel for PeopleOfficer US HR Job Portal.',
        canonicalUrl: `${window.location.origin}/admin/jobs`,
        robots: 'noindex, nofollow',
      });
      return;
    }
    if (activeSection === 'pulse') {
      if (window.location.pathname !== '/pulse' || window.location.search) {
        window.history.replaceState(null, '', '/pulse');
      }
      const h = pulseSnapshot?.headline;
      updatePageSEO({
        title: h?.totalActive
          ? `US HR Tech & Hiring Pulse (${h.totalActive} Roles, ${h.uniqueCompanies} Employers) – PeopleOfficer`
          : 'US HR Tech & Hiring Pulse – PeopleOfficer',
        description: h?.totalActive
          ? `Weekly market intelligence from ${h.totalActive} active US HR postings across ${h.uniqueCompanies} employers (${h.disclosedPayPct}% disclose pay): HRIS/ATS tool demand, certifications, and remote share.`
          : 'Weekly US HR market intelligence tracking HRIS/ATS tool demand, certifications, work modes, and disclosed compensation bands.',
        canonicalUrl: `${window.location.origin}/pulse`,
        pulse: pulseSnapshot,
        pulseIndex: true,
      });
      return;
    }
    if (activeSection === 'guides') {
      if (window.location.pathname !== '/guides' || window.location.search) {
        window.history.replaceState(null, '', '/guides');
      }
      updatePageSEO({
        title: 'US HR Practical Guides – PeopleOfficer',
        description:
          'Verified, practical US Human Resources guides covering payroll audits, multi-state remote hiring, pay transparency, and compliance checklists.',
        canonicalUrl: `${window.location.origin}/guides`,
        guidesIndex: true,
      });
      return;
    }
    if (activeSection === 'guide-detail' && selectedGuideSlug) {
      const guide = getGuideBySlug(selectedGuideSlug);
      if (guide) {
        const cleanPath = `/guides/${encodeURIComponent(guide.slug)}`;
        if (window.location.pathname !== cleanPath || window.location.search) {
          window.history.replaceState(null, '', cleanPath);
        }
        updatePageSEO({
          title: guide.seoTitle,
          description: guide.metaDescription,
          canonicalUrl: `${window.location.origin}${cleanPath}`,
          guide,
        });
        return;
      }
    }
    if (activeSection in TRUST_PATH_MAP) {
      const trustSec = activeSection as TrustSection;
      const cleanPath = TRUST_PATH_MAP[trustSec];
      const canonical = `${window.location.origin}${cleanPath}`;
      if (window.location.pathname !== cleanPath || window.location.search) {
        window.history.replaceState(null, '', cleanPath);
      }
      const meta = TRUST_SEO_META[trustSec];
      updatePageSEO({
        title: meta.title,
        description: meta.description,
        canonicalUrl: canonical,
        webPage: {
          name: meta.title,
          breadcrumbLabel: meta.breadcrumbLabel,
          lastModified: '2026-12-29',
          type: meta.type || 'WebPage',
        },
      });
      return;
    }

    const params = new URLSearchParams();
    params.set('tab', activeSection);
    if (activeSection === 'tools' && selectedToolId) {
      params.set('tool', selectedToolId);
    }
    if (activeSection === 'templates' && selectedTemplateId) {
      params.set('template', selectedTemplateId);
    }
    if (activeCountry !== 'US_FED') {
      params.set('country', activeCountry);
    }
    const nextUrl = `/?${params.toString()}`;
    window.history.replaceState(null, '', nextUrl);

    const activeTool = HR_TOOLS.find((t) => t.id === selectedToolId);
    const activeTemplate = HR_TEMPLATES.find((t) => t.id === selectedTemplateId) ?? HR_TEMPLATES[0];
    const countryPack = COUNTRY_PACKS[activeCountry];

    if (activeSection === 'tools' && activeTool) {
      updatePageSEO({
        title: `${activeTool.title} (${countryPack.shortLabel}) – PeopleOfficer`,
        description: activeTool.summary,
        tool: activeTool,
        country: activeCountry,
      });
    } else if (activeSection === 'countries') {
      updatePageSEO({
        title: `${countryPack.name} Employment Law, Payroll Burden & Compliance Guide – PeopleOfficer`,
        description: `Verified ${countryPack.name} HR workweek (${countryPack.standardWorkweekHours}h), employer burden (+${countryPack.employerBurdenPct}%), and ${countryPack.severanceLabel} rules.`,
        country: activeCountry,
        includeCountrySchema: true,
      });
    } else if (activeSection === 'updates') {
      updatePageSEO({
        title: 'US HR News & Federal/State Regulatory Updates – PeopleOfficer',
        description:
          'Regulatory change briefs from DOL, IRS, EEOC, and state labor agencies covering payroll, overtime, pay transparency, and workforce policy.',
      });
    } else if (activeSection === 'compare') {
      updatePageSEO({
        title: 'US State-by-State Hiring Cost & Labor Law Comparator – PeopleOfficer',
        description:
          'Compare employer payroll burdens, daily overtime, paid sick leave, WARN Act rules, and final paycheck deadlines across US states.',
      });
    } else if (activeSection === 'mis') {
      updatePageSEO({
        title: 'Zero-Upload US HR Dashboard, Monthly MIS & Governance Docs – PeopleOfficer',
        description:
          'Analyze de-identified US employee rosters locally in your browser for headcount, regrettable attrition, W-2 payroll burden, and board MIS packs.',
        country: activeCountry,
      });
    } else if (activeSection === 'templates') {
      updatePageSEO({
        title: `${activeTemplate.title} (${countryPack.shortLabel}) – PeopleOfficer`,
        description: activeTemplate.summary,
        template: activeTemplate,
        country: activeCountry,
      });
    } else if (activeSection === 'benchmarks') {
      updatePageSEO({
        title: 'You vs. Industry US HR & Recruiting Benchmarks Explorer – PeopleOfficer',
        description:
          'Compare your organization’s attrition rate, time-to-hire, cost-per-hire, and offer acceptance rate against company-size adjusted US industry medians.',
      });
    } else if (activeSection === 'glossary') {
      updatePageSEO({
        title: 'US HR Formula Bible & Federal/State Compliance Glossary – PeopleOfficer',
        description:
          'Authoritative definitions and formulas for Attrition, Compa-Ratio, FLSA, WARN Act, FMLA, FICA/FUTA, COBRA, 1099 ABC Test, and US state pay transparency.',
      });
    } else if (activeSection === 'saved') {
      updatePageSEO({
        title: 'Saved US HR Toolkit & Compliance Reading List – PeopleOfficer',
        description:
          'Your browser-local collection of pinned US HR calculators, state compliance playbooks, templates, and regulatory briefs.',
      });
    } else if (activeSection === 'calendar') {
      updatePageSEO({
        title: 'US HR & Payroll Compliance Calendar (.ics) – PeopleOfficer',
        description:
          'Track recurring quarterly and annual IRS, EEOC, DOL, and state payroll filings and export .ics reminders to Google Calendar or Outlook.',
      });
    } else {
      updatePageSEO({
        title: 'PeopleOfficer – US HR Tools, Formulas & Federal/State Compliance',
        description:
          'United States HR calculators, Excel/Sheets formulas, FICA/FUTA/SUTA payroll burden guides, and federal & state regulatory briefs.',
        country: activeCountry,
      });
    }
  }, [activeSection, selectedToolId, selectedTemplateId, selectedJobId, selectedGuideSlug, activeCountry, jobsSnapshot, pulseSnapshot]);

  const handleNavigate = (section: NavSection) => {
    setActiveSection(section);
    if (section !== 'tools') setSelectedToolId(null);
    if (section !== 'job-detail') setSelectedJobId(null);
    if (section !== 'guide-detail') setSelectedGuideSlug(null);
    if (section === 'jobs') {
      window.history.pushState(null, '', '/jobs');
    } else if (section === 'jobs-admin') {
      window.history.pushState(null, '', '/admin/jobs');
    } else if (section === 'guides') {
      window.history.pushState(null, '', '/guides');
    } else if (section in TRUST_PATH_MAP) {
      window.history.pushState(null, '', TRUST_PATH_MAP[section as TrustSection]);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenGuide = (guide: EditorialGuide) => {
    setSelectedGuideSlug(guide.slug);
    setActiveSection('guide-detail');
    window.history.pushState(null, '', `/guides/${encodeURIComponent(guide.slug)}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenJob = (job: JobPosting) => {
    setSelectedJobId(job.id);
    setActiveSection('job-detail');
    window.history.pushState(null, '', `/job/${encodeURIComponent(job.id)}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenTool = (toolId: string) => {
    setSelectedToolId(toolId);
    setSelectedJobId(null);
    setActiveSection('tools');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSavedItem = (item: SavedItem) => {
    if (item.country) {
      setActiveCountry(item.country);
    }
    if (item.kind === 'tool') {
      handleOpenTool(item.targetId);
    } else if (item.kind === 'country') {
      handleNavigate('countries');
    } else if (item.kind === 'template') {
      if (HR_TEMPLATES.some((t) => t.id === item.targetId)) {
        setSelectedTemplateId(item.targetId);
      }
      handleNavigate('templates');
    } else {
      handleNavigate('updates');
    }
  };

  const activeTool = useMemo(
    () => HR_TOOLS.find((t) => t.id === selectedToolId) ?? null,
    [selectedToolId]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      <Header
        activeSection={activeSection}
        onNavigate={(sec) => {
          if (sec === 'tools') setSelectedToolId(null);
          handleNavigate(sec);
        }}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      {activeSection !== 'jobs' && activeSection !== 'job-detail' && activeSection !== 'jobs-admin' && (
        <WorkspaceBar
          activeCountry={activeCountry}
          activeSection={activeSection}
          savedCount={savedItems.length}
          onSelectCountry={setActiveCountry}
          onNavigate={handleNavigate}
        />
      )}

      <main className="flex-1">
        {activeSection === 'jobs' && (
          <JobDirectoryView
            snapshot={jobsSnapshot}
            loading={jobsLoading}
            savedJobIds={savedJobIds}
            onToggleSaveJob={toggleSaveJob}
            onOpenJob={handleOpenJob}
            onOpenAdmin={() => handleNavigate('jobs-admin')}
            adsenseConfig={adsenseConfig}
          />
        )}

        {activeSection === 'job-detail' && selectedJobId && (
          <JobDetailView
            jobId={selectedJobId}
            allJobs={jobsSnapshot?.jobs || []}
            savedJobIds={savedJobIds}
            onToggleSaveJob={toggleSaveJob}
            onBackToJobs={() => handleNavigate('jobs')}
            onOpenJob={handleOpenJob}
            adsenseConfig={adsenseConfig}
          />
        )}

        {activeSection === 'jobs-admin' && (
          <JobAdminView
            onBackToJobs={() => handleNavigate('jobs')}
            onJobsChanged={loadJobsSnapshot}
          />
        )}

        {activeSection === 'tools' && activeTool && (
          <ToolArticleView
            tool={activeTool}
            activeCountry={activeCountry}
            onBack={() => setSelectedToolId(null)}
            isSaved={isSaved(`tool:${activeTool.id}`)}
            onToggleSave={toggleSave}
          />
        )}

        {activeSection === 'tools' && !activeTool && (
          <HomeView
            activeCountry={activeCountry}
            onSelectCountry={setActiveCountry}
            categoryFilter={categoryFilter}
            onSelectCategory={setCategoryFilter}
            updates={feed.items}
            onOpenTool={handleOpenTool}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'pulse' && (
          <HrPulseView
            pulse={pulseSnapshot}
            loading={pulseLoading}
            onNavigateJobs={() => handleNavigate('jobs')}
            onNavigateEditorial={() => handleNavigate('editorial')}
          />
        )}

        {activeSection === 'guides' && (
          <GuidesListView onOpenGuide={handleOpenGuide} />
        )}

        {activeSection === 'guide-detail' && selectedGuideSlug && (() => {
          const activeGuide = getGuideBySlug(selectedGuideSlug) ?? EDITORIAL_GUIDES[0];
          return (
            <GuideDetailView
              guide={activeGuide}
              onBack={() => handleNavigate('guides')}
            />
          );
        })()}

        {activeSection === 'mis' && (
          <MisDashboardView
            activeCountry={activeCountry}
            onOpenTool={handleOpenTool}
            onOpenCountry={(code) => {
              setActiveCountry(code);
              handleNavigate('countries');
            }}
          />
        )}

        {activeSection === 'templates' && (
          <TemplatesView
            activeCountry={activeCountry}
            onSelectCountry={setActiveCountry}
            selectedTemplateId={selectedTemplateId}
            onSelectTemplate={setSelectedTemplateId}
            isSaved={isSaved}
            onToggleSave={toggleSave}
          />
        )}

        {activeSection === 'countries' && (
          <CountryGuideView
            activeCountry={activeCountry}
            onSelectCountry={setActiveCountry}
            updates={feed.items}
            onOpenTool={handleOpenTool}
            isSaved={isSaved(`country:${activeCountry}`)}
            onToggleSave={toggleSave}
          />
        )}

        {activeSection === 'benchmarks' && (
          <BenchmarksView activeCountry={activeCountry} />
        )}

        {activeSection === 'updates' && (
          <UpdatesRadarView
            items={feed.items}
            lastSyncedAt={feed.lastSyncedAt}
            syncCadence={feed.syncCadence}
            activeCountry={activeCountry}
            onRefresh={loadUpdatesFeed}
            isRefreshing={isRefreshingFeed}
            isSaved={isSaved}
            onToggleSave={toggleSave}
          />
        )}

        {activeSection === 'compare' && <CountryCompareView />}

        {activeSection === 'calendar' && (
          <ComplianceCalendarView activeCountry={activeCountry} />
        )}

        {activeSection === 'glossary' && (
          <GlossaryView
            activeCountry={activeCountry}
            onOpenTool={handleOpenTool}
            onOpenCountry={(code) => {
              setActiveCountry(code);
              handleNavigate('countries');
            }}
          />
        )}

        {activeSection === 'saved' && (
          <SavedToolkitView
            savedItems={savedItems}
            onRemove={removeSaved}
            onClear={clearSaved}
            onOpenItem={handleOpenSavedItem}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection in TRUST_PATH_MAP && (
          <TrustPageView
            section={activeSection as TrustSection}
            onNavigate={handleNavigate}
            consentRecord={consentRecord}
            effectiveConsentStatus={effectiveConsentStatus}
            hasGpcSignal={hasGpcSignal}
            onAcceptAllCookies={acceptAllCookies}
            onEssentialCookiesOnly={essentialCookiesOnly}
          />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenTool={handleOpenTool}
        onSelectCountry={setActiveCountry}
        onOpenCookiePreferences={openCookiePreferences}
      />

      <CookieConsentBanner
        isOpen={isCookieBannerOpen}
        hasGpcSignal={hasGpcSignal}
        onAcceptAll={acceptAllCookies}
        onEssentialOnly={essentialCookiesOnly}
        onClose={closeCookieBanner}
        onNavigate={handleNavigate}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        updates={feed.items}
        onSelectTool={handleOpenTool}
        onSelectCountry={setActiveCountry}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
