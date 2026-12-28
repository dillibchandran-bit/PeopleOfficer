import { CountryPack, ToolFAQ } from '../types/hr';

export interface TemplateVariables {
  companyName: string;
  employeeName: string;
  roleTitle: string;
  department: string;
  annualSalary: string;
  startDate: string;
  managerName: string;
  hrContactName: string;
  workLocation: string;
}

export interface HRTemplateDef {
  id: string;
  title: string;
  shortTitle: string;
  category: 'Hiring & Onboarding' | 'Performance & Relations' | 'Offboarding';
  summary: string;
  legalNote: string;
  faqs: ToolFAQ[];
  officialSources: { label: string; url: string }[];
  lastVerified: string;
  readTime: string;
  buildDocument: (vars: TemplateVariables, pack: CountryPack) => string;
}

export const HR_TEMPLATES: HRTemplateDef[] = [
  {
    id: 'offer-letter',
    title: 'US At-Will Employment Offer Letter (State-Aligned)',
    shortTitle: 'Offer Letter',
    category: 'Hiring & Onboarding',
    summary:
      'Formal US job offer letter auto-populated with USD pay, FLSA classification placeholder, at-will language, state paid leave baseline, and Form I-9 contingencies.',
    legalNote:
      'Have US employment counsel review state-specific requirements (e.g., California wage theft notice, NY Labor Law §195.1 pay notice, restrictive covenant bans, or local sick leave ordinances).',
    faqs: [
      {
        question: 'Is a US offer letter legally binding like an employment contract?',
        answer:
          'An at-will offer letter confirms initial terms such as title, start date, and starting pay rate, while explicitly preserving either party’s right to end employment anytime lawfully. Avoid promising fixed annual durations or guaranteed bonuses so it does not imply a binding term contract.',
      },
      {
        question: 'Should base salary be stated annually or per pay period?',
        answer:
          'Best practice lists both: state the exact pay-period rate (e.g., $5,000 semi-monthly or $32/hour) alongside the annualized equivalent, paired directly with unambiguous at-will language.',
      },
      {
        question: 'What standalone wage notices are required in California and New York?',
        answer:
          'California requires the Labor Code §2810.5 Notice to Employee for non-exempt hires, and New York requires a written NY Labor Law §195.1 pay-rate notice at hire. Both should accompany—not replace—the offer letter.',
      },
      {
        question: 'When should Form I-9 and background checks be completed?',
        answer:
          'Only after conditional written offer acceptance. Under federal Form I-9 rules, Section 1 is due on or before Day 1 and document inspection within 3 business days of start date. State/city Ban-the-Box laws similarly delay criminal background checks until post-offer.',
      },
      {
        question: 'Can a remote US offer letter include a standard non-compete clause?',
        answer:
          'No. Non-competes are largely void in states such as California, Minnesota, North Dakota, and Oklahoma—and heavily restricted by income thresholds or advance-notice rules in Washington, Colorado, Massachusetts, and Illinois. Tailor covenants strictly by work state.',
      },
      {
        question: 'How should equity or stock options be referenced in an offer letter?',
        answer:
          'Describe any proposed option or RSU grant as “subject to Board/Compensation Committee approval and the terms of the Company’s Equity Incentive Plan.” Never promise fixed strike prices or guaranteed future valuations inside the letter.',
      },
      {
        question: 'Should bonus targets be described as guaranteed?',
        answer:
          'No. Frame performance bonuses as discretionary and governed by the Company’s written bonus plan, noting that eligibility typically requires active employment on the payout date unless state law provides otherwise.',
      },
      {
        question: 'Which state’s labor law applies to a fully remote employee?',
        answer:
          'In most payroll, wage-notice, paid-leave, and restrictive-covenant matters, the state where the employee physically performs their work governs—not the employer’s corporate headquarters.',
      },
      {
        question: 'How long should candidates be given to sign a US offer letter?',
        answer:
          'Most corporate employers use a respectful 3-to-5 business day expiry window (often extendable for relocation or competing offers), noting that restrictive covenants in states like MA/WA/CO carry separate 10-to-14 day advance notice rules.',
      },
      {
        question: 'Should signed offer letters be stored with payroll or personnel files?',
        answer:
          'Store the countersigned offer letter, CIIAA/NDA, and state wage notices inside the employee’s encrypted HRIS personnel file for at least 3–4 years post-termination—keeping Form I-9 and medical records in separate segregated folders.',
      },
    ],
    officialSources: [
      { label: 'U.S. DOL FLSA Classification Guide', url: 'https://www.dol.gov/agencies/whd/flsa' },
      { label: 'USCIS Form I-9 Handbook (M-274)', url: 'https://www.uscis.gov/i-9-central' },
      { label: 'CA Labor Code §2810.5 Notice Guide', url: 'https://www.dir.ca.gov/dlse/governor_signs_ab_469.html' },
    ],
    lastVerified: '2026-12-28',
    readTime: '12 min guide',
    buildDocument: (v, pack) => {
      const annualNum = Number(v.annualSalary.replace(/[^0-9.]/g, '')) || pack.defaultAnnualSalary;
      const formattedSalary = `${pack.currencySymbol}${annualNum.toLocaleString('en-US')}`;
      return `EMPLOYMENT OFFER LETTER — ${pack.name.toUpperCase()}

Date: ${new Date().toISOString().slice(0, 10)}
To: ${v.employeeName}
From: ${v.companyName} (${v.hrContactName}, People Operations)

Dear ${v.employeeName},

We are pleased to offer you the full-time position of ${v.roleTitle} in the ${v.department} department at ${v.companyName}, based in ${v.workLocation} (${pack.name}). You will report directly to ${v.managerName}.

1. Start Date, FLSA Status & Work Schedule
Your anticipated start date is ${v.startDate}. This position is classified as [Exempt / Non-Exempt] under the Fair Labor Standards Act (FLSA) and applicable ${pack.name} wage-and-hour laws. Standard working hours follow ${pack.workweekPattern} (${pack.standardWorkweekHours} hours per week).

2. Compensation & Payroll Taxes
Your gross annual base compensation will be ${formattedSalary} (${pack.currencyCode}), payable in accordance with our regular semi-monthly / bi-weekly US payroll schedule and subject to federal, state, and local tax withholdings (FICA, income tax, and applicable state programs; estimated employer burden load: +${pack.employerBurdenPct}%).

3. At-Will Employment Relationship
Your employment with ${v.companyName} is "at-will," meaning either you or the Company may terminate the employment relationship at any time, with or without cause or advance notice, for any lawful reason. This letter does not constitute a contract of employment for any specific duration.

4. Paid Leave, Benefits & Holidays
You will be eligible for company health benefits, 401(k) plan participation (per plan terms), ${pack.mandatoryPaidLeaveDays > 0 ? `at least ${pack.mandatoryPaidLeaveDays} paid sick/leave days mandated under ${pack.name} law (or higher company PTO policy)` : 'company PTO per the Employee Handbook'}, and approximately ${pack.publicHolidaysCount} recognized US holidays.

5. Severance & Separation Notice
As an at-will position, standard courtesy notice is ${pack.defaultNoticeDays} calendar days where practicable. Any applicable layoff notice or severance follows ${pack.severanceLabel}.

6. Contingencies & Form I-9 Verification
This offer is contingent upon timely completion of federal Form I-9 employment eligibility verification (and E-Verify where required), acknowledgment of the Employee Handbook, and execution of the Company's standard confidentiality and proprietary information agreement.

Please confirm your acceptance by signing and returning this letter by ${v.startDate}.

Sincerely,

${v.hrContactName}
People Operations, ${v.companyName}

Accepted & Agreed:
Signature: ___________________________   Date: _______________
Name: ${v.employeeName}`;
    },
  },
  {
    id: 'job-description',
    title: 'US Job Description & Pay Transparency Band',
    shortTitle: 'Job Description (JD)',
    category: 'Hiring & Onboarding',
    summary:
      'Skills-first job posting template built to satisfy state pay transparency statutes (CO, CA, NY, WA, IL, MA, NJ) with salary band and benefits disclosures.',
    legalNote:
      'Verify exact disclosure wording against state/city laws (e.g., Colorado EPEWA benefits & application window rule, Washington SB 5761, California SB 1162, NYC Local Law 32).',
    faqs: [
      {
        question: 'Do remote job postings require a salary range in the US?',
        answer:
          'Yes if the role can be performed by residents of states with pay-transparency laws—including California, Colorado, New York, Washington, Illinois, Massachusetts, and New Jersey. Standardizing on one transparent national template protects remote ads nationwide.',
      },
      {
        question: 'How wide can a legally compliant “good faith” pay range be?',
        answer:
          'Avoid catch-all spreads like $75,000–$180,000. Good-faith ranges reflect what the employer genuinely expects to pay for that single role level—typically converging around 25%–35% total width (±15% around midpoint).',
      },
      {
        question: 'Which states require a benefits summary on job postings?',
        answer:
          'Colorado (EPEWA) and Washington (SB 5761) explicitly mandate a general description of benefits (health insurance, retirement, PTO, bonus/commission) alongside the wage range, and Illinois/NJ require comparable benefits disclosures.',
      },
      {
        question: 'Does Colorado require an application deadline on job ads?',
        answer:
          'Yes. Covered Colorado job postings generally must include an anticipated application window / close date (with narrow exceptions for ongoing evergreen roles).',
      },
      {
        question: 'Should we write “Remote except Colorado/NY/CA” to avoid transparency laws?',
        answer:
          'No. Geographic carve-outs draw regulatory scrutiny, damage employer brand trust, and still leave employers vulnerable to internal equity backlash as transparency expands nationwide.',
      },
      {
        question: 'Why do job descriptions matter for ADA and FLSA compliance?',
        answer:
          'Documenting accurate essential job functions anchors lawful ADA accommodation reviews, workers’ comp return-to-work decisions, and DOL tests for exempt vs. non-exempt overtime status.',
      },
      {
        question: 'What are skills-first qualifications in a modern JD?',
        answer:
          'Skills-first postings focus on demonstrable capabilities and 90-day outcomes instead of arbitrary Bachelor’s degree gates or inflated years-of-experience lists—widening diverse qualified pipelines.',
      },
      {
        question: 'Must employers notify existing employees of open promotional roles?',
        answer:
          'Yes in several transparency jurisdictions (including Colorado, Illinois, and New Jersey). Sharing internal openings promptly also lifts internal mobility and lowers external Cost-per-Hire.',
      },
      {
        question: 'How should geo-tiered remote pay ranges be displayed?',
        answer:
          'List explicit bands per location tier (e.g., Tier 1 vs. Tier 3) or clearly explain that final offers calibrate within the published range based on work location tier, scope, and internal equity.',
      },
      {
        question: 'How long should published job descriptions and pay ranges be archived?',
        answer:
          'Archive exact posted text, salary range, publication dates, and requisition IDs inside your ATS for at least 3 to 4 years to satisfy state labor-agency compliance inquiries.',
      },
    ],
    officialSources: [
      { label: 'CA SB 1162 Pay Transparency FAQ', url: 'https://www.dir.ca.gov/dlse/california_equal_pay_act.htm' },
      { label: 'Colorado EPEWA Posting Rules', url: 'https://cdle.colorado.gov/equalpaytransparency' },
      { label: 'EEOC Employer Guidance', url: 'https://www.eeoc.gov/' },
    ],
    lastVerified: '2026-12-28',
    readTime: '12 min guide',
    buildDocument: (v, pack) => {
      const mid = Number(v.annualSalary.replace(/[^0-9.]/g, '')) || pack.defaultAnnualSalary;
      const minBand = Math.round(mid * 0.85);
      const maxBand = Math.round(mid * 1.15);
      return `ROLE SPECIFICATION: ${v.roleTitle.toUpperCase()}

Organization: ${v.companyName}
Department: ${v.department}
Hiring Manager: ${v.managerName}
Work Location & State: ${v.workLocation} (${pack.name})
FLSA Classification: Full-Time, [Exempt / Non-Exempt] (${pack.standardWorkweekHours} hrs/wk · ${pack.workweekPattern})

Pay Transparency & Benefits Disclosure
Base Salary Range: ${pack.currencySymbol}${minBand.toLocaleString('en-US')} – ${pack.currencySymbol}${maxBand.toLocaleString('en-US')} USD annually (good-faith estimate; exact offer calibrated to role scope, experience, and internal equity).
Benefits Summary: Medical, dental, and vision insurance, 401(k) retirement plan, paid time off, ${pack.mandatoryPaidLeaveDays > 0 ? `${pack.mandatoryPaidLeaveDays}+ paid sick/leave days under ${pack.name} law, ` : ''}and ${pack.publicHolidaysCount} paid company holidays.

Role Purpose
The ${v.roleTitle} will partner across ${v.department} to deliver measurable operational impact within the first 90 days while upholding ${v.companyName} quality, security, and cross-functional collaboration standards.

First 90-Day Outcomes
- Days 1–30: Complete onboarding, audit existing ${v.department} workflows, and align on quarterly KPIs with ${v.managerName}.
- Days 31–60: Take end-to-end ownership of core deliverables and document repeatable operating standards.
- Days 61–90: Deliver measurable efficiency or customer quality gains and establish steady-state reporting cadence.

Core Qualifications (Skills-First Criteria)
- Proven track record solving comparable challenges in ${v.department} or adjacent functions.
- Strong written communication, analytical rigor, and ability to collaborate across US time zones.
- Authorized to work in the United States without restricting legal compliance.

Equal Employment Opportunity (EEO) Statement
${v.companyName} is an Equal Opportunity Employer. All qualified applicants receive consideration for employment without regard to race, color, religion, sex, sexual orientation, gender identity, national origin, age, disability, protected veteran status, or any other characteristic protected under federal, state, or local law.`;
    },
  },
  {
    id: 'pip-warning',
    title: 'Structured Performance Warning & 30-Day Improvement Plan (PIP)',
    shortTitle: 'Warning / PIP Notice',
    category: 'Performance & Relations',
    summary:
      'Objective, non-inflammatory written warning and Performance Improvement Plan focusing on observable behaviors, measurable targets, and documented coaching check-ins.',
    legalNote:
      'Check protected-leave and retaliation risk (FMLA, ADA interactive process, Title VII, whistleblower protections) with US employment counsel before issuing a formal PIP.',
    faqs: [
      {
        question: 'How long should a standard US Performance Improvement Plan (PIP) last?',
        answer:
          'Most US employers run 30-day PIPs for operational/execution roles or 60-to-90-day plans for complex quota, strategic, or senior leadership roles—long enough for realistic, observable turnaround.',
      },
      {
        question: 'Should subjective phrases like “bad attitude” appear in a written warning?',
        answer:
          'Never. Replace subjective traits with concrete, dated, observable facts—such as missed project deadlines, error percentages, SLA shortfalls, or documented stakeholder rework.',
      },
      {
        question: 'What if an employee discloses a medical issue during a PIP meeting?',
        answer:
          'Pause formal progression immediately and evaluate potential FMLA/PFML leave or ADA/PWFA reasonable accommodation obligations through the interactive process before enforcing disciplinary targets.',
      },
      {
        question: 'Does signing a PIP mean the employee agrees with the criticism?',
        answer:
          'No. Signature blocks should explicitly state “acknowledges receipt only, does not waive rights or indicate agreement.” If the employee refuses to sign, note “Refused to sign; delivered in person on [Date]” with an HR witness.',
      },
      {
        question: 'Can a PIP waive at-will employment status?',
        answer:
          'Only if drafted poorly to imply guaranteed employment for the full 30 days. Always include clear language confirming nothing in the plan alters at-will employment status.',
      },
      {
        question: 'Should you issue a PIP for severe misconduct or harassment?',
        answer:
          'No. Serious policy breaches—such as violence, theft, fraud, or harassment—require immediate neutral investigation and potential suspension/termination, never a 30-day coaching plan.',
      },
      {
        question: 'What makes a PIP legally defensible in EEOC or unemployment review?',
        answer:
          'Prior verbal notice, objective peer-consistent standards, achievable numeric targets, documented weekly manager coaching check-ins, and clear Day-15/Day-30 written progress recaps.',
      },
      {
        question: 'Can new goals be added halfway through a 30-day PIP?',
        answer:
          'Avoid moving the goalposts mid-plan. Evaluate Day-30 outcomes strictly against the written Day-0 targets unless a major new independent issue warrants a separate review.',
      },
      {
        question: 'Should HR check retaliation risk before approving a PIP?',
        answer:
          'Always. Issuing a formal warning shortly after an employee raises an HR complaint, wage concern, safety report, or leave request raises sharp retaliation exposure requiring Employment Counsel review.',
      },
      {
        question: 'Where should completed PIP documents and weekly notes be stored?',
        answer:
          'Store formal signed warnings inside secure HR/ER case folders with strict access controls—never inside personal manager drives or shared team spreadsheets.',
      },
    ],
    officialSources: [
      { label: 'EEOC ADA Accommodation Guidance', url: 'https://www.eeoc.gov/laws/guidance/enforcement-guidance-reasonable-accommodation-and-undue-hardship-under-ada' },
      { label: 'U.S. DOL FMLA Advisor', url: 'https://www.dol.gov/agencies/whd/fmla' },
      { label: 'SHRM Employee Relations Standards', url: 'https://www.shrm.org/' },
    ],
    lastVerified: '2026-12-28',
    readTime: '12 min guide',
    buildDocument: (v, pack) => `CONFIDENTIAL — WRITTEN PERFORMANCE IMPROVEMENT NOTICE

Date: ${new Date().toISOString().slice(0, 10)}
Employee: ${v.employeeName}
Role & Department: ${v.roleTitle}, ${v.department}
Reporting Manager: ${v.managerName}
Jurisdiction: ${pack.name}

1. Purpose of Notice
This document records our formal performance discussion held on ${new Date().toISOString().slice(0, 10)} and establishes a structured 30-day Performance Improvement Plan (PIP) to support ${v.employeeName} in meeting core role expectations.

2. Observable Performance Gaps (Objective Facts Only)
- Deliverable Timeliness: [Specify missed milestone dates or SLA metrics observed between YYYY-MM-DD and YYYY-MM-DD].
- Output Quality / Accuracy: [Cite concrete error rates, rework examples, or stakeholder feedback without subjective labels].

3. Measurable 30-Day Targets & Support Resources
- Target 1: Achieve [>= 95% on-time delivery / specific numeric KPI] across assigned ${v.department} tasks.
- Target 2: Complete weekly written progress updates reviewed every Friday with ${v.managerName}.
- Employer Support: ${v.managerName} will conduct 30-minute weekly coaching check-ins and provide access to [training / pairing resource].

4. Review Schedule & At-Will Acknowledgment
Progress will be formally evaluated on Day 15 and Day 30. Sustained achievement of the above targets will close this plan successfully. Failure to meet measurable standards during or after the review window may result in further disciplinary action, up to and including termination of employment. Nothing in this plan alters the at-will employment relationship under ${pack.name} law.

Issued by: ${v.managerName} & ${v.hrContactName} (${v.companyName} People Operations)
Employee Acknowledgment (receipt only, does not waive rights): ________________________   Date: __________`,
  },
  {
    id: 'er-investigation-summary',
    title: 'Neutral ER Investigation & Grievance Summary (Bias-Free)',
    shortTitle: 'Neutral ER Summary',
    category: 'Performance & Relations',
    summary:
      'Structured Employee Relations investigation template separating undisputed facts from disputed allegations, aligned with EEOC/Title VII prompt-investigation standards.',
    legalNote:
      'Human decides — never rely on automated conclusions for disciplinary outcomes. Escalate EEOC, Title VII, FMLA, retaliation, or whistleblower claims to US Employment Counsel immediately.',
    faqs: [
      {
        question: 'Why must an ER investigation summary separate facts from allegations?',
        answer:
          'Treating unverified statements as proven facts destroys investigator credibility and becomes a damaging exhibit in litigation. Keep verified logs under Undisputed Facts and attributed claims under Account A / Account B.',
      },
      {
        question: 'What burden of proof applies in internal US workplace investigations?',
        answer:
          'HR investigations use the “preponderance of the evidence” standard (more likely than not, >50% weight of credible evidence)—not the criminal “beyond a reasonable doubt” standard.',
      },
      {
        question: 'Can HR promise a complainant “100% absolute secrecy”?',
        answer:
          'No. Promise strict “need-to-know” confidentiality. Conducting a fair investigation requires sharing relevant specifics with the respondent and witnesses so both sides can respond accurately.',
      },
      {
        question: 'How fast should an employer respond to a harassment or bias complaint?',
        answer:
          'Acknowledge receipt within 24–48 hours, assess interim safety measures immediately, issue preservation holds, and target completing routine inquiries within 10–21 calendar days.',
      },
      {
        question: 'When should outside employment counsel lead an ER investigation?',
        answer:
          'Escalate immediately when allegations involve C-suite executives, Board members, severe Title VII harassment/assault, systemic pay bias, SOX/whistleblower fraud, or threatened lawsuits to protect legal privilege.',
      },
      {
        question: 'Why separate the investigator from the final decision-maker?',
        answer:
          'In high-stakes cases, having one neutral party gather facts and an authorized executive/HR leader determine corrective action reduces confirmation bias and strengthens procedural fairness.',
      },
      {
        question: 'Are blanket “do not talk to anyone” orders legal under the NLRA?',
        answer:
          'No. Overbroad permanent silence bans can violate NLRA Section 7 concerted-activity rights. Narrow confidentiality instructions strictly to protecting the integrity of an active pending investigation.',
      },
      {
        question: 'Should AI tools be allowed to decide ER investigation findings?',
        answer:
          'Never. Templates help structure notes neutrally, but credibility evaluation, corroboration weighing, and disciplinary conclusions must always be made solely by authorized human HR/Legal leaders.',
      },
      {
        question: 'Should complainants or respondents receive the full investigation report?',
        answer:
          'Generally no. Most US employers keep witness transcripts and raw notes confidential, sharing instead a concise closure confirming the inquiry concluded, appropriate corrective steps were taken, and retaliation is prohibited.',
      },
      {
        question: 'Where should completed ER investigation files be stored?',
        answer:
          'Segregate investigation summaries, notes, and exhibits inside restricted ER/Legal case storage—never inside regular day-to-day HRIS personnel folders visible to future hiring managers.',
      },
    ],
    officialSources: [
      { label: 'EEOC Harassment Enforcement Guidance', url: 'https://www.eeoc.gov/harassment' },
      { label: 'NLRB Section 7 Protected Activity', url: 'https://www.nlrb.gov/about-nlrb/rights-we-protect/the-law/employees/concerted-activity' },
      { label: 'CA CRD Investigation Guidelines', url: 'https://calcivilrights.ca.gov/' },
    ],
    lastVerified: '2026-12-28',
    readTime: '13 min guide',
    buildDocument: (v, pack) => `PRIVILEGED & CONFIDENTIAL — NEUTRAL ER INVESTIGATION SUMMARY

Case Reference: ER-${new Date().toISOString().slice(0, 7).replace('-', '')}-001
Organization: ${v.companyName} (${pack.name})
Department Involved: ${v.department}
Assigned HR Investigator: ${v.hrContactName}
Date Prepared: ${new Date().toISOString().slice(0, 10)}

1. Scope & Allegation Summary (Neutral Framing)
On [Date], an internal concern was raised regarding [brief neutral description of policy clause or conduct question]. This document summarizes verified timeline facts and party accounts without reaching disciplinary conclusions.

2. Undisputed Timeline Facts & Documentary Records
- [YYYY-MM-DD]: Verified employment/onboarding record for ${v.employeeName} (${v.roleTitle}).
- [YYYY-MM-DD]: Timestamped written correspondence / access log / meeting record reviewed.

3. Account A (Complainant Statement Summary)
- Key assertions reported verbatim or paraphrased neutrally without evaluative adjectives.
- Identified witnesses or supporting documents referenced by Account A.

4. Account B (Respondent Statement Summary)
- Response and contextual explanation provided by the respondent during interview on [Date].
- Identified witnesses or counter-records referenced by Account B.

5. Information Gaps & Unverified Claims
- [List any uninterviewed witnesses, missing chat/email exports, or conflicting timestamps requiring follow-up].

6. Federal & ${pack.name} Escalation Check
- Applicable Policy: [Code of Conduct / Anti-Harassment / Non-Retaliation Policy Section X].
- Protected-Class / Statutory Review: [Yes / No — escalate to US Counsel if Title VII, ADA, ADEA, FMLA, NLRA concerted activity, or state civil rights protections apply].

HUMAN DECISION RECORD (Completed solely by Authorized HR / Legal Decision-Maker)
Finding: [Substantiated / Partially Substantiated / Unsubstantiated]
Rationale & Next Action: __________________________________________________
Approved By: ___________________________   Date: _______________`,
  },
  {
    id: 'experience-relieving',
    title: 'US Employment Verification & Offboarding Letter',
    shortTitle: 'Verification Letter',
    category: 'Offboarding',
    summary:
      'Clean US employment verification and separation confirmation listing verified dates, title, final paycheck timing reminder, and COBRA/benefits notice placeholder.',
    legalNote:
      'Most US employers restrict verification letters to dates of employment and job title to reduce defamation risk. Confirm state final-paycheck deadlines (e.g., CA/CO/MA same-day, TX 6-day involuntary).',
    faqs: [
      {
        question: 'What should a standard US employment verification letter include?',
        answer:
          'Stick strictly to neutral verifiable facts: company name, employee name, start date, last active working day, official job title, and department—plus high-level reminders for final pay, COBRA, and 401(k) contacts.',
      },
      {
        question: 'Why do most US companies enforce a “neutral reference” dates-only policy?',
        answer:
          'Sharing subjective performance opinions, termination causes, or “ineligible for rehire” remarks creates defamation, privacy, and disparate-treatment risk if applied inconsistently across former staff.',
      },
      {
        question: 'Can we verify a former employee’s salary to a mortgage lender?',
        answer:
          'Yes—only after obtaining signed written employee authorization consenting to the wage disclosure. Avoid sharing salary history informally with prospective employers in states with salary-history bans.',
      },
      {
        question: 'Does an employment verification letter replace state unemployment notices?',
        answer:
          'No. Several US states mandate separate official separation pamphlets—such as CA EDD Change-in-Relationship notices, NY Form IA-12.3 (within 5 working days), NJ Form BC-10, and MA UI instructions.',
      },
      {
        question: 'Can an employer withhold a verification letter until a laptop is returned?',
        answer:
          'No. Just like final earned wages, avoid tying routine employment-date verification or statutory separation notices to hardware clearance.',
      },
      {
        question: 'How long does an employer have to send COBRA continuation notices?',
        answer:
          'Covered employers (20+ FTEs) generally have up to 30 days after the qualifying event to notify the plan administrator/TPA, which then has 14 days to dispatch the formal COBRA election packet (44 days total max).',
      },
      {
        question: 'Should individual managers write recommendation letters on company letterhead?',
        answer:
          'Best practice prohibits managers from writing informal opinion references on corporate letterhead. Route all official verifications through HR and let personal references remain clearly personal.',
      },
      {
        question: 'Which termination date goes on the verification letter during severance?',
        answer:
          'Use the employee’s actual final day of active employment (matching HRIS, payroll termination, and COBRA qualifying event)—not the end date of any post-exit severance calculation.',
      },
      {
        question: 'When must former employees receive their final IRS Form W-2?',
        answer:
          'Employers must furnish Form W-2 by January 31 following the calendar year of separation, using the departing employee’s archived forwarding mailing address or digital alumni portal.',
      },
      {
        question: 'Are US employers legally required to provide an “experience certificate”?',
        answer:
          'Federal law does not mandate a general experience letter, though a handful of states maintain narrow service-letter rules upon written request. Issuing a concise neutral letter proactively is fast and builds goodwill.',
      },
    ],
    officialSources: [
      { label: 'U.S. DOL COBRA Continuation Guide', url: 'https://www.dol.gov/agencies/ebsa/laws-and-regulations/laws/cobra' },
      { label: 'U.S. DOL Final Paycheck Rules', url: 'https://www.dol.gov/general/topic/wages/lastpaycheck' },
      { label: 'IRS Form W-2 Employer Guidelines', url: 'https://www.irs.gov/forms-pubs/about-form-w-2' },
    ],
    lastVerified: '2026-12-28',
    readTime: '12 min guide',
    buildDocument: (v, pack) => `EMPLOYMENT VERIFICATION & SEPARATION CONFIRMATION

Date: ${new Date().toISOString().slice(0, 10)}
Organization: ${v.companyName} (${v.workLocation}, ${pack.name})

To Whom It May Concern:

This letter confirms that ${v.employeeName} was employed full-time with ${v.companyName} from ${v.startDate} through ${new Date().toISOString().slice(0, 10)}.

At the time of separation, ${v.employeeName} held the position of ${v.roleTitle} in the ${v.department} department.

Final Compensation & Benefits Summary:
- Final Paycheck & Accrued PTO: Issued in compliance with ${pack.name} final wage payment timing rules and applicable company policy.
- Health Coverage (COBRA / State Continuation): Separate election notices will be mailed within statutory deadlines if enrolled in group health plans.
- 401(k) & Equity: Plan administrator contact instructions have been provided in the offboarding packet.
- Severance / WARN Notice (if applicable): Administered under ${pack.severanceLabel}.

For verification inquiries, please contact People Operations at ${v.companyName}.

Sincerely,

${v.hrContactName}
People Operations, ${v.companyName}`,
  },
];
