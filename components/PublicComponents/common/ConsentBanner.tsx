"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { CONSENT_EVENT, CONSENT_KEY } from "@/lib/consent";

export default function ConsentBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(CONSENT_KEY);
    if (!consent) {
      setShow(true);
    }
  }, []);

  const handleConsent = (level: "granted" | "denied") => {
    localStorage.setItem(CONSENT_KEY, level);
    window.dispatchEvent(new Event(CONSENT_EVENT));
    setShow(false);

    // Update GTM Consent Mode
    if (typeof window !== "undefined" && (window as any).gtag) {
      (window as any).gtag("consent", "update", {
        ad_storage: level,
        analytics_storage: level,
        ad_user_data: level,
        ad_personalization: level,
      });
    }

    // Push to dataLayer
    if (typeof window !== "undefined" && (window as any).dataLayer) {
      (window as any).dataLayer.push({
        event: "consent_update",
        consent_level: level,
      });
    }
  };

  if (!show) return null;

  return (
    <div role="region"
      aria-label="Cookie consent"
      className="fixed bottom-3 left-3 right-3 md:bottom-4 md:right-4 md:left-auto md:max-w-sm z-[10000] animate-in fade-in slide-in-from-bottom-5 duration-500">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-4 md:p-5 border border-gray-100 dark:border-gray-700">
        <p className="hidden md:block text-base font-bold text-gray-900 dark:text-white mb-1">
          Cookie Consent
        </p>
        <p className="text-gray-600 dark:text-gray-400 text-xs md:text-sm mb-3 md:mb-4 leading-relaxed">
          We use cookies to improve the site, measure traffic and show relevant ads. See our{" "}
          <Link href="/privacy-policy/" className="font-semibold underline underline-offset-2">
            privacy policy
          </Link>
          .
        </p>
        <div className="flex gap-3">
          <button
            onClick={() => handleConsent("granted")}
            className="flex-1 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors text-sm"
          >
            Accept All
          </button>
          <button
            onClick={() => handleConsent("denied")}
            className="flex-1 px-4 py-2.5 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 font-semibold rounded-lg transition-colors text-sm"
          >
            Decline
          </button>
        </div>
      </div>
    </div>
  );
}
