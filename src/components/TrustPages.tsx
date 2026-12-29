import React, { useState } from 'react';
import {
  CheckCircle2,
  Mail,
  ShieldCheck,
  BookOpen,
  FileCheck2,
  AlertCircle,
  Clock,
  Globe,
} from 'lucide-react';
import { NavSection } from '../types/hr';
import { CookieConsentRecord, CookieConsentStatus } from '../hooks/useCookieConsent';
import { PrivacyPolicyPage, CookiePolicyPage } from './trust/PrivacyAndCookiePages';
import {
  TermsOfServicePage,
  LegalDisclaimerPage,
  AccessibilityStatementPage,
} from './trust/TermsAndDisclaimerPages';

export type TrustSection = Extract<
  NavSection,
  | 'about'
  | 'editorial'
  | 'contact'
  | 'privacy'
  | 'cookies'
  | 'terms'
  | 'disclaimer'
  | 'accessibility'
>;

interface TrustPageViewProps {
  section: TrustSection;
  onNavigate: (section: NavSection) => void;
  consentRecord: CookieConsentRecord | null;
  effectiveConsentStatus: CookieConsentStatus;
  hasGpcSignal: boolean;
  onAcceptAllCookies: () => void;
  onEssentialCookiesOnly: () => void;
}

const TRUST_TABS: Array<{ id: TrustSection; label: string }> = [
  { id: 'about', label: 'About Us' },
  { id: 'editorial', label: 'Editorial Policy' },
  { id: 'contact', label: 'Contact' },
  { id: 'privacy', label: 'Privacy Policy' },
  { id: 'cookies', label: 'Cookie Policy' },
  { id: 'terms', label: 'Terms of Service' },
  { id: 'disclaimer', label: 'Disclaimer' },
  { id: 'accessibility', label: 'Accessibility' },
];

export const TrustPageView: React.FC<TrustPageViewProps> = ({
  section,
  onNavigate,
  consentRecord,
  effectiveConsentStatus,
  hasGpcSignal,
  onAcceptAllCookies,
  onEssentialCookiesOnly,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('US Federal / Multi-State');
  const [topic, setTopic] = useState('Formula or Statutory Correction');
  const [sourceUrl, setSourceUrl] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitting(true);
    try {
      const resp = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          country,
          topic,
          sourceUrl: sourceUrl.trim(),
          message: message.trim(),
        }),
      });
      const data = (await resp.json()) as { ok?: boolean; referenceId?: string; error?: string };
      if (!resp.ok || !data.ok) {
        setSubmitError(
          data.error || 'We could not record your inquiry right now. Please email editorial@peopleofficer.com directly.'
        );
      } else {
        setReferenceId(data.referenceId || 'PO-RECORDED');
      }
    } catch {
      setSubmitError(
        'Network error reaching the submission desk. Please email editorial@peopleofficer.com directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-[980px] mx-auto px-6 lg:px-8 py-12 space-y-10">
      {/* Sub-navigation across all Trust, Editorial & Legal Policy pages */}
      <nav
        aria-label="Trust and Legal Policy Pages"
        className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 pb-4 text-xs"
      >
        {TRUST_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onNavigate(tab.id)}
            aria-current={section === tab.id ? 'page' : undefined}
            className={`px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
              section === tab.id
                ? 'bg-blue-950 text-white font-semibold'
                : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {section === 'about' && (
        <article className="space-y-8">
          <header className="space-y-3 border-b border-slate-200 pb-6">
            <div className="text-xs text-slate-500">
              Independent US HR Reference Publisher · Updated December 29, 2026
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950">
              About PeopleOfficer
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              PeopleOfficer (<span className="font-mono text-slate-900">peopleofficer.com</span>) is an independent United States Human Resources reference platform built for HR practitioners, People Operations teams, compensation analysts, recruiters, and small-business leaders. We combine browser-local calculators, copy-ready spreadsheet formulas, federal and state compliance playbooks, customizable document drafts, and a curated US HR Job Portal—all free to access without creating an account.
            </p>
          </header>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-white border border-slate-200 rounded-xl space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-950">
                <BookOpen className="w-4 h-4 text-blue-900" aria-hidden="true" />
                <span>Our Mission &amp; Scope</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                US HR professionals navigate overlapping rules across federal FLSA, IRS, EEOC, and WARN statutes plus divergent state laws in California, New York, Texas, Washington, Massachusetts, Florida, Illinois, Colorado, and New Jersey. PeopleOfficer turns dense agency guidance into deterministic formulas, clear comparison matrices, and auditable checklists—without paywalls or forced sign-ups.
              </p>
            </div>

            <div className="p-6 bg-white border border-slate-200 rounded-xl space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-950">
                <ShieldCheck className="w-4 h-4 text-blue-900" aria-hidden="true" />
                <span>Privacy-First Zero-Upload Design</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Employee salaries, roster spreadsheets, and attrition calculations are sensitive. Every calculator and our local CSV pay-equity analyzer run strictly inside your browser’s memory. We never upload, retain, or resell your workforce spreadsheets.
              </p>
            </div>
          </section>

          <section className="p-6 sm:p-8 bg-white border border-slate-200 rounded-xl space-y-5">
            <h2 className="font-display text-xl font-semibold text-slate-950">
              What PeopleOfficer Publishes
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-700">
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                <div className="font-semibold text-slate-950">16 Interactive US HR Calculators</div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Attrition &amp; turnover cost, employer burden, FLSA overtime, 1099 vs. W-2, WARN/severance, PTO accrual, pay compression, and browser-local CSV auditing.
                </p>
              </div>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                <div className="font-semibold text-slate-950">10 Federal &amp; State Playbooks</div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Detailed statutory parameters, payroll burden breakdowns, filing calendars (.ics), and FAQs for US Federal plus 9 major US states.
                </p>
              </div>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                <div className="font-semibold text-slate-950">5 Customizable HR Templates</div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Print-ready offer letters, job descriptions, PIP/warning memos, investigation summaries, and verification letters seeded with state statutory cues.
                </p>
              </div>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                <div className="font-semibold text-slate-950">Curated US HR Job Portal</div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Dedicated directory of US Human Resources roles with deduplication, disclosed-pay filtering, and direct links to employer ATS application pages.
                </p>
              </div>
            </div>
          </section>

          <section className="p-6 sm:p-8 bg-white border border-slate-200 rounded-xl space-y-4">
            <h2 className="font-display text-xl font-semibold text-slate-950">
              Primary US Jurisdictional Authorities Referenced
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700 list-disc pl-5">
              <li>U.S. Department of Labor (dol.gov) — FLSA, FMLA &amp; WARN</li>
              <li>Internal Revenue Service (irs.gov) — Pub 15, W-2, 940/941 &amp; ACA</li>
              <li>Equal Employment Opportunity Commission (eeoc.gov) — EEO-1 &amp; Title VII</li>
              <li>Social Security Administration &amp; BLS (ssa.gov / bls.gov)</li>
              <li>California DIR, EDD &amp; Civil Rights Department (CA)</li>
              <li>NY DOL, WA ESD, MA DFML, FLCommerce, IL IDOL, CO CDLE, TX TWC &amp; NJ DOL</li>
            </ul>
          </section>

          <section className="p-6 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
            <h2 className="font-display text-lg font-semibold text-slate-950">
              How We Keep PeopleOfficer Free (Business Model &amp; Transparency)
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              PeopleOfficer is funded through clearly labeled display advertising (including Google AdSense on our production domain). Advertising does not influence our statutory rates, calculator formulas, comparison tables, benchmarks, or job listing rankings. Read our full{' '}
              <button
                type="button"
                onClick={() => onNavigate('editorial')}
                className="text-blue-900 font-medium underline cursor-pointer"
              >
                Editorial Policy
              </button>
              ,{' '}
              <button
                type="button"
                onClick={() => onNavigate('privacy')}
                className="text-blue-900 font-medium underline cursor-pointer"
              >
                Privacy Policy
              </button>
              , and{' '}
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="text-blue-900 font-medium underline cursor-pointer"
              >
                Contact page
              </button>{' '}
              for complete governance details.
            </p>
          </section>
        </article>
      )}

      {section === 'editorial' && (
        <article className="space-y-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-10">
          <header className="space-y-3 border-b border-slate-200 pb-6">
            <div className="text-xs text-slate-500">
              Editorial Standards, Fact-Checking &amp; Corrections · Updated December 29, 2026
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950">
              Editorial Policy &amp; Fact-Checking Standards
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Human Resources compliance, payroll taxation, and employment law directly affect livelihoods and legal compliance (often classified as “Your Money or Your Life” / YMYL content). PeopleOfficer holds every calculator, guide, template, and regulatory update to strict sourcing, review, and independence standards.
            </p>
          </header>

          <div className="space-y-7 text-sm text-slate-700 leading-relaxed">
            <section className="space-y-2.5">
              <div className="flex items-center gap-2 text-slate-950">
                <FileCheck2 className="w-4 h-4 text-blue-900 shrink-0" aria-hidden="true" />
                <h2 className="font-display text-xl font-semibold">1. Primary Source Hierarchy</h2>
              </div>
              <p>Every statutory parameter, formula, and deadline is grounded in authoritative US sources in priority order:</p>
              <ol className="space-y-1.5 list-decimal pl-5">
                <li><strong className="text-slate-950">Tier 1 — Primary Government Sources (.gov):</strong> Enacted statutes, Federal Register rules, IRS Publications (e.g., Pub 15), U.S. DOL WHD Fact Sheets, EEOC guidance, and official state labor/tax agency portals.</li>
                <li><strong className="text-slate-950">Tier 2 — Official Judicial &amp; Agency Bulletins:</strong> Published court rulings affecting compliance (e.g., Reuter in MA, Nieto in CO), official state FAQs, and agency compliance advisories.</li>
                <li><strong className="text-slate-950">Tier 3 — Industry Benchmark Context:</strong> Recognized US payroll, HR, and labor-market data sources (e.g., BLS JOLTS) clearly distinguished from binding statutory mandates.</li>
              </ol>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-display text-xl font-semibold text-slate-950">
                2. Two-Layer Verification &amp; Update Cadence
              </h2>
              <ul className="space-y-2 list-disc pl-5">
                <li>
                  <strong className="text-slate-950">Deterministic Calculator Constants:</strong> Tax rates, taxable wage bases, overtime multipliers, paid leave minimums, and final paycheck deadlines are structured as explicit data tables with displayed Verified dates and human review prior to publication.
                </li>
                <li>
                  <strong className="text-slate-950">Regulatory Bulletin Monitoring:</strong> Our regulatory updates radar checks official US federal and state announcements on a recurring 6-hour cadence, linking directly to the issuing .gov URL so practitioners can verify primary text.
                </li>
                <li>
                  <strong className="text-slate-950">Annual &amp; Event-Driven Reviews:</strong> We conduct comprehensive sweeps ahead of January 1 and mid-year (e.g., July 1 / September 30) minimum-wage, tax-cap, and statutory effective-date resets.
                </li>
              </ul>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-display text-xl font-semibold text-slate-950">
                3. AI-Assistance &amp; Human Editorial Oversight Disclosure
              </h2>
              <p>
                PeopleOfficer may use software tools and AI-assisted workflows to help structure drafts, normalize job-listing taxonomies, or check readability. However, every published statutory parameter, formula, legal disclaimer, compliance checklist, and policy guide undergoes editorial review against primary authoritative sources. We never publish unverified fabricated salary estimates or synthetic placeholder jobs.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-display text-xl font-semibold text-slate-950">
                4. Job Portal Verification &amp; Anti-Spam Standards
              </h2>
              <p>
                Job postings in our US HR Jobs directory are restricted to legitimate United States Human Resources roles, deduplicated by normalized employer-title-location fingerprints, sanitized for safe display, and linked directly to employer career pages or Applicant Tracking Systems. Salary badges appear ONLY when explicitly disclosed by the employer—never estimated or invented. Community-reported closed or broken listings are flagged for prompt review and expiration.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-display text-xl font-semibold text-slate-950">
                5. Advertising &amp; Editorial Independence Firewall
              </h2>
              <p>
                Editorial decisions are strictly separated from monetization. Advertisements (including Google AdSense units) are labeled unambiguously as “Advertisement” or “Sponsored” and never alter calculator math, benchmark rankings, statutory explanations, or compliance recommendations. We do not sell undisclosed paid links or publish paid advertorials disguised as regulatory guidance.
              </p>
            </section>

            <section className="space-y-2.5 p-5 bg-slate-50 border border-slate-200 rounded-xl">
              <h2 className="font-display text-xl font-semibold text-slate-950">
                6. Corrections &amp; Updates Policy
              </h2>
              <p>
                Accuracy is non-negotiable. If a reader identifies a statutory amendment, mathematical discrepancy, broken .gov link, or expired requirement, please submit it through our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="text-blue-900 font-medium underline cursor-pointer"
                >
                  Contact &amp; Statutory Corrections form
                </button>{' '}
                or email{' '}
                <a href="mailto:editorial@peopleofficer.com" className="text-blue-900 font-medium underline">
                  editorial@peopleofficer.com
                </a>
                . Our target is to acknowledge verified correction submissions within 2 business days and update affected pages with an updated verification date promptly.
              </p>
            </section>
          </div>
        </article>
      )}

      {section === 'contact' && (
        <section className="space-y-8">
          <header className="space-y-3 border-b border-slate-200 pb-6">
            <div className="text-xs text-slate-500">
              Editorial Desk · Privacy Requests · Advertising &amp; Accessibility
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950">
              Contact PeopleOfficer
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              Reach our editorial team with statutory corrections (include a .gov citation when possible), calculator suggestions, privacy requests, accessibility feedback, or partnership inquiries.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-7 p-6 bg-white border border-slate-200 rounded-xl">
              {referenceId ? (
                <div className="py-8 text-center space-y-3">
                  <CheckCircle2 className="w-8 h-8 text-emerald-700 mx-auto" aria-hidden="true" />
                  <h2 className="font-display text-xl font-semibold text-slate-950">
                    Inquiry Received
                  </h2>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you, {name}. Your note regarding <span className="font-medium text-slate-900">{country}</span> ({topic}) has been saved for editorial review. Reference ID:{' '}
                    <span className="font-mono font-semibold text-slate-950">{referenceId}</span>.
                  </p>
                  <p className="text-xs text-slate-500">
                    Target response time: 1–2 business days for urgent statutory or privacy matters.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setReferenceId(null);
                      setSourceUrl('');
                      setMessage('');
                    }}
                    className="mt-2 px-4 py-2 text-xs font-semibold text-blue-950 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                  >
                    Submit Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block space-y-1.5">
                      <span className="block text-xs font-medium text-slate-700">Your Name *</span>
                      <input
                        type="text"
                        required
                        minLength={2}
                        maxLength={120}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jordan Taylor"
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
                      />
                    </label>
                    <label className="block space-y-1.5">
                      <span className="block text-xs font-medium text-slate-700">Email Address *</span>
                      <input
                        type="email"
                        required
                        maxLength={160}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jordan@company.com"
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block space-y-1.5">
                      <span className="block text-xs font-medium text-slate-700">US Jurisdiction</span>
                      <select
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
                      >
                        <option>US Federal / Multi-State</option>
                        <option>California (CA)</option>
                        <option>New York (NY)</option>
                        <option>Texas (TX)</option>
                        <option>Washington (WA)</option>
                        <option>Massachusetts (MA)</option>
                        <option>Florida (FL)</option>
                        <option>Illinois (IL)</option>
                        <option>Colorado (CO)</option>
                        <option>New Jersey (NJ)</option>
                        <option>Request Another US State Pack</option>
                      </select>
                    </label>
                    <label className="block space-y-1.5">
                      <span className="block text-xs font-medium text-slate-700">Inquiry Type</span>
                      <select
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
                      >
                        <option>Formula or Statutory Correction</option>
                        <option>New HR Calculator Suggestion</option>
                        <option>Job Listing Report or Removal</option>
                        <option>Privacy / Data Rights Request</option>
                        <option>Accessibility Feedback</option>
                        <option>Advertising / Editorial Partnership</option>
                      </select>
                    </label>
                  </div>

                  <label className="block space-y-1.5">
                    <span className="block text-xs font-medium text-slate-700">
                      Official Source URL (optional .gov or ATS link)
                    </span>
                    <input
                      type="url"
                      maxLength={300}
                      value={sourceUrl}
                      onChange={(e) => setSourceUrl(e.target.value)}
                      placeholder="https://www.dol.gov/..."
                      className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <span className="block text-xs font-medium text-slate-700">Message *</span>
                    <textarea
                      required
                      minLength={10}
                      maxLength={3000}
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe the statutory change, effective date, formula question, or privacy request..."
                      className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
                    />
                  </label>

                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    Please do not include Social Security numbers, bank details, or confidential employee records in this form. By submitting, you agree to our{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('privacy')}
                      className="text-blue-900 underline cursor-pointer"
                    >
                      Privacy Policy
                    </button>
                    .
                  </p>

                  {submitError && (
                    <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg flex items-start gap-2 text-xs text-rose-900">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-700" aria-hidden="true" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-5 py-2.5 text-xs font-semibold text-white bg-blue-950 hover:bg-blue-900 disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
                  >
                    {submitting ? 'Submitting...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>

            <aside className="md:col-span-5 space-y-5">
              <div className="p-6 bg-white border border-slate-200 rounded-xl space-y-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-950">
                  <Mail className="w-4 h-4 text-blue-900" aria-hidden="true" />
                  <span>Direct Email Channels</span>
                </div>
                <div className="text-xs sm:text-sm text-slate-600 space-y-2.5">
                  <p>
                    <span className="font-semibold text-slate-900 block">Editorial &amp; Corrections</span>
                    <a href="mailto:editorial@peopleofficer.com" className="text-blue-900 hover:underline">
                      editorial@peopleofficer.com
                    </a>
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900 block">Privacy &amp; Data Rights</span>
                    <a href="mailto:privacy@peopleofficer.com" className="text-blue-900 hover:underline">
                      privacy@peopleofficer.com
                    </a>
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900 block">Advertising &amp; Partnerships</span>
                    <a href="mailto:advertising@peopleofficer.com" className="text-blue-900 hover:underline">
                      advertising@peopleofficer.com
                    </a>
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900 block">Legal &amp; Terms</span>
                    <a href="mailto:legal@peopleofficer.com" className="text-blue-900 hover:underline">
                      legal@peopleofficer.com
                    </a>
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900 block">Accessibility Support</span>
                    <a href="mailto:accessibility@peopleofficer.com" className="text-blue-900 hover:underline">
                      accessibility@peopleofficer.com
                    </a>
                  </p>
                </div>
              </div>

              <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl space-y-2.5 text-xs text-slate-600 leading-relaxed">
                <div className="flex items-center gap-2 font-semibold text-slate-950">
                  <Clock className="w-3.5 h-3.5 text-blue-900" aria-hidden="true" />
                  <span>Response Standards</span>
                </div>
                <p>
                  General &amp; editorial inquiries: target reply within 2 business days (Mon–Fri, US business hours). Statutory privacy requests: acknowledged within 10 business days and completed within statutory deadlines.
                </p>
                <div className="flex items-center gap-2 font-semibold text-slate-950 pt-2 border-t border-slate-200">
                  <Globe className="w-3.5 h-3.5 text-blue-900" aria-hidden="true" />
                  <span>Publisher Scope</span>
                </div>
                <p>
                  PeopleOfficer is a digital United States HR reference publisher serving practitioners nationwide. Note: we do not provide individualized legal counsel or HR representation.
                </p>
              </div>
            </aside>
          </div>
        </section>
      )}

      {section === 'privacy' && <PrivacyPolicyPage onNavigate={onNavigate} />}

      {section === 'cookies' && (
        <CookiePolicyPage
          consentRecord={consentRecord}
          effectiveStatus={effectiveConsentStatus}
          hasGpcSignal={hasGpcSignal}
          onAcceptAll={onAcceptAllCookies}
          onEssentialOnly={onEssentialCookiesOnly}
          onNavigate={onNavigate}
        />
      )}

      {section === 'terms' && <TermsOfServicePage onNavigate={onNavigate} />}

      {section === 'disclaimer' && <LegalDisclaimerPage onNavigate={onNavigate} />}

      {section === 'accessibility' && <AccessibilityStatementPage onNavigate={onNavigate} />}
    </div>
  );
};
