/**
 * PeopleOfficer Periodic Feed Synchronizer (US Federal & State Regulatory Pipeline)
 *
 * Fetches authoritative US federal labor/tax RSS feeds,
 * converts new items into structured "What Changed / Who Is Affected / HR Action Checklist"
 * briefs using Gemini Free Tier (server-side only via GitHub Secrets),
 * and writes public/data/hr-updates.json for auto-deployment.
 */

import fs from 'fs';
import path from 'path';
import { GoogleGenAI } from '@google/genai';

const OUTPUT_FILE = path.resolve(process.cwd(), 'public', 'data', 'hr-updates.json');

const AUTHORITATIVE_FEEDS = [
  {
    country: 'US_FED',
    authority: 'U.S. Department of Labor (DOL)',
    url: 'https://www.dol.gov/rss/releases.xml',
  },
  {
    country: 'US_FED',
    authority: 'Internal Revenue Service (IRS) – Newsroom',
    url: 'https://www.irs.gov/downloads/rss/irs-news-releases.xml',
  },
  {
    country: 'US_FED',
    authority: 'U.S. EEOC Newsroom',
    url: 'https://www.eeoc.gov/newsroom/rss.xml',
  },
];

function extractTag(xml, tag) {
  const match = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i'));
  return match ? match[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/<[^>]+>/g, '').trim() : '';
}

function parseFeedItems(xml, feedMeta) {
  const blocks = xml.match(/<(item|entry)\b[\s\S]*?<\/\1>/gi) || [];
  return blocks.slice(0, 4).map((block) => {
    const title = extractTag(block, 'title');
    const linkMatch = block.match(/<link[^>]*href=["']([^"']+)["']/i);
    const link = linkMatch ? linkMatch[1] : extractTag(block, 'link');
    const summary = extractTag(block, 'description') || extractTag(block, 'summary');
    const pubDate = extractTag(block, 'pubDate') || extractTag(block, 'updated') || new Date().toISOString();

    return {
      country: feedMeta.country,
      authority: feedMeta.authority,
      title,
      link,
      rawSummary: summary.slice(0, 500),
      publishedAt: pubDate,
    };
  }).filter((item) => item.title && item.link);
}

async function fetchAllFeeds() {
  const collected = [];
  for (const feed of AUTHORITATIVE_FEEDS) {
    try {
      const res = await fetch(feed.url, {
        headers: { 'User-Agent': 'PeopleOfficer-FeedSync/1.0' },
        signal: AbortSignal.timeout(10000),
      });
      if (!res.ok) continue;
      const xml = await res.text();
      collected.push(...parseFeedItems(xml, feed));
    } catch (err) {
      console.warn(`Skipped feed ${feed.authority}: ${err.message}`);
    }
  }
  return collected;
}

async function enrichWithGemini(rawItems) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || rawItems.length === 0) return [];

  const ai = new GoogleGenAI({ apiKey });
  const prompt = `You are a Senior US HR Editorial Analyst for PeopleOfficer.
Convert the following official US federal/state labor or tax feed items into concise, factual, non-speculative HR Action Briefs.
Keep every sourceUrl exact. Never invent laws or numbers not present in the input.

Input items:
${JSON.stringify(rawItems, null, 2)}

Return ONLY a valid JSON array with objects matching:
{
  "id": "unique-kebab-id",
  "country": "US_FED" | "CA" | "NY" | "TX" | "WA" | "MA" | "FL" | "IL" | "CO" | "NJ",
  "category": "Compliance" | "Payroll & Tax" | "Talent & Mobility" | "Workplace Policy",
  "title": "Clean editorial headline (<= 95 chars)",
  "authority": "Official issuing body",
  "sourceUrl": "Exact link from input",
  "effectiveDate": "YYYY-MM-DD or Rolling",
  "publishedDate": "YYYY-MM-DD",
  "whatChanged": "1-2 sentence factual explanation",
  "whoAffected": "Clear description of affected US employers/roles",
  "actionChecklist": ["Step 1", "Step 2", "Step 3"]
}`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: { responseMimeType: 'application/json' },
  });

  const text = response.text?.trim() || '[]';
  return JSON.parse(text);
}

async function main() {
  let existing = { lastSyncedAt: new Date().toISOString(), items: [] };
  if (fs.existsSync(OUTPUT_FILE)) {
    existing = JSON.parse(fs.readFileSync(OUTPUT_FILE, 'utf-8'));
  }

  const rawItems = await fetchAllFeeds();
  if (rawItems.length === 0) {
    console.log('No live RSS items fetched; preserving verified dataset.');
    return;
  }

  const seenLinks = new Set(existing.items.map((i) => i.sourceUrl));
  const freshRaw = rawItems.filter((item) => !seenLinks.has(item.sourceUrl));
  if (freshRaw.length === 0) {
    console.log('All fetched items already exist in hr-updates.json.');
    return;
  }

  const enriched = await enrichWithGemini(freshRaw.slice(0, 8));
  const merged = [...enriched, ...existing.items].slice(0, 30);

  const payload = {
    lastSyncedAt: new Date().toISOString(),
    syncCadence: 'Every 6 hours from official US federal & state labor bulletins',
    items: merged,
  };

  fs.mkdirSync(path.dirname(OUTPUT_FILE), { recursive: true });
  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(payload, null, 2) + '\n', 'utf-8');
  console.log(`Updated ${OUTPUT_FILE} with ${enriched.length} new briefs.`);
}

main().catch((err) => {
  console.error('Sync failed:', err);
  process.exit(1);
});
