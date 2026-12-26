import React, { useState } from 'react';
import { getAvatarColorClass, getCompanyInitials } from '../../utils/jobHelpers';
import { sanitizeExternalUrl } from '../../utils/jobSanitizer';

interface CompanyLogoProps {
  company: string;
  logoUrl?: string;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES: Record<NonNullable<CompanyLogoProps['size']>, string> = {
  sm: 'w-9 h-9 text-xs rounded-lg',
  md: 'w-11 h-11 text-sm rounded-lg',
  lg: 'w-14 h-14 text-base rounded-xl',
};

export const CompanyLogo: React.FC<CompanyLogoProps> = ({
  company,
  logoUrl,
  size = 'md',
}) => {
  const [failed, setFailed] = useState(false);
  const safeSrc = sanitizeExternalUrl(logoUrl);
  const showImg = Boolean(safeSrc) && !failed;

  if (showImg) {
    return (
      <div
        className={`${SIZE_CLASSES[size]} shrink-0 bg-white border border-slate-200 flex items-center justify-center overflow-hidden p-1`}
      >
        <img
          src={safeSrc}
          alt={`${company} logo`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className="w-full h-full object-contain"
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
