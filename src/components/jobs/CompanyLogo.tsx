import React, { useEffect, useMemo, useState } from 'react';
import {
  buildFallbackLogoUrl,
  buildLightweightLogoUrl,
  getAvatarColorClass,
  getCompanyInitials,
} from '../../utils/jobHelpers';
import { sanitizeExternalUrl } from '../../utils/jobSanitizer';

interface CompanyLogoProps {
  company: string;
  logoUrl?: string;
  companyWebsite?: string;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES: Record<NonNullable<CompanyLogoProps['size']>, string> = {
  sm: 'w-9 h-9 text-xs rounded-lg',
  md: 'w-11 h-11 text-sm rounded-lg',
  lg: 'w-14 h-14 text-base rounded-xl',
};

const PIXEL_SIZES: Record<NonNullable<CompanyLogoProps['size']>, number> = {
  sm: 36,
  md: 44,
  lg: 56,
};

export const CompanyLogo: React.FC<CompanyLogoProps> = ({
  company,
  logoUrl,
  companyWebsite,
  size = 'md',
}) => {
  const candidates = useMemo(() => {
    const list: string[] = [];
    const safeExplicit = sanitizeExternalUrl(logoUrl);
    const primaryCdn = buildLightweightLogoUrl(companyWebsite, 128);
    const fallbackCdn = buildFallbackLogoUrl(companyWebsite);

    if (safeExplicit) list.push(safeExplicit);
    if (primaryCdn && !list.includes(primaryCdn)) list.push(primaryCdn);
    if (fallbackCdn && !list.includes(fallbackCdn)) list.push(fallbackCdn);
    return list;
  }, [logoUrl, companyWebsite]);

  const [attemptIdx, setAttemptIdx] = useState(0);

  useEffect(() => {
    setAttemptIdx(0);
  }, [candidates]);

  const currentSrc = candidates[attemptIdx];

  if (currentSrc) {
    const px = PIXEL_SIZES[size];
    return (
      <div
        className={`${SIZE_CLASSES[size]} shrink-0 bg-white border border-slate-200 flex items-center justify-center overflow-hidden p-1.5`}
      >
        <img
          src={currentSrc}
          alt={`${company} logo`}
          width={px}
          height={px}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          onError={() => setAttemptIdx((prev) => prev + 1)}
          className="w-full h-full object-contain rounded-sm"
        />
      </div>
    );
  }

  return (
    <div
      className={`${SIZE_CLASSES[size]} ${getAvatarColorClass(company)} shrink-0 flex items-center justify-center font-semibold tracking-tight select-none`}
      aria-label={`${company} monogram`}
    >
      {getCompanyInitials(company)}
    </div>
  );
};
