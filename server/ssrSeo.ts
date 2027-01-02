import fs from 'fs';
import path from 'path';
import type { Express, Request, Response, NextFunction } from 'express';
import { HR_TOOLS } from '../src/data/tools.ts';
import { HR_TEMPLATES } from '../src/data/templates.ts';
import { COUNTRY_PACKS } from '../src/data/countries.ts';
import { EDITORIAL_GUIDES, getGuideBySlug } from '../src/data/guides.ts';
import { escapeHtml } from '../src/utils/jobSanitizer.ts';
import type { CountryCode } from '../src/types/hr.ts';
import type { EditorialGuide } from '../src/types/guides.ts';

interface TrustRouteMeta {
  path: string;
  title: string;
  description: string;
  heading: string;
  breadcrumbLabel: string;
  summary: string;
  type: 'WebPage' | 'AboutPage' | 'ContactPage';
}

const TRUST_ROUTES: TrustRouteMeta[] = [
  {
    path: '/about',
    title: 'About PeopleOfficer – Independent US HR Reference Platform',
    description:
      'Learn about PeopleOfficer’s mission, zero-upload US HR calculators, state compliance playbooks, primary .gov sources, and transparent funding model.',
    heading: 'About PeopleOfficer',
    breadcrumbLabel: 'About Us',
    summary:
      'PeopleOfficer is an independent US Human Resources reference platform providing browser-local calculators, Excel/Sheets formulas, customizable HR templates, federal and state compliance guides, practical editorial guides, and a curated US HR job directory backed by primary .gov sources.',
    type: 'AboutPage',
  },
  {
    path: '/editorial-policy',
    title: 'Editorial Policy & Fact-Checking Standards – PeopleOfficer',
    description:
      'How PeopleOfficer verifies US HR formulas, federal and state statutory rates, regulatory updates, and HR job listings with editorial independence.',
    heading: 'Editorial Policy & Fact-Checking Standards',
    breadcrumbLabel: 'Editorial Policy',
    summary:
      'All PeopleOfficer statutory figures, compliance checklists, and calculators cite primary US federal and state government sources (such as dol.gov, irs.gov, eeoc.gov, ecfr.gov, uscis.gov, and state labor agencies), separate primary rules from secondary industry references, and clearly label illustrative examples.',
    type: 'WebPage',
  },
  {
    path: '/contact',
    title: 'Contact PeopleOfficer – Corrections, Privacy & Support',
    description:
      'Submit statutory corrections with .gov citations, privacy/data rights requests, accessibility feedback, or partnership inquiries to PeopleOfficer.',
    heading: 'Contact PeopleOfficer',
    breadcrumbLabel: 'Contact Us',
    summary:
      'Send statutory correction notes with official .gov citations, privacy or data-rights requests, accessibility feedback, or employer job-listing inquiries to PeopleOfficer.',
    type: 'ContactPage',
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy (AdSense, CCPA/CPRA & GDPR) – PeopleOfficer',
    description:
      'Complete Privacy Policy covering zero-upload browser-local calculators, Google AdSense advertising cookies, US state privacy rights, GPC, and GDPR.',
    heading: 'Privacy Policy',
    breadcrumbLabel: 'Privacy Policy',
    summary:
      'PeopleOfficer calculators run locally in your browser without uploading roster or compensation files to our servers. This policy explains browser storage, Google AdSense advertising disclosure, Global Privacy Control (GPC), CCPA/CPRA, and GDPR rights.',
    type: 'WebPage',
  },
  {
    path: '/cookie-policy',
    title: 'Cookie Policy & Ad Preferences – PeopleOfficer',
    description:
      'Full inventory of PeopleOfficer browser storage keys and third-party Google AdSense cookies, with live consent preference controls.',
    heading: 'Cookie Policy & Ad Preferences',
    breadcrumbLabel: 'Cookie Policy',
    summary:
      'Details PeopleOfficer’s localStorage preferences (saved tools, selected jurisdiction, consent settings) and any third-party Google AdSense cookies with direct consent controls.',
    type: 'WebPage',
  },
  {
    path: '/terms',
    title: 'Terms of Service – PeopleOfficer',
    description:
      'Terms governing access to PeopleOfficer HR calculators, compliance guides, customizable templates, and the US HR Job Portal.',
    heading: 'Terms of Service',
    breadcrumbLabel: 'Terms of Service',
    summary:
      'Outlines acceptable use, intellectual property, third-party employer job links, and limitation of liability for PeopleOfficer tools, templates, guides, and job directory listings.',
    type: 'WebPage',
  },
  {
    path: '/disclaimer',
    title: 'Legal, Tax, HR & Advertising Disclaimer – PeopleOfficer',
    description:
      'Important YMYL disclaimer clarifying that PeopleOfficer calculators and guides are informational only—not legal, tax, or payroll advice.',
    heading: 'Legal, Tax, HR & Advertising Disclaimer',
    breadcrumbLabel: 'Legal Disclaimer',
    summary:
      'PeopleOfficer provides educational HR, payroll, and compliance references only. Content does not constitute legal, tax, CPA, or employment advice; confirm high-risk decisions with qualified US employment counsel.',
    type: 'WebPage',
  },
  {
    path: '/accessibility',
    title: 'Accessibility Statement (WCAG 2.1 AA) – PeopleOfficer',
    description:
      'PeopleOfficer’s commitment to WCAG 2.1 Level AA web accessibility, implemented measures, known limitations, and feedback channel.',
    heading: 'Accessibility Statement',
    breadcrumbLabel: 'Accessibility Statement',
    summary:
      'Summarizes PeopleOfficer’s accessibility measures aligned with WCAG 2.1 Level AA, keyboard navigation support, semantic markup, and contact channel for reporting accessibility barriers.',
    type: 'WebPage',
  },
];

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

function safeJsonForScript(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
}

function makeSafeOrigin(req: Request): string {
  const configured = (process.env.APP_URL || '').trim().replace(/\/+$/, '');
  if (configured && /^https?:\/\//i.test(configured)) return configured;
  const proto =
    (req.headers['x-forwarded-proto'] as string)?.split(',')[0]?.trim() ||
    req.protocol ||
    'https';
  const host =
    (req.headers['x-forwarded-host'] as string)?.split(',')[0]?.trim() ||
    req.get('host') ||
    'peopleofficer.com';
  return `${proto}://${host}`;
}

function injectSeoHead(
  baseHtml: string,
  opts: {
    title: string;
    description: string;
    canonical: string;
    ogType?: 'website' | 'article';
    robots?: string;
    jsonLd?: Record<string, unknown>;
    noscriptHtml?: string;
  }
): string {
  let out = baseHtml.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(opts.title)}</title>`
  );
  out = out.replace(
    /<meta\s+name="description"[^>]*>/i,
    `<meta name="description" content="${escapeHtml(opts.description)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:type"[^>]*>/i,
    `<meta property="og:type" content="${escapeHtml(opts.ogType || 'website')}" />`
  );
  out = out.replace(
    /<meta\s+property="og:title"[^>]*>/i,
    `<meta property="og:title" content="${escapeHtml(opts.title)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"[^>]*>/i,
    `<meta property="og:description" content="${escapeHtml(opts.description)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:title"[^>]*>/i,
    `<meta name="twitter:title" content="${escapeHtml(opts.title)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"[^>]*>/i,
    `<meta name="twitter:description" content="${escapeHtml(opts.description)}" />`
  );

  // Remove any duplicate canonical/robots/og:url tags before appending fresh ones
  out = out
    .replace(/<link\s+rel="canonical"[^>]*>\s*/gi, '')
    .replace(/<meta\s+name="robots"[^>]*>\s*/gi, '')
    .replace(/<meta\s+property="og:url"[^>]*>\s*/gi, '');

  const extraTags = [
    `<link rel="canonical" href="${escapeHtml(opts.canonical)}" />`,
    `<meta name="robots" content="${escapeHtml(opts.robots || 'index, follow')}" />`,
    `<meta property="og:url" content="${escapeHtml(opts.canonical)}" />`,
  ].join('\n    ');

  out = out.replace('</head>', `    ${extraTags}\n  </head>`);

  if (opts.jsonLd) {
    out = out.replace(
      /<script id="po-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>/i,
      `<script id="po-jsonld" type="application/ld+json">${safeJsonForScript(opts.jsonLd)}</script>`
    );
  }

  if (opts.noscriptHtml) {
    out = out.replace(
      '<div id="root"></div>',
      `<div id="root"><noscript>${opts.noscriptHtml}</noscript></div>`
    );
  }

  return out;
}

function renderGuideNoscript(guide: EditorialGuide): string {
  const sectionsHtml = guide.sections
    .map((sec) => {
      const parts: string[] = [`<h2>${escapeHtml(sec.heading)}</h2>`];
      if (sec.directAnswer) parts.push(`<p>${escapeHtml(sec.directAnswer)}</p>`);
      if (sec.paragraphs) {
        parts.push(...sec.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`));
      }
      if (sec.bullets && sec.bullets.length > 0) {
        parts.push(
          `<ul>${sec.bullets
            .map((b) => `<li><strong>${escapeHtml(b.lead)}</strong> ${escapeHtml(b.body)}</li>`)
            .join('')}</ul>`
        );
      }
      if (sec.checklist && sec.checklist.length > 0) {
        parts.push(
          `<ul>${sec.checklist.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`
        );
      }
      if (sec.table) {
        const thead = `<tr>${sec.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr>`;
        const tbody = sec.table.rows
          .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`)
          .join('');
        parts.push(`<table><thead>${thead}</thead><tbody>${tbody}</tbody></table>`);
      }
      return parts.join('');
    })
    .join('');

  const scenariosHtml = guide.scenarios.length
    ? `<h2>Illustrative Scenarios</h2>${guide.scenarios
        .map(
          (s) =>
            `<h3>${escapeHtml(s.title)}</h3><p>${escapeHtml(s.baseline)}</p><p>${escapeHtml(s.outcome)}</p>`
        )
        .join('')}`
    : '';

  const faqsHtml = guide.faqs.length
    ? `<h2>Frequently Asked Questions</h2>${guide.faqs
        .map((f) => `<h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p>`)
        .join('')}`
    : '';

  const sourcesHtml = guide.primarySources.length
    ? `<h2>Primary Official Sources</h2><ul>${guide.primarySources
        .map((s) => `<li><a href="${escapeHtml(s.url)}">${escapeHtml(s.label)}</a></li>`)
        .join('')}</ul>`
    : '';

  return `<main><article><h1>${escapeHtml(guide.title)}</h1><p>${escapeHtml(guide.quickAnswer)}</p><p><em>${escapeHtml(guide.scopeNotice)}</em></p>${sectionsHtml}${scenariosHtml}${faqsHtml}${sourcesHtml}<p><a href="/guides">All US HR Practical Guides</a></p></article></main>`;
}

interface SeoPayload {
  title: string;
  description: string;
  canonical: string;
  ogType?: 'website' | 'article';
  jsonLd?: Record<string, unknown>;
  noscriptHtml?: string;
}

function resolveRouteSeo(req: Request, origin: string): SeoPayload | null {
  const cleanPath = (req.path || '/').replace(/\/+$/, '') || '/';

  // 0. Weekly US HR Tech & Hiring Pulse (/pulse)
  if (cleanPath === '/pulse') {
    const canonical = `${origin}/pulse`;
    let pulseData: {
      weekLabel?: string;
      weekKey?: string;
      generatedAt?: string;
      headline?: {
        totalActive?: number;
        uniqueCompanies?: number;
        disclosedPayCount?: number;
        disclosedPayPct?: number;
        medianAnnualSalary?: number | null;
        remotePct?: number;
        hybridPct?: number;
      };
      techStack?: { all?: Array<{ label: string; count: number; sharePct: number }> };
      certifications?: Array<{ label: string; count: number; sharePct: number }>;
    } | null = null;
    try {
      const pulsePath = path.resolve(process.cwd(), 'public', 'data', 'hr-pulse.json');
      if (fs.existsSync(pulsePath)) {
        pulseData = JSON.parse(fs.readFileSync(pulsePath, 'utf-8'));
      }
    } catch {
      pulseData = null;
    }
    const h = pulseData?.headline;
    const title = h?.totalActive
      ? `US HR Tech & Hiring Pulse (${h.totalActive} Roles, ${h.uniqueCompanies} Employers) – PeopleOfficer`
      : 'US HR Tech & Hiring Pulse – PeopleOfficer';
    const medStr = h?.medianAnnualSalary
      ? `$${Math.round(h.medianAnnualSalary).toLocaleString('en-US')}`
      : 'disclosed USD bands';
    const description = h?.totalActive
      ? `Weekly market intelligence from ${h.totalActive} active US HR postings across ${h.uniqueCompanies} employers (${h.disclosedPayPct}% disclose pay; median ${medStr}): HRIS/ATS demand, certifications, and remote share.`
      : 'Weekly US HR market intelligence tracking HRIS/ATS tool demand, certifications, work modes, and disclosed compensation bands from verified employer ATS postings.';
    const techItems = (pulseData?.techStack?.all || [])
      .slice(0, 10)
      .map((t) => `<li>${escapeHtml(t.label)}: ${t.count} mentions (${t.sharePct}%)</li>`)
      .join('');
    const certItems = (pulseData?.certifications || [])
      .slice(0, 6)
      .map((c) => `<li>${escapeHtml(c.label)}: ${c.count} mentions (${c.sharePct}%)</li>`)
      .join('');
    return {
      title,
      description,
      canonical,
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Dataset',
            name: title,
            description,
            url: canonical,
            dateModified: pulseData?.generatedAt?.slice(0, 10) || '2027-01-01',
            creator: { '@type': 'Organization', name: 'PeopleOfficer', url: origin },
            distribution: {
              '@type': 'DataDownload',
              encodingFormat: 'application/json',
              contentUrl: `${origin}/data/hr-pulse.json`,
            },
            spatialCoverage: 'United States',
            license: `${origin}/terms`,
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'PeopleOfficer', item: origin },
              { '@type': 'ListItem', position: 2, name: 'HR Tech & Hiring Pulse', item: canonical },
            ],
          },
        ],
      },
      noscriptHtml: `<main><article><h1>US HR Tech &amp; Hiring Pulse</h1><p>${escapeHtml(description)}</p>${techItems ? `<h2>Top HR Tech Mentions</h2><ul>${techItems}</ul>` : ''}${certItems ? `<h2>Certifications Mentioned</h2><ul>${certItems}</ul>` : ''}<p><a href="/jobs">Browse Active US HR Jobs</a></p></article></main>`,
    };
  }

  // 1. Guides index (/guides and /blog alias)
  if (cleanPath === '/guides' || cleanPath === '/blog') {
    const canonical = `${origin}/guides`;
    const title = 'US HR Practical Guides – PeopleOfficer';
    const description =
      'Verified, practical US Human Resources guides covering payroll audits, multi-state remote hiring, pay transparency, and compliance checklists.';
    const listItems = EDITORIAL_GUIDES.map(
      (g) =>
        `<li><a href="/guides/${encodeURIComponent(g.slug)}">${escapeHtml(g.title)}</a> — ${escapeHtml(g.excerpt)}</li>`
    ).join('');
    return {
      title,
      description,
      canonical,
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            name: title,
            description,
            url: canonical,
            publisher: { '@type': 'Organization', name: 'PeopleOfficer', url: origin },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'PeopleOfficer', item: origin },
              { '@type': 'ListItem', position: 2, name: 'Guides', item: canonical },
            ],
          },
        ],
      },
      noscriptHtml: `<main><h1>US HR Practical Guides</h1><p>${escapeHtml(description)}</p><ul>${listItems}</ul></main>`,
    };
  }

  // 2. Individual editorial guide (/guides/:slug)
  const guideMatch = cleanPath.match(/^\/guides\/([^/]+)$/);
  if (guideMatch) {
    const slug = decodeURIComponent(guideMatch[1]);
    const guide = getGuideBySlug(slug);
    if (!guide) return null;
    const canonical = `${origin}/guides/${encodeURIComponent(guide.slug)}`;
    return {
      title: guide.seoTitle,
      description: guide.metaDescription,
      canonical,
      ogType: 'article',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Article',
            headline: guide.title,
            description: guide.metaDescription,
            datePublished: guide.publishedDate,
            dateModified: guide.updatedDate,
            citation: guide.primarySources.map((s) => s.url),
            author: {
              '@type': 'Organization',
              name: 'PeopleOfficer',
              url: `${origin}/editorial-policy`,
            },
            publisher: {
              '@type': 'Organization',
              name: 'PeopleOfficer',
              url: origin,
              publishingPrinciples: `${origin}/editorial-policy`,
            },
            mainEntityOfPage: canonical,
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'PeopleOfficer', item: origin },
              { '@type': 'ListItem', position: 2, name: 'Guides', item: `${origin}/guides` },
              { '@type': 'ListItem', position: 3, name: guide.title, item: canonical },
            ],
          },
        ],
      },
      noscriptHtml: renderGuideNoscript(guide),
    };
  }

  // 3. Trust & policy routes
  const trustMeta = TRUST_ROUTES.find((t) => t.path === cleanPath);
  if (trustMeta) {
    const canonical = `${origin}${trustMeta.path}`;
    return {
      title: trustMeta.title,
      description: trustMeta.description,
      canonical,
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': trustMeta.type,
            name: trustMeta.title,
            description: trustMeta.description,
            url: canonical,
            dateModified: '2026-12-29',
            isPartOf: { '@type': 'WebSite', name: 'PeopleOfficer', url: origin },
            publisher: { '@type': 'Organization', name: 'PeopleOfficer', url: origin },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'PeopleOfficer', item: origin },
              { '@type': 'ListItem', position: 2, name: trustMeta.breadcrumbLabel, item: canonical },
            ],
          },
        ],
      },
      noscriptHtml: `<main><article><h1>${escapeHtml(trustMeta.heading)}</h1><p>${escapeHtml(trustMeta.summary)}</p><p><a href="/">Back to PeopleOfficer Home</a></p></article></main>`,
    };
  }

  // 4. Root & query-param workspace routes (/?tab=tools&tool=..., /?tab=templates&template=..., /?tab=countries&country=...)
  if (cleanPath === '/') {
    const tab = typeof req.query.tab === 'string' ? req.query.tab : '';
    const toolId = typeof req.query.tool === 'string' ? req.query.tool : '';
    const templateId = typeof req.query.template === 'string' ? req.query.template : '';
    const countryParam =
      typeof req.query.country === 'string' ? req.query.country.toUpperCase() : 'US_FED';
    const countryCode: CountryCode = VALID_COUNTRIES.includes(countryParam as CountryCode)
      ? (countryParam as CountryCode)
      : 'US_FED';
    const countryPack = COUNTRY_PACKS[countryCode];

    const buildQueryCanonical = (params: Record<string, string>) => {
      const sp = new URLSearchParams();
      for (const [k, v] of Object.entries(params)) sp.set(k, v);
      return `${origin}/?${sp.toString()}`;
    };

    if (tab === 'tools' && toolId) {
      const tool = HR_TOOLS.find((t) => t.id === toolId);
      if (tool) {
        const params: Record<string, string> = { tab: 'tools', tool: tool.id };
        if (countryCode !== 'US_FED') params.country = countryCode;
        const canonical = buildQueryCanonical(params);
        const title = `${tool.title} (${countryPack.shortLabel}) – PeopleOfficer`;
        const description = tool.summary;
        const sourcesHtml = tool.officialSources.length
          ? `<h2>Official Sources</h2><ul>${tool.officialSources
              .map((s) => `<li><a href="${escapeHtml(s.url)}">${escapeHtml(s.label)}</a></li>`)
              .join('')}</ul>`
          : '';
        return {
          title,
          description,
          canonical,
          ogType: 'article',
          jsonLd: {
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'WebApplication',
                name: `${tool.title} – PeopleOfficer`,
                applicationCategory: 'BusinessApplication',
                operatingSystem: 'All',
                description,
                dateModified: tool.lastVerified,
                offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
              },
              {
                '@type': 'TechArticle',
                headline: tool.title,
                description,
                dateModified: tool.lastVerified,
                citation: tool.officialSources.map((s) => s.url),
                author: {
                  '@type': 'Organization',
                  name: 'PeopleOfficer',
                  url: `${origin}/editorial-policy`,
                },
                publisher: {
                  '@type': 'Organization',
                  name: 'PeopleOfficer',
                  url: origin,
                  publishingPrinciples: `${origin}/editorial-policy`,
                },
                mainEntityOfPage: canonical,
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'PeopleOfficer', item: origin },
                  { '@type': 'ListItem', position: 2, name: tool.category, item: `${origin}/?tab=tools` },
                  { '@type': 'ListItem', position: 3, name: tool.shortTitle, item: canonical },
                ],
              },
            ],
          },
          noscriptHtml: `<main><article><h1>${escapeHtml(tool.title)}</h1><p>${escapeHtml(tool.summary)}</p><h2>Primary Formula</h2><p><code>${escapeHtml(tool.primaryFormula)}</code></p><h2>Why It Matters</h2><p>${escapeHtml(tool.whyItMatters)}</p>${sourcesHtml}</article></main>`,
        };
      }
    }

    if (tab === 'templates') {
      const tpl = HR_TEMPLATES.find((t) => t.id === templateId) || HR_TEMPLATES[0];
      const params: Record<string, string> = { tab: 'templates', template: tpl.id };
      if (countryCode !== 'US_FED') params.country = countryCode;
      const canonical = buildQueryCanonical(params);
      const title = `${tpl.title} (${countryPack.shortLabel}) – PeopleOfficer`;
      const description = tpl.summary;
      const sourcesHtml = tpl.officialSources.length
        ? `<h2>Official Sources</h2><ul>${tpl.officialSources
            .map((s) => `<li><a href="${escapeHtml(s.url)}">${escapeHtml(s.label)}</a></li>`)
            .join('')}</ul>`
        : '';
      return {
        title,
        description,
        canonical,
        ogType: 'article',
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebApplication',
              name: `${tpl.title} – PeopleOfficer`,
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'All',
              description,
              dateModified: tpl.lastVerified,
              offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
            },
            {
              '@type': 'TechArticle',
              headline: tpl.title,
              description,
              dateModified: tpl.lastVerified,
              citation: tpl.officialSources.map((s) => s.url),
              author: {
                '@type': 'Organization',
                name: 'PeopleOfficer',
                url: `${origin}/editorial-policy`,
              },
              publisher: {
                '@type': 'Organization',
                name: 'PeopleOfficer',
                url: origin,
                publishingPrinciples: `${origin}/editorial-policy`,
              },
              mainEntityOfPage: canonical,
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'PeopleOfficer', item: origin },
                { '@type': 'ListItem', position: 2, name: 'HR Templates', item: `${origin}/?tab=templates` },
                { '@type': 'ListItem', position: 3, name: tpl.shortTitle, item: canonical },
              ],
            },
          ],
        },
        noscriptHtml: `<main><article><h1>${escapeHtml(tpl.title)}</h1><p>${escapeHtml(tpl.summary)}</p><p><em>${escapeHtml(tpl.legalNote)}</em></p>${sourcesHtml}</article></main>`,
      };
    }

    if (tab === 'countries') {
      const params: Record<string, string> = { tab: 'countries' };
      if (countryCode !== 'US_FED') params.country = countryCode;
      const canonical = buildQueryCanonical(params);
      const title = `${countryPack.name} Employment Law, Payroll Burden & Compliance Guide – PeopleOfficer`;
      const description = `Verified ${countryPack.name} HR workweek (${countryPack.standardWorkweekHours}h), employer burden (+${countryPack.employerBurdenPct}%), and ${countryPack.severanceLabel} rules.`;
      const burdenHtml = countryPack.employerBurdenBreakdown
        .map(
          (b) =>
            `<li><strong>${escapeHtml(b.name)}:</strong> ${escapeHtml(String(b.ratePct))}% (${escapeHtml(b.capNote)})</li>`
        )
        .join('');
      const authHtml = countryPack.officialAuthorities
        .map((a) => `<li><a href="${escapeHtml(a.url)}">${escapeHtml(a.name)}</a></li>`)
        .join('');
      return {
        title,
        description,
        canonical,
        ogType: 'article',
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'TechArticle',
              headline: title,
              description,
              dateModified: countryPack.lastVerified,
              citation: countryPack.officialAuthorities.map((a) => a.url),
              author: {
                '@type': 'Organization',
                name: 'PeopleOfficer',
                url: `${origin}/editorial-policy`,
              },
              publisher: {
                '@type': 'Organization',
                name: 'PeopleOfficer',
                url: origin,
                publishingPrinciples: `${origin}/editorial-policy`,
              },
              mainEntityOfPage: canonical,
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'PeopleOfficer', item: origin },
                { '@type': 'ListItem', position: 2, name: 'US State Guides', item: `${origin}/?tab=countries` },
                { '@type': 'ListItem', position: 3, name: countryPack.name, item: canonical },
              ],
            },
          ],
        },
        noscriptHtml: `<main><article><h1>${escapeHtml(countryPack.name)} HR &amp; Compliance Guide</h1><p>${escapeHtml(description)}</p><h2>Employer Burden Breakdown</h2><ul>${burdenHtml}</ul><h2>Official Authorities</h2><ul>${authHtml}</ul></article></main>`,
      };
    }

    const staticTabs: Record<string, { title: string; description: string; heading: string }> = {
      updates: {
        title: 'US HR News & Federal/State Regulatory Updates – PeopleOfficer',
        description:
          'Regulatory change briefs from DOL, IRS, EEOC, and state labor agencies covering payroll, overtime, pay transparency, and workforce policy.',
        heading: 'US HR News & Federal/State Regulatory Updates',
      },
      compare: {
        title: 'US State-by-State Hiring Cost & Labor Law Comparator – PeopleOfficer',
        description:
          'Compare employer payroll burdens, daily overtime, paid sick leave, WARN Act rules, and final paycheck deadlines across US states.',
        heading: 'US State-by-State Hiring Cost & Labor Law Comparator',
      },
      mis: {
        title: 'Zero-Upload US HR Dashboard, Monthly MIS & Governance Docs – PeopleOfficer',
        description:
          'Analyze de-identified US employee rosters locally in your browser for headcount, regrettable attrition, W-2 payroll burden, and board MIS packs.',
        heading: 'Zero-Upload US HR Dashboard & Monthly MIS',
      },
      benchmarks: {
        title: 'You vs. Industry US HR & Recruiting Benchmarks Explorer – PeopleOfficer',
        description:
          'Compare your organization’s attrition rate, time-to-hire, cost-per-hire, and offer acceptance rate against company-size adjusted US industry medians.',
        heading: 'US HR & Recruiting Benchmarks Explorer',
      },
      glossary: {
        title: 'US HR Formula Bible & Federal/State Compliance Glossary – PeopleOfficer',
        description:
          'Authoritative definitions and formulas for Attrition, Compa-Ratio, FLSA, WARN Act, FMLA, FICA/FUTA, COBRA, 1099 ABC Test, and US state pay transparency.',
        heading: 'US HR Formula Bible & Compliance Glossary',
      },
      calendar: {
        title: 'US HR & Payroll Compliance Calendar (.ics) – PeopleOfficer',
        description:
          'Track recurring quarterly and annual IRS, EEOC, DOL, and state payroll filings and export .ics reminders to Google Calendar or Outlook.',
        heading: 'US HR & Payroll Compliance Calendar',
      },
    };

    if (tab && staticTabs[tab]) {
      const st = staticTabs[tab];
      const canonical = `${origin}/?tab=${encodeURIComponent(tab)}`;
      return {
        title: st.title,
        description: st.description,
        canonical,
        ogType: 'website',
        noscriptHtml: `<main><h1>${escapeHtml(st.heading)}</h1><p>${escapeHtml(st.description)}</p></main>`,
      };
    }

    // Default homepage
    const guideLinks = EDITORIAL_GUIDES.map(
      (g) => `<li><a href="/guides/${encodeURIComponent(g.slug)}">${escapeHtml(g.title)}</a></li>`
    ).join('');
    const toolLinks = HR_TOOLS.slice(0, 8)
      .map((t) => `<li><a href="/?tab=tools&amp;tool=${encodeURIComponent(t.id)}">${escapeHtml(t.title)}</a></li>`)
      .join('');
    return {
      title: 'PeopleOfficer – US HR Tools, Formulas & Federal/State Compliance',
      description:
        'Calculate attrition, US severance & WARN notice pay, FICA/FUTA/SUTA employer burden, 1099 vs. W-2 cost, FLSA overtime, and state final paychecks across US Federal law and 9 major states (CA, NY, TX, WA, MA, FL, IL, CO, NJ).',
      canonical: `${origin}/`,
      ogType: 'website',
      noscriptHtml: `<main><h1>PeopleOfficer – US HR Tools, Formulas &amp; Compliance</h1><p>Browser-local US HR calculators, state compliance guides, templates, editorial guides, and a curated US HR job directory.</p><h2>Featured Tools</h2><ul>${toolLinks}</ul><h2>Practical Guides</h2><ul>${guideLinks}</ul><p><a href="/jobs">Browse Active US HR Jobs</a></p></main>`,
    };
  }

  return null;
}

export function createSsrSeoMiddleware(
  rootDir: string,
  isProd: boolean,
  transformDevHtml?: (url: string, html: string) => Promise<string>
) {
  return async (req: Request, res: Response, next: NextFunction) => {
    if (req.method !== 'GET') return next();
    const p = req.path || '/';
    // Skip API routes, assets, job routes (handled by jobPortalRouter), and sitemap/robots
    if (
      p.startsWith('/api/') ||
      p.startsWith('/assets/') ||
      p.startsWith('/data/') ||
      p.startsWith('/@') ||
      p.startsWith('/src/') ||
      p.startsWith('/node_modules/') ||
      p === '/jobs' ||
      p.startsWith('/job/') ||
      p.startsWith('/jobs/') ||
      p === '/sitemap.xml' ||
      p === '/robots.txt' ||
      p === '/ads.txt' ||
      /\.[a-z0-9]{1,8}$/i.test(p)
    ) {
      return next();
    }

    const origin = makeSafeOrigin(req);
    const seo = resolveRouteSeo(req, origin);
    if (!seo) return next();

    try {
      const templatePath = isProd
        ? path.resolve(rootDir, 'dist', 'index.html')
        : path.resolve(rootDir, 'index.html');
      const rawHtml = fs.readFileSync(templatePath, 'utf-8');
      const enrichedHtml = injectSeoHead(rawHtml, seo);
      const finalHtml =
        !isProd && transformDevHtml
          ? await transformDevHtml(req.originalUrl, enrichedHtml)
          : enrichedHtml;
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      return res.status(200).send(finalHtml);
    } catch (err) {
      console.error('SSR SEO injection error:', err);
      return next();
    }
  };
}

export function registerSsrSeo(app: Express, rootDir: string, isProd: boolean) {
  app.use(createSsrSeoMiddleware(rootDir, isProd));
}
