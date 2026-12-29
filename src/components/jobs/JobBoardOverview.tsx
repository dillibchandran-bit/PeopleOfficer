import React from 'react';
import { ChevronDown, ShieldCheck } from 'lucide-react';
import { JobsSnapshot } from '../../types/jobs';

interface JobBoardOverviewProps {
  snapshot: JobsSnapshot | null;
}

const BOARD_PILLARS = [
  {
    title: 'Direct Employer ATS Sourcing',
    body: 'Listings are pulled directly from public employer applicant tracking systems—including Greenhouse, Ashby, Lever, and SmartRecruiters—and link straight to the official application page.',
  },
  {
    title: 'Deduplicated Active Inventory',
    body: 'Each posting is normalized by company, title, and location so duplicate syndications are skipped automatically. Expired roles are removed from the active feed.',
  },
  {
    title: 'Disclosed Pay Only',
    body: 'Compensation badges and salary filters appear strictly when the employer explicitly publishes a USD range. We never estimate, scrape third-party guesses, or backfill missing pay data.',
  },
  {
    title: 'Link Health & Reporting',
    body: 'Listings carry a health status and allow candidates to flag filled or broken links directly from the detail page so stale postings can be reviewed and pulled quickly.',
  },
];

const BOARD_FAQS = [
  {
    question: 'Where do the HR job listings come from?',
    answer:
      'Active roles come from automated syncs with direct employer ATS boards (Greenhouse, Ashby, Lever, and SmartRecruiters) along with verified admin-curated postings. Every listing links straight to the employer application page rather than an intermediary form.',
  },
  {
    question: 'Why do some job postings not list a salary?',
    answer:
      'We only display compensation when the hiring employer publishes it directly in the posting. Roles without disclosed pay remain searchable, and you can toggle "Disclosed Pay Only" under Certification / Eligibility to view exclusively roles with published USD ranges.',
  },
  {
    question: 'How can I narrow down remote roles or HR certifications?',
    answer:
      'Use the sticky filter bar above the feed to combine Work Mode (Remote, Hybrid, On-site), Experience Level, HR Role Category, US Location Hub, and Certification or Eligibility tags such as SHRM-CP / SCP, PHR / SPHR, E-Verify, Visa Sponsorship, or US Citizen Only.',
  },
  {
    question: 'Are my bookmarked jobs stored online?',
    answer:
      'No account is required. Saved jobs are stored locally in your browser so your shortlist stays private on your current device and can be viewed anytime using the Saved filter button.',
  },
  {
    question: 'What if a listing link is closed or broken?',
    answer:
      'Open the job detail page and use the report-closed option. Candidate reports flag the posting for review so expired or dead links are retired from the active directory promptly.',
  },
];

export const JobBoardOverview: React.FC<JobBoardOverviewProps> = ({ snapshot }) => {
  const formattedSyncDate = snapshot?.lastSyncedAt
    ? new Date(snapshot.lastSyncedAt).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : null;

  return (
    <section
      aria-labelledby="about-job-board-heading"
      className="pt-10 mt-6 border-t border-slate-200 space-y-8"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-900" aria-hidden="true" />
            <span>Sourcing & Verification Standards</span>
          </div>
          <h2
            id="about-job-board-heading"
            className="font-display text-2xl font-semibold tracking-tight text-slate-950"
          >
            About This Job Board
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            A focused directory of United States Human Resources openings built for direct employer applications, transparent pay reporting, and fast filtering across 11 HR specialties.
          </p>
        </div>

        {formattedSyncDate && (
          <div className="text-xs text-slate-500 tabular-nums shrink-0">
            Last verified sync: <span className="font-medium text-slate-700">{formattedSyncDate}</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-200 border border-slate-200 rounded-xl overflow-hidden">
        {BOARD_PILLARS.map((pillar) => (
          <div key={pillar.title} className="bg-white p-5 space-y-1.5">
            <h3 className="text-sm font-semibold text-slate-900">{pillar.title}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{pillar.body}</p>
          </div>
        ))}
      </div>

      <div className="space-y-3">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Common Questions
        </h3>
        <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white overflow-hidden">
          {BOARD_FAQS.map((item) => (
            <details key={item.question} className="group">
              <summary className="flex items-center justify-between gap-4 px-5 py-3.5 text-sm font-medium text-slate-900 cursor-pointer list-none hover:bg-slate-50 transition-colors">
                <span>{item.question}</span>
                <ChevronDown
                  className="w-4 h-4 text-slate-400 shrink-0 transition-transform duration-150 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};
