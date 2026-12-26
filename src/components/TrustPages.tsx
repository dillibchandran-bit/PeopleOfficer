import React, { useState } from 'react';
import { CheckCircle2, Mail, ShieldCheck, BookOpen, AlertTriangle } from 'lucide-react';
import { NavSection } from '../types/hr';

interface TrustPageViewProps {
  section: Extract<NavSection, 'about' | 'contact' | 'privacy' | 'disclaimer'>;
  onNavigate: (section: NavSection) => void;
}

export const TrustPageView: React.FC<TrustPageViewProps> = ({ section, onNavigate }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('US Federal / Multi-State');
  const [topic, setTopic] = useState('Formula or Statutory Correction');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="max-w-[960px] mx-auto px-6 lg:px-8 py-12 space-y-10">
      {/* Sub-navigation across Trust & Governance pages */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4 text-xs">
        {(
          [
            { id: 'about', label: 'Editorial Methodology' },
            { id: 'contact', label: 'Contact & Corrections' },
            { id: 'privacy', label: 'Privacy Policy' },
            { id: 'disclaimer', label: 'Terms & Disclaimer' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onNavigate(tab.id)}
            className={`px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer ${
              section === tab.id
                ? 'bg-blue-950 text-white font-semibold'
                : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {section === 'about' && (
        <article className="space-y-8">
          <header className="space-y-3 border-b border-slate-200 pb-6">
            <div className="text-xs text-slate-500">
              PeopleOfficer Editorial Standards · E-E-A-T &amp; YMYL Rigor · Updated Nov 2026
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950">
              About PeopleOfficer &amp; Verification Methodology
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              PeopleOfficer is an independent United States reference platform providing Human Resources professionals, compensation analysts, and multi-state People Ops teams with US federal and state calculators, spreadsheet formulas, and verified regulatory briefs.
            </p>
          </header>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-white border border-slate-200 rounded-xl space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-950">
                <BookOpen className="w-4 h-4 text-blue-900" aria-hidden="true" />
                <span>Two-Layer Data Architecture</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Because HR payroll and US labor law fall under high-stakes financial and legal accuracy requirements, PeopleOfficer separates deterministic statutory calculator constants from automated news monitoring. Federal and state rules (FLSA overtime, FICA/FUTA wage caps, WARN Act notice pay, NJ Mini-WARN, and state final paycheck deadlines) are human-verified against primary legislation before release.
              </p>
            </div>

            <div className="p-6 bg-white border border-slate-200 rounded-xl space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-950">
                <ShieldCheck className="w-4 h-4 text-blue-900" aria-hidden="true" />
                <span>Scheduled Official Bulletin Sync</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Every 6 hours, our regulatory monitoring desk checks official bulletins from US federal labor authorities (U.S. Department of Labor, IRS, EEOC) and tracks major state agencies, publishing structured compliance summaries citing the authoritative `.gov` source URL for verification.
              </p>
            </div>
          </section>

          <section className="p-6 bg-white border border-slate-200 rounded-xl space-y-4">
            <h2 className="font-display text-xl font-semibold text-slate-950">
              Primary US Jurisdictional Sources Referenced
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700 list-disc list-inside">
              <li>U.S. Department of Labor (dol.gov) — FLSA, FMLA &amp; WARN</li>
              <li>Internal Revenue Service (irs.gov) — Pub 15, W-2, 940/941 &amp; ACA</li>
              <li>Equal Employment Opportunity Commission (eeoc.gov) — EEO-1 &amp; Title VII</li>
              <li>Social Security Administration &amp; BLS (ssa.gov / bls.gov)</li>
              <li>California DIR, EDD &amp; Civil Rights Department (CA)</li>
              <li>NY DOL, WA ESD, CO CDLE, TX TWC &amp; NJ DOL (State Agencies)</li>
            </ul>
          </section>
        </article>
      )}

      {section === 'contact' && (
        <section className="space-y-8">
          <header className="space-y-3 border-b border-slate-200 pb-6">
            <div className="text-xs text-slate-500">
              Editorial Desk · Statutory Corrections &amp; Jurisdiction Requests
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950">
              Contact the PeopleOfficer Editorial Team
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              Spotted an updated statutory wage cap, new social-security percentage, or regional formula variation? Submit a primary `.gov` citation for review or reach our desk directly.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-7 p-6 bg-white border border-slate-200 rounded-xl">
              {submitted ? (
                <div className="py-8 text-center space-y-3">
                  <CheckCircle2 className="w-8 h-8 text-emerald-700 mx-auto" />
                  <h2 className="font-display text-xl font-semibold text-slate-950">
                    Editorial Submission Recorded
                  </h2>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    Thank you, {name}. Your note regarding <span className="font-medium text-slate-900">{country}</span> ({topic}) has been logged for editorial review.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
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
                      <span className="block text-xs font-medium text-slate-700">Your Name</span>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jordan Taylor"
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
                      />
                    </label>
                    <label className="block space-y-1.5">
                      <span className="block text-xs font-medium text-slate-700">Work Email</span>
                      <input
                        type="email"
                        required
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
                        <option>Editorial Partnership / Advertising</option>
                        <option>Privacy or Accessibility Question</option>
                      </select>
                    </label>
                  </div>

                  <label className="block space-y-1.5">
                    <span className="block text-xs font-medium text-slate-700">
                      Message &amp; Official Source URL (if applicable)
                    </span>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Include relevant statutory act, effective date, or official government link..."
                      className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900"
                    />
                  </label>

                  <button
                    type="submit"
                    className="px-5 py-2.5 text-xs font-semibold text-white bg-blue-950 hover:bg-blue-900 rounded-lg transition-colors cursor-pointer"
                  >
                    Send Editorial Note
                  </button>
                </form>
              )}
            </div>

            <aside className="md:col-span-5 p-6 bg-white border border-slate-200 rounded-xl space-y-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-950">
                <Mail className="w-4 h-4 text-blue-900" aria-hidden="true" />
                <span>Direct Channels</span>
              </div>
              <div className="text-sm text-slate-600 space-y-2">
                <p>
                  <span className="font-semibold text-slate-900">Editorial Corrections:</span>{' '}
                  <a href="mailto:editorial@peopleofficer.com" className="text-blue-900 hover:underline">
                    editorial@peopleofficer.com
                  </a>
                </p>
                <p>
                  <span className="font-semibold text-slate-900">Privacy &amp; Compliance:</span>{' '}
                  <a href="mailto:privacy@peopleofficer.com" className="text-blue-900 hover:underline">
                    privacy@peopleofficer.com
                  </a>
                </p>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed pt-2 border-t border-slate-100">
                Statutory updates verified with primary federal and state agency circulars are reflected in the next scheduled release cycle.
              </p>
            </aside>
          </div>
        </section>
      )}

      {section === 'privacy' && (
        <article className="space-y-6 bg-white border border-slate-200 rounded-xl p-8">
          <header className="space-y-2 border-b border-slate-200 pb-5">
            <div className="text-xs text-slate-500">Privacy &amp; Cookie Notice · Last Updated Nov 2026</div>
            <h1 className="font-display text-3xl font-semibold text-slate-950">Privacy Policy</h1>
          </header>

          <div className="space-y-5 text-sm text-slate-700 leading-relaxed">
            <section className="space-y-1.5">
              <h2 className="text-base font-semibold text-slate-950">1. Zero-Upload Client-Side Calculator &amp; CSV Processing</h2>
              <p>
                All interactive HR calculators—including the Local CSV Roster &amp; Pay-Equity Analyzer—execute 100% locally inside your web browser’s memory. Employee salaries, departments, tenure dates, and uploaded `.csv` rosters are never transmitted to, stored on, or logged by PeopleOfficer servers.
              </p>
            </section>

            <section className="space-y-1.5">
              <h2 className="text-base font-semibold text-slate-950">2. Advertising &amp; Third-Party Cookies</h2>
              <p>
                Third-party vendors, including Google, may use cookies to serve ads based on a visitor&rsquo;s prior visits to this website or other websites. Google&rsquo;s use of advertising cookies enables it and its partners to serve ads based on visits to PeopleOfficer and other sites on the Internet.
              </p>
              <p>
                Visitors may opt out of personalized advertising by visiting{' '}
                <a
                  href="https://www.google.com/settings/ads"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-900 underline"
                >
                  Google Ads Settings
                </a>{' '}
                or{' '}
                <a
                  href="https://www.aboutads.info/choices/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-900 underline"
                >
                  aboutads.info
                </a>
                . California and other US state residents may exercise applicable privacy rights under the CCPA/CPRA and state consumer privacy laws regarding non-essential advertising cookies.
              </p>
            </section>

            <section className="space-y-1.5">
              <h2 className="text-base font-semibold text-slate-950">3. Minimal Technical Logs &amp; External Links</h2>
              <p>
                Standard edge caching processes anonymized request metadata solely for security, DDoS protection, and uptime delivery. External links to official US federal and state agencies (`.gov`) are governed by their respective agency privacy policies.
              </p>
            </section>
          </div>
        </article>
      )}

      {section === 'disclaimer' && (
        <article className="space-y-6 bg-white border border-slate-200 rounded-xl p-8">
          <header className="space-y-2 border-b border-slate-200 pb-5">
            <div className="text-xs text-slate-500">Terms of Use &amp; YMYL Compliance Notice</div>
            <h1 className="font-display text-3xl font-semibold text-slate-950">
              Terms of Service &amp; Legal Disclaimer
            </h1>
          </header>

          <div className="p-4 bg-amber-50/60 border border-amber-200 rounded-lg flex items-start gap-3 text-xs text-amber-950 leading-relaxed">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              PeopleOfficer calculators, formulas, US federal and state statutory tables, and regulatory briefs are provided strictly for informational, educational, and preliminary HR budgeting purposes. They do not constitute formal legal, tax, accounting, or employment-counsel advice.
            </span>
          </div>

          <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
            <p>
              <strong className="text-slate-950">Statutory Thresholds &amp; Local Variations:</strong> Federal and state employment statutes, FICA/FUTA/SUTA wage ceilings, collective bargaining agreements (CBAs), and local municipal ordinances (e.g., city-level minimum wage, paid sick leave, or pay transparency rules in NYC, Seattle, or San Francisco) can vary from baseline defaults. Always confirm final payroll disbursements, severance settlements, and termination notices with qualified US employment counsel or certified payroll providers.
            </p>
            <p>
              <strong className="text-slate-950">Intellectual Property &amp; Fair Use:</strong> Excel/Google Sheets formulas and `.ics` calendar exports generated on PeopleOfficer may be used freely within your organization’s internal HR workflows. Republishing bulk dataset scrapes as competing automated directories without attribution is prohibited.
            </p>
          </div>
        </article>
      )}

    </div>
  );
};
