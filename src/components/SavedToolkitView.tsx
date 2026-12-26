import React from 'react';
import {
  ArrowRight,
  Bookmark,
  Download,
  Trash2,
} from 'lucide-react';
import { NavSection, SavedItem, SavedItemKind } from '../types/hr';
import { downloadCSV } from '../utils/export';

interface SavedToolkitViewProps {
  savedItems: SavedItem[];
  onRemove: (id: string) => void;
  onClear: () => void;
  onOpenItem: (item: SavedItem) => void;
  onNavigate: (section: NavSection) => void;
}

const KIND_LABELS: Record<SavedItemKind, string> = {
  tool: 'HR Calculator',
  country: 'State Playbook',
  template: 'HR Document Template',
  update: 'Regulatory Brief',
};

export const SavedToolkitView: React.FC<SavedToolkitViewProps> = ({
  savedItems,
  onRemove,
  onClear,
  onOpenItem,
  onNavigate,
}) => {
  const handleExportBookmarks = () => {
    downloadCSV(
      'peopleofficer-saved-toolkit.csv',
      ['Type', 'Title', 'Details', 'Jurisdiction', 'Saved Date'],
      savedItems.map((item) => [
        KIND_LABELS[item.kind],
        item.title,
        item.subtitle,
        item.country ?? 'US_FED',
        item.savedAt.slice(0, 10),
      ])
    );
  };

  return (
    <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-8">
        <div className="max-w-2xl">
          <div className="text-xs text-slate-500 mb-2">
            Personal HR Workspace · Stored Locally in Your Browser · Zero Account Required
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 text-balance">
            Saved HR Toolkit &amp; Compliance Reading List
          </h1>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Pin calculators, US federal and state statutory playbooks, HR templates, and regulatory briefs to keep your team’s active workflows one click away.
          </p>
        </div>

        {savedItems.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleExportBookmarks}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Export List (.csv)</span>
            </button>
            <button
              type="button"
              onClick={onClear}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-red-700 bg-white border border-red-200 hover:bg-red-50 rounded-lg cursor-pointer whitespace-nowrap"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clear All</span>
            </button>
          </div>
        )}
      </div>

      {savedItems.length === 0 ? (
        <div className="p-10 bg-white border border-slate-200 rounded-xl text-center space-y-5">
          <div className="mx-auto w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-blue-950">
            <Bookmark className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="max-w-md mx-auto space-y-1.5">
            <h2 className="font-display text-xl font-semibold text-slate-950">
              Your Saved Toolkit is empty
            </h2>
            <p className="text-sm text-slate-600">
              Click &ldquo;Save&rdquo; on any calculator, state playbook, HR document template, or regulatory brief to build your local workspace.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('tools')}
              className="px-4 py-2 text-xs font-semibold text-white bg-blue-950 hover:bg-blue-900 rounded-lg cursor-pointer"
            >
              Browse HR Calculators
            </button>
            <button
              type="button"
              onClick={() => onNavigate('templates')}
              className="px-4 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer"
            >
              Open Document Templates
            </button>
            <button
              type="button"
              onClick={() => onNavigate('countries')}
              className="px-4 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer"
            >
              Explore State Playbooks
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {savedItems.map((item) => (
            <article
              key={item.id}
              className="p-5 bg-white border border-slate-200 rounded-xl flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="text-xs text-slate-500">
                  {KIND_LABELS[item.kind]} · {item.country ?? 'US_FED'} · Saved {item.savedAt.slice(0, 10)}
                </div>
                <h2 className="font-display text-lg font-semibold text-slate-950 leading-snug">
                  {item.title}
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed">{item.subtitle}</p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onRemove(item.id)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-red-700 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Remove</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenItem(item)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-900 hover:underline cursor-pointer"
                >
                  <span>Open Item</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
