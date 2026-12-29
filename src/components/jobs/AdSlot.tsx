import React from 'react';
import { AdSenseConfig } from '../../types/jobs';

interface AdSlotProps {
  config: AdSenseConfig | null;
  slot: 'headerAd' | 'inFeedAd' | 'detailSidebarAd' | 'footerAd';
  label?: string;
}

export const AdSlot: React.FC<AdSlotProps> = ({ config, slot, label = 'Advertisement' }) => {
  if (!config || !config.enabled || !config[slot]) return null;

  return (
    <aside
      aria-label="Advertisement"
      className="my-4 w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-center"
    >
      <div className="text-[11px] font-medium uppercase tracking-wider text-slate-500 mb-1">
        {label} {config.testMode ? '· Test Slot' : ''}
      </div>
      <div className="text-xs text-slate-500 font-mono min-h-[24px] flex items-center justify-center">
        {config.publisherId
          ? `Ad unit (${slot}) · ${config.publisherId}`
          : `Ad unit (${slot}) ready for publisher ID`}
      </div>
    </aside>
  );
};
