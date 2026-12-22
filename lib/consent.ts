export const CONSENT_KEY = "cookie_consent";
export const CONSENT_EVENT = "growthik:consent";

export function hasMarketingConsent(): boolean {
  try {
    return localStorage.getItem(CONSENT_KEY) === "granted";
  } catch {
    return false;
  }
}
