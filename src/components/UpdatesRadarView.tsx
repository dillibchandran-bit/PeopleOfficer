import React, { useState } from 'react';
import { COUNTRY_LIST } from '../data/countries';
import { CountryCode, HRUpdateItem, SavedItem } from '../types/hr';
import { Bookmark, Check, Copy, ExternalLink, RefreshCw, Share2 } from 'lucide-react';

interface UpdatesRadarViewProps {
  items: HRUpdateItem[];
  lastSyncedAt: string;
  syncCadence: string;
  activeCountry: CountryCode;
  onRefresh: () => Promise<void>;
  isRefreshing: boolean;
  isSaved?: (id: string) => boolean;
  onToggleSave?: (item: Omit<SavedItem, 'savedAt'>) => void;
}

const CATEGORIES = ['All', 'Compliance', 'Payroll & Tax', 'Talent & Mobility', 'Workplace Policy'] as const;

export const UpdatesRadarView: React.FC<UpdatesRadarViewProps> = ({
  items,
  lastSyncedAt,
  syncCadence,
  activeCountry,
  onRefresh,
  isRefreshing,
  isSaved,
  onToggleSave,
}) => {
  const [countryFilter, setCountryFilter] = useState<'ALL' | CountryCode>(
    activeCountry === 'US_FED' ? 'ALL' : activeCountry
  );
  const [categoryFilter, setCategoryFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [sharedId, setSharedId] = useState<string | null>(null);

  const filtered = items.filter((item) => {
    const countryMatch = countryFilter === 'ALL' || item.country === countryFilter;
    const catMatch = categoryFilter === 'All' || item.category === categoryFilter;
    return countryMatch && catMatch;
  });

  const formattedSync = lastSyncedAt
    ? new Date(lastSyncedAt).toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : 'Recently';

  const handleCopyMemo = (item: HRUpdateItem) => {
    const memo = [
      `HR POLICY & COMPLIANCE BRIEF (${item.country})`,
      `Subject: ${item.title}`,
      `Authority: ${item.authority} | Effective: ${item.effectiveDate}`,
      '',
      `Summary of Change:\n${item.whatChanged}`,
      '',
      `Impacted Teams:\n${item.whoAffected}`,
      '',
      'Action Checklist:',
      ...item.actionChecklist.map((step, idx) => `${idx + 1}. ${step}`),
      '',
      `Official Source: ${item.sourceUrl}`,
      'Prepared via PeopleOfficer Regulatory Radar',
    ].join('\n');

    navigator.clipboard.writeText(memo);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const handleShareBrief = (item: HRUpdateItem) => {
    const shareUrl = `${window.location.origin}/?tab=updates&country=${item.country}`;
    navigator.clipboard.writeText(shareUrl);
    setSharedId(item.id);
    setTimeout(() => setSharedId(null), 1800);
  };

  return (
    <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-8">
        <div className="max-w-2xl">
          <div className="text-xs text-slate-500 mb-2">
            Regulatory Briefs · {syncCadence} · Last Updated: {formattedSync}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 text-balance">
            US HR News &amp; Federal/State Regulatory Briefs
          </h1>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Structured regulatory summaries sourced from DOL, IRS, EEOC, and state labor agencies—highlighting what changed, who is affected, and concrete HR action items.
          </p>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          disabled={isRefreshing}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors shrink-0 cursor-pointer disabled:opacity-60"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} aria-hidden="true" />
          <span>{isRefreshing ? 'Checking Updates...' : 'Refresh Briefs'}</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
          <button
            type="button"
            onClick={() => setCountryFilter('ALL')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
              countryFilter === 'ALL' ? 'bg-white text-slate-950 font-semibold shadow-xs' : 'text-slate-600 hover:text-slate-950'
            }`}
          >
            All US Jurisdictions
          </button>
          {COUNTRY_LIST.map((c) => (
            <button
              key={c.code}
              type="button"
              onClick={() => setCountryFilter(c.code)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                countryFilter === c.code ? 'bg-white text-slate-950 font-semibold shadow-xs' : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              {c.shortLabel}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                categoryFilter === cat ? 'bg-white text-slate-950 font-semibold shadow-xs' : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Updates Feed */}
      {filtered.length === 0 ? (
        <div className="p-10 bg-white border border-slate-200 rounded-xl text-center space-y-3">
          <p className="text-sm text-slate-600">No regulatory briefs match your current region and topic filter.</p>
          <button
            type="button"
            onClick={() => {
              setCountryFilter('ALL');
              setCategoryFilter('All');
            }}
            className="px-4 py-2 text-xs font-semibold text-white bg-blue-950 rounded-lg cursor-pointer"
          >
            Show All Updates
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filtered.map((item) => {
            const saveKey = `update:${item.id}`;
            const bookmarked = isSaved ? isSaved(saveKey) : false;

            return (
              <article key={item.id} className="p-6 bg-white border border-slate-200 rounded-xl flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="text-xs text-slate-500">
                    {item.country} · {item.category} · Published {item.publishedDate} · Effective {item.effectiveDate}
                  </div>
                  <h2 className="font-display text-xl font-semibold text-slate-950 leading-snug">
                    {item.title}
                  </h2>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {item.whatChanged}
                  </p>
                  <div className="text-xs text-slate-600 pt-1">
                    <span className="font-semibold text-slate-900">Who Is Affected: </span>
                    {item.whoAffected}
                  </div>

                  <div className="pt-3 border-t border-slate-100 space-y-2">
                    <div className="text-xs font-semibold text-slate-900">HR Action Checklist</div>
                    <ul className="space-y-1.5 text-xs text-slate-700 list-disc list-inside">
                      {item.actionChecklist.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                    <span className="text-slate-500 truncate max-w-[70%]">{item.authority}</span>
                    <a
                      href={item.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-blue-900 hover:underline shrink-0"
                    >
                      <span>Official Source</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  <div className="no-print flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handleCopyMemo(item)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-md cursor-pointer transition-colors"
                    >
                      {copiedId === item.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{copiedId === item.id ? 'Memo Copied' : 'Copy Policy Memo'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleShareBrief(item)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-md cursor-pointer transition-colors"
                    >
                      {sharedId === item.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                      ) : (
                        <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{sharedId === item.id ? 'Link Copied' : 'Share Link'}</span>
                    </button>

                    {onToggleSave && (
                      <button
                        type="button"
                        onClick={() =>
                          onToggleSave({
                            id: saveKey,
                            kind: 'update',
                            title: item.title,
                            subtitle: `${item.country} · ${item.category} · Effective ${item.effectiveDate}`,
                            targetId: item.id,
                            country: item.country,
                          })
                        }
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold border rounded-md cursor-pointer transition-colors ${
                          bookmarked
                            ? 'bg-blue-950 text-white border-blue-950'
                            : 'text-slate-700 bg-white border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{bookmarked ? 'Saved' : 'Save'}</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
