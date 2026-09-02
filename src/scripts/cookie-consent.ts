export const CONSENT_KEY = 'smarty-cookie-consent';
export const CONSENT_VERSION = 1;

export interface CookieConsent {
  essential: true;
  analytics: boolean;
  marketing: boolean;
  timestamp: string;
  version: number;
}

export function getConsent(): CookieConsent | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as CookieConsent;
    if (parsed.version !== CONSENT_VERSION) return null;

    return parsed;
  } catch {
    return null;
  }
}

export function saveConsent(analytics: boolean, marketing: boolean): CookieConsent {
  const consent: CookieConsent = {
    essential: true,
    analytics,
    marketing,
    timestamp: new Date().toISOString(),
    version: CONSENT_VERSION,
  };

  localStorage.setItem(CONSENT_KEY, JSON.stringify(consent));
  dispatchConsentEvent(consent);
  return consent;
}

export function hasConsentChoice(): boolean {
  return getConsent() !== null;
}

export function dispatchConsentEvent(consent: CookieConsent): void {
  window.dispatchEvent(new CustomEvent('cookieConsentUpdated', { detail: consent }));
}

export function applyConsent(consent: CookieConsent): void {
  if (consent.analytics) {
    // Load analytics scripts here when added, e.g. Google Analytics.
  }

  if (consent.marketing) {
    // Load marketing scripts here when added, e.g. Meta Pixel.
  }
}
