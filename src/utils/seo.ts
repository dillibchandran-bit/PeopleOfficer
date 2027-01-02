import { CountryCode, HRToolDef } from '../types/hr';
import { HRTemplateDef } from '../data/templates';
import { COUNTRY_PACKS } from '../data/countries';
import { EditorialGuide } from '../types/guides';
import { HrPulseSnapshot } from '../types/pulse';

export function updatePageSEO(opts: {
  title: string;
  description: string;
  tool?: HRToolDef;
  template?: HRTemplateDef;
  country?: CountryCode;
  includeCountrySchema?: boolean;
  canonicalUrl?: string;
  guide?: EditorialGuide;
  guidesIndex?: boolean;
  pulse?: HrPulseSnapshot | null;
  pulseIndex?: boolean;
  webPage?: {
    name: string;
    breadcrumbLabel: string;
    lastModified?: string;
    type?: 'WebPage' | 'AboutPage' | 'ContactPage';
  };
}) {
  if (typeof document === 'undefined') return;

  document.title = opts.title;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', opts.description);
  setMeta('meta[property="og:title"]', opts.title);
  setMeta('meta[property="og:description"]', opts.description);
  setMeta('meta[name="twitter:title"]', opts.title);
  setMeta('meta[name="twitter:description"]', opts.description);

  // Maintain canonical link matching current URL
  let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = opts.canonicalUrl || window.location.href;

  // Update Schema.org JSON-LD dynamically
  const jsonLdScript = document.getElementById('po-jsonld');
  if (jsonLdScript) {
    if (opts.tool) {
      const schema = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebApplication',
            name: `${opts.tool.title} – PeopleOfficer`,
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'All',
            description: opts.description,
            dateModified: opts.tool.lastVerified,
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
            },
          },
          {
            '@type': 'TechArticle',
            headline: opts.tool.title,
            description: opts.description,
            dateModified: opts.tool.lastVerified,
            citation: opts.tool.officialSources.map((s) => s.url),
            author: {
              '@type': 'Organization',
              name: 'PeopleOfficer',
              url: `${window.location.origin}/editorial-policy`,
            },
            publisher: {
              '@type': 'Organization',
              name: 'PeopleOfficer',
              url: window.location.origin,
              publishingPrinciples: `${window.location.origin}/editorial-policy`,
            },
            mainEntityOfPage: window.location.href,
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'PeopleOfficer', item: window.location.origin },
              { '@type': 'ListItem', position: 2, name: opts.tool.category, item: `${window.location.origin}/?tab=tools` },
              { '@type': 'ListItem', position: 3, name: opts.tool.shortTitle, item: window.location.href },
            ],
          },
        ],
      };
      jsonLdScript.textContent = JSON.stringify(schema);
    } else if (opts.template) {
      const schema = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebApplication',
            name: `${opts.template.title} – PeopleOfficer`,
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'All',
            description: opts.description,
            dateModified: opts.template.lastVerified,
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
            },
          },
          {
            '@type': 'TechArticle',
            headline: opts.template.title,
            description: opts.description,
            dateModified: opts.template.lastVerified,
            citation: opts.template.officialSources.map((s) => s.url),
            author: {
              '@type': 'Organization',
              name: 'PeopleOfficer',
              url: `${window.location.origin}/editorial-policy`,
            },
            publisher: {
              '@type': 'Organization',
              name: 'PeopleOfficer',
              url: window.location.origin,
              publishingPrinciples: `${window.location.origin}/editorial-policy`,
            },
            mainEntityOfPage: window.location.href,
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'PeopleOfficer', item: window.location.origin },
              { '@type': 'ListItem', position: 2, name: 'HR Templates', item: `${window.location.origin}/?tab=templates` },
              { '@type': 'ListItem', position: 3, name: opts.template.shortTitle, item: window.location.href },
            ],
          },
        ],
      };
      jsonLdScript.textContent = JSON.stringify(schema);
    } else if (opts.country && COUNTRY_PACKS[opts.country]) {
      const pack = COUNTRY_PACKS[opts.country];
      if (opts.includeCountrySchema) {
        const graph: Array<Record<string, unknown>> = [
          {
            '@type': 'TechArticle',
            headline: opts.title,
            description: opts.description,
            dateModified: pack.lastVerified,
            citation: pack.officialAuthorities.map((a) => a.url),
            author: {
              '@type': 'Organization',
              name: 'PeopleOfficer',
              url: `${window.location.origin}/editorial-policy`,
            },
            publisher: {
              '@type': 'Organization',
              name: 'PeopleOfficer',
              url: window.location.origin,
              publishingPrinciples: `${window.location.origin}/editorial-policy`,
            },
            mainEntityOfPage: window.location.href,
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'PeopleOfficer', item: window.location.origin },
              { '@type': 'ListItem', position: 2, name: 'US State Guides', item: `${window.location.origin}/?tab=countries` },
              { '@type': 'ListItem', position: 3, name: pack.name, item: window.location.href },
            ],
          },
        ];
        const schema = {
          '@context': 'https://schema.org',
          '@graph': graph,
        };
        jsonLdScript.textContent = JSON.stringify(schema);
      } else {
        const schema = {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: opts.title,
          description: opts.description,
          dateModified: pack.lastVerified,
          citation: pack.officialAuthorities.map((a) => a.url),
          author: {
            '@type': 'Organization',
            name: 'PeopleOfficer',
            url: `${window.location.origin}/editorial-policy`,
          },
          publisher: {
            '@type': 'Organization',
            name: 'PeopleOfficer',
            url: window.location.origin,
            publishingPrinciples: `${window.location.origin}/editorial-policy`,
          },
        };
        jsonLdScript.textContent = JSON.stringify(schema);
      }
    } else if (opts.guide) {
      const pageUrl = opts.canonicalUrl || window.location.href;
      const schema = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Article',
            headline: opts.guide.title,
            description: opts.description,
            datePublished: opts.guide.publishedDate,
            dateModified: opts.guide.updatedDate,
            citation: opts.guide.primarySources.map((s) => s.url),
            author: {
              '@type': 'Organization',
              name: 'PeopleOfficer',
              url: `${window.location.origin}/editorial-policy`,
            },
            publisher: {
              '@type': 'Organization',
              name: 'PeopleOfficer',
              url: window.location.origin,
              publishingPrinciples: `${window.location.origin}/editorial-policy`,
            },
            mainEntityOfPage: pageUrl,
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'PeopleOfficer', item: window.location.origin },
              { '@type': 'ListItem', position: 2, name: 'Guides', item: `${window.location.origin}/guides` },
              { '@type': 'ListItem', position: 3, name: opts.guide.title, item: pageUrl },
            ],
          },
        ],
      };
      jsonLdScript.textContent = JSON.stringify(schema);
    } else if (opts.guidesIndex) {
      const pageUrl = opts.canonicalUrl || `${window.location.origin}/guides`;
      const schema = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            name: opts.title,
            description: opts.description,
            url: pageUrl,
            publisher: {
              '@type': 'Organization',
              name: 'PeopleOfficer',
              url: window.location.origin,
            },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'PeopleOfficer', item: window.location.origin },
              { '@type': 'ListItem', position: 2, name: 'Guides', item: pageUrl },
            ],
          },
        ],
      };
      jsonLdScript.textContent = JSON.stringify(schema);
    } else if (opts.pulseIndex) {
      const pageUrl = opts.canonicalUrl || `${window.location.origin}/pulse`;
      const schema = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Dataset',
            name: opts.title,
            description: opts.description,
            url: pageUrl,
            dateModified: opts.pulse?.generatedAt?.slice(0, 10) || '2027-01-01',
            creator: {
              '@type': 'Organization',
              name: 'PeopleOfficer',
              url: window.location.origin,
            },
            distribution: {
              '@type': 'DataDownload',
              encodingFormat: 'application/json',
              contentUrl: `${window.location.origin}/data/hr-pulse.json`,
            },
            spatialCoverage: 'United States',
            license: `${window.location.origin}/terms`,
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'PeopleOfficer', item: window.location.origin },
              { '@type': 'ListItem', position: 2, name: 'HR Tech & Hiring Pulse', item: pageUrl },
            ],
          },
        ],
      };
      jsonLdScript.textContent = JSON.stringify(schema);
    } else if (opts.webPage) {
      const pageUrl = opts.canonicalUrl || window.location.href;
      const schema = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': opts.webPage.type || 'WebPage',
            name: opts.webPage.name,
            description: opts.description,
            url: pageUrl,
            dateModified: opts.webPage.lastModified || '2026-12-29',
            isPartOf: {
              '@type': 'WebSite',
              name: 'PeopleOfficer',
              url: window.location.origin,
            },
            publisher: {
              '@type': 'Organization',
              name: 'PeopleOfficer',
              url: window.location.origin,
            },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'PeopleOfficer', item: window.location.origin },
              { '@type': 'ListItem', position: 2, name: opts.webPage.breadcrumbLabel, item: pageUrl },
            ],
          },
        ],
      };
      jsonLdScript.textContent = JSON.stringify(schema);
    }
  }
}
