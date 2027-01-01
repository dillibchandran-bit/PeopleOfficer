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
      'Step-by-step US HR guide to auditing salaried roles under FLSA duties tests, state salary thresholds, salary-basis deduction rules, and reclassification.',
    excerpt:
      'A pre-payroll classification audit covering the three-part FLSA test, state-specific salary floors, permitted salary-basis deductions, and reclassification execution.',
    category: 'Payroll & Compliance',
    publishedDate: '2026-12-29',
    updatedDate: '2027-01-01',
    readTime: '9 min read',
    quickAnswer:
      'Under the federal Fair Labor Standards Act (FLSA), paying an employee a fixed salary does not make them exempt from overtime. A role qualifies as exempt only if it satisfies all three requirements: salary basis, applicable federal or higher state salary level, and an official primary-duties test based on day-to-day work rather than job title.',
    scopeNotice:
      'Educational HR reference only—not legal, tax, or accounting advice. Exemption thresholds, federal rulemaking status, state duties tests, and permitted deductions vary by jurisdiction, industry, and employee work location. Review borderline roles with qualified US employment counsel before reclassifying or withholding pay.',
    sections: [
      {
        id: 'three-part-test',
        heading: 'Apply the Three-Part Exemption Test in the Right Order',
        directAnswer:
          'Evaluate every salaried role against salary basis first, salary level second, and actual primary duties third. Failing any single element requires classifying the position as non-exempt, tracking hours worked, and paying statutory overtime.',
        table: {
          headers: ['Exemption Component', 'What HR Verifies', 'Governing Standard', 'Frequent Audit Mistake'],
          rows: [
            [
              'Salary Basis Test',
              'Predetermined fixed pay not reduced because of variations in the quality or quantity of work.',
              '29 CFR Part 541 Subpart G (plus stricter state wage orders)',
              'Docking salaried pay for partial-day absences or slow-week closures.',
            ],
            [
              'Salary Level Test',
              'Weekly base salary meets the active federal floor or higher state threshold without part-time proration.',
              'US DOL WHD baseline and state annual indexing rules',
              'Using the federal baseline for workers physically located in CA, NY, WA, or CO.',
            ],
            [
              'Executive Duties',
              'Primary duty is managing the enterprise or a recognized department, directing 2+ FTEs, with hiring/firing input.',
              '29 CFR § 541.100 (state time-spent rules may be stricter)',
              'Coding a working Shift Lead or "Manager" as exempt when they rarely supervise.',
            ],
            [
              'Administrative Duties',
              'Office or non-manual work directly tied to management or business operations involving independent judgment.',
              '29 CFR § 541.200 (matters of significance test)',
              'Classifying routine coordinators or script-based support roles as exempt.',
            ],
            [
              'Learned / Creative Professional',
              'Work requiring advanced knowledge customarily acquired by prolonged specialized instruction, or original creative work.',
              '29 CFR §§ 541.300–541.302',
              'Treating bachelor’s-degree requirements alone as sufficient for exemption.',
            ],
            [
              'Computer Employee',
              'Systems analysis, software design, or programming meeting narrow statutory duties definitions.',
              '29 CFR § 541.400 (salary or statutory hourly threshold)',
              'Applying the computer exemption to Tier-1 help-desk or hardware repair staff.',
            ],
          ],
        },
        paragraphs: [
          'Always verify the active federal salary threshold directly against the US Department of Labor Wage and Hour Division before finalizing Q1 payroll, because federal rulemaking updates can be modified or stayed by federal courts. When a state applies a higher threshold or narrower duties percentage rule, the employer must follow the standard more protective of the employee.',
          'Note that certain specialized roles—such as outside sales employees, teachers, lawyers, and physicians—follow separate federal regulatory provisions under 29 CFR Part 541. Check the exact exemption category rather than relying on general salaried templates.',
        ],
      },
      {
        id: 'salary-basis-deductions',
        heading: 'Salary-Basis Deductions: What Payroll Can and Cannot Reduce',
        directAnswer:
          'Making improper deductions from an exempt employee’s predetermined weekly salary can jeopardize the exemption not only for that worker, but potentially for other employees in the same job classification. Confirm whether a deduction is permitted before running off-cycle payroll.',
        table: {
          headers: ['Absence or Deduction Event', 'Permitted Under Federal FLSA?', 'Key Condition / Safeguard', 'Risk Note'],
          rows: [
            [
              'Full-day personal absence (other than sickness)',
              'Yes — unpaid deduction allowed',
              'Must be for one or more full days voluntarily taken by the employee.',
              'Do not dock partial-day personal errands from weekly salary.',
            ],
            [
              'Partial-day personal or sick absence',
              'No salary dock; PTO bank deduction allowed',
              'Employee must still receive full guaranteed weekly salary if leave bank hits zero.',
              'Verify state rules before allowing negative PTO balances.',
            ],
            [
              'Full-day sickness or disability absence',
              'Yes — only under bona fide sick-pay plan',
              'Employer must maintain a written plan/practice paying compensation for wage loss.',
              'Coordinate with state paid sick leave, PFML, or SDI wage replacement.',
            ],
            [
              'Employer-initiated furlough or office closure',
              'No for partial-week closures',
              'Pay full weekly salary if employee is ready, willing, and able to work any part of the week.',
              'Full workweek with zero work performed generally requires no salary payment.',
            ],
            [
              'Good-faith disciplinary suspension (workplace conduct)',
              'Yes — full-day increments only',
              'Written policy applicable to all employees for major safety or serious conduct rules.',
              'Routine performance write-ups do not permit unpaid suspensions.',
            ],
            [
              'First or final week of employment',
              'Yes — proportionate pay allowed',
              'May pay only for days actually worked in the initial or terminal workweek.',
              'Confirm immediate/final-paycheck state timing statutes separately.',
            ],
            [
              'Unpaid FMLA leave (intermittent or full)',
              'Yes — partial-day allowed',
              'Only for time formally designated as FMLA-protected leave under federal rules.',
              'Document FMLA designation notices accurately before docking.',
            ],
          ],
        },
        paragraphs: [
          'If Payroll discovers an isolated, inadvertent improper deduction, prompt reimbursement plus a clear written safe-harbor policy—communicating prohibition of improper deductions and providing a complaint mechanism—helps protect against broader exemption loss under 29 CFR § 541.603.',
        ],
      },
      {
        id: 'state-thresholds',
        heading: 'Check State Salary Floors and Quantitative Duties Rules',
        directAnswer:
          'An employee’s physical work location governs which state wage-and-hour law applies—not the state where your company is incorporated or headquartered. Multi-state employers must review state salary floors and state-specific duties percentages separately.',
        bullets: [
          {
            lead: 'Work-state location controls:',
            body: 'A remote worker sitting in California, New York, Washington, Colorado, or Massachusetts must satisfy that state’s exemption criteria even when reporting to a headquarters office in Texas or Delaware.',
          },
          {
            lead: 'Quantitative vs. qualitative duties tests:',
            body: 'Federal FLSA evaluates the employee’s "primary duty," while California generally requires exempt employees to spend more than 50% of their work time on exempt tasks. An employee performing mostly production work fails California’s test even if they hold supervisory authority on paper.',
          },
          {
            lead: 'No part-time salary proration:',
            body: 'Under federal FLSA rules (and major high-threshold states), the weekly minimum salary cannot be prorated downward for part-time schedules. A 20-hour salaried role must still meet the full weekly floor to stay exempt.',
          },
          {
            lead: 'Annual January 1 resets:',
            body: 'Several states tie their exempt salary floor to annual state minimum-wage multiples or CPI formulas taking effect January 1. Schedule your audit in October or November so compensation budgets and notices are ready ahead of Q1.',
          },
          {
            lead: 'Bonuses and commissions toward the floor:',
            body: 'Federal rules allow non-discretionary bonuses and incentive payments (including commissions) paid at least annually to satisfy up to 10% of the standard salary level, with strict catch-up payment rules. Several states disallow counting bonuses toward their state salary minimum at all.',
          },
        ],
      },
      {
        id: 'reclassification-execution',
        heading: 'How to Execute a Reclassification Without Eroding Trust',
        directAnswer:
          'When an audit identifies a misclassified role, reclassifying it to non-exempt should be handled transparently through a fixed communication window, clear timekeeping training, and a review of total expected annual earnings including overtime.',
        bullets: [
          {
            lead: 'Set an objective effective date:',
            body: 'Align the switch with the start of a new pay period and workweek so regular-rate and overtime calculations do not split mid-week.',
          },
          {
            lead: 'Explain pay mechanics plainly:',
            body: 'Clarify that non-exempt status is governed by law—not a demotion or reduction in importance. Provide the equivalent hourly rate, pay frequency, meal/rest break expectations, and overtime pre-approval policy.',
          },
          {
            lead: 'Train managers on off-the-clock risk:',
            body: 'Ensure supervisors stop sending late-evening Slack messages or emails expecting immediate replies from newly non-exempt staff unless time is recorded and compensated.',
          },
          {
            lead: 'Include non-discretionary variable pay in overtime:',
            body: 'Non-discretionary bonuses, shift differentials, and commissions must be factored into the FLSA regular rate of pay when computing overtime premiums for that period.',
          },
        ],
      },
      {
        id: 'audit-checklist',
        heading: 'Chronological Pre-Payroll Exemption Audit Checklist',
        directAnswer:
          'Run this seven-step sequence ahead of annual Q1 resets and whenever a role is created, restructured, promoted, or relocated to a new US state.',
        checklist: [
          'Export every active W-2 employee coded as Exempt along with work state, FTE %, base salary, bonus target, job code, and direct-report count.',
          'Flag every employee whose base salary sits within 15% of their work state’s current or upcoming annual exempt threshold, plus all part-time exempt roles.',
          'Validate actual day-to-day duties over the past 90 days through manager interviews or structured questionnaires—never rely solely on recruiting job descriptions.',
          'Confirm Executive roles direct 2+ FTEs with real personnel input, and verify Administrative roles exercise independent judgment on matters of significance.',
          'Inspect recent payroll and timekeeping adjustments for unauthorized partial-day salary deductions, furlough proration, or unapproved leave docking.',
          'Document borderline determinations, state-by-state comparisons, and any attorney-client-privileged review notes cleanly outside general personnel files.',
          'Prepare reclassification packets ahead of the target pay period: written rate notice (where required by state law), timekeeping onboarding, meal/rest break reminders, and manager talking points.',
        ],
      },
    ],
    scenarios: [
      {
        title: 'Illustrative Scenario 1: Remote Operations Specialist Relocating States',
        baseline:
          'A software employer has a full-time Operations Specialist coded as salaried exempt in Dallas, TX. The employee requests permanent approval to relocate to Seattle, WA while performing the same vendor-coordination duties at the same base salary.',
        outcome:
          'Before approving the move date, HR compares Washington’s exempt salary threshold and duties standard against the employee’s current compensation and day-to-day tasks. Because the base salary falls below Washington’s higher floor for the employer’s headcount tier, the company reclassifies the role as non-exempt effective on the relocation start date, sets up timekeeping and WA meal/rest break reminders, and issues an updated written compensation notice.',
      },
      {
        title: 'Illustrative Scenario 2: Individual Contributor Promoted to "Team Lead"',
        baseline:
          'A growing retail logistics company promotes a senior hourly warehouse coordinator to "Operations Team Lead" on a fixed salary. The employee trains new hires occasionally and answers scheduling questions, but spends roughly 80% of each 48-hour week packing orders alongside peers and has zero authority to hire, fire, or discipline.',
        outcome:
          'During an annual pre-payroll audit, HR finds the role fails the Executive duties test because it does not primarily manage a department or carry meaningful hiring/termination weight, and fails California’s quantitative 50% time-spent standard if applied in CA. HR reclassifies the role to non-exempt, trains the supervisor on overtime approvals, and coordinates with employment counsel on historical hours review.',
      },
    ],
    faqs: [
      {
        question: 'Does paying an employee a fixed salary guarantee they are exempt from overtime?',
        answer:
          'No. Salary is only one part of a three-part requirement. If a salaried employee does not meet both the applicable salary level and an official duties test, the employer must track hours and pay overtime.',
      },
      {
        question: 'Which state exemption rule applies to fully remote employees?',
        answer:
          'Generally, the state where the employee physically performs the work governs wage-and-hour protections—including higher exempt salary thresholds, quantitative duties tests, and daily overtime rules.',
      },
      {
        question: 'Can an employee voluntarily sign a waiver to stay salaried and skip overtime?',
        answer:
          'No. Non-exempt workers cannot waive statutory FLSA or state overtime rights, even if they prefer a predictable salary or sign an agreement requesting exempt status.',
      },
      {
        question: 'Can Payroll deduct from PTO banks for an exempt employee’s partial-day absence?',
        answer:
          'Under federal guidance, employers generally may deduct from an accrued vacation or PTO bank for partial-day absences as long as the employee still receives their full predetermined weekly salary. Always verify state-specific leave-deduction rules first.',
      },
      {
        question: 'Are newly reclassified non-exempt employees allowed to stay "salaried non-exempt"?',
        answer:
          'Under federal law, a non-exempt employee may be paid on a salary basis (salaried non-exempt) as long as all hours are tracked and overtime is properly calculated—including regular-rate adjustments. Most multi-state employers convert reclassified roles to hourly to simplify timekeeping, meal/rest break tracking, and state paystub compliance.',
      },
      {
        question: 'How should HR handle potential back-pay exposure discovered in a self-audit?',
        answer:
          'Pause ad-hoc back-pay offers and involve qualified US employment counsel immediately. Counsel can evaluate the applicable lookback period, liquidated-damages risk, state release rules, and structured remediation options.',
      },
      {
        question: 'How often should HR re-audit exempt classifications?',
        answer:
          'At minimum once per year ahead of January 1 state threshold updates, plus whenever a role changes duties, receives a title change, shifts to part-time, or relocates to a different US state.',
      },
    ],
    primarySources: [
      { label: 'US DOL – Fact Sheet #17A: Exemption Overview', url: 'https://www.dol.gov/agencies/whd/fact-sheets/17a-overtime' },
      { label: 'US DOL – Fact Sheet #17G: Salary Basis Requirement', url: 'https://www.dol.gov/agencies/whd/fact-sheets/17g-salary-basis' },
      { label: 'US DOL – Fact Sheet #17E: Computer Employees Exemption', url: 'https://www.dol.gov/agencies/whd/fact-sheets/17e-overtime-computer' },
      { label: 'US DOL – Wage and Hour Division (FLSA)', url: 'https://www.dol.gov/agencies/whd/flsa' },
      { label: 'eCFR – 29 CFR Part 541 Exemptions', url: 'https://www.ecfr.gov/current/title-29/subtitle-B/chapter-V/subchapter-A/part-541' },
      { label: 'California DIR – Exempt vs. Non-Exempt Guidance', url: 'https://www.dir.ca.gov/dlse/faq_overtimeexemptions.htm' },
      { label: 'New York DOL – Wages & Hours FAQ', url: 'https://dol.ny.gov/wages-and-hours-frequently-asked-questions' },
      { label: 'WA L&I – Overtime Exemptions Guidance', url: 'https://www.lni.wa.gov/workers-rights/wages/overtime/changes-to-overtime-rules' },
      { label: 'Colorado CDLE – COMPS Order & Overtime Rules', url: 'https://cdle.colorado.gov/wage-and-hour-law' },
      { label: 'IRS – Payroll & Employment Tax Guidance', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/employment-taxes' },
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
      'Operational checklist for US HR and Payroll teams hiring their first W-2 employee in a new state—covering tax accounts, workers’ comp, I-9, and onboarding notices.',
    excerpt:
      'Every registration, tax account, insurance check, federal filing timeline, and Day-1 notice HR needs before hiring a remote W-2 worker in a new US state.',
    category: 'Multi-State Ops',
    publishedDate: '2026-12-29',
    updatedDate: '2027-01-01',
    readTime: '9 min read',
    quickAnswer:
      'Hiring a single remote W-2 employee in a new US state typically creates immediate employer obligations in that state: income tax withholding registration (where applicable), state unemployment insurance (SUTA), workers’ compensation coverage, new-hire reporting, and state-specific onboarding notices. Start registrations immediately after a signed offer—before the employee’s first day.',
    scopeNotice:
      'Educational operational guide—not tax, legal, corporate-nexus, or CPA advice. Foreign qualification thresholds, local payroll taxes, and workers’ compensation rules vary by entity structure, state revenue agency, and employee home ZIP code. Confirm multi-state tax nexus with your CPA or employment counsel.',
    sections: [
      {
        id: 'state-registration-matrix',
        heading: 'Pre-Offer Registrations Required for Your First Hire in a State',
        directAnswer:
          'Complete payroll, leave, insurance, and corporate registration reviews before naming an immovable start date. Discovering a monopolistic workers’ compensation requirement or missing SUTA number three days before onboarding delays payroll and risks statutory penalties.',
        table: {
          headers: ['Workstream', 'What Gets Triggered', 'Representative State Examples', 'Primary Owner'],
          rows: [
            [
              'State Income Tax Withholding',
              'Employer withholding account for wages earned by resident/remote worker.',
              'CA, NY, NJ, IL, MA, CO (no state income tax in TX, FL, WA)',
              'Payroll / Tax / Finance',
            ],
            [
              'State Unemployment (SUTA)',
              'Mandatory quarterly wage report and employer contribution account from Hire #1.',
              'Required in all 50 US states and DC',
              'Payroll / HR Ops',
            ],
            [
              'Paid Family / Disability Programs',
              'Enrollment in state PFML, SDI, or approved private-plan equivalent.',
              'CA SDI, NY DBL/PFL, WA PFML/WA Cares, MA PFML, CO FAMLI, NJ FLI',
              'HR / Benefits / Payroll',
            ],
            [
              'Workers’ Compensation',
              'Update policy endorsement or enroll in state monopolistic fund before Day 1.',
              'Monopolistic funds: WA, OH, ND, WY (private carrier disallowed)',
              'Finance / Insurance Broker',
            ],
            [
              'Local / City Payroll Taxes',
              'City or county withholding, gross-receipts, or occupational taxes based on home ZIP.',
              'NYC, Philadelphia, San Francisco, Portland metro, parts of OH/PA',
              'Tax / Payroll',
            ],
            [
              'Secretary of State Qualification',
              'Determine whether a remote W-2 worker triggers "doing business" registration.',
              'Varies by state corporate code and employee activities (e.g., sales vs. support)',
              'Legal / Finance',
            ],
          ],
        },
        paragraphs: [
          'If you use a payroll provider or PEO, confirm in writing which registrations the platform submits on your behalf and which forms still require officer signatures, Power of Attorney (POA) authorization, or direct Secretary of State filings.',
        ],
      },
      {
        id: 'federal-onboarding-timeline',
        heading: 'Federal Onboarding & First-Paycheck Compliance Timeline',
        directAnswer:
          'Even after state accounts are queued, every new remote W-2 hire triggers strict federal deadlines starting before Day 1 through the employee’s first quarter of payroll filings.',
        table: {
          headers: ['Compliance Milestone', 'Federal / Standard Deadline', 'Remote Execution Requirement', 'Owner'],
          rows: [
            [
              'Federal Form W-4 & State Equivalent',
              'Before first payroll run',
              'Collect electronically in HRIS; default to Single with no adjustments if unsubmitted per IRS rules.',
              'Employee / Payroll',
            ],
            [
              'Form I-9 — Section 1',
              'No later than the first day of employment (Day 1)',
              'Employee completes after accepting offer; never require before offer acceptance.',
              'Employee / HR',
            ],
            [
              'Form I-9 — Section 2',
              'Within 3 business days of start date',
              'In-person inspection, authorized representative, or DHS alternative video procedure (E-Verify in good standing required).',
              'HR / Onboarding',
            ],
            [
              'New Hire Reporting Directory',
              'Within 20 calendar days federally (shorter in several states)',
              'File employee name, address, SSN, start date, and employer FEIN to the state directory.',
              'Payroll / HRIS',
            ],
            [
              'Labor Law Posters (Federal & State)',
              'Available on Day 1',
              'DOL allows electronic posting for exclusively remote staff if readily accessible and employees are notified.',
              'HR Ops',
            ],
            [
              'Written Wage / Pay-Rate Notice',
              'At hire / before first work shift (where required)',
              'Mandatory templates in jurisdictions such as CA (2810.5), NY (WTPA), and certain cities.',
              'HR Ops',
            ],
          ],
        },
        paragraphs: [
          'Always verify I-9 remote inspection eligibility before promising video verification. Only employers enrolled in E-Verify in good standing who meet all DHS alternative-procedure conditions—including live video review and document retention—may inspect Form I-9 identity documents remotely.',
        ],
      },
      {
        id: 'policy-and-handbook-gaps',
        heading: 'Adapt Policies & Leave Rules Before the Start Date',
        directAnswer:
          'Headquarters handbooks written for a single home state frequently conflict with statutory rules elsewhere. Build modular state addenda instead of maintaining conflicting verbal exceptions.',
        bullets: [
          {
            lead: 'Paid sick leave vs. unlimited PTO:',
            body: 'States and cities such as California, New York, Washington, Massachusetts, Colorado, and New Jersey enforce specific paid sick leave accrual, carryover, and documentation-limit laws. Confirm your PTO or unlimited-time-off policy satisfies local notice and tracking requirements.',
          },
          {
            lead: 'Expense reimbursement mandates:',
            body: 'States such as California (Labor Code § 2802) and Illinois require employers to reimburse necessary business expenses—which for remote staff can include home internet stipends, phone usage, or required hardware.',
          },
          {
            lead: 'Restrictive covenants & non-competes:',
            body: 'Blanket non-compete clauses copied into offer letters are void or heavily restricted in states including California, Minnesota, Colorado, and Washington (below income thresholds). Use jurisdiction-specific legal addenda.',
          },
          {
            lead: 'Existing employee relocations trigger the same rules:',
            body: 'When a current worker moves to a new state, every tax, workers’ comp, notice, and handbook requirement activates on the move date—not just for brand-new external hires. Require advance written relocation approval.',
          },
        ],
      },
      {
        id: 'chronological-checklist',
        heading: 'First-Employee-to-First-Paycheck Checklist',
        directAnswer:
          'Run this sequence from offer approval through the first completed payroll run to prevent late-filing notices and delayed wages.',
        checklist: [
          'Pre-offer: Confirm state pay-transparency posting language, total employer burden (SUTA, PFML, workers’ comp), and whether the role’s salary meets state exempt thresholds.',
          'Offer acceptance: Verify the employee’s exact physical home work address (not just state) to identify any city or county payroll/occupational taxes.',
          'Week 1 pre-start: Submit state income tax withholding, SUTA, and paid-leave registrations; notify your workers’ compensation broker or apply directly to monopolistic state funds (WA, OH, ND, WY).',
          'Week 1 pre-start: Confirm Secretary of State foreign-qualification needs with Finance or Legal, and note internal corporate tax nexus questions for your CPA.',
          'Onboarding Day 1: Collect Form W-4, state tax withholding form, direct deposit authorization, Form I-9 Section 1, and deliver any state-required written wage notice and digital labor posters.',
          'By Business Day 3: Complete Form I-9 Section 2 (in-person, authorized representative, or eligible DHS/E-Verify remote video procedure).',
          'Before first payroll lock: Confirm active state account numbers are loaded in payroll software, run state new-hire reporting within the deadline, and verify local/PFML deduction lines on the employee’s first paystub.',
        ],
      },
    ],
    scenarios: [
      {
        title: 'Illustrative Scenario 1: Texas Employer’s First Remote Hire in Washington',
        baseline:
          'An Austin, TX software firm with 22 staff extends its first remote offer to a People Operations Manager residing in Tacoma, WA. Texas has no state income tax and optional private workers’ comp rules.',
        outcome:
          'During pre-start review, HR identifies four Washington obligations absent from Texas payroll: WA Paid Family & Medical Leave (PFML), WA Cares Fund long-term care deductions, mandatory state workers’ compensation coverage through WA L&I (monopolistic fund), and Washington’s statutory paid sick leave accrual and carryover rules. Submitting registrations immediately upon signature allows the first paycheck to run accurately with complete paystub notices.',
      },
      {
        title: 'Illustrative Scenario 2: Unannounced Remote Relocation Into New York',
        baseline:
          'A Chicago-based employer discovers during benefits open enrollment that a full-time marketing specialist relocated three months earlier to Brooklyn, NY without informing HR or Payroll.',
        outcome:
          'HR immediately coordinates with Finance and Payroll to update the employee’s work address, register for New York State withholding, SUTA, Paid Family Leave / Disability coverage, and New York City resident tax withholding, deliver required NY wage notices, and consult the company’s CPA regarding retroactive quarterly payroll corrections and state addenda.',
      },
    ],
    faqs: [
      {
        question: 'Does a single remote W-2 employee trigger state payroll registration?',
        answer:
          'Usually yes. Most states require income tax withholding (if the state levies income tax), unemployment insurance (SUTA), new-hire reporting, and workers’ compensation coverage starting with the very first W-2 employee physically working in the state.',
      },
      {
        question: 'Can we wait to register until we hire a second employee in that state?',
        answer:
          'No. Delaying registrations exposes the employer to late-filing penalties, missed quarterly unemployment wage reports, back-tax interest, and potentially uninsured workers’ compensation claims.',
      },
      {
        question: 'How long do state payroll tax registrations typically take?',
        answer:
          'Timelines vary widely—from same-day online account numbers in some jurisdictions to several weeks for paper-reviewed applications or mail-delivered PINs. Initiate registration immediately after a signed offer letter.',
      },
      {
        question: 'Are remote employees covered by federal and state labor law poster rules?',
        answer:
          'Yes. US DOL guidance allows electronic posting for employees who customarily work remotely, provided all workers receive prompt access via an intranet or HRIS portal and are notified where to find the notices.',
      },
      {
        question: 'Should we hire someone as a 1099 contractor to avoid registering in their state?',
        answer:
          'No. Worker classification depends on the actual working relationship and statutory tests—such as the DOL economic-reality standard and strict ABC tests in states like California and Massachusetts. Misclassifying a remote employee as 1099 carries severe tax and wage penalties.',
      },
      {
        question: 'What is the difference between a monopolistic workers’ compensation state and other states?',
        answer:
          'In monopolistic states (Washington, Ohio, North Dakota, and Wyoming), private insurance carriers generally cannot sell primary workers’ compensation coverage. Employers must purchase coverage directly through the state fund before the employee starts working.',
      },
      {
        question: 'Do remote employees need city-level tax withholding?',
        answer:
          'Sometimes. Jurisdictions such as New York City, Philadelphia, San Francisco, and numerous municipalities in Ohio and Pennsylvania levy local wage or employer payroll taxes determined by the employee’s home ZIP code.',
      },
    ],
    primarySources: [
      { label: 'USCIS – I-9 Central & Remote Verification', url: 'https://www.uscis.gov/i-9-central' },
      { label: 'US DOL – Workplace Posters & Electronic Notice', url: 'https://www.dol.gov/agencies/whd/posters' },
      { label: 'US DOL – Misclassification / Independent Contractors', url: 'https://www.dol.gov/agencies/whd/flsa/misclassification' },
      { label: 'IRS – Employment Taxes for Employers', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/employment-taxes' },
      { label: 'IRS – About Form W-4', url: 'https://www.irs.gov/forms-pubs/about-form-w-4' },
      { label: 'HHS / OCSE – State New Hire Reporting Directory', url: 'https://www.acf.hhs.gov/css/employers/employer-responsibilities/new-hire-reporting' },
      { label: 'WA L&I – Workers’ Comp & Out-of-State Employers', url: 'https://www.lni.wa.gov/' },
      { label: 'California DIR – Labor Commissioner’s Office', url: 'https://www.dir.ca.gov/dlse/' },
      { label: 'New York DOL – Employer Unemployment & Wage Rules', url: 'https://dol.ny.gov/employers' },
      { label: 'SBA – Hire and Manage Employees Guide', url: 'https://www.sba.gov/business-guide/manage-your-business/hire-manage-employees' },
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
      'Audit guide for US state and city pay-transparency laws covering good-faith salary ranges, benefits summaries, remote postings, internal transfers, and offer letters.',
    excerpt:
      'A practical recruiting and Total Rewards checklist for standardizing ATS postings, internal promotion notices, geographic tiers, and written offers across US states.',
    category: 'Total Rewards & Recruiting',
    publishedDate: '2026-12-29',
    updatedDate: '2027-01-01',
    readTime: '8 min read',
    quickAnswer:
      'Numerous US states and cities require employers to publish a good-faith base salary or hourly wage range directly in external job postings and internal promotion notices—and several require a general description of benefits, bonuses, or equity. Publishing artificially wide bands, excluding covered remote candidates, or omitting required benefits summaries creates compliance exposure.',
    scopeNotice:
      'Educational HR reference only—not legal advice. Employer headcount triggers, effective dates, exact benefits-disclosure wording, internal-notice rules, and statutory penalty structures differ across state and municipal laws. Verify current obligations for every hiring location with US employment counsel.',
    sections: [
      {
        id: 'state-transparency-matrix',
        heading: 'Key State Pay-Transparency Requirements Side by Side',
        directAnswer:
          'When recruiting across multiple states—or hiring fully remote US workers—review the strictest covered jurisdiction where the employee may work, report, or apply. Headcount thresholds are typically calculated across the employer’s total workforce, not solely inside one state.',
        table: {
          headers: ['Jurisdiction', 'General Employer Trigger', 'External Posting Requirement', 'Internal / Benefits Note'],
          rows: [
            [
              'California (SB 1162)',
              '15+ employees (at least 1 in CA)',
              'Hourly or salary pay scale reflecting reasonable expected compensation.',
              'Must also provide pay scale upon request to current employees for their current position.',
            ],
            [
              'New York State',
              '4+ employees',
              'Compensation range plus job description (if one exists) for roles performed in or reporting to NY.',
              'Covers advertisements for new hires, promotions, and internal transfers.',
            ],
            [
              'Colorado (Equal Pay Act)',
              '1+ employee in Colorado',
              'Pay range, general benefits/compensation summary, and application deadline.',
              'Requires notice of job/promotion opportunities to Colorado employees.',
            ],
            [
              'Washington (EPOA)',
              '15+ employees',
              'Wage scale or salary range plus general description of benefits and other compensation.',
              'Internal transfer/promotion disclosures required upon request.',
            ],
            [
              'Illinois (HB 3129)',
              '15+ employees',
              'Pay scale and benefits summary for roles performed in IL or reporting to an IL supervisor/office.',
              'Third-party job boards must receive the disclosure data too.',
            ],
            [
              'Massachusetts',
              '25+ employees in MA',
              'Good-faith annual salary or hourly wage range on external and internal postings.',
              'Additional EEO/pay-data reporting rules apply for 100+ employee employers.',
            ],
            [
              'New Jersey',
              '10+ employees over 20 calendar weeks',
              'Hourly/salary range plus general description of benefits and other compensation.',
              'Reasonable efforts required to announce promotion opportunities internally.',
            ],
          ],
        },
        paragraphs: [
          'This table highlights major jurisdictions and is not exhaustive—additional states (such as Maryland, Minnesota, Vermont, Connecticut, Nevada, and Rhode Island) and cities (including Jersey City, Ithaca, and Cincinnati/Toledo on request) impose separate timing or disclosure duties. Always confirm active statutory effective dates before launching a nationwide hiring campaign.',
        ],
      },
      {
        id: 'audit-matrix',
        heading: 'Channel-by-Channel Posting & Offer Audit Matrix',
        directAnswer:
          'Most compliance gaps occur outside the main career site—such as syndicated job aggregators, internal Slack announcements, agency recruiting emails, or written offer letters that drift above approved requisition bands.',
        table: {
          headers: ['Recruiting Channel / Artifact', 'What Regulators Expect', 'Common Failure Mode', 'Remediation Action'],
          rows: [
            [
              'Career Site & ATS Requisitions',
              'Good-faith base pay range + benefits summary where required + deadline if in CO.',
              'Copying legacy "Competitive salary" or "$80k–$220k" placeholder bands.',
              'Add required structured ATS fields locked before approval.',
            ],
            [
              'Third-Party Job Boards & Syndication',
              'Identical pay range and benefits summary carried onto LinkedIn, Indeed, and partner feeds.',
              'ATS API feeds stripping custom fields containing benefits text or geo-bands.',
              'Audit live syndicated postings within 48 hours of launch.',
            ],
            [
              'Staffing Agencies & External Recruiters',
              'Written copy of approved pay range provided to third-party recruiters posting on your behalf.',
              'Agency posts blind listings without pay range or invents an unapproved estimate.',
              'Require range-inclusion language inside agency engagement agreements.',
            ],
            [
              'Internal Transfers & Promotions',
              'Timely notice of promotional opportunities and pay range before selection decisions close.',
              'Informal shoulder-tap promotions announced only after hiring.',
              'Route every promotional req through an internal announcement workflow.',
            ],
            [
              'Written Offer Letters',
              'Base salary aligns with posted range (or documented business rationale for level shift).',
              'Candidate negotiates above max without updating job level or checking peer equity.',
              'Document level change, obtain Total Rewards sign-off, and review internal compa-ratios.',
            ],
            [
              'Application Intake & Screening Forms',
              'No prohibited prior-salary history questions in covered jurisdictions.',
              'Legacy "Current compensation" optional text box left inside ATS application flow.',
              'Delete salary-history fields nationwide; ask only salary expectations where permitted.',
            ],
          ],
        },
      },
      {
        id: 'what-counts-as-good-faith',
        heading: 'How to Build Defensible "Good-Faith" Ranges',
        directAnswer:
          'A good-faith range reflects what the employer genuinely intends to pay for the advertised scope and level at the moment of posting—grounded in internal leveling, budget approval, and current market data.',
        bullets: [
          {
            lead: 'Split multi-level requisitions instead of stretching one band:',
            body: 'If you are open to hiring either a Level II specialist or a Principal, open two separate leveled requisitions with realistic bands rather than publishing a single range that spans 100%+ from floor to ceiling.',
          },
          {
            lead: 'Show geographic pay tiers explicitly:',
            body: 'If a remote US role pays different base ranges depending on cost-of-labor zone, clearly state each tier range (e.g., Zone A vs. Zone B) and explain which metropolitan areas fall inside each tier.',
          },
          {
            lead: 'Separate base pay from variable compensation:',
            body: 'Avoid blending estimated bonuses, unvested equity, or sales commissions into a single headline number labeled as salary. Disclose base pay clearly and provide a short summary of bonus, commission, equity, and core health/retirement benefits.',
          },
          {
            lead: 'Check internal pay equity before hitting publish:',
            body: 'Once external bands go live, current staff immediately compare their pay to new-hire ranges. Reviewing existing team compa-ratios ahead of posting prevents avoidable retention loss and surfaces potential Equal Pay issues before recruiting starts.',
          },
        ],
      },
      {
        id: 'posting-checklist',
        heading: 'Pre-Launch Recruiting & Offer-Letter Audit Checklist',
        directAnswer:
          'Use this seven-point gate before publishing any external or internal US requisition or releasing a written offer letter.',
        checklist: [
          'Confirm an approved job level and good-faith base salary or hourly range is locked in your ATS before requisition approval.',
          'Add a plain-language general description of benefits and other compensation (medical/dental/vision, 401(k) match, bonus/equity eligibility, PTO structure) for CO, WA, IL, NJ, and nationwide remote roles.',
          'Include an expected application window or closing deadline on roles open to Colorado applicants.',
          'Remove legacy "Salary commensurate with experience," "Competitive pay," and blanket state-exclusion disclaimers from career-site and agency templates.',
          'Verify syndicated postings on third-party boards display the exact same range and benefits summary as the primary ATS listing.',
          'Strip prior salary-history prompts from ATS application forms, recruiter phone-screen rubrics, and reference checks.',
          'Cross-check every final offer letter against the posted range and peer compa-ratios; log written business justification (e.g., approved level upgrade) before sending an out-of-band offer.',
        ],
      },
    ],
    scenarios: [
      {
        title: 'Illustrative Scenario 1: Nationwide Remote Role With an Overly Wide Band',
        baseline:
          'A 120-person US employer posts a remote People Partner requisition listing a single base salary range of "$90,000–$210,000" to stay flexible between mid-level and senior candidates.',
        outcome:
          'During an internal Total Rewards audit, HR concludes that a $120,000 spread covering multiple levels undermines good-faith expectations in states such as California, Colorado, New York, and Washington. The team splits the opening into two clearly leveled postings (People Partner II and Senior People Partner) with narrower market-backed bands, adds a clear benefits summary, and reviews current team compa-ratios before relaunching.',
      },
      {
        title: 'Illustrative Scenario 2: Agency Posting Omits Pay Range and Benefits Text',
        baseline:
          'A mid-size manufacturer engages a third-party staffing agency to source a remote Payroll Manager reporting into the Chicago, IL office. The recruiter publishes a LinkedIn post listing "Competitive salary plus great perks" with no dollar range.',
        outcome:
          'Because Illinois and other supervisor-reporting jurisdictions apply transparency obligations to third-party recruiters acting on the employer’s behalf, HR pauses the external ad, delivers the approved base range and benefits summary in writing, requires the agency to update the live post immediately, and adds mandatory pay-transparency clauses to future agency contracts.',
      },
    ],
    faqs: [
      {
        question: 'Does a remote US job posting trigger pay-transparency laws if the company has no office in CA, CO, or NY?',
        answer:
          'Often yes. If the employer meets the statutory headcount threshold and the remote role could be performed by a resident of a covered state—or reports into a manager or office there—the posting should follow the strictest applicable disclosure rules.',
      },
      {
        question: 'Can employers exclude Colorado or New York candidates just to avoid publishing salary ranges?',
        answer:
          'Regulators scrutinize blanket exclusion disclaimers closely, and jurisdictions such as Colorado restrict excluding state applicants solely to dodge pay-posting rules. Publishing accurate ranges nationwide is usually simpler, fairer, and safer.',
      },
      {
        question: 'Do we have to include bonus, commission, or equity numbers inside the base salary range?',
        answer:
          'Most statutes require disclosing the base salary or hourly wage range. Several states (including Colorado, Washington, Illinois, and New Jersey) also require a general description of bonuses, commissions, equity, and benefits without forcing exact variable payout guarantees.',
      },
      {
        question: 'What if a finalist negotiates above the posted maximum salary?',
        answer:
          'Pause before sending the offer. Confirm whether the candidate actually qualifies for a higher job level, obtain Total Rewards and Finance approval, document the objective business rationale, check internal peer pay equity, and update the posted band if recruiting remains open.',
      },
      {
        question: 'Do pay-transparency laws also ban asking candidates for prior salary history?',
        answer:
          'Many states and cities separately restrict or prohibit asking applicants about current or historical compensation. Remove salary-history fields from applications and recruiter scripts nationwide to reduce compliance errors.',
      },
      {
        question: 'Must internal promotion postings include the salary range?',
        answer:
          'In several jurisdictions—including Colorado, New York, Massachusetts, and New Jersey—covered promotional and transfer opportunities must disclose pay ranges internally as well as externally.',
      },
      {
        question: 'What happens if an existing employee discovers a new-hire posting pays above their current salary?',
        answer:
          'Audit internal compa-ratios before publishing ranges so leadership can prepare either targeted equity adjustments or clear, objective explanations tied to job scope, tenure, and performance. Consistent leveling bands protect morale and Equal Pay compliance.',
      },
    ],
    primarySources: [
      { label: 'California DIR – Pay Scale & SB 1162 FAQ', url: 'https://www.dir.ca.gov/dlse/california_equal_pay_act.htm' },
      { label: 'New York DOL – Pay Transparency Law', url: 'https://dol.ny.gov/pay-transparency' },
      { label: 'Colorado CDLE – Equal Pay for Equal Work Act', url: 'https://cdle.colorado.gov/equalpaytransparency' },
      { label: 'WA L&I – Equal Pay & Opportunities Act', url: 'https://www.lni.wa.gov/workers-rights/wages/equal-pay-opportunities-act/' },
      { label: 'Illinois DOL – Equal Pay Act Amendments (HB 3129)', url: 'https://labor.illinois.gov/laws-rules/conmed/equal-pay-act.html' },
      { label: 'Massachusetts AGO – Wage Transparency Act Guidance', url: 'https://www.mass.gov/info-details/pay-transparency-in-massachusetts' },
      { label: 'New Jersey DOL – Pay Transparency Law Guidance', url: 'https://www.nj.gov/labor/wageandhour/' },
      { label: 'EEOC – Equal Pay / Compensation Discrimination', url: 'https://www.eeoc.gov/equal-paycompensation-discrimination' },
    ],
    secondarySources: [
      { label: 'WorldatWork – Total Rewards Standards', url: 'https://worldatwork.org/' },
      { label: 'SHRM – Pay Transparency & Compensation Resources', url: 'https://www.shrm.org/' },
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
