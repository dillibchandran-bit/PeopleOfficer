import { RelatedGuideLink } from '../components/seo-guides/data/relatedLinks';

export type GuideCategory =
  | 'Payroll & Compliance'
  | 'Multi-State Ops'
  | 'Total Rewards & Recruiting';

export interface GuideTable {
  headers: string[];
  rows: string[][];
  numericCols?: number[];
}

export interface GuideBullet {
  lead: string;
  body: string;
}

export interface GuideSection {
  id: string;
  heading: string;
  /** Optional 40–60 word direct-answer anchor displayed right under the H2 */
  directAnswer?: string;
  paragraphs?: string[];
  bullets?: GuideBullet[];
  table?: GuideTable;
  checklist?: string[];
}

export interface GuideScenario {
  title: string;
  baseline: string;
  outcome: string;
}

export interface GuideSource {
  label: string;
  url: string;
}

export interface GuideFaq {
  question: string;
  answer: string;
}

export interface EditorialGuide {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  excerpt: string;
  category: GuideCategory;
  publishedDate: string; // ISO YYYY-MM-DD
  updatedDate: string; // ISO YYYY-MM-DD
  readTime: string;
  quickAnswer: string;
  scopeNotice: string;
  sections: GuideSection[];
  scenarios: GuideScenario[];
  faqs: GuideFaq[];
  primarySources: GuideSource[];
  secondarySources: GuideSource[];
  relatedLinks: RelatedGuideLink[];
}
