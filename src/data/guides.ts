import { EditorialGuide, GuideCategory } from '../types/guides';
import { STATE_LINKS, TEMPLATE_LINKS, TOOL_LINKS } from '../components/seo-guides/data/relatedLinks';

export const GUIDE_CATEGORIES: Array<'All' | GuideCategory> = [
  'All',
  'Payroll & Compliance',
  'Multi-State Ops',
  'Total Rewards & Recruiting',
];

export const EDITORIAL_GUIDES: EditorialGuide[] = [
  {
    slug: 'exempt-vs-non-exempt-audit-guide',
    title: 'How to Audit Exempt vs. Non-Exempt Roles Before Your Next Pay Cycle',
    seoTitle: 'Exempt vs. Non-Exempt Audit Guide – PeopleOfficer',
    metaDescription:
      'Step-by-step US HR guide to auditing salaried roles under FLSA duties tests, federal and state salary thresholds, and overtime pay rules.',
    excerpt:
      'A practical pre-payroll review checklist covering the three-part FLSA exemption test, stricter state salary floors, and common job-title mistakes.',
    category: 'Payroll & Compliance',
    publishedDate: '2026-12-29',
    updatedDate: '2026-12-29',
    readTime: '7 min read',
    quickAnswer:
      'Under the federal Fair Labor Standards Act (FLSA), paying a worker a salary does not automatically make them exempt from overtime. A role qualifies as exempt only if it passes the salary basis test, meets the applicable federal or higher state salary level, and satisfies an actual job-duties test.',
    scopeNotice:
      'Educational HR reference only—not legal advice. Exemption rules, salary thresholds, and enforcement priorities vary by federal litigation status, state law, industry, and employee work duties. Review borderline classifications with qualified US employment counsel.',
    sections: [
      {
        id: 'three-part-test',
        heading: 'Apply the Three-Part Test in the Right Order',
        directAnswer:
          'Review every salaried position against all three criteria before locking payroll: how the employee is paid (salary basis), how much they earn (salary level), and what work they actually perform each week (primary duties). Failing any single part makes the role non-exempt.',
        table: {
          headers: ['Test Component', 'What You Verify', 'Common Audit Mistake'],
          rows: [
            [
              'Salary Basis',
              'Fixed predetermined pay not reduced for quality or quantity of work.',
              'Docking salaried pay for partial-day absences not permitted under 29 CFR Part 541.',
            ],
            [
              'Salary Level',
              'Weekly base salary meets the federal threshold or the higher state floor.',
              'Relying on federal minimums when the worker sits in CA, NY, WA, or CO.',
            ],
            [
              'Primary Duties',
              'Day-to-day tasks match Executive, Administrative, Professional, or Computer criteria.',
              'Copying a job title such as "Manager" or "Coordinator" without checking actual authority.',
            ],
          ],
        },
      },
      {
        id: 'state-thresholds',
        heading: 'Check State Salary Floors Above the Federal Baseline',
        directAnswer:
          'When federal and state exemption rules overlap, the employer must follow the standard that is more protective of the employee. Multi-state employers should check each worker’s physical work location—not company headquarters—before confirming exempt status.',
        bullets: [
          {
            lead: 'Work-state location governs:',
            body: 'A remote employee living in California, New York, or Washington is generally evaluated under that state’s salary threshold and stricter duties percentage rules, even if your office is in Texas or Delaware.',
          },
          {
            lead: 'Part-time exemptions rarely stay prorated:',
            body: 'Under federal FLSA rules, the weekly salary threshold is not prorated for part-time schedules. A half-time salaried employee must still meet the full weekly minimum to stay exempt.',
          },
          {
            lead: 'Verify annual state indexing:',
            body: 'Several states tie their exempt salary floor to annual state minimum-wage or CPI adjustments taking effect every January 1. Re-run checks before Q1 payroll closes.',
          },
        ],
      },
      {
        id: 'audit-checklist',
        heading: 'Pre-Payroll Exemption Audit Checklist',
        directAnswer:
          'Use this six-step review with Payroll, HRBP, and Legal whenever a role is created, restructured, or relocated to a new state.',
        checklist: [
          'Pull every active W-2 employee coded as Exempt whose annual base salary sits within 15% of their state threshold.',
          'Confirm job descriptions reflect actual day-to-day duties performed over the past 90 days—not aspirational tasks.',
          'Verify Executive roles regularly direct at least two full-time employees (or equivalent) and hold real input into hiring or termination.',
          'Confirm Administrative roles exercise independent judgment on matters of significance rather than following standardized scripts.',
          'Check for improper partial-day salary deductions in timekeeping logs that could jeopardize salary-basis protection.',
          'Document any reclassification plan, effective date, timekeeping onboarding, and written manager talking points before communicating changes.',
        ],
      },
      {
        id: 'common-mistakes',
        heading: 'Frequent Misclassification Risks to Catch Early',
        paragraphs: [
          'The most expensive payroll audits rarely involve intentional underpayment. They usually happen when fast-growing teams promote a high-performing individual contributor into a "Team Lead" role, keep them on a fixed salary, and skip reviewing whether they spend most of their week executing production work.',
          'If a role is reclassified from exempt to non-exempt, track all hours worked accurately and include non-discretionary bonuses or commissions in the regular rate of pay when calculating overtime under the FLSA.',
        ],
      },
    ],
    scenarios: [
      {
        title: 'Illustrative Scenario: Remote Operations Specialist Relocating States',
        baseline:
          'A software company employs a full-time Operations Specialist coded as salaried exempt in Dallas, TX. The employee receives approval to relocate permanently to Seattle, WA while continuing the same duties and base pay.',
        outcome:
          'During the relocation review, HR confirms that Washington applies a higher exempt salary threshold and requires regular verification against state duties tests. Before the employee’s start date in WA, the company chooses between adjusting base pay (only if duties truly qualify) or reclassifying the role as non-exempt with full timekeeping and overtime eligibility.',
      },
    ],
    faqs: [
      {
        question: 'Does paying an employee on a salary guarantee they are exempt from overtime?',
        answer:
          'No. Salary is only one part of the test. If a salaried employee does not meet both the applicable salary level and an official duties test, the employer must track hours and pay overtime.',
      },
      {
        question: 'Which state exemption rule applies to fully remote employees?',
        answer:
          'Generally, the state where the employee physically performs the work governs wage-and-hour protections, including higher exempt salary thresholds and daily overtime rules.',
      },
      {
        question: 'Can an employee voluntarily agree to waive overtime pay?',
        answer:
          'No. Non-exempt employees cannot waive statutory overtime rights under the FLSA, even if they prefer a fixed salary or sign an agreement requesting exempt status.',
      },
      {
        question: 'What happens to PTO deductions during a partial-day absence for an exempt employee?',
        answer:
          'Under federal guidance, employers generally may deduct from an accrued leave bank for partial-day absences as long as the employee still receives their full predetermined weekly salary. Confirm state-specific rules before applying deductions.',
      },
      {
        question: 'How often should HR re-audit exempt classifications?',
        answer:
          'At minimum once per year ahead of January 1 state threshold resets, plus whenever a role changes duties, receives a title change, shifts to part-time, or moves to a different state.',
      },
    ],
    primarySources: [
      { label: 'US DOL – Fact Sheet #17A: Exemption Overview', url: 'https://www.dol.gov/agencies/whd/fact-sheets/17a-overtime' },
      { label: 'US DOL – Wage and Hour Division (FLSA)', url: 'https://www.dol.gov/agencies/whd/flsa' },
      { label: 'eCFR – 29 CFR Part 541 Exemptions', url: 'https://www.ecfr.gov/current/title-29/subtitle-B/chapter-V/subchapter-A/part-541' },
      { label: 'California DIR – Exempt vs. Non-Exempt Guidance', url: 'https://www.dir.ca.gov/dlse/faq_overtimeexemptions.htm' },
    ],
    secondarySources: [
      { label: 'SHRM – Compliance & Classification Resources', url: 'https://www.shrm.org/' },
    ],
    relatedLinks: [
      TOOL_LINKS.overtime('Model FLSA regular-rate overtime and state daily premiums.'),
      TEMPLATE_LINKS.jd('Document essential duties clearly before evaluating exemption status.'),
      STATE_LINKS.US_FED('Review core federal FLSA, FMLA, and payroll rules.'),
      STATE_LINKS.CA('Compare California salary thresholds and daily overtime rules.'),
    ],
  },
  {
    slug: 'multi-state-remote-hiring-checklist',
    title: 'Multi-State Remote Hiring Checklist: First Employee to First Paycheck',
    seoTitle: 'Multi-State Remote Hiring Checklist – PeopleOfficer',
    metaDescription:
      'Operational checklist for US HR and Payroll teams hiring their first W-2 employee in a new state, from tax accounts to onboarding notices.',
    excerpt:
      'Every registration, tax account, insurance check, and Day-1 notice HR needs to complete before hiring a remote W-2 worker in a new US state.',
    category: 'Multi-State Ops',
    publishedDate: '2026-12-29',
    updatedDate: '2026-12-29',
    readTime: '8 min read',
    quickAnswer:
      'Hiring a single remote W-2 employee in a new US state typically creates immediate payroll obligations in that state: state income tax withholding (where applicable), state unemployment insurance (SUTA), workers’ compensation coverage, new-hire reporting, and state-specific onboarding notices. Complete these registrations before issuing a final start date.',
    scopeNotice:
      'Educational operational guide—not tax, legal, or CPA advice. Business nexus, foreign qualification, and local city tax rules vary by entity structure, state revenue department, and employee work address.',
    sections: [
      {
        id: 'before-extending-offer',
        heading: 'Pre-Offer Checks Before Naming a Start Date',
        directAnswer:
          'Confirm total payroll cost, state-mandated leave programs, and pay-transparency requirements before sending the written offer letter. Discovering a new state tax account or workers’ comp gap three days before onboarding causes preventable start-date delays.',
        table: {
          headers: ['Workstream', 'Typical Action Needed', 'Primary Owner'],
          rows: [
            [
              'Tax & Payroll Accounts',
              'Register for state income tax withholding (if applicable) and SUTA employer account.',
              'Payroll / Tax / Finance',
            ],
            [
              'Paid Leave & Disability',
              'Enroll in state PFML, SDI, or approved private-plan coverage where required.',
              'HR / Benefits',
            ],
            [
              'Workers’ Compensation',
              'Confirm your policy covers the new state—especially monopolistic states like WA.',
              'Finance / Broker',
            ],
            [
              'Corporate Registration',
              'Check whether the state requires Secretary of State foreign qualification.',
              'Legal / Finance',
            ],
          ],
        },
      },
      {
        id: 'day-one-onboarding',
        heading: 'Onboarding Notices, I-9 Verification & Posters',
        directAnswer:
          'Remote employees still require timely federal Form I-9 completion, state new-hire reporting, required wage-theft or pay-rate notices, and electronic access to mandatory federal and state labor posters.',
        checklist: [
          'Complete Form I-9 Section 1 by Day 1 and Section 2 within 3 business days of start date (or follow DHS-approved remote verification procedures if enrolled in E-Verify in good standing).',
          'Report the new hire to the state New Hire Reporting directory within the state deadline (generally 20 days federally, shorter in several states).',
          'Deliver state-specific written pay notices (for example, CA Labor Code 2810.5 or NY WTPA wage notices).',
          'Provide digital access to federal and state labor posters—verify any city-specific ordinances (e.g., Seattle, San Francisco, NYC).',
          'Verify whether local payroll or occupational taxes apply at the employee’s home ZIP code.',
        ],
      },
      {
        id: 'common-gaps',
        heading: 'Where Multi-State Teams Commonly Slip Up',
        bullets: [
          {
            lead: 'Ignoring city and county taxes:',
            body: 'Registering only at the state level misses local income or payroll taxes in cities such as New York City, San Francisco, Philadelphia, and parts of Ohio and Pennsylvania.',
          },
          {
            lead: 'Using headquarters handbook policies nationwide:',
            body: 'Generic PTO forfeiture rules, waiting periods for sick leave, or broad non-compete language can conflict with state law. Use state-specific addenda.',
          },
          {
            lead: 'Forgetting employee relocations:',
            body: 'An existing employee moving to a new state triggers the exact same registration obligations as a brand-new hire. Require written pre-approval before remote moves.',
          },
        ],
      },
    ],
    scenarios: [
      {
        title: 'Illustrative Scenario: First Remote Hire in Washington State',
        baseline:
          'An Austin, TX employer with 22 staff extends its first remote offer to a People Operations Manager residing in Tacoma, WA.',
        outcome:
          'HR checks state requirements before finalizing the start date and discovers four items beyond Texas operations: WA Paid Family & Medical Leave (PFML) setup, WA Cares Fund payroll deductions, mandatory state workers’ compensation coverage through WA L&I (monopolistic fund), and Washington’s paid sick leave accrual rules. All registrations are queued during offer review so the first payroll runs without late notices.',
      },
    ],
    faqs: [
      {
        question: 'Does a single remote employee trigger state payroll registration?',
        answer:
          'Usually yes. Most states require payroll tax withholding (if the state has an income tax), unemployment insurance registration, new-hire reporting, and workers’ compensation coverage starting with the very first W-2 employee physically working in the state.',
      },
      {
        question: 'Can we delay state registrations until our second hire in that state?',
        answer:
          'No. Waiting creates late-filing penalties, missed unemployment wage reports, and potential uninsured workers’ compensation exposure.',
      },
      {
        question: 'How long do state payroll tax registrations take?',
        answer:
          'Timelines vary significantly by state—from instant online account numbers in some jurisdictions to several weeks for paper-reviewed accounts. Start registration immediately after a signed offer.',
      },
      {
        question: 'Are remote employees required to receive federal and state labor law posters?',
        answer:
          'Yes. DOL guidance permits electronic delivery alongside physical notice when employees customarily work remotely and have ready electronic access to the postings.',
      },
      {
        question: 'Should we register an independent contractor (1099) for state payroll tax?',
        answer:
          'No, legitimate independent contractors manage their own tax filings—though you must verify the worker truly passes federal and state classification tests (such as the ABC test in states like California and Massachusetts) before choosing 1099 status.',
      },
    ],
    primarySources: [
      { label: 'USCIS – I-9 Central & Remote Verification', url: 'https://www.uscis.gov/i-9-central' },
      { label: 'US DOL – Workplace Posters & Electronic Notice', url: 'https://www.dol.gov/agencies/whd/posters' },
      { label: 'IRS – Employment Taxes for Employers', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/employment-taxes' },
      { label: 'WA L&I – Workers’ Comp & Out-of-State Employers', url: 'https://www.lni.wa.gov/' },
    ],
    secondarySources: [
      { label: 'SHRM – Multi-State Compliance Resources', url: 'https://www.shrm.org/' },
    ],
    relatedLinks: [
      TOOL_LINKS.burden('Estimate state-specific FICA, FUTA, SUTA, and PFML load.'),
      TEMPLATE_LINKS.offer('Draft an offer letter aligned with state at-will and pay disclosures.'),
      STATE_LINKS.TX('Compare Texas payroll baselines with stricter hiring states.'),
      STATE_LINKS.CA('Review California registration, leave, and wage-notice rules.'),
    ],
  },
  {
    slug: 'pay-transparency-offer-letter-audit',
    title: 'US Pay Transparency Compliance: Auditing Job Postings and Offer Letters',
    seoTitle: 'US Pay Transparency Compliance Audit – PeopleOfficer',
    metaDescription:
      'Practical guide to US state and city pay-transparency laws covering good-faith salary ranges, benefits descriptions, internal postings, and offer letters.',
    excerpt:
      'How to standardize job postings, internal promotion notices, and written offers so your recruiting team stays aligned across US pay-transparency states.',
    category: 'Total Rewards & Recruiting',
    publishedDate: '2026-12-29',
    updatedDate: '2026-12-29',
    readTime: '6 min read',
    quickAnswer:
      'Many US states and cities require employers to publish a good-faith base salary or hourly wage range directly in external job postings and internal promotion notices—and some also require a general description of benefits or equity. Posting overly broad ranges or excluding remote-eligible applicants can violate state rules.',
    scopeNotice:
      'Educational HR reference only—not legal advice. Coverage thresholds, effective dates, benefits-disclosure wording, and penalty structures vary by state and city statute. Confirm active language for every hiring location with employment counsel.',
    sections: [
      {
        id: 'what-counts-as-good-faith',
        heading: 'What Regulators Mean by a "Good-Faith" Pay Range',
        directAnswer:
          'A good-faith range reflects the actual minimum and maximum base compensation the employer genuinely expects to pay for the role at the time of posting—not a placeholder band spanning multiple career levels from associate to vice president.',
        table: {
          headers: ['Jurisdiction Type', 'Typical Trigger', 'Key Posting Requirement'],
          rows: [
            [
              'California (SB 1162)',
              '15+ employees (at least 1 in CA)',
              'Include pay scale (hourly or salary range) in job postings; provide upon request to current employees.',
            ],
            [
              'New York State',
              '4+ employees',
              'Disclose compensation range and job description (if one exists) for jobs physically performed in NY or reporting into NY.',
            ],
            [
              'Colorado (Equal Pay Act)',
              '1+ employee in Colorado',
              'Disclose pay range, general benefits summary, and application deadline on external postings and internal opportunities.',
            ],
            [
              'Washington (EPOA)',
              '15+ employees',
              'Include wage scale or salary range plus general description of benefits and other compensation.',
            ],
          ],
        },
      },
      {
        id: 'posting-workflow',
        heading: 'Standardizing ATS Templates & Offer Letters',
        directAnswer:
          'Rather than maintaining separate posting rules for every recruiter, build one structured intake template in your ATS that captures approved base range, bonus/equity eligibility, and benefits summary before any requisition goes live.',
        checklist: [
          'Lock the approved compensation band inside your ATS (Greenhouse, Ashby, Lever, Workday) before publishing externally or internally.',
          'Document geographic tier logic clearly if the role is open remotely across multiple US cost-of-labor zones.',
          'Confirm every external posting includes a clear, accurate general description of benefits where required (e.g., Colorado, Washington).',
          'Remove legacy "Salary commensurate with experience" placeholders from career-site templates and recruiter outreach drafts.',
          'Ensure written offer letters match the posted range or clearly document the reason an offer landed above or below band (such as approved leveling change).',
          'Check internal employee transfer and promotion alerts so covered jurisdictions receive timely opportunity disclosures.',
        ],
      },
      {
        id: 'pay-equity-link',
        heading: 'Connecting Transparency Postings to Internal Pay Equity',
        paragraphs: [
          'Once external salary ranges are public, existing employees immediately compare their current pay to new-hire bands. If market ranges have risen faster than annual merit budgets, publishing a posting without reviewing current team compa-ratios creates retention risk and morale friction.',
          'Before opening a requisition at a higher band, run a quick pay-compression check across employees in the same job code and level so Finance can budget proactive equity adjustments if warranted.',
        ],
      },
    ],
    scenarios: [
      {
        title: 'Illustrative Scenario: Nationwide Remote Req Posted in One Band',
        baseline:
          'A 120-person US employer posts a remote Senior HRBP requisition stating a single base range of "$90,000–$210,000" to cover both entry-level and principal expectations.',
        outcome:
          'During an internal recruiting audit, Total Rewards splits the role into two clearly leveled requisitions (HRBP II and Senior HRBP) with distinct good-faith ranges tied to actual market data, adds a concise benefits summary, and reviews current HRBPs sitting below the new midpoint before reposting.',
      },
    ],
    faqs: [
      {
        question: 'Does a remote job posting trigger state pay-transparency laws if the role can be done from anywhere in the US?',
        answer:
          'Generally yes. If the job could be performed by a resident of a covered state such as Colorado, California, New York, or Washington, recruiters should follow the strictest applicable disclosure rules.',
      },
      {
        question: 'Can we exclude Colorado or New York candidates just to avoid posting a salary range?',
        answer:
          'Regulators scrutinize blanket exclusions closely, and several states explicitly prohibit using exclusion disclaimers solely to bypass transparency requirements. Publishing accurate pay ranges nationwide is usually simpler and safer.',
      },
      {
        question: 'Are companies required to include bonus or equity figures inside the base range?',
        answer:
          'Most statutes require the base salary or hourly wage range. Several jurisdictions (such as Colorado and Washington) also require a general description of bonuses, commissions, equity, or other benefits without forcing exact variable payout guarantees.',
      },
      {
        question: 'What if an exceptional candidate negotiates above the posted maximum?',
        answer:
          'Document the objective business reason (such as expanded scope or higher leveling) and update the approved band and posting if the position truly represents a higher level. Review internal peers for pay-equity consistency.',
      },
      {
        question: 'Do pay-transparency laws also ban asking candidates for salary history?',
        answer:
          'Many states and cities separately restrict or prohibit asking applicants for prior compensation. Verify applicable salary-history bans alongside posting-disclosure rules.',
      },
    ],
    primarySources: [
      { label: 'California DIR – Pay Scale & SB 1162 FAQ', url: 'https://www.dir.ca.gov/dlse/california_equal_pay_act.htm' },
      { label: 'New York DOL – Pay Transparency Law', url: 'https://dol.ny.gov/pay-transparency' },
      { label: 'Colorado CDLE – Equal Pay for Equal Work Act', url: 'https://cdle.colorado.gov/equalpaytransparency' },
      { label: 'WA L&I – Equal Pay & Opportunities Act', url: 'https://www.lni.wa.gov/workers-rights/wages/equal-pay-opportunities-act/' },
    ],
    secondarySources: [
      { label: 'WorldatWork – Total Rewards Standards', url: 'https://worldatwork.org/' },
    ],
    relatedLinks: [
      TOOL_LINKS.compa('Check compa-ratio positioning before finalizing posted bands.'),
      TOOL_LINKS.compression('Identify existing-employee pay compression before hiring.'),
      TEMPLATE_LINKS.jd('Create structured job descriptions with transparent pay ranges.'),
      STATE_LINKS.CO('Review Colorado posting, benefits, and deadline requirements.'),
    ],
  },
  {
    slug: 'us-offboarding-final-pay-checklist',
    title: 'US Employee Offboarding & Final Paycheck Compliance Checklist',
    seoTitle: 'US Offboarding & Final Paycheck Checklist – PeopleOfficer',
    metaDescription:
      'Step-by-step US HR checklist for final paycheck deadlines, PTO payout rules, equipment deductions, COBRA notices, and OWBPA severance release timelines.',
    excerpt:
      'A termination-day workflow aligning involuntary and voluntary final-pay deadlines, PTO payouts, unlawful deduction limits, COBRA, and OWBPA release windows.',
    category: 'Payroll & Compliance',
    publishedDate: '2026-12-29',
    updatedDate: '2026-12-29',
    readTime: '8 min read',
    quickAnswer:
      'Federal law does not require employers to issue a departing employee’s final paycheck immediately, so state wage-payment statutes control the deadline. Depending on where the employee works and whether they quit or were discharged, final wages may be due on the termination date, within days, or on the next regular payday.',
    scopeNotice:
      'Educational HR reference only—not legal, tax, or accounting advice. Final-pay deadlines, accrued-leave payouts, authorized deductions, and severance release rules vary by state, city, company policy, and employment agreement. Confirm high-risk separations with qualified US employment counsel.',
    sections: [
      {
        id: 'final-pay-deadlines',
        heading: 'Final Paycheck Deadlines: Voluntary vs. Involuntary Exits',
        directAnswer:
          'Check the state where the departing employee physically works before scheduling the separation meeting. Involuntary terminations trigger same-day or short-window payouts in states such as California, Massachusetts, Colorado, and Texas, whereas voluntary resignations generally allow more time unless advance notice was provided.',
        table: {
          headers: [
            'Jurisdiction',
            'Involuntary Termination',
            'Voluntary Resignation',
            'Accrued PTO / Vacation Payout',
            'Primary Agency',
          ],
          rows: [
            [
              'California',
              'Immediately at termination',
              'Within 72 hours (or immediately if 72+ hours’ notice given)',
              'Must pay out earned vacation/PTO at final rate',
              'CA DIR',
            ],
            [
              'Massachusetts',
              'Day of discharge',
              'Next regular payday (or following Saturday if none)',
              'Earned vacation is wages and must be paid out',
              'MA AGO / DFML',
            ],
            [
              'Colorado',
              'Immediately (or next business-day window if payroll unit closed)',
              'Next regular payday',
              'Earned vacation cannot be forfeited; must pay out',
              'CO CDLE',
            ],
            [
              'Illinois',
              'Next regularly scheduled payday',
              'Next regularly scheduled payday',
              'Earned vacation must be paid out under IWPCA',
              'IL DOL',
            ],
            [
              'Texas',
              'Within 6 calendar days',
              'Next regularly scheduled payday',
              'Payable only if required by written policy/agreement',
              'TWC',
            ],
            [
              'New York',
              'Next regular payday',
              'Next regular payday',
              'Follows written policy/contract (notice rules apply)',
              'NY DOL',
            ],
            [
              'Washington',
              'End of established pay period',
              'End of established pay period',
              'Follows employer policy or employment agreement',
              'WA L&I',
            ],
            [
              'New Jersey',
              'Next regular payday',
              'Next regular payday',
              'Follows employer policy or agreement',
              'NJ DOL',
            ],
          ],
        },
        paragraphs: [
          'Separate from timing, confirm every earned component is included in the closing run: regular hours worked through the final shift, approved overtime, earned non-discretionary bonuses or commissions due under plan terms, and reimbursed business expenses where required by state law.',
        ],
      },
      {
        id: 'pto-and-deductions',
        heading: 'Accrued PTO Payout & Unlawful Deduction Rules',
        directAnswer:
          'Never hold back a final paycheck as leverage to recover a laptop, badge, or uniform. Federal wage rules prohibit deductions that push non-exempt pay below minimum wage or cut into overtime, and many states ban unreturned-equipment deductions altogether without narrow written authorization.',
        bullets: [
          {
            lead: 'When earned vacation or PTO must be paid out:',
            body: 'States such as California, Colorado, Illinois, and Massachusetts treat earned vacation as protected wages that must be paid on separation. In policy-driven states (such as Texas, New York, Washington, and New Jersey), confirm your written handbook policy and keep wording consistent across every exiting employee. Statutory paid sick leave generally follows separate rules from accrued vacation.',
          },
          {
            lead: 'Company laptops, badges & equipment deductions:',
            body: 'Under the federal FLSA, employers cannot deduct the cost of company property if it reduces a non-exempt employee’s pay below the applicable minimum wage or erodes earned overtime. Several states prohibit deducting unreturned property from final wages even with a generic handbook clause. Issue a prepaid return shipping box and track recovery separately through IT and Finance rather than withholding earned pay.',
          },
          {
            lead: 'Payroll advances & negative PTO balances:',
            body: 'Verify state law before offsetting a cash advance or unearned PTO draw against final wages. Require clear, written, voluntary employee authorization where permitted by the state.',
          },
        ],
      },
      {
        id: 'federal-exit-notices',
        heading: 'Required Federal Exit Notices & Severance Waiting Periods',
        directAnswer:
          'Even after the last paycheck clears, federal timelines continue. Employers must coordinate COBRA health-continuation notices, respect OWBPA review and revocation windows for employees age 40 or older signing severance waivers, follow WARN notice windows for covered layoffs, and furnish Form W-2 on schedule.',
        table: {
          headers: ['Notice / Requirement', 'When Triggered', 'Standard Timeline', 'Owner'],
          rows: [
            [
              'COBRA Qualifying-Event Notice',
              'Covered group health plan (generally 20+ employees) and non-gross-misconduct termination',
              'Employer notifies plan administrator within 30 days; administrator sends election notice within 14 days (44 days if employer administers); 60 days to elect',
              'Benefits / HR / TPA',
            ],
            [
              'OWBPA Release Review (Individual)',
              'Employee age 40+ asked to waive ADEA claims in a severance agreement',
              'At least 21 calendar days to consider plus 7-day non-waivable revocation period after signing',
              'HR / Legal',
            ],
            [
              'OWBPA Release Review (Group Program)',
              '2 or more employees age 40+ offered exit incentives/severance in a group layoff',
              'At least 45 calendar days to consider, required demographic disclosure, plus 7-day revocation period',
              'HR / Legal',
            ],
            [
              'Federal WARN Act Notice',
              'Covered employers (generally 100+ full-time staff) conducting mass layoffs or plant closings',
              '60 calendar days’ advance written notice (check stricter state Mini-WARN laws)',
              'HR / Legal / Execs',
            ],
            [
              'IRS Form W-2 Furnishing',
              'All W-2 employees paid wages during the calendar year',
              'Generally due January 31 following the tax year (check state rules if requested earlier)',
              'Payroll / Tax',
            ],
          ],
        },
        paragraphs: [
          'Do not pay severance conditioned on a release until the OWBPA 7-day revocation period has expired without the employee revoking signature. Never tie earned final wages or required accrued vacation payouts to signing a severance release.',
        ],
      },
      {
        id: 'offboarding-checklist',
        heading: 'Chronological Offboarding Compliance Checklist',
        directAnswer:
          'Run this three-stage sequence with HR, Payroll, IT, and Finance so final wages, benefit notices, and access revocation happen on schedule without exposing the company to late-pay penalties.',
        checklist: [
          'Before the exit meeting: Verify the employee’s work state, confirm whether the exit is involuntary or voluntary, and calculate exact earned hours, commissions, expenses, and accrued vacation/PTO.',
          'Before the exit meeting: Draft any separation packet (including OWBPA waiting/revocation language for age 40+ employees) and have counsel approve non-standard terms.',
          'Before the exit meeting: Prepare the final paycheck via live check or verified instant/off-cycle payroll run where same-day or 72-hour state deadlines apply.',
          'Exit day: Communicate clearly, confirm personal email and mailing address for W-2/COBRA packets, and deliver required state separation/unemployment notices (for example, CA EDD brochure or NJ BC-10 where applicable).',
          'Exit day: Coordinate timely SSO, email, payroll, and badge revocation with IT—while providing prepaid instructions for returning company laptops and equipment.',
          'Exit day: Record neutral employment dates and final job title cleanly in your HRIS for future verification requests.',
          '14–45 days post-exit: Confirm COBRA election notice dispatch, track any OWBPA 21/45-day review and 7-day revocation windows before releasing severance funds, and close benefits terminations accurately.',
        ],
      },
      {
        id: 'common-mistakes',
        heading: 'Common Offboarding Mistakes That Trigger Penalties',
        bullets: [
          {
            lead: 'Delaying same-day final pay until the next payroll cycle:',
            body: 'In states such as California and Massachusetts, waiting for a biweekly payroll run after an involuntary termination triggers statutory waiting-time penalties or multiple-damages exposure.',
          },
          {
            lead: 'Conditioning final wages on signing a release or returning a laptop:',
            body: 'Earned wages and statutory vacation payouts are owed unconditionally. Bundling them with a severance waiver or holding them until hardware arrives violates state and federal wage laws.',
          },
          {
            lead: 'Using an outdated severance template for employees age 40+:',
            body: 'Omitting the 21-day/45-day review window, the 7-day revocation period, or the required group demographic list can render an age-discrimination waiver unenforceable.',
          },
          {
            lead: 'Skipping state-specific separation forms:',
            body: 'Several states require employers to hand over or mail specific unemployment-insurance or change-in-relationship notices at separation regardless of whether the exit was voluntary.',
          },
        ],
      },
    ],
    scenarios: [
      {
        title: 'Illustrative Scenario 1: Involuntary Discharge in California',
        baseline:
          'A multi-state employer headquartered in Austin, TX decides on Tuesday afternoon to terminate a remote salaried employee residing in San Diego, CA with 48 hours of accrued vacation.',
        outcome:
          'Because California governs the employee’s work location, waiting until the Texas 6-day window or next biweekly payday would violate California law. HR prepares an off-cycle final payment covering all earned wages through Tuesday plus the 48 hours of accrued vacation at the final rate, delivers it at the termination meeting, provides the required state separation notices, and sends a prepaid box for the laptop separately.',
      },
      {
        title: 'Illustrative Scenario 2: Voluntary Resignation With Unreturned Laptop in Illinois',
        baseline:
          'An hourly employee in Chicago, IL resigns without advance notice and does not return a company-issued laptop before the next scheduled payday.',
        outcome:
          'Rather than deducting the laptop value from the final paycheck or pausing direct deposit, Payroll issues all earned wages, overtime, and accrued vacation on the next regular payday as required under Illinois law. HR and IT follow up separately with prepaid return instructions and asset-recovery procedures.',
      },
    ],
    faqs: [
      {
        question: 'When is a final paycheck due if an employee is fired on a Friday?',
        answer:
          'It depends on the employee’s work state. In California and Massachusetts, earned final wages are due on the day of discharge. In Texas, they are due within 6 calendar days. In states like New York, Illinois, and New Jersey, they are due by the next regular payday.',
      },
      {
        question: 'Can we deduct the cost of an unreturned laptop from a final paycheck?',
        answer:
          'Usually no—or only under strict legal limits. Federal law forbids deductions that drop non-exempt pay below minimum wage or reduce overtime, and many states prohibit deducting company equipment without narrow written consent or ban it outright. Recover hardware separately from payroll.',
      },
      {
        question: 'Do we have to pay out unused PTO or vacation when someone quits?',
        answer:
          'In states such as California, Colorado, Illinois, and Massachusetts, accrued vacation/PTO must be paid out upon separation. In policy-driven states (such as Texas, New York, Washington, and New Jersey), payout depends on your written company policy and prior notice rules.',
      },
      {
        question: 'How long do employers have to send a COBRA election notice after termination?',
        answer:
          'Under federal COBRA rules, the employer generally has 30 days to notify the plan administrator of the qualifying event, and the administrator has 14 days to send the election notice (44 days combined when the employer also serves as plan administrator).',
      },
      {
        question: 'Can an employee waive the OWBPA 7-day revocation period to get severance faster?',
        answer:
          'No. Under the Older Workers Benefit Protection Act, the 7-day revocation period following signature on an age-40+ release cannot be waived or shortened—even if the employee asks to waive it.',
      },
      {
        question: 'Should HR share detailed termination reasons during future reference checks?',
        answer:
          'Most US employers limit standard employment verifications to neutral facts—confirmed dates of employment and final job title—to reduce defamation and inconsistency risks. Use a standardized verification letter template for departing staff.',
      },
    ],
    primarySources: [
      { label: 'US DOL – Last Paycheck Guidance', url: 'https://www.dol.gov/general/topic/wages/lastpaycheck' },
      { label: 'US DOL EBSA – COBRA Continuation Coverage', url: 'https://www.dol.gov/agencies/ebsa/laws-and-regulations/laws/cobra' },
      { label: 'EEOC – Waivers of ADEA Claims (OWBPA)', url: 'https://www.eeoc.gov/laws/guidance/qa-understanding-waivers-discrimination-claims-employee-severance-agreements' },
      { label: 'US DOL – WARN Act Overview', url: 'https://www.dol.gov/agencies/eta/layoffs/warn' },
      { label: 'IRS – About Form W-2', url: 'https://www.irs.gov/forms-pubs/about-form-w-2' },
      { label: 'California DIR – Paydays & Final Wages', url: 'https://www.dir.ca.gov/dlse/faq_paydays.htm' },
      { label: 'Texas Workforce Commission – Texas Payday Law', url: 'https://www.twc.texas.gov/programs/wage-and-hour/texas-payday-law' },
      { label: 'New York DOL – Wages & Hours FAQ', url: 'https://dol.ny.gov/wages-and-hours-frequently-asked-questions' },
      { label: 'Massachusetts AGO – Fair Labor & Wage Act', url: 'https://www.mass.gov/orgs/office-of-attorney-general-andrea-joy-campbell' },
      { label: 'Illinois DOL – Wage Payment & Collection Act', url: 'https://labor.illinois.gov/laws-rules/fls/wpca.html' },
      { label: 'Colorado CDLE – Final Pay & Vacation', url: 'https://cdle.colorado.gov/wage-and-hour-law/final-pay' },
      { label: 'WA L&I – Getting Paid & Final Paychecks', url: 'https://www.lni.wa.gov/workers-rights/wages/getting-paid/' },
      { label: 'New Jersey DOL – Wage Payment Law', url: 'https://www.nj.gov/labor/wageandhour/' },
    ],
    secondarySources: [
      { label: 'SHRM – Involuntary Termination & Offboarding Resources', url: 'https://www.shrm.org/' },
    ],
    relatedLinks: [
      TOOL_LINKS.finalPay('Estimate final wages, accrued vacation payout, and state settlement totals.'),
      TOOL_LINKS.severance('Model severance packages and WARN Act notice exposure.'),
      TEMPLATE_LINKS.relieving('Generate a neutral dates-and-title employment verification letter.'),
      STATE_LINKS.CA('Check California immediate final-pay, PTO, and separation notice rules.'),
    ],
  },
];

export function getGuideBySlug(slug: string): EditorialGuide | undefined {
  return EDITORIAL_GUIDES.find((g) => g.slug === slug);
}
