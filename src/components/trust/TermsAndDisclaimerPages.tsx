import React from 'react';
import { AlertTriangle, CheckCircle2, Scale, Accessibility } from 'lucide-react';
import { NavSection } from '../../types/hr';

interface PageNavProps {
  onNavigate: (section: NavSection) => void;
}

export const TermsOfServicePage: React.FC<PageNavProps> = ({ onNavigate }) => {
  return (
    <article className="space-y-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-10">
      <header className="space-y-3 border-b border-slate-200 pb-6">
        <div className="text-xs text-slate-500">
          Terms of Service · Effective Date: December 29, 2026 · United States Jurisdiction
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950">
          Terms of Service
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          By accessing or using PeopleOfficer (<span className="font-mono text-slate-900">peopleofficer.com</span>), including its HR calculators, US federal and state compliance guides, templates, regulatory updates, and US HR Job Portal, you agree to be bound by these Terms of Service and our{' '}
          <button
            type="button"
            onClick={() => onNavigate('privacy')}
            className="text-blue-900 underline cursor-pointer"
          >
            Privacy Policy
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('disclaimer')}
            className="text-blue-900 underline cursor-pointer"
          >
            Legal Disclaimer
          </button>
          .
        </p>
      </header>

      <div className="space-y-6 text-sm text-slate-700 leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-display text-xl font-semibold text-slate-950">
            1. Eligibility &amp; Intended Audience
          </h2>
          <p>
            PeopleOfficer is intended for adult professionals aged 18 or older, including Human Resources practitioners, People Operations leaders, recruiters, finance analysts, small-business owners, and job seekers in the United States.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-semibold text-slate-950">
            2. Permitted Educational &amp; Internal Business Use
          </h2>
          <p>
            You are granted a limited, non-exclusive, revocable license to use our calculators, Excel/Google Sheets formulas, .ics compliance calendar exports, and customizable HR document templates inside your own organization’s lawful, internal workflows. Document drafts should always be reviewed by qualified US employment counsel before issuance to employees or candidates.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-semibold text-slate-950">
            3. Intellectual Property &amp; Fair Attribution
          </h2>
          <p>
            All original editorial guides, UI design, interactive calculator logic, comparison datasets, and site branding are owned by PeopleOfficer or its licensors and protected under US copyright and intellectual property laws. Brief excerpts may be quoted for educational or commentary purposes with clear attribution and a link back to the source page. Official government statutes and agency publications referenced from .gov domains remain in the public domain or belong to their issuing agencies.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-semibold text-slate-950">
            4. US HR Job Portal &amp; Third-Party Listings
          </h2>
          <p>
            Our Job Portal aggregates and curates US Human Resources job listings linked directly to employer career pages or Applicant Tracking Systems (ATS). PeopleOfficer is not an employer, staffing agency, recruiter, or party to any employment agreement. We do not guarantee the availability, accuracy, salary range, sponsorship status, or hiring outcome of any listing. Applicants should always verify employer legitimacy directly on the official employer domain before sharing sensitive personal documents or banking details.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-semibold text-slate-950">
            5. Prohibited Conduct &amp; Ad-Integrity Rules
          </h2>
          <p>When using PeopleOfficer, you agree NOT to:</p>
          <ul className="space-y-1.5 list-disc pl-5">
            <li>Scrape, spider, mirror, or harvest bulk site datasets, calculator logic, or job directories without written permission;</li>
            <li>Submit fraudulent, defamatory, misleading, or malicious content through the Contact form or Job Portal reporting buttons;</li>
            <li>Attempt to bypass rate limits, authentication safeguards, or inject executable code or malware;</li>
            <li>Engage in automated, deceptive, or incentivized clicks on advertisements, or otherwise interfere with advertising integrity (Google AdSense invalid traffic policies); or</li>
            <li>Use site content for unlawful discrimination, wage violations, or unauthorized processing of employee personal data.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-semibold text-slate-950">
            6. Third-Party Links, Tools &amp; Advertising
          </h2>
          <p>
            PeopleOfficer displays links to external websites (including .gov agencies and employer ATS portals) and may display clearly labeled third-party advertisements served via Google AdSense or similar networks. We do not endorse or assume liability for the content, privacy practices, claims, or transactions of any third-party advertiser or linked website.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-semibold text-slate-950">
            7. Disclaimer of Warranties (“AS IS”)
          </h2>
          <p>
            PeopleOfficer and all calculators, templates, guides, benchmarks, regulatory briefs, and job listings are provided on an “AS IS” and “AS AVAILABLE” basis without warranties of any kind—express or implied—including accuracy, completeness, merchantability, fitness for a particular purpose, or non-infringement. Federal, state, and municipal labor laws change frequently and may vary from published benchmark defaults.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-semibold text-slate-950">
            8. Limitation of Liability
          </h2>
          <p>
            To the fullest extent permitted by applicable US law, PeopleOfficer, its publishers, editors, contributors, and affiliates shall not be liable for any indirect, incidental, consequential, special, punitive, or statutory damages—including payroll penalties, wage-and-hour assessments, missed tax or WARN deadlines, hiring losses, or data losses—arising from your use of or reliance on this website.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-semibold text-slate-950">
            9. Indemnification
          </h2>
          <p>
            You agree to indemnify and hold harmless PeopleOfficer and its operators from any claims, liabilities, damages, and reasonable attorney fees arising out of your misuse of the platform, violation of these Terms, or employment/payroll decisions made without independent professional verification.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-semibold text-slate-950">
            10. Governing Law &amp; Changes to Terms
          </h2>
          <p>
            These Terms are governed by the laws of the United States and applicable state law, without regard to conflict-of-laws principles. If any provision is deemed unenforceable, the remaining provisions stay in full effect. We may update these Terms periodically; continued use after updates indicates acceptance.
          </p>
        </section>

        <section className="space-y-2 pt-4 border-t border-slate-200">
          <h2 className="font-display text-xl font-semibold text-slate-950">
            11. Legal Contact
          </h2>
          <p>
            Questions regarding these Terms, licensing, or takedown requests may be sent to{' '}
            <a href="mailto:legal@peopleofficer.com" className="text-blue-900 font-medium underline">
              legal@peopleofficer.com
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
};

export const LegalDisclaimerPage: React.FC<PageNavProps> = ({ onNavigate }) => {
  return (
    <article className="space-y-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-10">
      <header className="space-y-3 border-b border-slate-200 pb-6">
        <div className="text-xs text-slate-500">
          Legal, Tax, HR &amp; Advertising Disclaimer · Last Updated: December 29, 2026
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950">
          Legal &amp; Compliance Disclaimer
        </h1>
      </header>

      <div className="p-5 bg-amber-50/70 border border-amber-200 rounded-xl flex items-start gap-3 text-sm text-amber-950 leading-relaxed">
        <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <strong className="font-semibold">Informational Resource Only — Not Legal, Tax, or Payroll Advice.</strong>{' '}
          PeopleOfficer’s calculators, Excel/Sheets formulas, statutory tables, state compliance playbooks, customizable HR document templates, and regulatory news summaries are published solely for educational, research, and preliminary budgeting reference. Nothing on this site creates an attorney-client, CPA, fiduciary, or paid HR consulting relationship.
        </div>
      </div>

      <div className="space-y-6 text-sm text-slate-700 leading-relaxed">
        <section className="space-y-2">
          <div className="flex items-center gap-2 text-slate-950">
            <Scale className="w-4 h-4 text-blue-900 shrink-0" aria-hidden="true" />
            <h2 className="font-display text-xl font-semibold">
              1. Statutory Rates, Local Ordinances &amp; Collective Bargaining Variations
            </h2>
          </div>
          <p>
            US employment, payroll, and tax compliance varies significantly by federal law, state statute, county/municipal ordinance (for example, city-specific minimum wages, paid sick leave, and scheduling laws in San Francisco, Seattle, New York City, Los Angeles, Chicago, and Denver), industry wage orders, employer headcount, experience-rated SUTA taxes, and collective bargaining agreements (CBAs). Always confirm final payroll disbursements, FLSA exemptions, tax deposits, severance obligations, and WARN notices against current official agency guidance and qualified US employment counsel.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-semibold text-slate-950">
            2. Illustrative Estimates &amp; Customizable Templates
          </h2>
          <p>
            Employer burden percentages, benefits load averages, industry benchmark medians, and worked scenarios represent planning benchmarks—not guaranteed actual costs for any specific company. Similarly, downloadable or printable templates (such as offer letters, job descriptions, PIPs, and investigation summaries) are starting drafts that must be customized and legally reviewed before issuance.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-semibold text-slate-950">
            3. Advertising &amp; Editorial Independence Disclosure
          </h2>
          <p>
            PeopleOfficer is supported by display advertising (including Google AdSense when enabled on our production domain). All advertising units are clearly labeled “Advertisement” or “Sponsored” and visually separated from calculator inputs, site navigation, and editorial content. Advertisers have zero influence over statutory rates, calculator formulas, compliance checklists, benchmarks, or job listing rankings. For complete details, review our{' '}
            <button
              type="button"
              onClick={() => onNavigate('editorial')}
              className="text-blue-900 underline cursor-pointer"
            >
              Editorial Policy
            </button>
            .
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-semibold text-slate-950">
            4. Job Portal &amp; External Employer Links
          </h2>
          <p>
            Job listings displayed in the US HR Job Portal come from public employer career feeds, Applicant Tracking Systems, or verified manual curation. PeopleOfficer does not vet employers’ internal hiring practices or guarantee listing accuracy. Always apply through official employer ATS links and never send wire transfers, gift cards, or unsolicited SSN/banking information during early screening.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-semibold text-slate-950">
            5. Errors, Omissions &amp; Statutory Corrections
          </h2>
          <p>
            While our editorial team checks primary .gov publications on a scheduled cadence, legislative amendments, court injunctions, and agency rules can take effect suddenly. If you spot an outdated rate, broken .gov link, or expired job posting, please notify us right away via our{' '}
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="text-blue-900 underline cursor-pointer"
            >
              Contact &amp; Corrections page
            </button>{' '}
            so we can investigate and update the reference promptly.
          </p>
        </section>
      </div>
    </article>
  );
};

export const AccessibilityStatementPage: React.FC<PageNavProps> = ({ onNavigate }) => {
  return (
    <article className="space-y-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-10">
      <header className="space-y-3 border-b border-slate-200 pb-6">
        <div className="text-xs text-slate-500">
          Accessibility Statement · WCAG 2.1 Level AA Target · Updated December 29, 2026
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950">
          Accessibility Statement
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          PeopleOfficer is committed to ensuring digital accessibility for HR professionals, analysts, job seekers, and visitors of all abilities. We continually improve usability across desktop, tablet, and mobile devices in alignment with the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA.
        </p>
      </header>

      <div className="space-y-6 text-sm text-slate-700 leading-relaxed">
        <section className="space-y-2.5">
          <div className="flex items-center gap-2 text-slate-950">
            <Accessibility className="w-4 h-4 text-blue-900 shrink-0" aria-hidden="true" />
            <h2 className="font-display text-xl font-semibold">1. Measures Supporting Accessibility</h2>
          </div>
          <ul className="space-y-2 list-disc pl-5">
            <li><strong className="text-slate-950">Semantic HTML &amp; Landmarks:</strong> Clear heading hierarchy (h1–h3), navigation landmarks, labeled form inputs, and structured data tables.</li>
            <li><strong className="text-slate-950">Keyboard Navigation:</strong> Interactive tabs, search modal, popovers, and consent controls support keyboard focus rings and Escape dismissal.</li>
            <li><strong className="text-slate-950">Contrast &amp; Readability:</strong> High-contrast slate/navy typography on clean light surfaces, tabular numeric alignment for financial tables, and support for browser zoom up to 200%.</li>
            <li><strong className="text-slate-950">Print-Friendly Templates &amp; Playbooks:</strong> Clean print stylesheets hide navigation chrome so templates and compliance summaries print cleanly.</li>
          </ul>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-display text-xl font-semibold text-slate-950">
            2. Known Limitations &amp; Third-Party Content
          </h2>
          <p>
            Some external resources—including linked federal/state .gov PDFs, third-party Applicant Tracking System (ATS) application forms, or embedded third-party advertising units—are managed independently by their respective providers and may not fully satisfy WCAG 2.1 Level AA.
          </p>
        </section>

        <section className="p-5 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-950">
            <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
            <span>Accessibility Feedback &amp; Assistance</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            If you encounter an accessibility barrier on any PeopleOfficer calculator, template, state guide, or job listing, email{' '}
            <a href="mailto:accessibility@peopleofficer.com" className="text-blue-900 font-medium underline">
              accessibility@peopleofficer.com
            </a>{' '}
            or submit a note via our{' '}
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="text-blue-900 font-medium underline cursor-pointer"
            >
              Contact page
            </button>
            . Please include the page URL and assistive technology used so we can remediate the issue promptly (target initial response: 2 business days).
          </p>
        </section>
      </div>
    </article>
  );
};
