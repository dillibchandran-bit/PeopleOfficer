import React from 'react';
import { AdSenseConfig } from '../../types/jobs';

interface AdSlotProps {
  config: AdSenseConfig | null;
  slot: 'headerAd' | 'inFeedAd' | 'detailSidebarAd' | 'footerAd';
  label?: string;
}

export const AdSlot: React.FC<AdSlotProps> = ({ config, slot, label = 'Sponsored' }) => {
  if (!config || !config.enabled || !config[slot]) return null;

  return (
    <aside
      aria-label="Advertisement"
      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-center"
    >
      <div className="text-[11px] font-medium text-slate-500 mb-1">
        {label} {config.testMode ? '· Test Slot' : ''}
      </div>
      <div className="text-xs text-slate-500 font-mono">
        {config.publisherId
          ? `Ad unit (${slot}) · ${config.publisherId}`
          : `Ad unit (${slot}) ready for publisher ID`}
      </div>
    </aside>
  );
};
