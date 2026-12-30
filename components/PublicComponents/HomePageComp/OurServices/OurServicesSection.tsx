"use client";

import React from "react";
import Link from "next/link";
import ServiceButton from "./ServiceButton";
import { trackEvent } from "@/lib/analytics";
import { ArrowRight } from "lucide-react";
import PageArt, { type ArtName } from "@/components/PublicComponents/ui/PageArt";

const CORE_SERVICES: { title: string; description: string; href: string; art: ArtName }[] = [
  {
    title: "SEO Services in Pune",
    description: "Technical, local and content SEO that builds organic demand over time.",
    href: "/services/seo/",
    art: "seo",
  },
  {
    title: "Google Ads Management",
    description: "High-intent paid search campaigns measured on leads and cost per result.",
    href: "/services/ppc-google-ads/",
    art: "ads",
  },
  {
    title: "Meta Ads",
    description: "Facebook and Instagram campaigns for reach, remarketing and conversions.",
    href: "/services/meta-ads/",
    art: "social",
  },
  {
    title: "Performance Marketing",
    description: "CPA, ROAS and funnel tracking across paid channels.",
    href: "/services/performance-marketing/",
    art: "analytics",
  },
  {
    title: "Website Development",
    description: "Next.js, React and WordPress sites built to load fast and convert.",
    href: "/services/website-development/",
    art: "web",
  },
  {
    title: "B2B Lead Generation",
    description: "Search, LinkedIn and conversion paths for qualified enquiries.",
    href: "/services/lead-generation/",
    art: "message",
  },
];

const OurServicesSection = React.memo(() => {
  return (
    <section
      className="relative py-12 md:py-24 px-4 overflow-hidden"
      style={{
        backgroundColor: "var(--background)",
      }}
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <header className="text-center mb-14">
          {/* Animated Top Line */}
          <div
            className="flex items-center justify-center gap-4 mb-6"
            data-aos="fade-down"
          >
            <div
              className="h-px w-16 transition-all duration-500"
              style={{
                backgroundColor: "var(--color-primary)",
              }}
            />
            <span
              className="text-sm font-bold uppercase tracking-[0.3em]"
              style={{
                color: "var(--color-primary)",
              }}
            >
              What We Do Best
            </span>
            <div
              className="h-px w-16 transition-all duration-500"
              style={{
                backgroundColor: "var(--color-primary)",
              }}
            />
          </div>

          {/* Main Heading */}
          <h2
            className="text-4xl md:text-5xl lg:text-5xl font-black mb-6 tracking-tight leading-[1.1]"
            style={{ color: "var(--text-primary)" }}
            data-aos="fade-up"
            data-aos-delay="100"
          >
            Digital Marketing & Web Services <br /> <span style={{ color: "var(--color-primary)" }}>in Pune</span>
          </h2>

          <div
            className="w-24 h-1.5 mx-auto mb-8 relative overflow-hidden"
            data-aos="zoom-in"
            data-aos-delay="200"
          >
            <div
              className="absolute inset-0 animate-pulse"
              style={{
                backgroundColor: "var(--color-primary)",
                width: "100%",
              }}
            />
          </div>

          <p
            className="text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-medium"
            style={{ color: "var(--text-secondary)" }}
            data-aos="fade-up"
            data-aos-delay="300"
          >
            Six core growth services for Pune businesses. Everything else lives on the full services directory.
          </p>
        </header>

        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          {CORE_SERVICES.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="group grid grid-cols-[7.5rem_1fr] items-center overflow-hidden md:flex md:flex-col md:items-stretch rounded-3xl border border-(--border) bg-(--surface) transition-all duration-300 hover:-translate-y-1 hover:border-(--color-primary) hover:shadow-xl"
            >
              <PageArt name={service.art} decorative className="max-w-none! pl-3 md:px-10 md:pt-8" />
              <div className="flex grow flex-col p-5 md:p-7">
                <h3 className="mb-2 text-lg font-bold md:text-xl text-(--text-primary)">{service.title}</h3>
                <p className="mb-3 text-sm text-(--text-secondary) leading-relaxed md:mb-5 md:text-base">{service.description}</p>
                <span className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-(--color-primary)">
                  See how it works
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA Section */}
        <div
          className="text-center mt-16"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link href="/services">
              <ServiceButton text="Explore All Services" onClick={() => trackEvent("ViewContent", { content_name: "All Services" })} />
            </Link>
            <Link href="/contact/">
              <ServiceButton text="Get Started Today" onClick={() => trackEvent("cta_intent", { content_name: "Services Section CTA" })} />
            </Link>
          </div>
        </div>
      </div>

    </section>
  );
});

OurServicesSection.displayName = "OurServicesSection";
export default OurServicesSection;
