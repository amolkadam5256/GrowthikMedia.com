"use client";

import { hasMarketingConsent } from "@/lib/consent";

const KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "gbraid", "wbraid", "fbclid"];
const STORAGE_KEY = "lead_source";

// Kept in memory for this visit. Written to sessionStorage only after consent.
let source: string | null = null;

function readStored() {
  try {
    return sessionStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

/** Remember how the visitor arrived. Safe to call on every page view. */
export function captureLeadSource() {
  if (typeof window === "undefined") return;

  if (source === null) {
    const query = new URLSearchParams(window.location.search);
    const parts = KEYS.flatMap((key) => {
      const value = query.get(key);
      return value ? [`${key}=${value.slice(0, 200)}`] : [];
    });
    const stored = readStored();

    if (parts.length === 0 && stored) {
      source = stored;
    } else {
      let referrer = "direct";
      try {
        if (document.referrer) referrer = new URL(document.referrer).hostname;
      } catch {
        // Keep "direct" when the referrer is not a valid URL.
      }
      source = [...parts, `referrer=${referrer}`, `landing_page=${window.location.pathname}`].join(" | ");
    }
  }

  if (hasMarketingConsent()) {
    try {
      sessionStorage.setItem(STORAGE_KEY, source);
    } catch {
      // Storage can be blocked; the in-memory copy still works.
    }
  }
}

export function getLeadSource() {
  captureLeadSource();
  return source ?? "";
}
