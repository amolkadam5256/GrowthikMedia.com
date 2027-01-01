"use client";

import { useEffect, useState } from "react";
import { CONSENT_EVENT, CONSENT_KEY } from "@/lib/consent";

/** Phone-only bar. Stays away while another WhatsApp button or the cookie banner is on screen. */
export default function StickyWhatsApp({ children }: { children: React.ReactNode }) {
  const [buttonInView, setButtonInView] = useState(true);
  const [consentAnswered, setConsentAnswered] = useState(false);

  useEffect(() => {
    const readConsent = () => {
      try {
        setConsentAnswered(Boolean(localStorage.getItem(CONSENT_KEY)));
      } catch {
        setConsentAnswered(true);
      }
    };
    readConsent();
    window.addEventListener(CONSENT_EVENT, readConsent);

    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) =>
        entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target),
      );
      setButtonInView(visible.size > 0);
    });
    document.querySelectorAll("[data-whatsapp-zone]").forEach((zone) => observer.observe(zone));

    return () => {
      window.removeEventListener(CONSENT_EVENT, readConsent);
      observer.disconnect();
    };
  }, []);

  const shown = consentAnswered && !buttonInView;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-(--border) bg-(--background) px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-[translate,visibility] duration-200 motion-reduce:transition-none md:hidden ${
        shown ? "visible translate-y-0" : "invisible translate-y-full"
      }`}
    >
      {children}
    </div>
  );
}
