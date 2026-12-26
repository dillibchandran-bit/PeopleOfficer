import { JobPosting, SchemaValidationResult } from '../types/jobs';
import { plainTextToSafeHtml, sanitizeExternalUrl, sanitizeJobHtml } from './jobSanitizer';

export function buildJobPostingJsonLd(
  job: JobPosting,
  siteOrigin: string
): Record<string, unknown> {
  const safeOrigin = siteOrigin.replace(/\/+$/, '');
  const descriptionHtml =
    job.descriptionHtml && job.descriptionHtml.trim().length > 0
      ? sanitizeJobHtml(job.descriptionHtml)
      : plainTextToSafeHtml(job.description);

  const hiringOrganization: Record<string, unknown> = {
    '@type': 'Organization',
    name: job.company,
  };
  const safeSite = sanitizeExternalUrl(job.companyWebsite);
  if (safeSite) hiringOrganization.sameAs = safeSite;
  const safeLogo = sanitizeExternalUrl(job.companyLogo);
  if (safeLogo) hiringOrganization.logo = safeLogo;

  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: descriptionHtml,
    identifier: {
      '@type': 'PropertyValue',
      name: job.company,
      value: job.id,
    },
    datePosted: job.datePosted,
    validThrough: job.validThrough,
    employmentType: job.employmentType,
    hiringOrganization,
    directApply: Boolean(job.applyUrl),
    url: `${safeOrigin}/job/${encodeURIComponent(job.id)}`,
  };

  if (job.maxYearsExperience && job.maxYearsExperience > 0) {
    schema.experienceRequirements = {
      '@type': 'OccupationalExperienceRequirements',
      monthsOfExperience: job.maxYearsExperience * 12,
    };
  }

  if (job.salaryDisclosed && job.salary && (job.salary.min > 0 || job.salary.max > 0)) {
    const unitText =
      job.salary.unit === 'HOUR' ? 'HOUR' : job.salary.unit === 'MONTH' ? 'MONTH' : 'YEAR';
    const min = job.salary.min > 0 ? job.salary.min : job.salary.max;
    const max = job.salary.max > 0 ? job.salary.max : job.salary.min;
    schema.baseSalary = {
      '@type': 'MonetaryAmount',
      currency: 'USD',
      value: {
        '@type': 'QuantitativeValue',
        ...(min === max ? { value: min } : { minValue: min, maxValue: max }),
        unitText,
      },
    };
  }

  if (job.isRemote || job.workMode === 'Remote') {
    schema.jobLocationType = 'TELECOMMUTE';
    const req = (job.applicantLocationRequirements || 'US').trim();
    if (/^[A-Z]{2}$/.test(req) && req !== 'US') {
      schema.applicantLocationRequirements = {
        '@type': 'State',
        name: req,
      };
    } else {
      schema.applicantLocationRequirements = {
        '@type': 'Country',
        name: 'US',
      };
    }
  } else {
    const address: Record<string, string> = {
      '@type': 'PostalAddress',
      addressCountry: 'US',
    };
    if (job.city) address.addressLocality = job.city;
    if (job.state) address.addressRegion = job.state;
    if (job.postalCode) address.postalCode = job.postalCode;
    if (!job.city && !job.state && job.location) {
      address.addressLocality = job.location;
    }
    schema.jobLocation = {
      '@type': 'Place',
      address,
    };
  }

  return schema;
}

export function buildJobDetailGraphJsonLd(
  job: JobPosting,
  siteOrigin: string
): Record<string, unknown> {
  const safeOrigin = siteOrigin.replace(/\/+$/, '');
  const { '@context': _ctx, ...jobNode } = buildJobPostingJsonLd(job, safeOrigin);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      jobNode,
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${safeOrigin}/` },
          { '@type': 'ListItem', position: 2, name: 'HR Jobs', item: `${safeOrigin}/jobs` },
          {
            '@type': 'ListItem',
            position: 3,
            name: job.title,
            item: `${safeOrigin}/job/${encodeURIComponent(job.id)}`,
          },
        ],
      },
    ],
  };
}

export function buildJobsDirectoryGraphJsonLd(
  jobs: JobPosting[],
  siteOrigin: string
): Record<string, unknown> {
  const safeOrigin = siteOrigin.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'US HR Jobs Directory – PeopleOfficer',
        url: `${safeOrigin}/jobs`,
        description: `Browse ${jobs.length} active United States Human Resources job openings across Recruiting, HRBP, People Operations, Total Rewards, HRIS, and Payroll.`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${safeOrigin}/` },
          { '@type': 'ListItem', position: 2, name: 'HR Jobs', item: `${safeOrigin}/jobs` },
        ],
      },
      {
        '@type': 'ItemList',
        numberOfItems: jobs.length,
        itemListElement: jobs.slice(0, 50).map((job, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          url: `${safeOrigin}/job/${encodeURIComponent(job.id)}`,
          name: `${job.title} at ${job.company}`,
        })),
      },
    ],
  };
}

export function validateJobPostingSchema(
  job: Partial<JobPosting>,
  siteOrigin = 'https://peopleofficer.com'
): SchemaValidationResult {
  const missingFields: string[] = [];
  const warnings: string[] = [];

  if (!job.title?.trim()) missingFields.push('title');
  if (!job.company?.trim()) missingFields.push('hiringOrganization.name (company)');
  if (!job.description?.trim() && !job.descriptionHtml?.trim()) missingFields.push('description');
  if (!job.datePosted?.trim()) missingFields.push('datePosted');
  if (!job.validThrough?.trim()) warnings.push('validThrough is recommended for Google for Jobs expiry accuracy.');
  if (!job.employmentType) missingFields.push('employmentType');
  if (!job.isRemote && job.workMode !== 'Remote') {
    if (!job.city && !job.state && !job.location) {
      missingFields.push('jobLocation.address');
    }
    if (!job.postalCode) warnings.push('postalCode is recommended for on-site/hybrid Google for Jobs listings.');
  } else if (!job.applicantLocationRequirements) {
    missingFields.push('applicantLocationRequirements (required for TELECOMMUTE)');
  }
  if (!job.salaryDisclosed || !job.salary || (job.salary.min <= 0 && job.salary.max <= 0)) {
    warnings.push('baseSalary is omitted because pay is undisclosed (never fabricate salary data).');
  }
  if (!job.applyUrl || !sanitizeExternalUrl(job.applyUrl)) {
    warnings.push('Direct employer/ATS applyUrl is missing or invalid.');
  }
  if (!job.companyLogo) warnings.push('hiringOrganization.logo improves visibility in Google for Jobs.');
  if ((job.description || '').trim().length < 250 && (job.descriptionHtml || '').trim().length < 250) {
    warnings.push('Description is short (<250 chars); enable live ATS hydration or add full JD text.');
  }
  if (job.datePosted && job.validThrough && job.validThrough < job.datePosted) {
    missingFields.push('validThrough must be on or after datePosted');
  }

  const normalized: JobPosting = {
    id: job.id || 'preview-id',
    title: job.title || '',
    company: job.company || '',
    companyLogo: job.companyLogo,
    companyWebsite: job.companyWebsite,
    fingerprint: job.fingerprint || 'preview',
    location: job.location || 'United States',
    city: job.city,
    state: job.state,
    country: 'US',
    postalCode: job.postalCode,
    isRemote: Boolean(job.isRemote || job.workMode === 'Remote'),
    workMode: job.workMode || (job.isRemote ? 'Remote' : 'On-site'),
    applicantLocationRequirements: job.applicantLocationRequirements || 'US',
    category: job.category || 'People Operations / Generalist',
    experienceLevel: job.experienceLevel || 'Mid-Level',
    maxYearsExperience: job.maxYearsExperience,
    employmentType: job.employmentType || 'FULL_TIME',
    salary: job.salary,
    salaryDisclosed: Boolean(job.salaryDisclosed),
    description: job.description || '',
    descriptionHtml: job.descriptionHtml,
    responsibilities: job.responsibilities || [],
    qualifications: job.qualifications || [],
    skills: job.skills || [],
    applyUrl: job.applyUrl || '',
    datePosted: job.datePosted || new Date().toISOString().slice(0, 10),
    postedAt: job.postedAt || new Date().toISOString(),
    validThrough:
      job.validThrough ||
      new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
    status: job.status || 'ACTIVE',
    source: job.source || 'MANUAL_ADMIN',
    viewsCount: job.viewsCount || 0,
    closedReportCount: job.closedReportCount || 0,
    healthStatus: job.healthStatus || 'HEALTHY',
  };

  return {
    isValid: missingFields.length === 0,
    missingFields,
    warnings,
    jsonLd: buildJobPostingJsonLd(normalized, siteOrigin),
  };
}

export function applyJobPortalSEO(opts: {
  title: string;
  description: string;
  canonicalUrl: string;
  robots?: string;
  jsonLd?: Record<string, unknown>;
}) {
  if (typeof document === 'undefined') return;
  document.title = opts.title;

  const setMeta = (selector: string, nameOrProp: 'name' | 'property', key: string, content: string) => {
    let el = document.querySelector(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(nameOrProp, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', 'name', 'description', opts.description);
  setMeta('meta[property="og:title"]', 'property', 'og:title', opts.title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', opts.description);
  setMeta('meta[property="og:url"]', 'property', 'og:url', opts.canonicalUrl);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', opts.title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', opts.description);
  setMeta('meta[name="robots"]', 'name', 'robots', opts.robots || 'index, follow');

  let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = opts.canonicalUrl;

  if (opts.jsonLd) {
    let script = document.getElementById('po-jsonld') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = 'po-jsonld';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(opts.jsonLd);
  }
}
