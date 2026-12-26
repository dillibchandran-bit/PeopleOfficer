# PeopleOfficer — Global HR Tools, Formulas & Regulatory Intelligence

**PeopleOfficer** is a zero-cost-ready Global & Country-Wise Human Resources Intelligence platform built for Google Search Content Quality (E-E-A-T / YMYL rigor), Google AdSense readiness, and static + scheduled deployment on **GitHub + Cloudflare Pages**.

## Architecture Overview

1. **Interactive HR Tools & Calculators (`src/components/Calculators.tsx`, `src/data/tools.ts`)**
   - Attrition & Cost-of-Turnover Calculator
   - Country-Wise Statutory Gratuity & Severance Calculator (India 15/26, UAE Federal Decree-Law 33, UK Age-Band Redundancy)
   - True Employer Burden & CTC Calculator (EPF/ESIC, US FICA/FUTA, UK Employer NI, UAE GPSSA/DEWS, Singapore CPF)
   - Compa-Ratio & Merit Increase Matrix
   - Cost-per-Hire & Recruiting Efficiency
   - Overtime & Prorated Salary Calculator
   - eNPS & Bradford Factor Absence Tracker
   - **Zero-Upload Local CSV Roster & Pay-Equity Analyzer** (runs 100% locally in browser memory)

2. **Country Playbooks, Side-by-Side Comparator & `.ics` Calendar (`src/data/countries.ts`)**
   - Jurisdictions: **Global**, **India (INR)**, **United States (USD)**, **United Kingdom (GBP)**, **United Arab Emirates (AED)**, and **Singapore (SGD)**.
   - Exportable `.ics` statutory filing reminders for Google Calendar and Outlook.

3. **Zero-Cost Automated Regulatory Updates (`scripts/sync-hr-updates.mjs`, `.github/workflows/sync-hr-updates.yml`)**
   - Runs every 6 hours on GitHub Actions, fetches official labor ministry RSS bulletins (ILO, US DOL, UK GOV.UK, India PIB), structures summaries server-side via Gemini (`@google/genai`), and commits updates to `public/data/hr-updates.json`.

---

## Local Development

```bash
npm install
npm run dev
```

App runs on `http://localhost:3000`.

---

## Zero-Cost Deployment (GitHub + Cloudflare Pages)

1. **Push to GitHub & Set Secret**
   - Add `GEMINI_API_KEY` in GitHub Repository **Settings → Secrets and variables → Actions** to enable the 6-hourly regulatory feed workflow.
2. **Deploy Staging on Cloudflare Pages (`*.pages.dev`)**
   - Connect your GitHub repository in **Cloudflare Dashboard → Workers & Pages → Create → Pages**.
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Note: `public/robots.txt` defaults to `Disallow: /` so your temporary `*.pages.dev` staging subdomain is never duplicate-indexed.
3. **Promote to Your Custom `.com` Domain & Apply for Google AdSense**
   - Bind your custom domain (e.g., `PeopleOfficer.com`) in Cloudflare Pages **Custom Domains**.
   - Update `public/robots.txt` to `Allow: /` and `Sitemap: https://peopleofficer.com/sitemap.xml`.
   - Update URLs in `index.html` and `public/sitemap.xml` to your custom domain.
   - Replace the placeholder publisher ID in `public/ads.txt` with your real Google AdSense `pub-XXXXXXXXXXXXXXXX` ID.
   - Verify domain ownership in Google Search Console, submit `sitemap.xml`, and submit for AdSense review.
