import { CountryPack } from '../types/hr';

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
