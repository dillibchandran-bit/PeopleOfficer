import { ToolSeoGuideData } from '../types';

export const TEMPLATE_SEO_GUIDES: Record<string, ToolSeoGuideData> = {
  'offer-letter': {
    toolId: 'offer-letter',
    overviewSummary:
      'A US At-Will Employment Offer Letter formally documents a candidate’s job title, FLSA exempt or non-exempt classification, USD compensation, pay frequency, work schedule, benefits eligibility, Form I-9 contingencies, and at-will employment status before Day 1. Unlike fixed-term employment contracts, a well-drafted US offer letter avoids inadvertent job-security promises while satisfying state wage-notice mandates such as California Labor Code §2810.5 and New York Labor Law §195.1. Using a state-aligned template cuts onboarding rework, accelerates offer acceptance, and reduces wage-dispute exposure.',
    executiveTakeaways: [
      {
        lead: 'Keep it an offer letter, not a fixed-term contract:',
        body: 'State explicit at-will language clearly and avoid quoting guaranteed annual salaries without noting the regular pay period rate (bi-weekly/semi-monthly) to prevent implied 1-year contract claims.',
      },
      {
        lead: 'Separate statutory pay notices where required:',
        body: 'California (non-exempt §2810.5 Wage Theft Notice), New York (LL §195.1), and Massachusetts require standalone itemized wage-notice attachments alongside the offer letter.',
      },
      {
        lead: 'Verify FLSA status before extending the offer:',
        body: 'Label every role Exempt or Non-Exempt based on federal/state duties tests and salary thresholds—never copy titles blindly from prior postings.',
      },
      {
        lead: 'Never tie Form I-9 before acceptance:',
        body: 'State clearly that work authorization verification (Form I-9 Section 1/2 and E-Verify where used) occurs after offer acceptance and within 3 business days of start date.',
      },
      {
        lead: 'Spell out variable comp terms separately:',
        body: 'Reference formal commission plans, bonus eligibility (“discretionary, subject to plan terms”), and board-approved equity grant letters rather than promising unapproved option counts.',
      },
    ],
    definitionHeading: 'Technical Definition, Scope & Essential Clause Architecture',
    definitionParagraphs: [
      'In US employment law, an offer letter is a concise pre-employment summary communicating core commercial terms—position, reporting line, FLSA classification, base pay, pay schedule, benefits snapshot, and pre-hire contingencies—while preserving default at-will employment in 49 US states (excluding Montana’s post-probation good-cause statute).',
      'Senior executive roles typically replace lightweight offer letters with attorney-drafted employment agreements covering severance triggers, change-of-control acceleration, and fiduciary clauses. For W-2 professional, hourly, and salaried roles, a standardized state-aligned offer letter balances speed, clarity, and legal protection.',
    ],
    definitionTable: {
      headers: ['Offer Letter Clause', 'Core Purpose', 'US Compliance Sensitivity'],
      rows: [
        ['FLSA Status & Workweek', 'Declares Exempt/Non-Exempt + hours/wk', 'High (DOL & CA/NY/WA salary floors)'],
        ['Base Pay & Pay Frequency', 'States USD rate per pay period + annual equiv.', 'High (avoids implied annual guarantee)'],
        ['At-Will Disclaimer', 'Preserves mutual right to end anytime lawfully', 'High (check MT / union CBA exceptions)'],
        ['Benefits & Paid Leave', 'Summarizes health, 401(k), PTO & state sick days', 'Moderate–High (local ordinances apply)'],
        ['Contingencies & Form I-9', 'I-9/E-Verify, NDA/PII, background check', 'High (ban-the-box timing laws apply)'],
      ],
    },
    driversHeading: 'Strategic Value & US Hiring Conversion Drivers',
    driversIntro:
      'Clear, error-free offer letters close finalists faster while shielding HR and Finance from avoidable Day-1 payroll and statutory notice disputes.',
    driversPoints: [
      {
        lead: 'Higher Offer Acceptance Rate (OAR):',
        body: 'Candidates who receive clean written offers within 24 hours of verbal confirmation—itemizing base, bonus target, benefits, and start date—convert 8%–12% better than slow PDF iterations.',
      },
      {
        lead: 'Eliminates “Bonus Promise” Litigation:',
        body: 'Qualifying target bonuses as governed by written company plan documents prevents employees who depart mid-year from claiming guaranteed prorated payouts.',
      },
      {
        lead: 'Prevents State Wage-Notice Penalties:',
        body: 'New York LL §195.1 carries statutory damages up to $5,000 per employee for missing wage notices, while California requires exact itemized employer info for non-exempt hires.',
      },
      {
        lead: 'Stops Unlawful Restrictive-Covenant Copy-Paste:',
        body: 'Using outdated non-compete clauses in California, Minnesota, North Dakota, or Oklahoma risks voiding terms and triggering statutory fines.',
      },
    ],
    hubsHeading: 'Key US State Offer-Letter Variations & Delivery Platforms',
    hubsIntro:
      'Always apply requirements for the physical state where the employee will actually perform work—not simply your corporate headquarters.',
    hubsTable: {
      headers: ['US State', 'Mandatory Supplemental Notice / Rule', 'Restrictive Covenant Note'],
      rows: [
        ['California', 'CA Labor Code §2810.5 Wage Theft Notice (non-exempt)', 'Non-competes generally void + required employee notice'],
        ['New York', 'NY LL §195.1 written pay-rate notice at hire', 'Strict pay-frequency & NYC transparency rules'],
        ['Texas / Florida', 'Standard at-will; written commission plan clarity', 'Narrow enforceable non-competes (counsel review)'],
        ['Colorado / Washington', 'Higher exempt floors; CO non-compete income thresholds', 'Mandatory advance written covenant disclosure (WA/CO)'],
        ['Illinois / Massachusetts', 'IL paid leave notice; MA non-compete garden-leave rules', '14-day advance review required for MA non-competes'],
      ],
    },
    platformsNote:
      'Modern US employers route offer approvals, e-signatures, and state addenda through Greenhouse, Ashby, Lever, Rippling, Gusto, Workday Recruiting, BambooHR, DocuSign, or Ironclad—archiving signed PDFs automatically inside the employee’s HRIS personnel file.',
    cyclesHeading: 'Offer-to-Start Execution Timeline & Expiry Windows',
    cyclesIntro:
      'Structured offer turnaround protects candidate momentum while ensuring pre-hire legal notices never slip past Day 1.',
    cyclesCards: [
      {
        heading: 'Pre-Offer to Signature Clock',
        items: [
          { lead: 'T−24 Hours (Approval):', body: 'Verify band midpoint, peer compression check, FLSA status, and state addendum kit.' },
          { lead: 'Day 0 (Verbal → Written):', body: 'Deliver formal written letter + summary benefits PDF within 24 hours of verbal yes.' },
          { lead: 'Expiry Window (3–5 Bus. Days):', body: 'Use respectful expiry dates (extendable for complex moves) without artificial pressure.' },
          { lead: 'Special Covenant Notice:', body: 'Note MA/WA/CO restrictive covenants often require 10–14 business days advance notice before Day 1.' },
        ],
      },
      {
        heading: 'Post-Acceptance to Day 1',
        items: [
          { lead: 'Ban-the-Box Check:', body: 'Initiate criminal background checks ONLY after conditional written offer acceptance (state/city laws).' },
          { lead: 'Payroll Tax Onboarding:', body: 'Collect federal W-4, state withholding forms, and direct-deposit authorization.' },
          { lead: 'Form I-9 (Days 1–3):', body: 'Complete Section 1 on/before Day 1 and verify physical/authorized docs within 3 business days.' },
          { lead: 'State Notices Archive:', body: 'Store signed §2810.5/§195.1 wage notices and handbook acknowledgments for 3–4+ years.' },
        ],
      },
    ],
    stakeholdersHeading: 'HR, Hiring Manager & Legal Review for Offer Letters',
    stakeholdersTable: {
      headers: ['Stakeholder Role', 'Primary Decision Question', 'Critical Clause / Check'],
      rows: [
        ['Recruiter / TA Lead', 'Is the letter fast, clear, and easy to sign?', 'Role title, USD comp, start date, expiry'],
        ['People Ops / HRBP', 'Are state notices and FLSA rules accurate?', 'Exempt status, workweek, state sick leave'],
        ['Employment Counsel', 'Does wording avoid implied contracts or void bans?', 'At-will, IP/NDA, restrictive covenants'],
        ['Payroll / Finance', 'Does compensation match approved budget & tax?', 'Pay frequency, bonus plan qualifier, burden'],
      ],
    },
    implementationHeading: 'Step-by-Step Offer Letter Implementation Blueprint',
    prerequisites: [
      { lead: 'State Worksite Confirmation:', body: 'Confirm the employee’s exact physical work city/state before generating template clauses.' },
      { lead: 'Approved Band & FLSA Tag:', body: 'Verify salary sits inside approved pay band and matches documented FLSA Exempt/Non-Exempt determination.' },
      { lead: 'Separate Equity / Commission Docs:', body: 'Never embed full stock option agreements or unapproved commission draws inside casual email text.' },
      { lead: 'Updated Handbook & PII Agreement:', body: 'Link current Confidentiality/IP Assignment (CIIAA) and Employee Handbook acknowledgments as attachments.' },
    ],
    executionSteps: [
      'Select the employee’s physical US work state in the builder above and enter verified company, role, manager, and USD base salary inputs.',
      'Confirm FLSA classification explicitly ([Exempt / Non-Exempt]) and delete the unused bracket placeholder before issuing.',
      'Add any state-required standalone wage notice (§2810.5 CA, §195.1 NY), benefits PDF, and CIIAA confidentiality agreement.',
      'Have HR Ops double-check base pay, bonus/equity qualifiers, pay frequency, and contingency wording (never run background checks pre-offer in ban-the-box states).',
      'Send via tracked e-signature and archive the countersigned PDF in the employee’s HRIS folder prior to Day 1 payroll setup.',
    ],
    codeFilename: 'state_offer_addendum_check.txt',
    codeSnippet: `US OFFER LETTER PRE-SEND VERIFICATION CHECKLIST
[ ] Work State Verified: [TX / CA / NY / WA / MA / IL / CO / NJ / FL / Other]
[ ] FLSA Status Confirmed: Exempt (salary + duties pass) OR Non-Exempt (OT eligible)
[ ] Base Rate Format: $X,XXX per [bi-weekly/semi-monthly/hourly] ($XX,XXX/yr equiv.)
[ ] At-Will Statement: Included and unambiguous (no "guaranteed first year" wording)
[ ] Variable Comp Qualifier: "Per written plan terms; subject to Board approval (equity)"
[ ] Contingencies Order: Background check + Form I-9 strictly POST conditional offer
[ ] State Wage Notice Attached: CA §2810.5 / NY §195.1 / IL Paid Leave / Local Sick
[ ] Covenants Screened: Remove void non-competes (CA, MN, ND, OK); verify WA/CO/MA notice`,
    qualityChecksTable: {
      headers: ['Audit Check', 'Acceptance Rule', 'Failure Remedy'],
      rows: [
        ['Bracket Placeholders', '0 unedited [Exempt / Non-Exempt] tags left', 'Select single verified FLSA classification'],
        ['Implied Contract Risk', 'No “annual guaranteed salary” promise', 'Pair annual equiv. w/ pay-period rate + at-will'],
        ['Board Equity Approval', '0 promised option grants before Board consent', 'State “subject to Board/Committee approval”'],
        ['Pre-Hire Check Timing', 'Background screen runs post-conditional offer', 'Comply with state/city Ban-the-Box rules'],
      ],
    },
    benefitsHeading: 'Primary Benefits, Speed & Legal Defensibility',
    benefitsPoints: [
      { lead: 'Higher Candidate Trust & Acceptance:', body: 'Transparent, professional US offer letters convert finalists faster and eliminate last-minute term confusion.' },
      { lead: 'Clean Multi-State Compliance:', body: 'Pre-seeding state sick leave, workweek, and burden baselines cuts manual HR copy-paste mistakes.' },
      { lead: 'Protects IP & Confidentiality:', body: 'Pairing every offer with a signed CIIAA ensures clean “work made for hire” and trade-secret protection.' },
      { lead: 'Audit-Ready HRIS Files:', body: 'Standardized templates satisfy M&A legal diligence, SOC 2 onboarding audits, and DOL inspections.' },
    ],
    risksHeading: 'Friction Points, Drafting Traps & Litigation Risks',
    risksPoints: [
      { lead: 'Verbal Promises Contradicting the Letter:', body: 'Recruiters texting “don’t worry, you’ll definitely get a 15% bonus” can undermine clean integration clauses in the signed letter.' },
      { lead: 'Out-of-State Non-Compete Blunders:', body: 'Leaving boilerplate non-competes inside California or remote-US offer templates risks statutory penalties and unenforceable agreements.' },
      { lead: 'Misstating Start-Date Equity Vesting:', body: 'Promising vesting from the offer-sign date instead of actual Day-1 start date creates expensive cap-table disputes.' },
      { lead: 'Forgetting “Entire Agreement” Language:', body: 'Without an integration clause, earlier recruiter emails or interview slide decks can be argued as binding contract terms.' },
    ],
    comparisonHeading: 'At-Will Offer Letter vs. Executive Employment Agreement vs. 1099 SOW',
    comparisonIntro:
      'Pick the right legal instrument for the engagement type so you never over-promise tenure or misclassify an independent contractor.',
    comparisonTable: {
      headers: ['Document Type', 'Default Tenure', 'Severance / Notice', 'Best Fit'],
      rows: [
        ['US At-Will Offer Letter', 'Indefinite at-will', 'Policy / WARN only', '95% of W-2 hourly & salaried hires'],
        ['Executive Employment Agreement', 'Fixed or at-will w/ protections', 'Contractual (6–12 mos + equity)', 'C-suite, VPs, key founders'],
        ['1099 Independent Contractor SOW', 'Project / milestone-based', 'Per SOW termination clause', 'Lawful multi-client specialists'],
        ['Internal Transfer / Promo Letter', 'Ongoing W-2 at-will', 'Unchanged underlying status', 'Promotions & geo-band updates'],
      ],
    },
    expertsHeading: 'Expert Perspectives & Common Drafting Debates',
    expertsDebates: [
      {
        heading: 'Debate 1: Quoting Annual Base vs. Pay-Period Rate',
        body: 'In US employment law, quoting only “$120,000 per year” has occasionally been argued as creating an implied one-year employment guarantee in ambiguous letters. Employment counsel recommends pairing the annualized figure with its pay-period equivalent (e.g., “$5,000 semi-monthly, equivalent to $120,000 annually”) right beside explicit at-will wording.',
      },
      {
        heading: 'Debate 2: Embedding Full Equity Details vs. Separate Grant Notice',
        body: 'Modern startup counsel keeps offer letters concise—referencing the proposed share count “subject to Board approval and the Company’s Equity Incentive Plan”—rather than quoting strike prices or tax guarantees inside the letter, protecting 409A compliance.',
      },
    ],
    scenarioHeading: 'Real-World Scenario: Hiring a Senior Partner in California vs. Texas',
    scenarioContext:
      'A US company extends an offer to a $125,000/yr Senior People Operations Partner starting next month. Compare the required statutory package for San Francisco, CA versus Austin, TX.',
    scenarioMetrics: [
      { label: 'Gross Annual Base', value: '$125k', sublabel: '$5,208 semi-monthly equiv.', tone: 'default' },
      { label: 'CA Mandatory Addenda', value: '3 Docs', sublabel: 'Offer + CIIAA (+ §2810.5 if NE)', tone: 'amber' },
      { label: 'TX Mandatory Addenda', value: '2 Docs', sublabel: 'Offer + CIIAA (no state notice)', tone: 'teal' },
      { label: 'Non-Compete Allowed?', value: 'CA: No', sublabel: 'Strip void CA boilerplate', tone: 'blue' },
    ],
    scenarioFinding:
      'Using a single state-agnostic template across both hires risks handing a California employee a void non-compete clause and omitting statutory paid-sick-leave disclosures—whereas swapping jurisdiction inside the builder tailors clauses cleanly in seconds.',
    emergingHeading: 'E-Signature Workflows & State Pay-Notice Addenda',
    emergingPoints: [
      { lead: 'Pay-Transparency Offer Alignment:', body: 'Offers deviating outside publicly posted salary ranges now draw scrutiny under state transparency audits unless documented with concrete scope differences.' },
      { lead: 'Remote Work-State Clauses:', body: 'Employers increasingly require written advance approval before employees relocate to a different US state (preventing unexpected payroll nexus and SUTA filings).' },
      { lead: 'AI-Assisted Redline Hygiene:', body: 'Legal-ops workflows auto-flag banned non-compete phrasing and stale salary thresholds before sending offers.' },
    ],
    futureHeading: 'Outlook for Written Offer-Letter Requirements',
    futureIntro:
      'Offer-letter workflows are shifting from static Word attachments toward structured, API-driven pre-onboarding packets synchronized with payroll and state compliance.',
    futurePoints: [
      { lead: 'Dynamic State-Clause Assembly:', body: 'ATS platforms will automatically inject live local sick-leave, pay-notice, and minimum-salary disclosures based on candidate ZIP code.' },
      { lead: 'Interactive Total-Rewards Offers:', body: 'Interactive web offer pages pair legally binding letters with transparent benefit value, equity scenario sliders, and 401(k) match calculators.' },
      { lead: 'Continuous Relocation Governance:', body: 'Standard offer packets will increasingly spell out geo-tier pay recalibration policies when employees request permanent state moves.' },
    ],
    nextStepsSummary:
      'Draft a crisp, state-aligned US at-will offer letter above, strip unused placeholders, and route through final legal/HR checks before sending.',
    nextStepsList: [
      'Select the candidate’s actual US work state and fill in verified USD salary, start date, role, and manager details above.',
      'Replace the [Exempt / Non-Exempt] placeholder with your verified FLSA classification and double-check pay frequency.',
      'Download as Word (.doc) or copy cleanly into your e-signature platform, attaching CIIAA, handbook, and state pay notices.',
      'Have US employment counsel review restrictive covenants, equity language, or executive severance clauses before signature.',
    ],
    tocLabels: {
      comparison: '09. Offer vs. Contract vs. SOW',
      scenario: '11. CA vs. TX Offer Scenario',
    },
  },

  'job-description': {
    toolId: 'job-description',
    overviewSummary:
      'A US Job Description & Pay Transparency Band template produces skills-first, ADA-ready role postings complete with good-faith USD salary ranges, benefits summaries, 90-day outcomes, and EEO disclosures built to satisfy state pay-transparency laws (California SB 1162, New York State & NYC, Colorado EPEWA, Washington SB 5761, Illinois, Massachusetts, and New Jersey). Structured, transparent job descriptions lift qualified applicant conversion, cut late-stage offer declines, and protect employers against state posting-compliance fines.',
    executiveTakeaways: [
      {
        lead: 'Remote ads trigger multi-state transparency:',
        body: 'If a job can legally be performed remotely by residents of CO, CA, NY, WA, IL, MA, or NJ, post a compliant good-faith USD pay range and benefits summary on EVERY listing.',
      },
      {
        lead: 'Keep advertised ranges “good faith” and focused:',
        body: 'Overly wide spreads (e.g., $70k–$180k) violate state reasonableness standards and frustrate candidates—converge around a 25%–35% total range anchored to real internal bands.',
      },
      {
        lead: 'Include benefits & application deadlines where required:',
        body: 'Colorado and Washington specifically mandate general benefits summaries (medical, 401k, PTO, bonus eligibility), and Colorado additionally requires posting application deadline windows.',
      },
      {
        lead: 'Write skills-first, outcomes-based criteria:',
        body: 'Remove arbitrary degree requirements and inflated “wish lists” that depress diverse applicant pools and violate skills-based hiring standards.',
      },
      {
        lead: 'Define essential functions clearly for ADA:',
        body: 'Accurate essential job duties anchor lawful ADA interactive accommodations, workers’ comp return-to-work evaluations, and objective FLSA exemption audits.',
      },
    ],
    definitionHeading: 'Technical Definition, Scope & Transparency Components',
    definitionParagraphs: [
      'A modern US job description serves two dual functions: a recruiting magnet communicating role purpose, 90-day impact, and total rewards transparently—and a foundational legal record anchoring FLSA exempt classification, ADA essential functions, Equal Pay Act comparisons, and state pay-transparency compliance.',
      'Unlike legacy task-dump listings filled with subjective buzzwords, a skills-first pay-transparent JD pairs measurable outcomes (Days 30/60/90) with a verified internal salary band (typically ±15% around midpoint) and neutral EEO/accommodation wording.',
    ],
    definitionTable: {
      headers: ['JD Section', 'Primary Recruiting Goal', 'Legal / Compliance Function'],
      rows: [
        ['Good-Faith Pay Range (USD)', 'Self-select aligned finalists upfront', 'CA/NY/CO/WA/IL/MA/NJ posting compliance'],
        ['Benefits & Variable Summary', 'Showcase total rewards beyond base', 'Mandatory in CO EPEWA & WA SB 5761'],
        ['90-Day Outcomes', 'Clarify success standards immediately', 'Objective performance & ramp anchor'],
        ['Essential Functions & FLSA', 'Set realistic daily expectations', 'ADA accommodations & FLSA duties proof'],
        ['Skills-First Qualifications', 'Expand qualified diverse pipeline', 'Reduces adverse-impact credential bias'],
      ],
    },
    driversHeading: 'Strategic Value & US Market Transparency Drivers',
    driversIntro:
      'Over a quarter of the US workforce now sits under statutory job-posting pay-transparency laws—turning transparent JDs into both a compliance mandate and a competitive recruiting edge.',
    driversPoints: [
      {
        lead: 'Dramatically Higher Offer Acceptance:',
        body: 'Eliminating compensation surprises during final rounds prevents wasted interview loops and lifts Offer Acceptance Rates toward 85%–92%.',
      },
      {
        lead: 'Avoids Civil Penalties & Public Complaints:',
        body: 'State labor departments issue fines up to $500–$10,000 per non-compliant job posting (plus public enforcement trackers in Colorado, Washington, and NYC).',
      },
      {
        lead: 'Protects External Syndication Reach:',
        body: 'LinkedIn, Indeed, and major aggregators actively surface pay-disclosed listings higher in candidate search results and flag missing mandatory ranges.',
      },
      {
        lead: 'Strengthens FLSA & ADA Defensibility:',
        body: 'Documenting true independent-judgment duties and physical/remote expectations shields companies during DOL classification audits and accommodation disputes.',
      },
    ],
    hubsHeading: 'Key US Pay-Transparency States & Job Syndication Platforms',
    hubsIntro:
      'Keep one “national high-bar” JD format satisfying the strictest overlapping rules whenever hiring remotely across multiple US states.',
    hubsTable: {
      headers: ['US Jurisdiction', 'Employer Size Trigger', 'Required Posting Disclosures'],
      rows: [
        ['Colorado (EPEWA)', '1+ employee (any CO link)', 'Good-faith pay, benefits, bonus/commission, deadline'],
        ['California (SB 1162)', '15+ employees (remote incl.)', 'Reasonable base salary/hourly range on all ads'],
        ['New York State & NYC', '4+ employees', 'Good-faith base range (plus job description in NYS)'],
        ['Washington (SB 5761)', '15+ employees', 'Wage scale/range + general benefits description'],
        ['Illinois / Massachusetts / NJ', 'Covered thresholds (15–100+)', 'Pay range + benefits (IL/NJ) & internal promo notice'],
      ],
    },
    platformsNote:
      'Compliant JDs publish outward from Greenhouse, Ashby, Lever, Workday Recruiting, SmartRecruiters, and iCIMS directly into LinkedIn, Indeed, Google for Jobs, and specialized job boards (including PeopleOfficer’s US HR Job Portal).',
    cyclesHeading: 'Posting Lifecycle, Refresh Timing & Compliance Review',
    cyclesIntro:
      'Review job descriptions every time a requisition reopens—stale JDs silently drift away from updated bands and real duties.',
    cyclesCards: [
      {
        heading: 'Pre-Publish Intake Protocol',
        items: [
          { lead: 'Intake Calibration (Day 0):', body: 'Align hiring manager, HRBP, and recruiter on 3 must-have skills, 90-day outcomes, and FLSA tier.' },
          { lead: 'Band Check (Before Post):', body: 'Verify public Min–Max matches active Total Rewards geo-tier band and current internal peers.' },
          { lead: 'Bias-Language Scrub:', body: 'Replace gendered/ageist jargon (“rockstar,” “ninja,” “digital native”) with neutral action verbs.' },
          { lead: 'EOE + Accommodation Line:', body: 'Include clear instructions for requesting ADA interview accommodations.' },
        ],
      },
      {
        heading: 'Live Posting & Record Retention',
        items: [
          { lead: 'Internal Posting Parity:', body: 'Notify current employees of promotional openings (mandatory in CO, IL, and CA/NJ notices).' },
          { lead: 'Mid-Search Range Edits:', body: 'Never advertise $100k–$120k then offer $135k off-band without re-validating good-faith equity.' },
          { lead: 'Archive Posted PDFs (3–4 Yrs):', body: 'Store exact posted range + description copy tied to req ID for state compliance audits.' },
          { lead: 'Annual Essential-Duty Refresh:', body: 'Update incumbent JDs annually before merit/FLSA reviews.' },
        ],
      },
    ],
    stakeholdersHeading: 'Who Drafts, Reviews & Approves Compliant Job Descriptions',
    stakeholdersTable: {
      headers: ['Stakeholder Role', 'Primary Decision Question', 'Critical Output Needed'],
      rows: [
        ['Hiring Manager', 'Will this attract people who can succeed in 90 days?', 'Clear outcomes + core skills shortlist'],
        ['Recruiter / TA Partner', 'Can I syndicate across all US states legally?', 'Compliant pay range, benefits & EEO block'],
        ['Total Rewards / Comp', 'Does the public band align with current incumbents?', 'Good-faith ±15% range + geo-tier note'],
        ['Legal / Compliance', 'Does the posting satisfy CO/CA/NY/WA rules?', 'Benefits, deadline & non-biased wording'],
      ],
    },
    implementationHeading: 'Step-by-Step Pay-Transparent JD Blueprint',
    prerequisites: [
      { lead: 'Verified Band Midpoint:', body: 'Confirm the active US grade midpoint and geo-tier (e.g., ±15% produces a crisp 35% range spread).' },
      { lead: 'Benefits Fact Sheet:', body: 'Keep one approved 2-line summary covering medical/dental/vision, 401(k) match, PTO, paid leave, and holidays.' },
      { lead: 'Actual Duties Audit:', body: 'List the 4–6 true essential functions required Day 1 rather than pasting an outdated 15-bullet wishlist.' },
      { lead: 'Reasonable Application Window:', body: 'Prepare an expected close date (minimum 3–7+ days open) for Colorado-eligible roles.' },
    ],
    executionSteps: [
      'Select the target US state (or US Federal Baseline for national remote roles) and enter verified band midpoint USD in the template above.',
      'Check the auto-calculated ±15% salary range against actual internal incumbents so tenured employees do not spot unexplained inversions.',
      'Customize the 30/60/90-day outcomes with concrete team metrics rather than generic corporate boilerplate.',
      'Verify “Skills-First Criteria” remove unnecessary degree or year-count barriers that narrow applicant diversity.',
      'Run a quick final scrub for ADA accommodation phrasing, Colorado benefits disclosure, and zero exclusionary jargon before publishing.',
    ],
    codeFilename: 'pay_transparency_jd_check.txt',
    codeSnippet: `US PAY-TRANSPARENCY & SKILLS-FIRST JD CHECKLIST
[ ] Pay Range Posted: "$X,XXX – $Y,YYY USD" (verified good-faith ±15% band, no "$100k+")
[ ] Geo-Tier Note: Disclose if range adjusts by US work location tier
[ ] Benefits Summary Included: Medical/Dental/Vision, 401(k), PTO, Paid Leave, Holidays
[ ] Variable Pay Mentioned: Note bonus, commission, or equity eligibility if applicable
[ ] Deadline Window (CO): Add expected application close date / "until filled" update
[ ] Internal Promotion Notice: Share internally per CO/IL/NJ notice rules
[ ] Essential Functions & FLSA: Aligns cleanly with Exempt / Non-Exempt duties test
[ ] EEO + Accommodation: Neutral ADA contact + inclusive EEO statement attached`,
    qualityChecksTable: {
      headers: ['Audit Check', 'Acceptance Rule', 'Failure Remedy'],
      rows: [
        ['Open-Ended Pay Ban', '0 vague “$100k+” or “DOE” ranges', 'Publish concrete finite Min – Max USD'],
        ['Range Width Hygiene', 'Target ≤ 35%–45% advertised spread', 'Split dual-level ads into separate IC2 / IC3'],
        ['Degree Inflation Check', 'Accept equivalent experience where valid', 'Remove unnecessary “Bachelor’s mandatory”'],
        ['Archive Record Stored', 'Save posted text + req ID for 3+ yrs', 'Auto-archive in ATS requisition audit tab'],
      ],
    },
    benefitsHeading: 'Primary Benefits, Pipeline Quality & Brand Trust',
    benefitsPoints: [
      { lead: 'Faster Qualified Shortlists:', body: 'Clear outcomes and transparent USD pay filter out misaligned salary expectations before Screen 1.' },
      { lead: 'Stronger SEO & Google for Jobs Indexing:', body: 'Structured salary ranges improve organic click-through rates and unlock salary-rich job schema badges.' },
      { lead: 'Eliminates Regulatory Fine Risk:', body: 'Standardizing on the highest-bar US transparency template protects remote listings across all 50 states simultaneously.' },
      { lead: 'Better Diverse Applicant Conversion:', body: 'Skills-first, concise JDs reliably widen qualified applicant pools across underrepresented cohorts.' },
    ],
    risksHeading: 'Friction Points, Posting Traps & Audit Failures',
    risksPoints: [
      { lead: 'Accidentally Excluding “CO/NY/CA” Applicants:', body: 'Adding “Remote except Colorado” still draws intense regulatory scrutiny and brand backlash without fixing internal band hygiene.' },
      { lead: 'Catch-All Monster Ranges:', body: 'Publishing $85k–$175k for a single level signals uncalibrated compensation and triggers candidate distrust and regulator complaints.' },
      { lead: 'Copying Competitors’ Unverified Duties:', body: 'Pasting stale requirements from external ads risks misstating FLSA exemption duties or accidentally demanding unlawful medical/physical traits.' },
      { lead: 'Internal Backlash From Lagging Bands:', body: 'Posting a higher external market range while strong tenured staff earn below the posted minimum triggers immediate turnover if unaddressed.' },
    ],
    comparisonHeading: 'Compliant Transparency JD vs. Legacy Wish-List JD vs. Internal Posting',
    comparisonIntro:
      'Compare how structured transparency postings outperform traditional task-dump job ads across recruiting speed and legal safety.',
    comparisonTable: {
      headers: ['Format', 'Pay Range Shown?', 'Screening Efficiency', 'Compliance Risk'],
      rows: [
        ['Transparency + Skills-First JD', 'Yes (good-faith finite USD)', 'High (aligned applicants)', 'Low (multi-state safe)'],
        ['Legacy Task-Dump Wish List', 'Often omitted / “DOE”', 'Low (high ghosting/declines)', 'High (CA/NY/CO/WA fines)'],
        ['Internal Mobility Posting', 'Yes (range + promotion path)', 'Very high (fast ramp)', 'Low (meets CO/IL/NJ notice)'],
      ],
    },
    expertsHeading: 'Expert Perspectives & Common Recruiting Debates',
    expertsDebates: [
      {
        heading: 'Debate 1: Publishing One National Band vs. Geo-Tiered Ranges',
        body: 'Remote employers either publish Tier 1–Tier 3 min/max spans side by side (e.g., “$105k–$135k Tier 3 / $120k–$155k Tier 1”) or clearly note “offers calibrated by US geographic cost tier.” Clarity always beats artificially concealing location logic until final offer.',
      },
      {
        heading: 'Debate 2: Removing Years-of-Experience Requirements',
        body: 'Replacing rigid “7+ years required” gates with concrete 90-day outcomes and demonstrable skills prevents filtering out fast-track high performers—while giving hiring managers objective evaluation rubrics.',
      },
    ],
    scenarioHeading: 'Real-World Scenario: Remote People Partner Posting (Multi-State)',
    scenarioContext:
      'A US company posts a remote Senior People Operations Partner role open nationwide (including CA, NY, CO, and WA) anchored to a $120,000 internal midpoint.',
    scenarioMetrics: [
      { label: 'Published ±15% Range', value: '$102k–$138k', sublabel: '35.3% good-faith width', tone: 'teal' },
      { label: 'Loaded Cost Est. (CA)', value: '$149.3k', sublabel: 'Midpoint +24.4% load', tone: 'blue' },
      { label: 'Late-Stage Comp Declines', value: '−42%', sublabel: 'vs. undisclosed ads', tone: 'default' },
      { label: 'State Coverage Safe', value: 'All 50', sublabel: 'Meets CO/CA/NY/WA high bar', tone: 'amber' },
    ],
    scenarioFinding:
      'Using one concise national transparency template keeps the remote search 100% compliant across strict coastal and Mountain West statutes while lifting Google for Jobs visibility and cutting late-stage offer declines nearly in half.',
    emergingHeading: 'Pay-Range Postings & Skills-Based Job Architecture',
    emergingPoints: [
      { lead: 'Salary-First Job Search APIs:', body: 'Modern job aggregators increasingly hide or demote listings missing structured USD `baseSalary` fields in Schema.org markup.' },
      { lead: 'AI Bias & Readability Linters:', body: 'TA teams run automated tone checkers inside ATS editors to catch exclusionary phrasing and bloated bullet counts before publish.' },
      { lead: 'Internal Career-Path Parity:', body: 'More states are tying external transparency directly to mandatory internal notification of promotion opportunities.' },
    ],
    futureHeading: 'Outlook for US Job-Posting Transparency Rules',
    futureIntro:
      'US job postings are converging toward a standardized federal-like transparency norm driven by state statutes, candidate expectations, and structured job-board indexing.',
    futurePoints: [
      { lead: 'Universal Good-Faith Range Expectations:', body: 'Undisclosed-pay ads are rapidly becoming outliers even in states without statutory mandates, hurting applicant quality.' },
      { lead: 'Total-Comp Card Standardization:', body: 'Expect structured job ads to itemize base range, target bonus %, equity type, and paid-leave days identically alongside JSON-LD metadata.' },
      { lead: 'Live Internal-Equity Sync:', body: 'ATS posting editors will validate new ranges directly against current HRIS incumbents to flag internal compression prior to publication.' },
    ],
    nextStepsSummary:
      'Standardize every new requisition around a clean, skills-first, pay-transparent US template before posting to job boards.',
    nextStepsList: [
      'Select your target US state and enter the verified grade midpoint USD in the template builder above.',
      'Confirm the auto-calculated ±15% range sits cleanly above your lowest equally performing tenured peer.',
      'Tailor the 30/60/90-day outcomes and confirm benefits/bonus eligibility disclosures satisfy CO/WA/CA rules.',
      'Copy or export the finished JD into your ATS and archive the published version with the requisition ID.',
    ],
    tocLabels: {
      comparison: '09. Transparent vs. Legacy JD',
      scenario: '11. Remote Multi-State JD Case',
    },
  },

  'pip-warning': {
    toolId: 'pip-warning',
    overviewSummary:
      'A Structured Performance Warning & 30-Day Improvement Plan (PIP) documents objective, observable performance gaps, measurable numeric recovery targets, scheduled weekly coaching check-ins, and clear review milestones under US at-will employment. When written factually and reviewed for FMLA, ADA, pregnancy, and retaliation risk before issuance, a PIP gives underperforming employees a fair, transparent opportunity to succeed while building defensible documentation should further action prove necessary.',
    executiveTakeaways: [
      {
        lead: 'Stick strictly to observable facts and numbers:',
        body: 'Replace subjective labels (“bad attitude,” “not a team player”) with timestamped metrics, missed deadlines, error rates, and concrete deliverable examples.',
      },
      {
        lead: 'Screen protected leave BEFORE issuing a PIP:',
        body: 'Always verify whether sudden performance drops correlate with undisclosed ADA disabilities, FMLA/PFML conditions, pregnancy accommodations, or recent protected complaints.',
      },
      {
        lead: 'A PIP must be genuinely achievable:',
        body: 'Setting impossible 30-day targets turns a coaching document into an exhibit for pretext or retaliation claims in front of an EEOC investigator or jury.',
      },
      {
        lead: 'Build structured support into the plan:',
        body: 'Pair every target with concrete manager coaching (30-minute weekly 1:1s), clear templates, or training resources so expectations are supported.',
      },
      {
        lead: 'Preserve receipt-only signature framing:',
        body: 'Employees sign strictly to acknowledge receipt—not agreement—and refusal to sign never invalidates the notice (document delivery with HR witness date).',
      },
    ],
    definitionHeading: 'Technical Definition, Scope & Essential PIP Elements',
    definitionParagraphs: [
      'A Performance Improvement Plan (PIP) or formal written warning is a time-bound coaching and corrective-action record (commonly 30, 60, or 90 days) defining the exact gap between current job execution and objective role expectations.',
      'Unlike informal Slack feedback, a structured PIP establishes a documented baseline, measurable success criteria, employer support commitments, formal Day-15/Day-30 checkpoints, and an explicit statement preserving US at-will employment status.',
    ],
    definitionTable: {
      headers: ['PIP Section', 'Objective Standard', 'Litigation Risk If Missing'],
      rows: [
        ['Observable Performance Gaps', 'Specific dates, tickets, SLAs, error counts', 'Looks arbitrary, vague, or pretextual'],
        ['Measurable 30-Day Targets', 'Numeric pass/fail criteria (“≥95% on-time”)', 'Impossible to evaluate fairly at Day 30'],
        ['Employer Support & Check-Ins', 'Weekly 1:1 coaching + training/tools', 'Suggests employee was “set up to fail”'],
        ['Protected-Status Pre-Screen', 'Internal HR check (FMLA/ADA/retaliation)', 'Severe Title VII / ADA / FMLA exposure'],
        ['Receipt & At-Will Clause', 'Acknowledges receipt; preserves at-will', 'Implied guaranteed 30-day contract risk'],
      ],
    },
    driversHeading: 'Strategic Value & US Employee-Relations Drivers',
    driversIntro:
      'High-performing teams depend on clear accountability, yet improvised or emotionally worded warnings create severe wrongful-termination and morale exposure.',
    driversPoints: [
      {
        lead: 'Gives Strong Turnaround Odds:',
        body: 'Clear expectations paired with weekly coaching routinely help 40%–60% of early-mismatch employees close skill gaps without costly backfill expenses.',
      },
      {
        lead: 'Prevents “Surprise Termination” Litigation:',
        body: 'Juries and EEOC investigators heavily penalize employers who terminate employees suddenly after giving vague “meets expectations” verbal feedback.',
      },
      {
        lead: 'Protects Peer Morale & Fairness:',
        body: 'Addressing chronic underperformance objectively prevents top performers from burning out carrying extra team workload.',
      },
      {
        lead: 'Documents Consistency Across Cohorts:',
        body: 'Standardized HR-reviewed PIP rubrics confirm identical performance standards apply equitably regardless of protected class.',
      },
    ],
    hubsHeading: 'Key US Legal Safeguards & ER Documentation Platforms',
    hubsIntro:
      'Federal anti-discrimination laws and state whistleblower/leave statutes overlay every US written warning or PIP.',
    hubsTable: {
      headers: ['US Statutory Safeguard', 'Triggering Risk Window', 'Required HR Pre-PIP Action'],
      rows: [
        ['FMLA / State PFML', 'Employee requested or took medical/family leave', 'Exclude protected absences; pause review clock'],
        ['ADA / PWFA Accommodation', 'Employee disclosed medical/pregnancy hurdle', 'Engage interactive accommodation process FIRST'],
        ['Title VII / Retaliation', 'Recent HR complaint or protected report (<6–12 mos)', 'Independent HR + Employment Counsel review'],
        ['NLRA Section 7', 'Concerted discussion of pay or working conditions', 'Never discipline protected group advocacy'],
      ],
    },
    platformsNote:
      'Formal ER cases, coaching notes, and signed PIP acknowledgments typically live securely inside HR Acuity, Lattice, Culture Amp, Rippling HR, Workday Talent, or restricted HRIS folders—never in open manager Google Drives.',
    cyclesHeading: '30-Day PIP Execution Rhythm & Decision Milestones',
    cyclesIntro:
      'A PIP succeeds or fails in the consistency of weekly manager documentation—not the Day-1 delivery meeting alone.',
    cyclesCards: [
      {
        heading: 'Standard 30-Day Review Cadence',
        items: [
          { lead: 'T−5 Days (HR Pre-Screen):', body: 'Review prior 1:1 history, peer comparison, leave records, and retaliation timing with HRBP.' },
          { lead: 'Day 0 (Delivery Meeting):', body: 'Calm 20-minute private meeting with manager + HR; deliver printed/e-sign packet and answer questions.' },
          { lead: 'Day 7, 15, 22 (Checkpoints):', body: 'Hold weekly 30-minute coaching 1:1s; send brief objective written recap email within 24 hours.' },
          { lead: 'Day 30 (Formal Closure):', body: 'Evaluate strictly against numeric targets: Pass/Close, Extend 15–30d, or Move to Exit (w/ Counsel).' },
        ],
      },
      {
        heading: 'When NOT to Use a PIP',
        items: [
          { lead: 'Gross Misconduct / Safety:', body: 'Theft, violence, severe harassment, or fraud warrant immediate suspension/investigation, not a 30-day PIP.' },
          { lead: 'Brand-New Hires (<60 Days):', body: 'Use structured onboarding recalibration and role check-ins first rather than premature formal discipline.' },
          { lead: 'Predetermined Layoff / Reorg:', body: 'Never disguise a business elimination or RIF seat cut as a performance PIP.' },
          { lead: 'Uncoached First Feedback:', body: 'Deliver verbal documented coaching before escalating straight to a formal written warning.' },
        ],
      },
    ],
    stakeholdersHeading: 'Manager, HRBP & Counsel Oversight for PIPs',
    stakeholdersTable: {
      headers: ['Stakeholder Role', 'Primary Decision Question', 'Critical Responsibility'],
      rows: [
        ['People Manager', 'Are my expectations concrete and measurable?', 'Weekly objective coaching & email recaps'],
        ['HRBP / Employee Relations', 'Is there hidden leave, bias, or retaliation risk?', 'Pre-PIP audit, neutral wording, meeting witness'],
        ['Employment Counsel', 'Does closure/exit carry legal escalation risk?', 'Review high-risk protected-class or whistleblower PIPs'],
        ['Employee', 'Exactly what must change to succeed in 30 days?', 'Clear metrics, fair support, written feedback'],
      ],
    },
    implementationHeading: 'Step-by-Step PIP Drafting & Delivery Blueprint',
    prerequisites: [
      { lead: 'Prior Verbal Feedback Trail:', body: 'Verify expectations were previously communicated clearly in 1:1 notes or review cycles.' },
      { lead: 'Concrete Evidence File:', body: 'Assemble 2–4 specific, dated examples tied strictly to core written job duties.' },
      { lead: 'Comparable Peer Benchmark:', body: 'Confirm the employee is not being held to higher quotas or stricter deadlines than identical peers.' },
      { lead: 'Protected-Leave & Retaliation Check:', body: 'Screen active FMLA/ADA requests, recent HR complaints, or protected whistleblowing with HR/Legal.' },
    ],
    executionSteps: [
      'Select the employee’s work state above and enter accurate name, role, department, manager, and HR contact details.',
      'Replace bracketed gap placeholders with specific, timestamped objective facts (zero adjectives like “lazy,” “defensive,” or “toxic”).',
      'Set 2–3 achievable numeric 30-day targets paired with concrete manager support (weekly 30-min check-in, templates, pairing).',
      'Have HRBP audit wording for bias-free neutrality and check protected-leave / retaliation exposure before scheduling the meeting.',
      'Hold Day-15 and Day-30 documented reviews strictly against written targets—never shift the goalposts mid-plan.',
    ],
    codeFilename: 'pip_pre_issue_checklist.txt',
    codeSnippet: `HR PRE-PIP FAIRNESS & LEGAL RISK CHECKLIST
[ ] Facts Only: Zero subjective labels ("attitude", "culture fit", "disengaged")
[ ] Prior Notice: Documented verbal feedback already occurred before formal PIP
[ ] Peer Consistency: Targets match identical expectations held by department peers
[ ] Protected Screen: Checked FMLA, ADA, PWFA, workers' comp & recent complaints
[ ] Achievable Scope: 2–3 numeric targets realistically attainable inside 30 days
[ ] Support Included: Weekly 30-min coaching 1:1 + clear tools/resources named
[ ] At-Will Preserved: Explicitly states plan does not guarantee 30-day continued term
[ ] Delivery Logged: Receipt signature OR witness notation if employee declines to sign`,
    qualityChecksTable: {
      headers: ['Audit Check', 'Acceptance Rule', 'Failure Remedy'],
      rows: [
        ['Subjective Language Ban', '0 vague traits (“poor attitude”)', 'Rewrite using timestamped observable facts'],
        ['Protected-Class Timing', '0 unreviewed PIPs <6 mos post-complaint', 'Escalate to US employment counsel first'],
        ['Target Measurability', 'Every goal has numeric threshold & date', 'Replace “improve quality” w/ exact SLA %'],
        ['Mid-Plan Goal Stability', '0 new surprise goals added Day 20', 'Evaluate strictly against Day-0 targets'],
      ],
    },
    benefitsHeading: 'Primary Benefits, Turnaround Fairness & Documentation Quality',
    benefitsPoints: [
      { lead: 'Genuine Chance to Course-Correct:', body: 'Clear expectations and weekly coaching give motivated employees fair clarity to rebound quickly.' },
      { lead: 'Dramatically Stronger Legal Defense:', body: 'Fact-based, peer-consistent PIP documentation beats unverified verbal memories during EEOC or unemployment hearings.' },
      { lead: 'Eliminates Manager Blind Spots:', body: 'Writing concrete targets forces managers to articulate expectations plainly instead of venting vaguely.' },
      { lead: 'Consistent Retention vs. Exit Decisions:', body: 'Removes guesswork from Day-30 closure outcomes.' },
    ],
    risksHeading: 'PIP Documentation Mistakes & Retaliation Risks',
    risksPoints: [
      { lead: 'Writing “Set-Up-to-Fail” Targets:', body: 'Demanding 120% of top-performer quota in 30 days without training exposes pretext immediately in legal discovery.' },
      { lead: 'Issuing PIP Right After Medical Disclosure:', body: 'If an employee mentions anxiety, surgery, or pregnancy during feedback, pause and evaluate ADA/FMLA interactive obligations before issuing warnings.' },
      { lead: 'Ghosting Weekly Check-Ins:', body: 'Managers who skip Day-7/Day-15 coaching meetings yet push to terminate on Day 30 undermine their own documentation.' },
      { lead: 'Saving Private Notes in Unsecured Folders:', body: 'Personal manager emails referencing emotional frustration become discoverable exhibits in litigation.' },
    ],
    comparisonHeading: 'Informal Coaching vs. Verbal Warning vs. Formal PIP vs. Final Written Warning',
    comparisonIntro:
      'Match corrective-action formality to issue severity, tenure, and prior feedback history.',
    comparisonTable: {
      headers: ['Intervention', 'Typical Duration', 'Documentation Level', 'Best Fit'],
      rows: [
        ['Informal Coaching 1:1', 'Ongoing', 'Brief shared 1:1 recap', 'Early skill gaps / <60-day onboarding'],
        ['Documented Verbal Warning', '14–30 days', 'Follow-up email + HR note', 'Minor recurring expectation miss'],
        ['Formal 30-Day PIP', '30–60 days', 'Signed notice + weekly check-ins', 'Sustained role-delivery gap'],
        ['Final Written Warning', 'Immediate / 30d', 'HR + Legal reviewed notice', 'Serious policy breach (non-egregious)'],
      ],
    },
    expertsHeading: 'Coaching vs. Documentation Debates in Performance Plans',
    expertsDebates: [
      {
        heading: 'Debate 1: Are PIPs Strictly “Paper Trails to Fire”?',
        body: 'Skeptics note many US PIPs occur after managers have already lost trust. Progressive People leaders solve that by intervening earlier with genuine 30-day coaching—and reserving formal termination agreements only when skills truly cannot match role scope.',
      },
      {
        heading: 'Debate 2: Offering Severance Exit Option vs. Running Full PIP',
        body: 'In certain senior or role-mismatch situations where both sides recognize poor fit, some US employers lawfully discuss a voluntary mutual separation with severance rather than forcing an adversarial 60-day PIP. Always obtain employment counsel review before making that proposal.',
      },
    ],
    scenarioHeading: 'Real-World Scenario: 30-Day Account Operations Recovery Plan',
    scenarioContext:
      'A US company’s mid-level Operations Coordinator misses SLA deadlines on 28% of assigned tickets across 6 weeks (team peer average: 5% late) despite two documented coaching 1:1s. HR verifies zero FMLA/ADA/complaint flags before approving a 30-day PIP.',
    scenarioMetrics: [
      { label: 'Current Miss Rate', value: '28%', sublabel: 'Peer team norm: ≤ 5% late', tone: 'amber' },
      { label: '30-Day Numeric Target', value: '≥ 92%', sublabel: 'On-time SLA weeks 2–4', tone: 'teal' },
      { label: 'Coaching Support', value: '4 × 30m', sublabel: 'Weekly manager 1:1s', tone: 'blue' },
      { label: 'Protected Flags Found', value: '0', sublabel: 'Pre-screened by HRBP', tone: 'default' },
    ],
    scenarioFinding:
      'During the Day-7 coaching session, the employee disclosed confusion over a recent CRM routing change. Clarifying workflow triggers lifted on-time delivery to 96% by Day 30—closing the PIP cleanly and saving ~$65,000 in replacement cost.',
    emergingHeading: 'Structured Performance Check-Ins & Calibration Tools',
    emergingPoints: [
      { lead: 'AI Bias-Scrubbing Before Issuance:', body: 'HRBP tools highlight subjective phrases and suggest factual neutral rewrites prior to approval.' },
      { lead: 'Continuous Performance Records:', body: 'Ongoing quarterly goal check-ins increasingly eliminate jarring “out of nowhere” annual PIP surprises.' },
      { lead: 'Neurodiversity & Accommodation Awareness:', body: 'Managers are trained to recognize processing, communication, or executive-function barriers requiring lawful ADA dialogue.' },
    ],
    futureHeading: 'Outlook for Performance Management Documentation',
    futureIntro:
      'Performance management is shifting toward earlier, skills-aligned calibration and tighter HR compliance guardrails.',
    futurePoints: [
      { lead: 'Earlier Skill-Gap Interventions:', body: 'Companies catch role-scope mismatches inside structured Day-60/90 onboarding milestones rather than waiting 18 months.' },
      { lead: 'Integrated Leave-and-ER Workflows:', body: 'ER case systems increasingly flag open accommodation or leave requests automatically before managers can issue formal warnings.' },
      { lead: 'Transparent Manager Accountability:', body: 'Organizations audit PIP frequency by manager ID to spot leadership training gaps rather than blaming individual contributors.' },
    ],
    nextStepsSummary:
      'Draft an objective, peer-consistent 30-day PIP above, screen protected-leave risk first, and commit to consistent weekly coaching.',
    nextStepsList: [
      'Complete the role, manager, HR signatory, and work-state fields in the template builder above.',
      'Replace both bracketed gap lines with specific dates, KPIs, and observable examples—zero subjective labels.',
      'Run the HR Pre-PIP screen covering FMLA, ADA/PWFA accommodations, and recent protected complaints.',
      'Print or copy into your secure ER system and log concise written recaps after Day 7, 15, 22, and 30 reviews.',
    ],
    tocLabels: {
      comparison: '09. Coaching vs. Warning vs. PIP',
      scenario: '11. 30-Day Ops Recovery Case',
    },
  },

  'er-investigation-summary': {
    toolId: 'er-investigation-summary',
    overviewSummary:
      'A Neutral ER Investigation & Grievance Summary creates an objective, bias-free Employee Relations record separating undisputed documentary facts from conflicting witness accounts, missing evidence, and statutory escalation checks—aligned with EEOC and Title VII prompt, thorough, and impartial investigation standards. Structured human-led summaries never automate disciplinary conclusions; they equip HR leaders and employment counsel to make fair, defensible decisions across harassment, discrimination, policy, and retaliation complaints.',
    executiveTakeaways: [
      {
        lead: 'Separate undisputed facts from allegations:',
        body: 'Never write “John harassed Jane.” Record verbatim assertions under Account A, responses under Account B, and verified logs/emails under Undisputed Timeline Facts.',
      },
      {
        lead: 'Human decides—never automate findings:',
        body: 'AI and templates organize notes cleanly, but credibility assessments, policy findings, and disciplinary decisions require qualified human HR/Legal judgment.',
      },
      {
        lead: 'Act promptly and issue non-retaliation notices:',
        body: 'Acknowledge complaints promptly (typically within 24–48 hours), confirm interim safety protections if needed, and remind all participants of strict non-retaliation duties.',
      },
      {
        lead: 'Escalate high-risk claims to Counsel Day 1:',
        body: 'Severe Title VII harassment, executive allegations, whistleblower/SOX claims, systemic pay bias, or threatened litigation belong under attorney-client privilege immediately.',
      },
      {
        lead: 'Track information gaps transparently:',
        body: 'Explicitly logging missing chat exports or uninterviewed witnesses proves diligence and prevents premature, one-sided conclusions.',
      },
    ],
    definitionHeading: 'Technical Definition, Scope & Impartial Record Architecture',
    definitionParagraphs: [
      'An Employee Relations (ER) Investigation Summary is the confidential master synthesis compiled at the close of an internal workplace inquiry. It maps the scope of allegation, verified documentary evidence, neutral summaries of Complainant (Account A), Respondent (Account B), and witness interviews, unresolved gaps, and applicable policy/legal checks.',
      'Under US federal law (Title VII, Faragher/Ellerth affirmative defense, ADA, ADEA, FMLA), employers must respond to protected workplace complaints with prompt, impartial, and reasonably calculated corrective action. Poorly written summaries loaded with loaded adjectives often become the plaintiff’s strongest trial exhibit.',
    ],
    definitionTable: {
      headers: ['Summary Section', 'Strict Neutrality Rule', 'Why Courts & EEOC Care'],
      rows: [
        ['Scope & Policy Clause', 'Frame neutrally without assuming guilt', 'Shows impartiality from intake Day 1'],
        ['Undisputed Timeline Facts', 'Timestamped records, badge/Slack/email logs', 'Anchors facts independent of hearsay'],
        ['Account A / Account B', 'Attributed statements (“stated,” “denied”)', 'Proves both sides received fair hearing'],
        ['Information Gaps', 'Name unverified claims or pending records', 'Confirms honest, thorough diligence'],
        ['Human Decision Record', 'Completed strictly by authorized owner', 'Separates fact-finding from discipline'],
      ],
    },
    driversHeading: 'Strategic Value & US Workplace Compliance Drivers',
    driversIntro:
      'Consistent, impartial ER investigation documentation protects employees, preserves psychological safety, and establishes the affirmative legal defenses US courts require.',
    driversPoints: [
      {
        lead: 'Preserves Faragher/Ellerth Defense:',
        body: 'Documenting prompt, neutral inquiry and proportionate remediation shields employers against vicarious liability in supervisory harassment claims.',
      },
      {
        lead: 'Stops Retaliation Drift:',
        body: 'Even if an underlying allegation proves unsubstantiated, punishing the complainant afterward triggers independent federal retaliation liability.',
      },
      {
        lead: 'Protects Brand & Internal Trust:',
        body: 'Employees report concerns earlier when they trust ER investigates neutrally, confidentially (need-to-know), and thoroughly.',
      },
      {
        lead: 'Lowers Litigation Discovery Risk:',
        body: 'Clean factual summaries free of sarcastic side comments or premature guesses hold up strongly under subpoena.',
      },
    ],
    hubsHeading: 'Key US Statutory Frameworks & ER Case Platforms',
    hubsIntro:
      'Several US states impose explicit anti-harassment prevention, training, and investigation expectations beyond federal EEOC guidance.',
    hubsTable: {
      headers: ['US Agency / State Framework', 'Investigation Expectation', 'Key Watch-Out'],
      rows: [
        ['EEOC / Title VII (Federal)', 'Prompt, thorough, impartial inquiry + remedy', 'Affirmative defense & non-retaliation'],
        ['California (CRD / FEHA)', 'Fair, timely, documented investigation standards', 'Applies to 5+ employees; strict harassment law'],
        ['New York State & NYC', 'Strict anti-harassment policy + written resolution', 'Lower “petty slight” threshold vs. federal'],
        ['NLRB (Section 7)', 'Avoid banning truthful coworker pay/safety talk', 'Overbroad “total silence” orders violate NLRA'],
      ],
    },
    platformsNote:
      'Confidential investigation records and interview logs are stored in dedicated ER case-management systems such as HR Acuity, AllVoices, EthicsPoint/NAVEX, Vault Platform, or tightly permissioned Legal/HR folders—strictly segregated from standard personnel files.',
    cyclesHeading: 'Standard ER Investigation Timeline & Closing Steps',
    cyclesIntro:
      'Prompt execution matters: unresolved workplace conflict escalates rumors, loses evidence, and undermines statutory defense claims.',
    cyclesCards: [
      {
        heading: 'Target Investigation Clock',
        items: [
          { lead: '24–48 Hours (Intake & Triage):', body: 'Acknowledge report, evaluate interim safety steps, place litigation hold if needed, assess Counsel privilege.' },
          { lead: 'Days 2–7 (Evidence & Interviews):', body: 'Collect written logs, interview Account A, neutral witnesses, and Account B separately.' },
          { lead: 'Days 7–14 (Synthesis & Review):', body: 'Draft neutral summary, list info gaps, evaluate preponderance of evidence w/ decision-maker.' },
          { lead: 'Days 14–21 (Closure & Follow-Up):', body: 'Communicate high-level outcome + non-retaliation reminder; check in at Day 30/60.' },
        ],
      },
      {
        heading: 'Confidentiality & NLRB Guardrails',
        items: [
          { lead: 'Need-to-Know Principle:', body: 'Promise discretion—NEVER promise “100% absolute secrecy” since fact-checking requires naming relevant events.' },
          { lead: 'NLRB-Safe Instructions:', body: 'Limit confidentiality directives strictly to protecting active investigation integrity, never silencing coworker rights.' },
          { lead: 'Preponderance Standard:', body: 'Workplace inquiries use “more likely than not” (>50% evidence weight), not criminal “beyond reasonable doubt.”' },
          { lead: 'Segregated File Storage:', body: 'Keep raw investigation notes out of the employee’s day-to-day personnel folder.' },
        ],
      },
    ],
    stakeholdersHeading: 'Investigator, HR & Legal Roles in Workplace Inquiries',
    stakeholdersTable: {
      headers: ['Stakeholder Role', 'Primary Decision Question', 'Critical Responsibility'],
      rows: [
        ['Assigned HR Investigator', 'Are facts gathered neutrally and thoroughly?', 'Fact-gathering, interviews, objective summary'],
        ['Authorized Decision-Maker', 'Does evidence substantiate a policy breach?', 'Credibility judgment & proportional action'],
        ['Employment Counsel', 'Should this run under attorney-client privilege?', 'High-risk triage, regulatory defense, scope'],
        ['Complainant & Respondent', 'Was the process fair, timely, and non-retaliatory?', 'Good-faith participation & clear closure'],
      ],
    },
    implementationHeading: 'Step-by-Step Neutral ER Summary Blueprint',
    prerequisites: [
      { lead: 'Conflict-of-Interest Check:', body: 'Confirm the assigned investigator has zero reporting ties or close personal relationship with either party.' },
      { lead: 'Counsel Privilege Triage:', body: 'Determine BEFORE interviewing whether an executive, class, or legal-threat claim requires outside counsel to lead.' },
      { lead: 'Preservation Hold:', body: 'Preserve relevant Slack/Teams messages, emails, calendar invites, and badge/access logs immediately.' },
      { lead: 'Neutral Question Guide:', body: 'Prepare open-ended, non-leading questions (“What happened next? Who else was present?”).' },
    ],
    executionSteps: [
      'Complete case ID, department, jurisdiction, and investigator details in the builder above—never store real sensitive SSNs or medical records in open browsers.',
      'Populate Section 2 strictly with timestamped undisputed documentary records (zero opinions or interpretations).',
      'Summarize Complainant (Account A) and Respondent (Account B) neutrally using attribution verbs (“reported,” “explained,” “disputed”).',
      'List all missing logs, uninterviewed witnesses, or conflicting timestamps plainly inside Information Gaps.',
      'Route the completed summary to the authorized human decision-maker (and Counsel where statutory flags apply) to complete the final finding block.',
    ],
    codeFilename: 'er_neutrality_audit_check.txt',
    codeSnippet: `NEUTRAL ER INVESTIGATION LANGUAGE & ESCALATION CHECK
[ ] Replace "obviously lied"       -> "Statement conflicts with timestamped log X"
[ ] Replace "acted aggressively"   -> "Raised voice and struck table per 2 witnesses"
[ ] Replace "victims confirmed"    -> "Account A and Witness 2 reported similar phrase"
[ ] Confidentiality Scope: Need-to-know ONLY (never promised "absolute secrecy")
[ ] Non-Retaliation Reminder: Issued verbatim to Complainant, Respondent, & Witnesses
[ ] Statutory Escalation Check: Screened Title VII, ADA, ADEA, FMLA, NLRA, Whistleblower
[ ] Decision Separation: Finding line left blank for authorized human decision-maker
[ ] Segregation Rule: Case file archived separately from regular personnel records`,
    qualityChecksTable: {
      headers: ['Audit Check', 'Acceptance Rule', 'Failure Remedy'],
      rows: [
        ['Evaluative Adjective Scan', '0 loaded words (“toxic,” “dishonest”)', 'Substitute verbatim quotes & timestamps'],
        ['Two-Sided Opportunity', 'Both Account A & Account B heard', 'Pause closure until Respondent interviewed'],
        ['Retaliation Monitoring', 'Day-30/60 post-close check scheduled', 'Log reminder inside restricted ER tracker'],
        ['Record Segregation', 'Stored outside standard HRIS folder', 'Lock strictly to ER/Legal RBAC permissions'],
      ],
    },
    benefitsHeading: 'Primary Benefits, Fairness & Legal Shielding',
    benefitsPoints: [
      { lead: 'Withstands EEOC & Court Scrutiny:', body: 'Neutral, timestamped summaries prove good-faith institutional diligence quickly.' },
      { lead: 'Faster Fair Resolutions:', body: 'Structured templates shorten chaotic multi-week writeups into crisp 1–2 page executive briefs.' },
      { lead: 'Protects Innocent Respondents:', body: 'Balanced fact-vs-allegation separation prevents jumping to biased assumptions before hearing counter-evidence.' },
      { lead: 'Stronger Organizational Speak-Up Culture:', body: 'Credible, consistent handling builds employee confidence in raising issues early.' },
    ],
    risksHeading: 'Friction Points, Legal Traps & Common Errors',
    risksPoints: [
      { lead: 'Writing Legal Conclusions as Facts:', body: 'Never write “Respondent violated Title VII harassment law”—investigators determine *policy* violations, whereas courts/counsel evaluate *statutory* liability.' },
      { lead: 'Putting Privileged Strategy in Non-Privileged Notes:', body: 'Mixing casual HR emails with counsel risk assessments risks waiving privilege or creating smoking-gun exhibits.' },
      { lead: 'Ignoring Anonymous Reports:', body: 'US employers still hold a duty to investigate credible anonymous hotline tips mentioning harassment, fraud, or safety hazards.' },
      { lead: 'Using Automated AI to Pick Findings:', body: 'Never delegate credibility judgment or disciplinary recommendations to an LLM—humans must weigh demeanor and corroboration.' },
    ],
    comparisonHeading: 'Internal HR Summary vs. Privileged Counsel Investigation vs. Mediation',
    comparisonIntro:
      'Choose the right inquiry structure based on severity, seniority, and litigation exposure.',
    comparisonTable: {
      headers: ['Track', 'Led By', 'Privileged?', 'Best Fit Scenario'],
      rows: [
        ['Internal HR Neutral Summary', 'Trained ER / HRBP', 'Usually No', 'Routine policy, conduct, interpersonal concerns'],
        ['External / Counsel Investigation', 'Outside Employment Attorney', 'Often Yes (check scope)', 'C-suite, severe harassment, systemic bias, threats'],
        ['Informal Workplace Mediation', 'Neutral Mediator / HR', 'Confidential process', 'Mutual non-harassment communication conflicts'],
      ],
    },
    expertsHeading: 'Independence, Privilege & Interim-Action Debates',
    expertsDebates: [
      {
        heading: 'Debate 1: Fact-Finding Investigator vs. Decision-Maker Separation',
        body: 'In high-stakes investigations, separating the neutral investigator (who gathers facts and writes the summary) from the executive/HR decision-maker (who selects corrective action) prevents confirmation bias and boosts perceived fairness during audits.',
      },
      {
        heading: 'Debate 2: Sharing Full Reports With Complainants or Respondents',
        body: 'US employers rarely distribute raw witness-interview transcripts or full investigation summaries to either party, protecting witness privacy and candor. Instead, provide a concise, respectful written closure stating the inquiry concluded, appropriate action was taken, and retaliation is prohibited.',
      },
    ],
    scenarioHeading: 'Real-World Scenario: Neutral Fact Separation in Conduct Inquiry',
    scenarioContext:
      'An employee submits a complaint alleging a manager sent hostile after-hours messages and unfairly altered shift schedules after a request for leave. HR assigns an uninvolved ER Partner to triage, preserve Slack/scheduling logs, and escalate statutory FMLA risk to Counsel.',
    scenarioMetrics: [
      { label: 'Intake Response SLA', value: '24 hrs', sublabel: 'Immediate acknowledgment', tone: 'teal' },
      { label: 'Logs Preserved', value: '3 Sources', sublabel: 'Slack, Schedule DB, Email', tone: 'blue' },
      { label: 'Statutory Trigger Flag', value: 'FMLA / Retal', sublabel: 'Escalated to Counsel Day 1', tone: 'amber' },
      { label: 'Close & Follow-Up', value: '12 Days', sublabel: '+ Day-30 non-retal check', tone: 'default' },
    ],
    scenarioFinding:
      'Timestamps proved the schedule change happened 4 days BEFORE the leave request (undercutting retaliation), while Slack logs verified unprofessional late-night tone violating Code of Conduct—resulting in targeted manager coaching and clean policy resolution.',
    emergingHeading: 'Case-Management Intake & Secure Record Retention',
    emergingPoints: [
      { lead: 'Digital Ephemeral-Message Holds:', body: 'Investigators increasingly issue instant holds across Slack, Teams, Zoom transcripts, and texting apps before auto-delete windows wipe context.' },
      { lead: 'Dedicated ER Case Analytics:', body: 'Anonymized trend reporting spots repeat department hotspots and training needs before single issues erupt publicly.' },
      { lead: 'AI-Assisted Note Neutralization Rules:', body: 'Strict governance forbids uploading raw employee allegations to public AI tools while reinforcing human-in-the-loop decisions.' },
    ],
    futureHeading: 'Outlook for Workplace Investigation Standards',
    futureIntro:
      'Employee Relations is maturing into an auditable, data-driven discipline held to increasingly rigorous transparency and fairness standards.',
    futurePoints: [
      { lead: 'Mandatory Harassment-Prevention Audits:', body: 'More states are expanding policy, supervisor-training, and documented-response obligations to smaller employers (<15–25 FTE).' },
      { lead: 'Stronger Whistleblower Protections:', body: 'Federal and state retaliation protections continue broadening across remote, AI-safety, and financial-compliance reporting.' },
      { lead: 'Standardized Credibility Matrices:', body: 'ER teams increasingly use objective consistency, corroboration, and motive checklists to document impartial findings.' },
    ],
    nextStepsSummary:
      'Use this neutral template strictly as a fact-organizing framework—always keeping confidential PII offline and escalating statutory risk to US employment counsel.',
    nextStepsList: [
      'Generate your clean blank neutral investigation structure using placeholder case IDs above (avoid entering sensitive real allegations into unapproved browsers).',
      'Issue immediate preservation holds and complete Account A, witness, and Account B interviews separately.',
      'Scrub evaluative adjectives carefully and list every open information gap transparently.',
      'Route the finished fact summary to the authorized human decision-maker and US counsel where protected-class or retaliation risk exists.',
    ],
    tocLabels: {
      comparison: '09. HR vs. Counsel vs. Mediation',
      scenario: '11. Conduct Inquiry Scenario',
    },
  },

  'experience-relieving': {
    toolId: 'experience-relieving',
    overviewSummary:
      'A US Employment Verification & Offboarding Letter provides departing employees and future background-check screeners with neutral, accurate confirmation of employment dates, final job title, and department—paired with clear reminders regarding state final-paycheck deadlines, COBRA/state health continuation notices, 401(k) rollover instructions, and applicable severance or WARN administration. Restricting US verification letters strictly to neutral factual dates and title protects employers against defamation claims while giving departing staff smooth offboarding documentation.',
    executiveTakeaways: [
      {
        lead: 'Stick strictly to dates, title, and department:',
        body: 'In the United States, most employers enforce a strict “neutral reference” policy (dates + job title only) to minimize defamation, privacy, and disparate-treatment litigation.',
      },
      {
        lead: 'Never list subjective exit commentary:',
        body: 'Do not write performance critiques, termination reasons, or “ineligible for rehire” remarks inside a general verification letter handed to departing employees.',
      },
      {
        lead: 'Salary verification needs written consent:',
        body: 'For mortgage lenders or landlords requesting salary confirmation, obtain written employee authorization first—and note some states limit prior-pay disclosures to future employers.',
      },
      {
        lead: 'Pair letters with statutory exit notices:',
        body: 'Verification letters do NOT replace separate mandatory state unemployment pamphlets (CA EDD, NJ BC-10, NY IA-12.3), COBRA election packets, or final-paycheck deadlines.',
      },
      {
        lead: 'Coordinate exact termination dates:',
        body: 'Make sure the end date matches payroll, HRIS, COBRA qualifying-event date, and equity vesting cutoff identically to avoid downstream benefit disputes.',
      },
    ],
    definitionHeading: 'Technical Definition, Scope & Neutral Offboarding Clauses',
    definitionParagraphs: [
      'Unlike jurisdictions requiring elaborate “experience & relieving certificates” detailing conduct or clearance sign-offs, US offboarding relies on a clean, factual Employment Verification & Separation Confirmation confirming dates of active W-2 service and final title.',
      'Bundling concise reminders for final paycheck timing, COBRA continuation, 401(k) plan administrator contacts, and WARN/severance administration keeps departing employees informed while preserving employer legal neutrality.',
    ],
    definitionTable: {
      headers: ['Verification Element', 'Recommended US Standard', 'Reason / Risk Control'],
      rows: [
        ['Dates of Employment', 'Exact Start Date – Last Active Day', 'Core background-check & lender proof'],
        ['Final Job Title & Dept', 'Official HRIS title (no inflated label)', 'Verifiable across payroll/W-2 records'],
        ['Final Paycheck Note', 'Points to state statutory payout timing', 'Sets clear expectation (CA/CO/MA/TX)'],
        ['COBRA / 401(k) Pointer', 'Confirms separate mailed election notice', 'Prevents missed 44-day COBRA window'],
        ['Subjective Conduct Text', 'OMIT entirely (neutral reference policy)', 'Prevents defamation & retaliation claims'],
      ],
    },
    driversHeading: 'Strategic Value & US Offboarding Compliance Drivers',
    driversIntro:
      'Clean, timely offboarding documentation reduces frantic post-exit HR support tickets while protecting the company from defamation and benefit-notice liabilities.',
    driversPoints: [
      {
        lead: 'Defamation & Disparagement Shield:',
        body: 'Restricting outbound letters to verifiable HRIS facts eliminates risk of a former employee suing over an inaccurate or emotionally worded reference.',
      },
      {
        lead: 'Cuts Post-Exit Support Tickets:',
        body: 'Giving departing employees COBRA, 401(k), payroll-stub portal, and W-2 contact details on Day 0 cuts repetitive emails 6 months later.',
      },
      {
        lead: 'Speeds Background Checks & Visas:',
        body: 'Accurate employment-date letters help alumni clear H-1B/green-card PERM employment verifications, mortgages, and new-job background screens smoothly.',
      },
      {
        lead: 'Preserves Alumni Goodwill:',
        body: 'Professional, respectful separation letters leave positive impressions that encourage boomerang rehires and customer advocacy.',
      },
    ],
    hubsHeading: 'Key US State Separation Notices & Verification Platforms',
    hubsIntro:
      'Always supplement a neutral verification letter with any mandatory state unemployment or separation notice tied to the employee’s physical work state.',
    hubsTable: {
      headers: ['US State', 'Mandatory Separate Notice on Exit', 'Final Paycheck Note'],
      rows: [
        ['California', 'CA EDD “For Your Benefit” + Change in Relationship notice', 'Same-day involuntary / 72h quit'],
        ['New York', 'NY Record of Employment (IA 12.3) within 5 working days', 'Next regular payday'],
        ['New Jersey', 'NJ Form BC-10 (Instructions for Claiming UI Benefits)', 'Next payday (+ Mini-WARN if covered)'],
        ['Massachusetts', 'MA “How to File for Unemployment” pamphlet', 'Same-day involuntary'],
        ['Texas / Colorado / Illinois', 'CO electronic UI notice; verify state posters', 'TX 6-day involuntary; CO same-day'],
      ],
    },
    platformsNote:
      'Automated employment verifications commonly route through The Work Number (Equifax), Truework, Rippling, Gusto, ADP, or Workday self-service letters—reducing manual HR verification workload while keeping audit logs.',
    cyclesHeading: 'Offboarding Release Timing & Post-Exit Windows',
    cyclesIntro:
      'Coordinate the verification letter cleanly with final payroll release, COBRA qualifying-event triggers, and year-end tax schedules.',
    cyclesCards: [
      {
        heading: 'Exit-Day to Post-Exit Clock',
        items: [
          { lead: 'Day 0 (Final Working Day):', body: 'Deliver verification letter, state UI pamphlet, hardware return kit, and final paycheck (if CA/CO/MA).' },
          { lead: 'Days 1–14 (Employer → TPA):', body: 'Transmit COBRA qualifying event to health carrier / TPA (30 days max statutory employer notice).' },
          { lead: 'Days 14–44 (COBRA Packet):', body: 'TPA dispatches formal COBRA election notice (employees get 60 days to elect continuation).' },
          { lead: 'January 31 (Next Year):', body: 'Deliver Form W-2 to archived last-known mailing address and digital alumni portal.' },
        ],
      },
      {
        heading: 'Handling External Verification Requests',
        items: [
          { lead: 'Route All Requests to HR:', body: 'Prohibit individual managers from writing ad hoc character letters on company letterhead.' },
          { lead: 'Confirm Written Consent:', body: 'Require signed authorization before verifying salary or bonus history to lenders or landlords.' },
          { lead: 'Immigration / PERM Requests:', body: 'Have Counsel review custom skills-attestation letters required for former employees’ green-card filings.' },
          { lead: 'Keep Records 3–4+ Years:', body: 'Archive signed verification letters and mailing dates alongside final settlement sheets.' },
        ],
      },
    ],
    stakeholdersHeading: 'HR & Legal Review for Employment Verification Letters',
    stakeholdersTable: {
      headers: ['Stakeholder Role', 'Primary Decision Question', 'Critical Output Needed'],
      rows: [
        ['People Ops / HR Coordinator', 'Can I issue accurate dates & benefit reminders fast?', 'Clean factual letter + state UI form'],
        ['Employment Counsel', 'Does the letter avoid defamation or waiver risk?', 'Neutral facts only; zero subjective commentary'],
        ['Benefits / Payroll Admin', 'Do exit date, COBRA, and final paycheck match?', 'Identical termination date across all systems'],
        ['Departing Employee / Alumni', 'What do I show new employers, lenders, or TPA?', 'Signed HR letterhead + contact info'],
      ],
    },
    implementationHeading: 'Step-by-Step Verification Letter Blueprint',
    prerequisites: [
      { lead: 'Verified HRIS Dates & Title:', body: 'Cross-check exact Day-1 hire date, last active working day, and official job title against payroll records.' },
      { lead: 'Neutral-Reference Policy Check:', body: 'Confirm company policy limits standard letters to dates, title, and department (no performance commentary).' },
      { lead: 'Benefit Administrator Contacts:', body: 'Verify current COBRA TPA and 401(k) recordkeeper URLs/emails stay accurate before closing packet.' },
      { lead: 'State Exit Notice Bundle:', body: 'Attach required state UI separation forms (CA, NY, NJ, MA, CO, etc.) separately.' },
    ],
    executionSteps: [
      'Select the departing employee’s physical US work state above and enter exact company, employee, title, start date, and HR signatory details.',
      'Update the separation end date if generating retroactively so payroll, HRIS, COBRA, and letter dates match verbatim.',
      'Verify zero subjective commentary, disciplinary language, or unapproved salary promises appear in the preview.',
      'Export to Word (.doc) or print cleanly on company letterhead and deliver alongside required state unemployment notices.',
      'Archive a PDF copy in the employee’s offboarding record and record alumni portal login instructions for future W-2 access.',
    ],
    codeFilename: 'us_offboarding_verification_check.txt',
    codeSnippet: `US EMPLOYMENT VERIFICATION & EXIT PACKET CHECKLIST
[ ] Dates Verified: Hire Date & Last Working Day match Payroll + HRIS identically
[ ] Title Verified: Exact official title (no casual nicknames or inflated labels)
[ ] Neutrality Rule: Zero subjective conduct, rating, or "ineligible for rehire" text
[ ] State UI Pamphlet Attached: CA EDD / NY IA-12.3 / NJ BC-10 / MA UI / CO Notice
[ ] Final Paycheck Sync: CA/CO/MA same-day · TX 6d involuntary · Others next cycle
[ ] COBRA Event Queued: Qualifying event logged to TPA within 30 days
[ ] Alumni Access Active: Former employee knows how to pull paystubs & Jan 31 W-2
[ ] Forwarding Address Verified: Saved in payroll for paper W-2 & COBRA mailings`,
    qualityChecksTable: {
      headers: ['Audit Check', 'Acceptance Rule', 'Failure Remedy'],
      rows: [
        ['Date Consistency', '0 mismatch across HRIS, COBRA, & Letter', 'Correct payroll term date before printing'],
        ['No Defamation Text', '0 subjective remarks or termination causes', 'Delete commentary; keep dates + title'],
        ['Salary Consent Gate', 'Written employee auth before wage share', 'Exclude salary unless signed consent attached'],
        ['Mandatory State Notice', 'Separate UI pamphlet bundled per state', 'Download current official agency PDF'],
      ],
    },
    benefitsHeading: 'Primary Benefits, Efficiency & Brand Goodwill',
    benefitsPoints: [
      { lead: 'Eliminates Manager Reference Liability:', body: 'Funneling all verifications through one neutral HR template removes rogue negative reference lawsuits.' },
      { lead: 'Smooth COBRA & 401(k) Transitions:', body: 'Upfront written reminders cut missed benefit-election panic emails.' },
      { lead: 'Fast Automated Audits:', body: 'Consistent PDF archives clear new-hire background checks and mortgage requests effortlessly.' },
      { lead: 'Positive Alumni Brand:', body: 'Respectful, clean offboarding preserves boomerangs and referrals long after exit.' },
    ],
    risksHeading: 'Defamation, Reference & Accuracy Traps in Exit Letters',
    risksPoints: [
      { lead: 'Writing “Relieving Clearance” Holds:', body: 'US employers must never delay final earned paychecks or withhold basic employment-date confirmations waiting on unreturned laptops.' },
      { lead: 'Inconsistent Reference Practices:', body: 'Giving glowing letters to some exiting workers and terse denials to protected-class peers creates disparate-treatment risk.' },
      { lead: 'Wrong Termination Date vs. Severance Window:', body: 'Confusing last working day with final severance payout date breaks COBRA clocks and equity vesting records.' },
      { lead: 'Exposing Prior Salary Unlawfully:', body: 'Never share compensation history casually with prospective employers without employee authorization—respect state salary-history bans.' },
    ],
    comparisonHeading: 'Neutral Verification Letter vs. Detailed Reference vs. State UI Notice',
    comparisonIntro:
      'Keep each offboarding document strictly inside its proper legal lane so obligations are never mixed or missed.',
    comparisonTable: {
      headers: ['Document', 'Issued By', 'Content Scope', 'Primary Purpose'],
      rows: [
        ['Neutral Verification Letter', 'HR / Automated API', 'Dates, title, dept (+ benefits reminder)', 'Background checks & clean exit proof'],
        ['Personal Character Reference', 'Individual (personal capacity)', 'Opinions & work strengths (non-letterhead)', 'Informal job networking (optional)'],
        ['State UI Separation Notice', 'Mandatory state PDF / HR', 'Claim instructions & employer account ID', 'Statutory unemployment filing compliance'],
        ['COBRA Election Notice', 'Health TPA / Administrator', 'Rates, 60-day clock, coverage terms', 'Federal group-health continuation'],
      ],
    },
    expertsHeading: 'Neutral Dates-Only Verification vs. Detailed References',
    expertsDebates: [
      {
        heading: 'Debate 1: Neutral Dates-Only Policy vs. “Rehire Eligible” Flag',
        body: 'Even answering the classic “Is this person eligible for rehire?” question carries subtle legal risk if inconsistent across managers. Most risk-averse US counsel recommends restricting verification letters strictly to start date, end date, and final title.',
      },
      {
        heading: 'Debate 2: Automated Verification (The Work Number) vs. Direct HR Letters',
        body: 'Large employers outsource routine lender/background checks to automated payroll bureaus to cut HR tickets, though departing employees still appreciate receiving a direct signed PDF verification letter on Day 0—especially for international visas or specialized roles.',
      },
    ],
    scenarioHeading: 'Real-World Scenario: Clean Multi-State Voluntary Offboarding',
    scenarioContext:
      'A US employee working remotely in New York resigns after 2 years and 4 months to relocate. HR generates the factual verification letter matching exact HRIS dates, pairs it with NY Form IA-12.3, and schedules final pay + COBRA handoff.',
    scenarioMetrics: [
      { label: 'Data Fields Disclosed', value: '3 Core', sublabel: 'Dates, final title, dept only', tone: 'teal' },
      { label: 'NY UI Form Window', value: '5 Days', sublabel: 'IA-12.3 statutory delivery', tone: 'amber' },
      { label: 'COBRA TPA Deadline', value: '30 Days', sublabel: 'Employer qualifying notice', tone: 'blue' },
      { label: 'Subjective Claims', value: 'Zero', sublabel: 'Defamation-safe policy', tone: 'default' },
    ],
    scenarioFinding:
      'Completing the neutral verification letter alongside NY Form IA-12.3 and updated forwarding address closed the offboarding file in under 15 minutes with zero follow-up support emails or compliance gaps.',
    emergingHeading: 'Automated Verification Portals & Self-Service Records',
    emergingPoints: [
      { lead: 'Data-Privacy Opt-Outs on Bureaus:', body: 'Employees increasingly exercise CCPA/CPRA rights to lock automated third-party verification records, boosting requests for direct HR PDF letters.' },
      { lead: 'Digital Alumni Offboarding Portals:', body: 'Self-service portals let former staff pull verified PDFs, final paystubs, and W-2s securely years post-exit.' },
      { lead: 'Global Immigration Verification Needs:', body: 'US employers see growing requests from alumni needing standardized skill-letter reviews under counsel guidance.' },
    ],
    futureHeading: 'Outlook for US Employment Verification Practices',
    futureIntro:
      'Employment verification is steadily becoming instant, employee-consented, and digitally verifiable while remaining legally concise.',
    futurePoints: [
      { lead: 'Consent-Driven API Verifications:', body: 'Payroll-connected platforms (Truework, Argyle) verify dates instantly only when the candidate grants explicit OAuth-style consent.' },
      { lead: 'Expanded State Separation Transparency:', body: 'More US states are standardizing digital separation notices delivered directly alongside unemployment filing portals.' },
      { lead: 'Zero-Friction Alumni Portals:', body: 'Unified offboarding hubs keep alumni connected cleanly for boomerang recruiting and annual W-2 tax delivery.' },
    ],
    nextStepsSummary:
      'Issue a clean, factual verification letter paired with accurate state separation notices and matching payroll exit dates.',
    nextStepsList: [
      'Confirm the employee’s exact US work state, hire date, final working day, and official HRIS title in the builder above.',
      'Ensure zero subjective exit comments, performance remarks, or unauthorized salary details appear in the draft.',
      'Download cleanly to Word (.doc) or print, and bundle any mandatory state UI separation pamphlet separately.',
      'Verify forwarding address, final-paycheck release timing, COBRA notice queueing, and alumni W-2 portal access.',
    ],
    tocLabels: {
      comparison: '09. Verification vs. UI vs. COBRA',
      scenario: '11. NY Voluntary Exit Case',
    },
  },
};
