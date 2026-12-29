import React from 'react';
import { Cookie, X } from 'lucide-react';
import { NavSection } from '../types/hr';

interface CookieConsentBannerProps {
  isOpen: boolean;
  hasGpcSignal: boolean;
  onAcceptAll: () => void;
  onEssentialOnly: () => void;
  onClose: () => void;
  onNavigate: (section: NavSection) => void;
}

export const CookieConsentBanner: React.FC<CookieConsentBannerProps> = ({
  isOpen,
  hasGpcSignal,
  onAcceptAll,
  onEssentialOnly,
  onClose,
  onNavigate,
}) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie and Advertising Preferences"
      className="no-print fixed inset-x-0 bottom-0 z-50 p-4 sm:p-5 pointer-events-none"
    >
      <div className="pointer-events-auto max-w-[1040px] mx-auto bg-white border border-slate-300 rounded-xl shadow-lg p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <Cookie className="w-5 h-5 text-blue-900 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1.5">
              <h2 className="text-sm font-semibold text-slate-950">
                Privacy &amp; Cookie Preferences
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed max-w-2xl">
                PeopleOfficer runs all HR calculators and CSV roster analyses locally in your browser. We use essential browser storage for saved bookmarks and, when enabled, third-party advertising cookies (including Google AdSense) to keep this reference free. You may choose essential storage only or accept advertising cookies, and change your choice anytime.{' '}
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate('cookies');
                  }}
                  className="text-blue-900 font-medium hover:underline cursor-pointer"
                >
                  Manage in Cookie Policy
                </button>{' '}
                ·{' '}
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate('privacy');
                  }}
                  className="text-blue-900 font-medium hover:underline cursor-pointer"
                >
                  Privacy Policy
                </button>
              </p>
              {hasGpcSignal && (
                <p className="text-[11px] font-medium text-emerald-800">
                  Global Privacy Control (GPC) browser signal detected — non-essential advertising cookies default to off.
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close privacy banner"
            className="p-1 text-slate-400 hover:text-slate-700 rounded cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onEssentialOnly}
            className="px-4 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={onAcceptAll}
            className="px-4 py-2 text-xs font-semibold text-white bg-blue-950 hover:bg-blue-900 rounded-lg transition-colors cursor-pointer"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
};
