"use client";

import { useEffect } from "react";

// Reveals [data-aos] elements as they scroll into view. Content is visible by
// default, so nothing stays hidden if this never runs. Sections that load later
// are picked up too. State lives in data-seen because React may rewrite classes.
export default function AOSInit() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const seen = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        const delay = Number((target as HTMLElement).dataset.aosDelay) || 0;
        (target as HTMLElement).style.animationDelay = `${Math.min(delay, 240)}ms`;
        target.setAttribute("data-seen", "");
        seen.unobserve(target);
      }
    });
    const watch = (root: Element) => {
      if (root.matches("[data-aos]:not([data-seen])")) seen.observe(root);
      root.querySelectorAll("[data-aos]:not([data-seen])").forEach((el) => seen.observe(el));
    };

    // Do not replay what the visitor is already looking at.
    document.querySelectorAll("[data-aos]").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) el.setAttribute("data-seen", "now");
    });
    watch(document.body);
    document.documentElement.classList.add("reveal");

    const added = new MutationObserver((changes) => {
      for (const change of changes)
        change.addedNodes.forEach((node) => node instanceof Element && watch(node));
    });
    added.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.documentElement.classList.remove("reveal");
      added.disconnect();
      seen.disconnect();
    };
  }, []);

  return null;
}
