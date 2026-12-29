import React from 'react';
import { Check, ExternalLink, ShieldCheck, Cookie } from 'lucide-react';
import { NavSection } from '../../types/hr';
import { CookieConsentRecord, CookieConsentStatus } from '../../hooks/useCookieConsent';

interface PrivacyPolicyPageProps {
  onNavigate: (section: NavSection) => void;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ onNavigate }) => {
  return (
    <article className="space-y-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-10">
      <header className="space-y-3 border-b border-slate-200 pb-6">
        <div className="text-xs text-slate-500">
          Privacy Policy · Effective Date: December 29, 2026 · Last Updated: December 29, 2026
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950">
          Privacy Policy
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          PeopleOfficer (“PeopleOfficer,” “we,” “us,” or “our”) operates an independent United States Human Resources reference website, interactive calculator suite, compliance library, and US HR Job Portal at{' '}
          <span className="font-mono text-slate-900">peopleofficer.com</span>. This Privacy Policy explains what information is processed when you visit our site, how third-party advertising partners including Google AdSense use cookies, and how you can exercise your privacy rights under US state privacy laws and the GDPR.
        </p>
      </header>

      <div className="space-y-7 text-sm text-slate-700 leading-relaxed">
        <section className="space-y-2.5">
          <h2 className="font-display text-xl font-semibold text-slate-950">
            1. Zero-Upload Client-Side HR Calculators, Templates &amp; CSV Processing
          </h2>
          <p>
            All interactive HR calculators, Excel/Google Sheets formula builders, HR document templates, and the Local CSV Roster &amp; Pay-Equity Analyzer execute 100% locally inside your web browser’s memory. Employee names, salaries, departments, tenure dates, bonus inputs, and uploaded .csv rosters are never transmitted to, stored on, logged by, or sold by PeopleOfficer servers.
          </p>
          <p>
            Closing or refreshing your browser tab clears temporary in-memory calculations automatically. Only items you explicitly choose to bookmark (such as saved tools or jobs) remain in your browser’s local storage until you clear them.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-display text-xl font-semibold text-slate-950">
            2. Information We Collect
          </h2>
          <ul className="space-y-2 list-disc pl-5">
            <li>
              <strong className="text-slate-950">Voluntary Contact &amp; Correction Inquiries:</strong> When you submit our Contact &amp; Statutory Corrections form or email us directly, we receive your name, email address, selected jurisdiction/topic, optional .gov reference link, and message content solely to review and respond to your inquiry.
            </li>
            <li>
              <strong className="text-slate-950">Browser-Local Preferences &amp; Bookmarks:</strong> We store saved toolkit items, bookmarked job IDs, reported closed-job flags, and your cookie consent decision directly in your browser’s localStorage and sessionStorage. You can inspect or manage these on our{' '}
              <button
                type="button"
                onClick={() => onNavigate('cookies')}
                className="text-blue-900 underline cursor-pointer"
              >
                Cookie Policy &amp; Preferences
              </button>{' '}
              page.
            </li>
            <li>
              <strong className="text-slate-950">Minimal Server &amp; Security Logs:</strong> Our hosting infrastructure and edge network automatically process standard technical metadata (IP address, browser type, referring URL, requested path, and timestamp) strictly for security, rate limiting, DDoS protection, diagnostics, and uptime monitoring.
            </li>
            <li>
              <strong className="text-slate-950">Advertising &amp; Measurement Identifiers:</strong> When advertising is enabled and permitted under your privacy settings, third-party ad vendors (including Google AdSense) may read or set cookies, mobile/device identifiers, or similar technologies as described in Section 3.
            </li>
          </ul>
        </section>

        <section className="space-y-3 p-5 bg-slate-50 border border-slate-200 rounded-xl">
          <h2 className="font-display text-xl font-semibold text-slate-950">
            3. Google AdSense &amp; Third-Party Advertising Cookies
          </h2>
          <p>
            To keep PeopleOfficer’s US HR calculators, state compliance playbooks, templates, and job directory free for all practitioners, we participate in third-party advertising programs, including{' '}
            <strong className="text-slate-950">Google AdSense</strong>.
          </p>
          <ul className="space-y-2 list-disc pl-5">
            <li>
              Third-party vendors, including Google, use cookies (including Google’s DoubleClick / advertising cookies) to serve ads based on a user’s prior visits to PeopleOfficer or other websites on the Internet.
            </li>
            <li>
              Google’s use of advertising cookies enables it and its partners to serve ads to our visitors based on their visit to PeopleOfficer and/or other sites on the Internet.
            </li>
            <li>
              Users may opt out of personalized advertising by visiting{' '}
              <a
                href="https://adssettings.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-900 underline inline-flex items-center gap-0.5"
              >
                Google Ads Settings
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
              . Alternatively, you can opt out of a third-party vendor’s use of cookies for personalized advertising by visiting{' '}
              <a
                href="https://www.aboutads.info/choices/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-900 underline inline-flex items-center gap-0.5"
              >
                www.aboutads.info/choices
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>{' '}
              (Digital Advertising Alliance) or{' '}
              <a
                href="https://optout.networkadvertising.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-900 underline inline-flex items-center gap-0.5"
              >
                optout.networkadvertising.org
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>{' '}
              (Network Advertising Initiative).
            </li>
            <li>
              To learn more about how Google collects and uses data on partner websites, visit{' '}
              <a
                href="https://policies.google.com/technologies/partner-sites"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-900 underline inline-flex items-center gap-0.5"
              >
                How Google uses information from sites or apps that use our services
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
              ,{' '}
              <a
                href="https://policies.google.com/technologies/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-900 underline inline-flex items-center gap-0.5"
              >
                Google Advertising Technologies
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
              , and the{' '}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-900 underline inline-flex items-center gap-0.5"
              >
                Google Privacy Policy
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
              .
            </li>
          </ul>
          <p className="text-xs text-slate-600 pt-1">
            When you select “Essential Only” in our privacy banner or send a Global Privacy Control (GPC) signal, non-essential personalized advertising preferences are turned off in our site controls. Non-personalized ads (contextual ads that do not use past browsing behavior) may still rely on limited cookies or local storage solely for frequency capping, aggregated reporting, and fraud prevention.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-display text-xl font-semibold text-slate-950">
            4. How We Use Information &amp; Legal Bases
          </h2>
          <p>We use limited information strictly for legitimate operational purposes:</p>
          <ul className="space-y-1.5 list-disc pl-5">
            <li>Operating, maintaining, securing, and improving our calculators, regulatory summaries, and HR job directory;</li>
            <li>Reviewing and responding to statutory correction submissions, bug reports, privacy requests, and editorial inquiries;</li>
            <li>Preventing spam, abuse, automated scraping, denial-of-service attacks, and invalid ad traffic;</li>
            <li>Displaying clearly labeled contextual or (where consented) personalized advertising to support free access to the platform; and</li>
            <li>Complying with applicable US federal and state legal obligations.</li>
          </ul>
          <p>
            We do not sell contact-form submissions, email addresses, or any uploaded CSV roster data to data brokers.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-display text-xl font-semibold text-slate-950">
            5. Cookies, Web Beacons &amp; Similar Browser Storage
          </h2>
          <p>
            Our website uses first-party browser storage (localStorage and sessionStorage) solely for user-initiated functionality and consent tracking. Third-party ad networks may use cookies or web beacons to measure ad delivery and prevent invalid clicks. For the complete list of keys, categories, expiration windows, and live preference controls, please review our{' '}
            <button
              type="button"
              onClick={() => onNavigate('cookies')}
              className="text-blue-900 underline cursor-pointer"
            >
              Cookie Policy &amp; Ad Preferences
            </button>
            .
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-display text-xl font-semibold text-slate-950">
            6. External Links, Government Sources &amp; Third-Party ATS Job Applications
          </h2>
          <p>
            PeopleOfficer links directly to official US government websites (such as dol.gov, irs.gov, eeoc.gov, and state labor agencies) and external employer Applicant Tracking Systems (ATS) such as Greenhouse, Lever, Ashby, Workday, or SmartRecruiters when you apply for a listed job. We do not collect your job applications or resumes. Once you leave PeopleOfficer, the destination website’s own privacy policy governs any personal data you submit there.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-display text-xl font-semibold text-slate-950">
            7. Your US State Privacy Rights (CCPA/CPRA, VCDPA, CPA, TDPSA, CTDPA, UCPA &amp; Others)
          </h2>
          <p>
            Residents of California (under the CCPA/CPRA) and other US states with comprehensive consumer privacy laws (including Colorado, Virginia, Connecticut, Utah, Texas, Oregon, Montana, Delaware, New Hampshire, and New Jersey) may have the following rights regarding personal information we hold about them:
          </p>
          <ul className="space-y-1.5 list-disc pl-5">
            <li><strong className="text-slate-950">Right to Know &amp; Access:</strong> Request details on the categories and specific pieces of personal information collected;</li>
            <li><strong className="text-slate-950">Right to Delete:</strong> Request deletion of personal information you submitted directly (e.g., via our contact form), subject to legal/security retention exceptions;</li>
            <li><strong className="text-slate-950">Right to Correct:</strong> Request correction of inaccurate personal information;</li>
            <li><strong className="text-slate-950">Right to Opt Out of Targeted Advertising / “Sharing”:</strong> Manage advertising cookies at any time via our Cookie Preferences page, browser controls, or industry opt-out tools above. Because third-party interest-based advertising can constitute “sharing” or “targeted advertising” under certain state statutes, we honor browser-sent <strong className="text-slate-950">Global Privacy Control (GPC)</strong> signals automatically; and</li>
            <li><strong className="text-slate-950">Right to Non-Discrimination:</strong> We never deny access to core calculators, guides, or job listings because you exercised privacy rights.</li>
          </ul>
          <p>
            To submit a verifiable privacy request, email{' '}
            <a href="mailto:privacy@peopleofficer.com" className="text-blue-900 underline">
              privacy@peopleofficer.com
            </a>{' '}
            with the subject line “US State Privacy Request.” We aim to acknowledge requests within 10 business days and respond within applicable statutory windows (typically 45 days).
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-display text-xl font-semibold text-slate-950">
            8. EEA, UK &amp; Swiss Visitors (GDPR / UK GDPR)
          </h2>
          <p>
            PeopleOfficer is written specifically for United States HR practitioners. If you access the site from the European Economic Area (EEA), the United Kingdom, or Switzerland, processing of personal data for personalized advertising occurs only on the basis of your explicit consent (obtained through our consent banner or, where deployed, a Google-certified Consent Management Platform implementing the IAB TCF). Essential security processing relies on legitimate interest (Art. 6(1)(f) GDPR).
          </p>
          <p>
            You have the right to withdraw consent at any time, request access, rectification, erasure, restriction, or portability, and lodge a complaint with your local data protection supervisory authority. EU/EEA visitors can also manage advertising preferences via{' '}
            <a
              href="https://www.youronlinechoices.eu/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-900 underline inline-flex items-center gap-0.5"
            >
              Your Online Choices (EDAA)
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            .
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-display text-xl font-semibold text-slate-950">
            9. Children’s Privacy (COPPA Notice)
          </h2>
          <p>
            PeopleOfficer is a professional business and Human Resources reference platform intended strictly for adults aged 18 and older. We do not knowingly collect, solicit, or store personal information from children under 13 years of age (or under 16 where higher thresholds apply). If you believe a child has submitted personal data to us through our contact form, please notify{' '}
            <a href="mailto:privacy@peopleofficer.com" className="text-blue-900 underline">
              privacy@peopleofficer.com
            </a>{' '}
            so we can delete it promptly.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-display text-xl font-semibold text-slate-950">
            10. Data Retention &amp; Security
          </h2>
          <p>
            Contact-form submissions are kept only as long as necessary to verify statutory corrections, respond to inquiries, or resolve legal/compliance obligations (routinely pruned beyond our bounded operational log). Server logs are rotated regularly. While no internet transmission or storage system can guarantee 100% security, we employ HTTPS/TLS encryption, strict input validation, security headers (X-Content-Type-Options: nosniff, X-Frame-Options: SAMEORIGIN), and zero-upload client-side architecture to minimize data exposure.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-display text-xl font-semibold text-slate-950">
            11. Policy Updates &amp; Revisions
          </h2>
          <p>
            We may revise this Privacy Policy periodically as US privacy laws, advertising partner standards, or PeopleOfficer features evolve. Material changes will be reflected by updating the “Last Updated” date at the top of this page. Continued use of the site after updates constitutes acknowledgment of the revised policy.
          </p>
        </section>

        <section className="space-y-2.5 pt-4 border-t border-slate-200">
          <h2 className="font-display text-xl font-semibold text-slate-950">
            12. Privacy Contact
          </h2>
          <p>
            For questions about this Privacy Policy, Google AdSense cookies, or data rights requests, please contact:{' '}
            <a href="mailto:privacy@peopleofficer.com" className="text-blue-900 font-medium underline">
              privacy@peopleofficer.com
            </a>{' '}
            or submit a request through our{' '}
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="text-blue-900 font-medium underline cursor-pointer"
            >
              Contact &amp; Corrections page
            </button>
            .
          </p>
        </section>
      </div>
    </article>
  );
};

interface CookiePolicyPageProps {
  consentRecord: CookieConsentRecord | null;
  effectiveStatus: CookieConsentStatus;
  hasGpcSignal: boolean;
  onAcceptAll: () => void;
  onEssentialOnly: () => void;
  onNavigate: (section: NavSection) => void;
}

export const CookiePolicyPage: React.FC<CookiePolicyPageProps> = ({
  consentRecord,
  effectiveStatus,
  hasGpcSignal,
  onAcceptAll,
  onEssentialOnly,
  onNavigate,
}) => {
  return (
    <article className="space-y-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-10">
      <header className="space-y-3 border-b border-slate-200 pb-6">
        <div className="text-xs text-slate-500">
          Cookie &amp; Browser Storage Notice · Effective Date: December 29, 2026
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950">
          Cookie Policy &amp; Ad Preferences
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          This page explains every cookie, localStorage entry, and sessionStorage key used by PeopleOfficer, how third-party advertising vendors such as Google AdSense use cookies, and gives you live controls to manage your consent settings.
        </p>
      </header>

      {/* Interactive Live Preference Control Box */}
      <section className="p-6 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-950">
            <Cookie className="w-4 h-4 text-blue-900" aria-hidden="true" />
            <span>Your Current Preference</span>
          </div>
          <span className="text-xs font-mono font-medium text-slate-700">
            Active mode: {effectiveStatus === 'accepted' ? 'Essential + Advertising Cookies' : 'Essential Storage Only'}
          </span>
        </div>

        {hasGpcSignal && (
          <div className="flex items-start gap-2 text-xs text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg p-3">
            <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Your browser is broadcasting a Global Privacy Control (GPC) signal. PeopleOfficer respects GPC automatically by defaulting non-essential advertising cookies to off.
            </span>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onEssentialOnly}
            className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
              effectiveStatus === 'essential'
                ? 'bg-blue-950 text-white border-blue-950'
                : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-100'
            }`}
          >
            {effectiveStatus === 'essential' && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
            <span>Essential Only</span>
          </button>

          <button
            type="button"
            onClick={onAcceptAll}
            className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
              effectiveStatus === 'accepted'
                ? 'bg-blue-950 text-white border-blue-950'
                : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-100'
            }`}
          >
            {effectiveStatus === 'accepted' && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
            <span>Accept All (Include Ad Cookies)</span>
          </button>
        </div>

        {consentRecord && (
          <p className="text-[11px] text-slate-500">
            Last updated in this browser: <span className="font-mono">{consentRecord.updatedAt.slice(0, 10)}</span>
          </p>
        )}
      </section>

      <div className="space-y-7 text-sm text-slate-700 leading-relaxed">
        <section className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-slate-950">
            1. First-Party Browser Storage Used by PeopleOfficer (Essential)
          </h2>
          <p>
            PeopleOfficer avoids intrusive first-party tracking cookies. Essential storage entries stay exclusively inside your own browser and are never used for cross-site profiling:
          </p>
          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <tr>
                  <th className="py-2.5 px-4 font-semibold">Storage Key</th>
                  <th className="py-2.5 px-4 font-semibold">Type</th>
                  <th className="py-2.5 px-4 font-semibold">Purpose</th>
                  <th className="py-2.5 px-4 font-semibold">Duration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="py-2.5 px-4 font-mono text-slate-900">peopleofficer_cookie_consent_v1</td>
                  <td className="py-2.5 px-4">localStorage</td>
                  <td className="py-2.5 px-4">Remembers your cookie consent choice and GPC preference.</td>
                  <td className="py-2.5 px-4">Until cleared</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-mono text-slate-900">peopleofficer_saved_toolkit_v1</td>
                  <td className="py-2.5 px-4">localStorage</td>
                  <td className="py-2.5 px-4">Saves your pinned HR calculators, states, templates, and updates.</td>
                  <td className="py-2.5 px-4">Until cleared</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-mono text-slate-900">peopleofficer_saved_jobs_v1</td>
                  <td className="py-2.5 px-4">localStorage</td>
                  <td className="py-2.5 px-4">Stores bookmarked US HR job IDs in your Saved Jobs filter.</td>
                  <td className="py-2.5 px-4">Until cleared</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-mono text-slate-900">peopleofficer_reported_jobs_v1</td>
                  <td className="py-2.5 px-4">localStorage</td>
                  <td className="py-2.5 px-4">Prevents duplicate “expired/closed job” reports from the same browser.</td>
                  <td className="py-2.5 px-4">Until cleared</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-mono text-slate-900">peopleofficer_job_preview_*</td>
                  <td className="py-2.5 px-4">sessionStorage</td>
                  <td className="py-2.5 px-4">Caches job listing previews temporarily for faster tab navigation.</td>
                  <td className="py-2.5 px-4">Browser tab session</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500">
            Note: Admin authentication tokens in the Job Portal Admin view are kept strictly in temporary JavaScript memory and are never written to localStorage or sessionStorage.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-slate-950">
            2. Third-Party Advertising Cookies (Google AdSense &amp; Partners)
          </h2>
          <p>
            When Google AdSense is enabled on our custom production domain, Google and certified third-party ad vendors may place cookies such as those listed below to serve contextual or personalized advertisements, cap ad frequency, report aggregated campaign performance, and guard against invalid click fraud:
          </p>
          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <tr>
                  <th className="py-2.5 px-4 font-semibold">Cookie / Partner</th>
                  <th className="py-2.5 px-4 font-semibold">Provider</th>
                  <th className="py-2.5 px-4 font-semibold">Purpose</th>
                  <th className="py-2.5 px-4 font-semibold">Typical Lifetime</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="py-2.5 px-4 font-mono text-slate-900">IDE / test_cookie</td>
                  <td className="py-2.5 px-4">Google (DoubleClick)</td>
                  <td className="py-2.5 px-4">Measures ad delivery, prevents invalid clicks, and supports interest-based ads where consented.</td>
                  <td className="py-2.5 px-4">Up to 13 months</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-mono text-slate-900">__gads / __gpi</td>
                  <td className="py-2.5 px-4">Google AdSense</td>
                  <td className="py-2.5 px-4">Stores anonymized ad-serving signals, frequency caps, and publisher monetization integrity.</td>
                  <td className="py-2.5 px-4">Up to 13 months</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-mono text-slate-900">FCCDCF / FCNEC</td>
                  <td className="py-2.5 px-4">Google Consent (CMP)</td>
                  <td className="py-2.5 px-4">Records regional user consent choices for EEA/UK/US state privacy compliance when active.</td>
                  <td className="py-2.5 px-4">Up to 12–13 months</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-display text-xl font-semibold text-slate-950">
            3. How to Manage or Block Cookies in Your Browser &amp; Industry Tools
          </h2>
          <p>
            Beyond our on-site preference selector above, you can block or delete cookies at any time using your browser settings (Chrome, Safari, Firefox, Edge, Brave) or through global opt-out portals:
          </p>
          <ul className="space-y-1.5 list-disc pl-5">
            <li>
              <a
                href="https://adssettings.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-900 underline"
              >
                Google Ads Settings (Ad Personalization Opt-Out)
              </a>
            </li>
            <li>
              <a
                href="https://www.aboutads.info/choices/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-900 underline"
              >
                Digital Advertising Alliance (DAA — WebChoices)
              </a>
            </li>
            <li>
              <a
                href="https://optout.networkadvertising.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-900 underline"
              >
                Network Advertising Initiative (NAI Opt-Out)
              </a>
            </li>
            <li>
              <a
                href="https://www.youronlinechoices.eu/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-900 underline"
              >
                EDAA — Your Online Choices (EEA/UK)
              </a>
            </li>
          </ul>
          <p className="pt-2">
            Read our full{' '}
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="text-blue-900 font-medium underline cursor-pointer"
            >
              Privacy Policy
            </button>{' '}
            for complete details on US state privacy rights and data retention.
          </p>
        </section>
      </div>
    </article>
  );
};
