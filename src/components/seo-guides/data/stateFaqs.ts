import { CountryCode, ToolFAQ } from '../../../types/hr';

export const STATE_FAQS: Record<CountryCode, ToolFAQ[]> = {
  US_FED: [
    {
      question: 'What is the typical total employer payroll burden above base salary under the US Federal baseline?',
      answer:
        'A typical US W-2 employer burden benchmark is +22.8% above gross base salary: FICA Social Security (6.2% up to the annual IRS wage base), Medicare (1.45% uncapped), net FUTA (0.6% on the first $7,000 after the 5.4% credit), average SUTA (2.55%), office workers’ compensation (1.0%), and typical group health plus 401(k) match load (11.0%).',
    },
    {
      question: 'What happens when a state labor law gives employees stronger protection than federal FLSA?',
      answer:
        'Federal employment law establishes a minimum floor, not a ceiling. Whenever a state, county, or city ordinance provides a higher minimum wage, daily overtime, paid sick leave, or stricter WARN notice, the employer must follow the standard most protective of the employee.',
    },
    {
      question: 'Which US headcount thresholds trigger major federal HR compliance obligations?',
      answer:
        'Key federal cliffs occur at 15 FTE (Title VII, ADA, PWFA, GINA), 20 FTE (ADEA age protection and COBRA health continuation), 50 FTE (FMLA job-protected leave and ACA Applicable Large Employer Form 1095-C reporting), and 100 FTE (EEO-1 Component 1 demographic filing and federal WARN Act notice).',
    },
    {
      question: 'Does federal law require employers to pay severance or accrued vacation upon termination?',
      answer:
        'No. Federal law does not mandate severance pay, paid vacation, or paid sick leave for private-sector employees. Severance is contractual or discretionary (commonly 1–2 weeks of base pay per year of service), while vacation payout depends on state law and written company policy.',
    },
    {
      question: 'How does FLSA overtime work for non-exempt US employees?',
      answer:
        'Under the Fair Labor Standards Act, non-exempt W-2 employees must receive 1.5× their regular rate of pay for all hours actually worked over 40 in a fixed 7-day, 168-hour workweek. Non-discretionary bonuses must be included when calculating the regular rate.',
    },
    {
      question: 'Does paying a fixed annual salary automatically make an employee exempt from overtime?',
      answer:
        'No. Exempt classification requires meeting BOTH the applicable salary-basis/salary-level test AND a qualifying primary-duties test (Executive, Administrative, Professional, Computer, or Outside Sales) under DOL regulations—plus any stricter state threshold.',
    },
    {
      question: 'When must employers complete Form I-9 for a newly hired US employee?',
      answer:
        'Employees must complete Section 1 no later than their first day of employment for pay. Employers (or authorized representatives) must inspect acceptable original documents—or use the approved remote video alternative if enrolled in E-Verify in good standing—and complete Section 2 within 3 business days of the start date.',
    },
    {
      question: 'What is the federal WARN Act notice rule for mass layoffs?',
      answer:
        'Covered employers with 100+ full-time employees (excluding certain short-tenure/part-time workers) must provide at least 60 calendar days of advance written notice before a qualifying plant closing or mass layoff affecting 50+ workers at a single site of employment.',
    },
    {
      question: 'When are IRS Forms W-2, W-3, 1099-NEC, 940, and 941 due?',
      answer:
        'Form 941 is filed quarterly by the last day of the month following quarter close. Forms W-2, W-3, and 1099-NEC are due January 31 (or the next business day if a weekend). Form 940 (annual FUTA) is due January 31, or February 10 if all FUTA deposits were made timely.',
    },
    {
      question: 'Can employers operating in states with unpaid Title XII federal loans pay more than 0.6% FUTA?',
      answer:
        'Yes. While net FUTA is normally 0.6% on the first $7,000 per employee after the 5.4% credit, employers in designated FUTA credit-reduction states lose part of that credit—increasing their effective annual FUTA rate on Form 940.',
    },
  ],
  CA: [
    {
      question: 'What is the employer payroll burden benchmark in California above gross salary?',
      answer:
        'California employers face an estimated +24.4% burden above base salary: FICA (7.65%), FUTA (0.6%, check annual credit reduction), average EDD UI & ETT (3.4% on the first $7,000), baseline workers’ compensation (1.75%), and typical group health/401(k) benefits load (11.0%).',
    },
    {
      question: 'How does California daily and 7th-day overtime differ from federal FLSA?',
      answer:
        'California non-exempt employees earn 1.5× over 8 hours in a workday (up to 12 hours), over 40 hours in a workweek, and for the first 8 hours on a 7th consecutive workday in the workweek. Double time (2.0×) applies over 12 hours in a workday and beyond 8 hours on the 7th consecutive day.',
    },
    {
      question: 'When is a final paycheck due in California for fired versus quitting employees?',
      answer:
        'Involuntary terminations require payment of all earned wages and accrued vacation IMMEDIATELY on the date of discharge. Employees who resign with ≥72 hours’ notice must be paid on their final day; those quitting without notice must be paid within 72 hours. Late pay accrues up to 30 full days of waiting-time penalties.',
    },
    {
      question: 'Can California employers enforce “use-it-or-lose-it” vacation expiration policies?',
      answer:
        'No. Under California Labor Code §227.3, accrued vacation and combined PTO constitute earned wages that cannot be forfeited at year-end or upon separation. Employers may establish reasonable accrual caps to pause future accrual, but already-earned hours must always be paid out at exit.',
    },
    {
      question: 'How much paid sick leave does California mandate under SB 616?',
      answer:
        'California requires at least 5 days or 40 hours of paid sick leave per year for eligible employees working 30+ days in the state. Employers may front-load 40 hours annually or accrue at 1 hour per 30 worked (with a minimum 80-hour / 10-day accrual cap). Local cities such as San Francisco and Los Angeles may impose stricter rules.',
    },
    {
      question: 'Who must include pay scales in job postings and file CRD pay data reports?',
      answer:
        'Under SB 1162, employers with 15+ employees must include a good-faith pay scale in every job posting (and provide pay ranges upon request to current employees). Employers with 100+ payroll employees—or 100+ workers hired through labor contractors—must submit annual Pay Data Reports to the CA Civil Rights Department each May.',
    },
    {
      question: 'How does Cal-WARN differ from the federal WARN Act?',
      answer:
        'Cal-WARN applies to covered establishments employing 75+ full- or part-time employees within the preceding 12 months (lower than federal WARN’s 100-FTE threshold) and requires 60 days’ advance written notice for qualifying layoffs of 50+ employees in a 30-day period, regardless of percentage.',
    },
    {
      question: 'Do employee and job-applicant records fall under CCPA/CPRA privacy rights?',
      answer:
        'Yes. California permanently removed the HR data exemption. Covered employers must provide a Notice at Collection to applicants and employees and support rights to know, access, correct, delete (subject to legal retention exceptions), and limit sensitive personal data.',
    },
    {
      question: 'Are out-of-state non-compete agreements enforceable against California employees?',
      answer:
        'Generally no. Under SB 699 and AB 1076, post-employment non-compete agreements are void in California regardless of where or when they were signed, and employers face civil liability and attorney-fee exposure for attempting to enforce void clauses.',
    },
    {
      question: 'What remote-work expenses must California employers reimburse under Labor Code §2802?',
      answer:
        'California requires employers to reimburse employees for all necessary expenditures incurred in direct discharge of their duties—including a reasonable percentage of home internet, personal cell phone plans, and required home-office equipment for remote or hybrid workers.',
    },
  ],
  NY: [
    {
      question: 'What is the typical employer payroll burden in New York?',
      answer:
        'New York employers carry an estimated +24.1% burden above gross base salary, combining FICA (7.65%), FUTA (0.6%, verify credit reduction), NY UI & re-employment tax (3.1%), NY DBL & workers’ comp (1.75%), and typical benefits load (11.0%). NY Paid Family Leave (PFL) is generally funded by employee payroll deductions.',
    },
    {
      question: 'How many days’ notice does NY WARN require compared to federal WARN?',
      answer:
        'NY WARN requires 90 calendar days’ advance written notice—30 days longer than federal WARN—and applies to private employers with just 50+ full-time employees in New York (half the federal 100-FTE threshold) for qualifying layoffs of 25+ employees (33%+) or 250+ employees regardless of percentage.',
    },
    {
      question: 'Which employers are covered by New York’s statewide pay transparency law?',
      answer:
        'Employers with 4 or more employees must disclose a good-faith minimum and maximum salary range—plus an available job description—in every external advertisement and internal transfer/promotion opportunity physically performed in New York OR reporting to a NY supervisor/office.',
    },
    {
      question: 'How much paid sick leave must New York employers provide?',
      answer:
        'Tiered by headcount and net income: under 5 FTE (up to 40 hrs unpaid, or paid if net income >$1M); 5–99 FTE (up to 40 hrs paid/yr); and 100+ FTE (up to 56 hrs paid/yr). New York also mandates standalone paid prenatal personal leave (20 hrs/yr).',
    },
    {
      question: 'Must unused accrued vacation or PTO be paid out on termination in New York?',
      answer:
        'New York law allows employers to forfeit unused vacation/PTO at separation ONLY when that forfeiture policy is explicitly written and communicated in advance. If the handbook is silent or ambiguous, employers are generally required to pay out accrued earned vacation.',
    },
    {
      question: 'When is the final paycheck due after termination in New York?',
      answer:
        'For both voluntary resignations and involuntary terminations, New York requires paying all earned final wages no later than the employee’s next regularly scheduled payday. Employees may request payment by mail.',
    },
    {
      question: 'What is the New York WTPA Form LS 54 / LS 59 requirement?',
      answer:
        'Under the Wage Theft Prevention Act (Labor Law §195.1), employers must furnish a written pay-rate notice at hire (in English and the employee’s primary language if NYSDOL publishes a template), obtain a signed acknowledgment, and retain it for at least 6 years.',
    },
    {
      question: 'Does New York apply different minimum wage and exempt salary tiers Downstate vs. Upstate?',
      answer:
        'Yes. New York City, Long Island, and Westchester County carry higher statutory minimum wages and higher executive/administrative exempt salary thresholds than the remainder of New York State. Multi-location employers must code each employee’s exact work region.',
    },
    {
      question: 'What does NYC Local Law 144 require for AI hiring tools?',
      answer:
        'Employers using Automated Employment Decision Tools (AEDTs) to screen candidates or evaluate employees in New York City must undergo an annual independent bias audit, publish a public summary of the audit results, and notify NYC candidates at least 10 business days before use.',
    },
    {
      question: 'When is New York Form NYS-45 due each year?',
      answer:
        'Form NYS-45 (Quarterly Combined Withholding, Wage Reporting, and Unemployment Insurance Return) is due by the last day of the month following each calendar quarter close: April 30, July 31, October 31, and January 31.',
    },
  ],
  TX: [
    {
      question: 'What is the estimated employer payroll burden above base salary in Texas?',
      answer:
        'Texas averages a +21.8% employer burden above base salary: FICA (7.65%), FUTA (0.6%), Texas Workforce Commission (TWC) unemployment tax (2.05% avg. on the first $9,000/yr), optional/avg. workers’ compensation (0.5% office baseline), and typical benefits (11.0%). Texas has 0% state personal income tax.',
    },
    {
      question: 'How fast must an employer deliver a final paycheck after firing an employee in Texas?',
      answer:
        'Under the Texas Payday Law (Chapter 61), involuntarily discharged employees MUST receive final pay within 6 calendar days—weekends and holidays count toward that clock. Employees who voluntarily resign must be paid on the next regularly scheduled payday.',
    },
    {
      question: 'Are Texas cities allowed to enact local paid sick leave ordinances?',
      answer:
        'No. Texas state law preempts municipal paid sick leave mandates and similar local labor ordinances across Austin, Dallas, San Antonio, and Houston. Private employers follow their own written paid-leave policies alongside federal FMLA (50+ FTE) when covered.',
    },
    {
      question: 'Is workers’ compensation insurance mandatory for private employers in Texas?',
      answer:
        'No—Texas is the only state permitting private-sector employers to opt out as “non-subscribers” (with exceptions for certain public contracts). However, non-subscribers lose common-law negligence defenses, face uncapped injury lawsuit exposure, and must file annual DWC Form-005 notices.',
    },
    {
      question: 'Does Texas require daily overtime or a state minimum wage above the federal floor?',
      answer:
        'No. Texas follows the federal FLSA standard: non-exempt workers earn 1.5× their regular rate only after exceeding 40 hours worked in a 7-day workweek, and the state minimum wage tracks the federal $7.25/hr baseline.',
    },
    {
      question: 'Must Texas employers pay out unused accrued vacation or PTO upon separation?',
      answer:
        'Only if promised by a clear written company policy or employment agreement. Because Texas leaves PTO payout terms to written policy, handbooks should specify explicitly whether accrued hours are paid out, capped, or forfeited at exit.',
    },
    {
      question: 'Can Texas employers deduct damaged equipment or cash advances from a paycheck?',
      answer:
        'Only with prior written authorization signed by the employee specifying the purpose and amount of the deduction (unless ordered by a court or mandated by law, such as taxes or child support) under the Texas Payday Law.',
    },
    {
      question: 'What is the Texas TWC taxable wage base for state unemployment (SUTA)?',
      answer:
        'Texas levies TWC unemployment tax on the first $9,000 in gross wages paid to each employee per calendar year. Actual rates vary annually based on each employer’s experience rating.',
    },
    {
      question: 'Does Texas mandate pay transparency salary ranges in job postings?',
      answer:
        'No. Texas has no state statute requiring salary ranges in external job advertisements or internal postings, though employers must comply with federal equal-pay statutes and honor written offer letters.',
    },
    {
      question: 'When must Texas employers report new hires to the state?',
      answer:
        'Texas employers must report all newly hired and rehired W-2 employees to the Texas Office of the Attorney General (Employer New Hire Reporting) within 20 calendar days of the employee’s start date.',
    },
  ],
  WA: [
    {
      question: 'Why is Washington’s employer burden (+24.3%) nearly as high as California despite 0% state income tax?',
      answer:
        'While Washington has zero wage-income tax, employers face a high ESD unemployment taxable wage base (avg. 2.8%), mandatory state-fund hourly L&I industrial insurance (avg. 2.0%), WA PFML employer share (0.25% for 50+ FTE), FICA (7.65%), FUTA (0.6%), and typical benefits (11.0%)—totaling ~+24.3%.',
    },
    {
      question: 'What must Washington employers with 15+ FTE include in every job posting?',
      answer:
        'Under the Equal Pay and Opportunities Act (SB 5761), covered employers (15+ FTE with ≥1 WA employee) must disclose BOTH a wage scale or salary range AND a general description of all benefits and other compensation (health, 401(k), PTO, bonuses, equity) in external and internal job postings.',
    },
    {
      question: 'What is the difference between WA PFML and WA Cares Fund?',
      answer:
        'WA PFML provides up to 12–18 weeks of job-protected paid family and medical leave (employers with 50+ FTE contribute an employer share). WA Cares is a separate long-term care insurance program funded entirely by employee payroll deductions unless the worker holds an approved ESD exemption letter.',
    },
    {
      question: 'How does Washington’s Paid Sick Leave accrual work?',
      answer:
        'Employees accrue at least 1 hour of paid sick leave for every 40 hours worked, usable after 90 days of employment, with up to 40 hours of unused balance carried over annually into the next year. Seattle’s local ordinance may provide higher carryover and accrual rates by employer size.',
    },
    {
      question: 'How does Washington L&I workers’ compensation differ from other states?',
      answer:
        'Washington operates an exclusive state-run industrial insurance fund (unless an employer qualifies for self-insurance). Premiums are assessed per HOUR worked—not as a percentage of salary—making exact quarterly hours-worked tracking mandatory even for salaried exempt staff.',
    },
    {
      question: 'Can Washington employers stop withholding WA Cares premiums based on a verbal claim?',
      answer:
        'No. Employers must keep an official ESD-issued WA Cares exemption approval letter on file before ceasing payroll deductions. Stopping withholding without verified documentation leaves the employer liable for unwithheld premiums.',
    },
    {
      question: 'When is a final paycheck due in Washington?',
      answer:
        'For both voluntary resignations and involuntary terminations, Washington requires paying all final wages no later than the end of the established regular pay period (next regular payday).',
    },
    {
      question: 'How does Washington set its overtime-exempt salary threshold?',
      answer:
        'Washington ties its exempt salary floor directly to an annually rising multiplier of the state minimum wage—scaling upward each January until reaching 2.5× the state minimum wage in 2028—making it significantly higher than federal FLSA floors.',
    },
    {
      question: 'Are non-compete agreements enforceable in Washington State?',
      answer:
        'Non-competes in Washington are void unless the worker’s annualized earnings exceed a CPI-indexed statutory threshold (different floors apply to W-2 employees vs. 1099 contractors), and the restriction is disclosed no later than acceptance of the offer.',
    },
    {
      question: 'When are Washington ESD, PFML, WA Cares, and L&I quarterly reports due?',
      answer:
        'All four Washington quarterly wage-and-hours reports are due by the last day of the month following each calendar quarter close (April 30, July 31, October 31, and January 31).',
    },
  ],
  MA: [
    {
      question: 'What is the employer payroll burden benchmark in Massachusetts?',
      answer:
        'Massachusetts employers carry an estimated +23.9% burden above base salary: FICA (7.65%), FUTA (0.6%), MA DUA UI & EMAC (3.1% avg. on the $15,000 wage base plus health fee), MA PFML employer share (0.55% at 25+ covered lives), workers’ comp (1.0%), and typical benefits (11.0%).',
    },
    {
      question: 'What happens if a Massachusetts employer pays a terminated employee’s final check even one day late?',
      answer:
        'Under the Massachusetts Wage Act (G.L. c. 149, §148) and the Reuter ruling, involuntarily discharged employees must receive 100% of final wages and accrued vacation ON the exact day of termination. Any delay—even one day—triggers automatic mandatory treble (3×) damages plus attorney fees, with personal liability risk for corporate officers.',
    },
    {
      question: 'Why is the Massachusetts ABC test considered the toughest 1099 contractor test in the US?',
      answer:
        'Massachusetts presumes every worker is an employee unless the company satisfies ALL three prongs. Prong B requires proving the service performed is “outside the usual course of the business of the employer”—preventing companies from hiring 1099s to perform core revenue-generating or operational work.',
    },
    {
      question: 'How long can employees take paid leave under MA PFML?',
      answer:
        'Massachusetts Paid Family and Medical Leave provides up to 20 weeks of paid medical leave, up to 12 weeks of paid family bonding/care leave (26 weeks for military caregiver), and up to 26 combined weeks in a single benefit year. Employers with 25+ covered lives pay an employer share.',
    },
    {
      question: 'Are Massachusetts employers required to pay out accrued unused vacation at exit?',
      answer:
        'Yes. Under the Massachusetts Wage Act, earned unused vacation is treated strictly as wages and must be paid out in full on separation (same day if involuntary; next regular payday if voluntary quit).',
    },
    {
      question: 'Which employers must comply with Massachusetts pay transparency and EEO data reporting?',
      answer:
        'Employers with 25+ employees must disclose good-faith salary ranges in job postings and upon request to current employees/applicants. Employers with 100+ employees must submit annual aggregate EEO-1/3/4/5 wage-data reports by February 1.',
    },
    {
      question: 'How does Massachusetts Earned Sick Time work?',
      answer:
        'Workers earn 1 hour of sick time per 30 hours worked up to 40 hours per year. Earned sick time is PAID for employers with 11+ employees and UNPAID for employers with fewer than 11 employees.',
    },
    {
      question: 'Does Massachusetts allow non-compete agreements?',
      answer:
        'Only under strict limits of the Massachusetts Noncompetition Agreement Act (MNAA). Non-competes are banned for non-exempt employees, must be delivered with the formal offer or ≥10 business days before start, and require garden-leave pay (50% highest annualized base) or other mutually agreed consideration.',
    },
    {
      question: 'What is the Massachusetts Equal Pay Act (MEPA) self-evaluation safe harbor?',
      answer:
        'Employers that complete a good-faith, reasonable-scope pay-equity self-evaluation within the prior 3 years—and demonstrate reasonable progress toward closing identified gaps—qualify for a statutory affirmative defense against MEPA liability.',
    },
    {
      question: 'Can Massachusetts employers count 1099 workers toward the 25-covered-lives PFML employer-share threshold?',
      answer:
        'Yes. Massachusetts includes certain Massachusetts-based 1099-NEC individuals (when they represent >50% of an employer’s total workforce) alongside W-2 employees when calculating whether the employer crosses 25 covered individuals for MA PFML medical-leave employer contributions.',
    },
  ],
  FL: [
    {
      question: 'What is the typical employer payroll burden above base salary in Florida?',
      answer:
        'Florida averages a +21.9% employer burden: FICA (7.65%), FUTA (0.6%), FL Reemployment Tax (1.9% avg. on the first $7,000), office workers’ compensation (0.75%, mandatory at 4+ non-construction FTE), and typical benefits (11.0%). Florida levies 0% state personal income tax.',
    },
    {
      question: 'Which Florida employers are legally required to use E-Verify under SB 1718?',
      answer:
        'Since July 1, 2023, every private employer with 25 or more employees must enroll in federal E-Verify, verify every new hire’s work authorization within 3 business days of start date, retain records for 3 years, and certify compliance annually on their first state tax return.',
    },
    {
      question: 'What happens if a covered 25+ FTE Florida employer fails to comply with E-Verify?',
      answer:
        'If FloridaCommerce determines an employer failed to use E-Verify 3 times within a 24-month period, fines of $1,000 per day apply until compliance is cured, and state operating licenses or public contracts can be suspended.',
    },
    {
      question: 'When does Florida’s state minimum wage increase each year?',
      answer:
        'Unlike most states that adjust on January 1, Florida updates its state minimum wage annually on September 30. Under Amendment 2, it stepped up $1/hr yearly to $15.00/hr on September 30, 2026, followed by annual CPI indexing.',
    },
    {
      question: 'Can Miami, Tampa, or Orlando require higher local minimum wages or paid sick leave?',
      answer:
        'No. Florida state law preempts local municipal ordinances imposing paid sick leave, higher local minimum wages, or local heat-safety rules—keeping one uniform standard statewide.',
    },
    {
      question: 'When is workers’ compensation coverage mandatory in Florida?',
      answer:
        'Non-construction businesses with 4 or more employees (full- or part-time) must carry statutory workers’ compensation insurance. Construction-industry employers must carry coverage starting at just 1 employee.',
    },
    {
      question: 'Does Florida have a special final paycheck deadline after termination?',
      answer:
        'No. Florida has no dedicated final paycheck timing statute beyond federal FLSA requirements; standard best practice is paying all earned final wages on or before the next regular payday.',
    },
    {
      question: 'Does Florida require reporting newly engaged 1099 independent contractors?',
      answer:
        'Yes. Florida law requires reporting both new W-2 hires/rehires AND newly engaged independent contractors paid $600 or more within 20 days to the Florida New Hire Reporting Center.',
    },
    {
      question: 'What is the Florida Reemployment Tax (RT-6) taxable wage base?',
      answer:
        'Florida levies Reemployment Tax on the first $7,000 of gross wages paid to each employee per calendar year, filed quarterly on Form RT-6 via the Florida Department of Revenue.',
    },
    {
      question: 'Does Florida mandate pay transparency salary ranges in job postings?',
      answer:
        'No. Florida has no state pay-transparency posting statute or state paid family/medical leave program; employers rely on federal EEO, FMLA (50+ FTE), and internal compensation policies.',
    },
  ],
  IL: [
    {
      question: 'What is the typical employer payroll burden in Illinois above gross pay?',
      answer:
        'Illinois employers carry an estimated +23.4% burden: FICA (7.65%), FUTA (0.6%), IL IDES unemployment tax (3.15% avg.), office workers’ comp (1.0%), and typical group health/401(k) benefits load (11.0%).',
    },
    {
      question: 'How does the Illinois Paid Leave for All Workers Act (PLAWA) work?',
      answer:
        'Effective January 1, 2024, PLAWA entitles covered Illinois employees to earn up to 40 hours per year of paid leave (1 hour per 40 worked, or front-loaded) usable for ANY reason—no doctor’s note or justification required. Chicago and Cook County maintain separate local ordinances.',
    },
    {
      question: 'How is the City of Chicago’s paid leave law different from statewide PLAWA?',
      answer:
        'Chicago requires covered employers to provide BOTH up to 40 hours (5 days) of Paid Leave for any reason AND up to 40 hours (5 days) of Paid Sick Leave per 12-month period—effectively doubling the statewide PLAWA floor inside city limits.',
    },
    {
      question: 'What does Illinois HB 3129 pay transparency require starting in 2025?',
      answer:
        'Employers with 15+ employees must include a pay scale AND general description of benefits in job postings for roles performed in Illinois or reporting to an IL office/supervisor, AND notify current employees of promotion opportunities within 14 calendar days of posting externally.',
    },
    {
      question: 'Must Illinois employers pay out unused accrued vacation upon termination?',
      answer:
        'Yes. Under the Illinois Wage Payment and Collection Act (IWPCA), earned unused vacation time must be paid out on the employee’s final paycheck by the next regular payday. Unpaid final wages accrue mandatory 5% monthly statutory damages.',
    },
    {
      question: 'What is the Illinois Equal Pay Registration Certificate (EPRC)?',
      answer:
        'Private employers with 100+ employees in Illinois must apply for and renew an Equal Pay Registration Certificate every 2 years with IDOL, submitting employee-level wage/demographic data plus a signed officer compliance certification.',
    },
    {
      question: 'How does Illinois WARN differ from federal WARN?',
      answer:
        'Illinois WARN lowers the headcount threshold to 75+ full-time employees (vs. 100 under federal WARN) and requires 60 days’ advance written notice for covered plant closings or mass layoffs impacting 25+ employees (33%+) or 250+ employees.',
    },
    {
      question: 'Why must Illinois employers audit fingerprint and facial-recognition timeclocks under BIPA?',
      answer:
        'The Illinois Biometric Information Privacy Act requires prior written consent, a published retention/destruction policy, and strict security BEFORE scanning any biometric identifier. Violations carry statutory damages and private-right-of-action exposure.',
    },
    {
      question: 'What is Illinois HB 3773 regarding AI in employment decisions?',
      answer:
        'Effective January 1, 2026, HB 3773 amends the Illinois Human Rights Act to prohibit discriminatory AI use in hiring, promotion, discipline, or termination and requires employers to provide notice when AI is used in employment decisions.',
    },
    {
      question: 'Are annual sexual harassment prevention trainings mandatory in Illinois?',
      answer:
        'Yes. Every employer with 1+ employee in Illinois must deliver annual sexual harassment prevention training meeting IDHR minimum standards (with supplemental rules for bars and restaurants).',
    },
  ],
  CO: [
    {
      question: 'What is the estimated employer payroll burden above base salary in Colorado?',
      answer:
        'Colorado employers carry an estimated +23.6% burden: FICA (7.65%), FUTA (0.6%), CO UI premium (2.9% avg.), CO FAMLI employer share (0.45% for 10+ total FTE), office workers’ compensation (1.0%), and typical benefits load (11.0%).',
    },
    {
      question: 'Why is Colorado’s pay transparency law (EPEWA) considered the strictest in the nation?',
      answer:
        'It applies to employers with just 1 employee in Colorado—including nationwide remote ads that do not exclude CO—requiring a good-faith salary range, general benefits summary, anticipated application close date, internal job-opportunity notices, AND post-selection hire announcements.',
    },
    {
      question: 'Are “use-it-or-lose-it” vacation policies legal in Colorado?',
      answer:
        'No. Following the Colorado Supreme Court’s Nieto v. Clark’s Market ruling, ALL earned unused vacation pay vests permanently—it cannot be forfeited at year-end or upon termination and must be paid out in full on the final paycheck.',
    },
    {
      question: 'How does Colorado FAMLI paid leave funding work?',
      answer:
        'CO FAMLI provides up to 12 weeks of job-protected paid family and medical leave (plus 4 extra weeks for pregnancy complications). All employers collect the employee share; employers with 10+ total company FTE also contribute the 0.45% employer share quarterly via My FAMLI+.',
    },
    {
      question: 'When is a final paycheck due for fired employees in Colorado?',
      answer:
        'Involuntary terminations require IMMEDIATE payment of all earned wages and unused vacation (within 6 hours of the next business day’s accounting opening if payroll is closed). Voluntary resignations are paid on the next regular scheduled payday.',
    },
    {
      question: 'How does Colorado’s daily overtime rule under the COMPS Order work?',
      answer:
        'Non-exempt Colorado workers earn 1.5× overtime pay when working more than 40 hours in a workweek, more than 12 hours in a single workday, OR more than 12 consecutive hours (plus paid 10-minute rest breaks per 4 hours worked).',
    },
    {
      question: 'How much paid sick leave does Colorado’s Healthy Families and Workplaces Act (HFWA) mandate?',
      answer:
        'Colorado requires 1 hour of paid sick leave per 30 hours worked, up to 48 hours per year, usable for medical care, mental health, bereavement, safe-time needs, and qualifying public-health or weather/evacuation closures.',
    },
    {
      question: 'What does Colorado’s Job Application Fairness Act prohibit?',
      answer:
        'Employers cannot ask job applicants for date of birth, graduation dates, attendance dates, or other age-identifying indicators on initial employment applications (with narrow exceptions for bona fide age requirements).',
    },
    {
      question: 'Does Colorado enforce non-compete agreements for standard salaried staff?',
      answer:
        'No. Non-competes are void for workers earning below CDLE’s annually indexed “highly compensated employee” threshold, require 14 days’ advance written notice prior to start date, and must protect legitimate trade secrets.',
    },
    {
      question: 'When are Colorado My FAMLI+ and UI quarterly wage reports due?',
      answer:
        'Both Colorado unemployment insurance and My FAMLI+ quarterly wage-and-premium reports are due by the last day of the month following each calendar quarter close (April 30, July 31, October 31, and January 31).',
    },
  ],
  NJ: [
    {
      question: 'What is the typical employer payroll burden above base salary in New Jersey?',
      answer:
        'New Jersey employers carry an estimated +24.0% burden: FICA (7.65%), FUTA (0.6%), combined NJ UI/TDI/Workforce Dev. (3.75% avg. on NJ’s high taxable wage base), workers’ compensation (1.0%), and typical benefits load (11.0%).',
    },
    {
      question: 'How does NJ Mini-WARN mandatory severance work?',
      answer:
        'New Jersey is the first US state mandating statutory severance for mass layoffs. Covered employers (100+ total company FTE) conducting qualifying layoffs affecting 50+ NJ employees statewide owe 90 days’ advance notice AND unconditional severance of 1 week per full year of service—no waiver allowed.',
    },
    {
      question: 'What is the penalty for missing the 90-day NJ Mini-WARN notice window?',
      answer:
        'Employers that fail to provide the full 90 calendar days’ advance written notice owe an ADDITIONAL 4 weeks of severance pay per affected employee on top of the baseline 1 week per full year of service.',
    },
    {
      question: 'Can a New Jersey employer condition mandatory NJ WARN severance on signing a release agreement?',
      answer:
        'No. Because the 1 week per year of service is owed unconditionally by statute, employers seeking a signed general release or separation agreement must offer additional discretionary consideration above the statutory NJ WARN payout.',
    },
    {
      question: 'What does New Jersey’s Pay Transparency Law (effective June 2025) require?',
      answer:
        'Employers with 10+ employees over 20+ calendar weeks must disclose hourly wages or a salary range PLUS a general description of benefits and other compensation in job postings, and make reasonable efforts to notify current departmental staff of promotional opportunities.',
    },
    {
      question: 'How does NJFLA differ from federal FMLA for parental and family leave?',
      answer:
        'NJFLA (30+ total FTE) provides 12 weeks of unpaid job-protected leave strictly for bonding or caring for family members—NOT for the employee’s own medical condition. Consequently, a birthing parent can sometimes take federal FMLA/NJ TDI for medical recovery and then stack NJFLA bonding leave sequentially.',
    },
    {
      question: 'How much Earned Sick Leave does New Jersey mandate?',
      answer:
        'New Jersey employees accrue 1 hour of paid Earned Sick Leave per 30 hours worked, up to 40 hours per year (with up to 40 hours carryover or optional payout offer at year-end). Local municipal sick-leave ordinances are preempted.',
    },
    {
      question: 'Must New Jersey employers pay out unused accrued PTO/vacation on separation?',
      answer:
        'Only if promised by written company policy, handbook, or employment agreement. When not required by policy, final paychecks (due by the next regular payday) include all earned wages, commissions, and bonuses.',
    },
    {
      question: 'Does New Jersey have income-tax reciprocity with Pennsylvania or New York?',
      answer:
        'New Jersey maintains income-tax reciprocity with Pennsylvania (simplifying Delaware River commuter withholding), but does NOT have reciprocity with New York—requiring careful NY/NJ withholding and tax-credit tracking for Hudson commuters.',
    },
    {
      question: 'Which quarterly payroll forms do New Jersey employers file?',
      answer:
        'Employers submit Form NJ-927 (combined state income tax withholding, UI, TDI, FLI, and Workforce Development return) and Form WR-30 (employee-level quarterly wage report) by the last day of the month following each quarter close.',
    },
  ],
};
