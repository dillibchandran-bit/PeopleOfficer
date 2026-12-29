import { useCallback, useEffect, useState } from 'react';

export type CookieConsentStatus = 'accepted' | 'essential';

export interface CookieConsentRecord {
  status: CookieConsentStatus;
  updatedAt: string;
  gpcApplied: boolean;
}

export const COOKIE_CONSENT_KEY = 'peopleofficer_cookie_consent_v1';

function detectGpcSignal(): boolean {
  if (typeof navigator === 'undefined') return false;
  return Boolean((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl);
}

function readStoredConsent(): CookieConsentRecord | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookieConsentRecord>;
    if (parsed.status === 'accepted' || parsed.status === 'essential') {
      return {
        status: parsed.status,
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
        gpcApplied: Boolean(parsed.gpcApplied),
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function useCookieConsent() {
  const hasGpcSignal = typeof navigator !== 'undefined' ? detectGpcSignal() : false;
  const [record, setRecord] = useState<CookieConsentRecord | null>(() => readStoredConsent());
  const [isBannerOpen, setIsBannerOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (detectGpcSignal()) return false;
    return readStoredConsent() === null;
  });

  useEffect(() => {
    // Automatically honor Global Privacy Control (GPC) by defaulting to essential-only
    if (hasGpcSignal && !record) {
      const gpcRecord: CookieConsentRecord = {
        status: 'essential',
        updatedAt: new Date().toISOString(),
        gpcApplied: true,
      };
      setRecord(gpcRecord);
      setIsBannerOpen(false);
      try {
        window.localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(gpcRecord));
      } catch {
        // Ignore storage quota errors
      }
    }
  }, [hasGpcSignal, record]);

  const saveConsent = useCallback((status: CookieConsentStatus) => {
    const next: CookieConsentRecord = {
      status,
      updatedAt: new Date().toISOString(),
      gpcApplied: status === 'essential' ? detectGpcSignal() : false,
    };
    setRecord(next);
    setIsBannerOpen(false);
    try {
      window.localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const acceptAll = useCallback(() => saveConsent('accepted'), [saveConsent]);
  const essentialOnly = useCallback(() => saveConsent('essential'), [saveConsent]);
  const openPreferences = useCallback(() => setIsBannerOpen(true), []);
  const closeBanner = useCallback(() => setIsBannerOpen(false), []);

  const effectiveStatus: CookieConsentStatus = record?.status ?? 'essential';

  return {
    record,
    effectiveStatus,
    hasGpcSignal,
    isBannerOpen,
    acceptAll,
    essentialOnly,
    openPreferences,
    closeBanner,
  };
}
