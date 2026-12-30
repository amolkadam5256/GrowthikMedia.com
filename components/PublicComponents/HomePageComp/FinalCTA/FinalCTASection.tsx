"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import PageArt from "@/components/PublicComponents/ui/PageArt";

const promises = ["No pressure, no fluff", "Honest reporting", "Results you can actually see"];

export default function FinalCTASection() {
  return (
    <section className="bg-(--background) px-4 py-14 md:py-20">
      <div
        className="mx-auto grid max-w-7xl items-center gap-10 overflow-hidden rounded-[2rem] bg-(--color-primary) p-6 text-white md:p-12 lg:grid-cols-[1.2fr_0.8fr] lg:p-16"
        data-aos="fade-up"
      >
        <div>
          <h2 className="mb-5 text-4xl font-extrabold leading-[1.08] text-white md:text-5xl">
            Ready to Make Digital Marketing Actually Work for You?
          </h2>
          <p className="mb-8 max-w-xl text-lg leading-relaxed text-white">
            Book a free strategy call. We&apos;ll review your current setup, find what&apos;s leaking
            leads, and tell you exactly what we&apos;d fix first.
          </p>
          <div className="mb-8 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/contact/"
              onClick={() => trackEvent("cta_intent", { content_name: "Final CTA Session" })}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 font-bold text-[#b50816] transition-transform hover:-translate-y-0.5 focus-visible:outline-white!"
            >
              Book Your Free Strategy Call
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/portfolio/"
              onClick={() => trackEvent("ViewContent", { content_name: "Final CTA Portfolio View" })}
              className="inline-flex items-center justify-center rounded-xl border-2 border-white/60 px-7 py-4 font-bold text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-white!"
            >
              View Our Work
            </Link>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-white">
            {promises.map((promise) => (
              <li key={promise} className="flex items-center gap-2">
                <Check className="h-4 w-4" aria-hidden="true" />
                {promise}
              </li>
            ))}
          </ul>
        </div>
        <PageArt name="contact" className="rounded-3xl bg-[#fff8f6] p-5" />
      </div>
    </section>
  );
}
