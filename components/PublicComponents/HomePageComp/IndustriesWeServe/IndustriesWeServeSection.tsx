"use client";

import React from "react";
import {
  ShoppingCart,
  Heart,
  Building2,
  GraduationCap,
  Factory,
  Palmtree,
} from "lucide-react";
import Link from "next/link";

const industries = [
  {
    icon: ShoppingCart,
    title: "E-commerce & Retail",
    desc: "Drive more sales with targeted ads and product pages that actually convert.",
    link: "/services/performance-marketing",
  },
  {
    icon: Heart,
    title: "Healthcare & Wellness",
    desc: "Build patient trust with local SEO and targeted digital campaigns.",
    link: "/services/seo",
  },
  {
    icon: Building2,
    title: "Real Estate & Construction",
    desc: "Generate qualified leads via Google Ads and strategic content marketing.",
    link: "/services/ppc-google-ads",
  },
  {
    icon: GraduationCap,
    title: "Education & EdTech",
    desc: "Get in front of students and parents searching for exactly what you offer.",
    link: "/services/seo",
  },
  {
    icon: Factory,
    title: "Manufacturing & B2B",
    desc: "Establish B2B authority with technical content and LinkedIn strategies.",
    link: "/services/social-media-marketing",
  },
  {
    icon: Palmtree,
    title: "Hospitality & Tourism",
    desc: "Maximize bookings through local SEO, reviews and conversion optimization.",
    link: "/services/seo",
  },
];

const IndustriesWeServeSection = () => {
  return (
    <section className="py-12 md:py-16 bg-(--background) border-b border-(--border) relative overflow-hidden">
      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-primary) 1px, transparent 1px), linear-gradient(90deg, var(--color-primary) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-12" data-aos="fade-up">
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="w-12 h-[2px] bg-(--color-primary)" />
            <span className="text-(--color-primary) font-bold uppercase tracking-[0.3em] text-xs">
              Industry Expertise
            </span>
            <span className="w-12 h-[2px] bg-(--color-primary)" />
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-(--text-primary) uppercase tracking-tighter mb-6 leading-[1.1]">
            Industries We Serve in{" "}
            <span className="text-(--color-primary)">Pune</span>
          </h2>

          <p className="text-lg md:text-xl text-(--text-secondary) leading-relaxed max-w-4xl mx-auto">
            We work across 6+ industries in Pune - and each one gets a strategy built for their specific market, not a recycled template. From{" "}
            <Link
              href="/services/performance-marketing"
              className="text-(--color-primary) font-bold hover:underline"
            >
              performance marketing
            </Link>{" "}
            to{" "}
            <Link
              href="/services/social-media-marketing"
              className="text-(--color-primary) font-bold hover:underline"
            >
              social media
            </Link>
            , we tailor everything to how your customers actually search and buy.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="gm-swipe grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry, idx) => (
            <Link
              href={industry.link}
              key={idx}
              className="group relative bg-(--surface) border-2 border-(--border) rounded-3xl p-8 hover:border-(--color-primary) transition-all duration-500 hover:shadow-lg hover:shadow-(--color-primary)/10 block decoration-none"
              data-aos="fade-up"
              data-aos-delay={idx * 100}
            >
              {/* Icon Container */}
              <div className="w-16 h-16 bg-(--color-primary)/10 flex items-center justify-center mb-6 group-hover:bg-(--color-primary) transition-all duration-500">
                <industry.icon className="w-8 h-8 text-(--color-primary) group-hover:text-white transition-colors duration-500" />
              </div>

              {/* Title */}
              <h3 className="text-xl md:text-2xl font-black text-(--text-primary) uppercase mb-3 group-hover:text-(--color-primary) transition-colors duration-300">
                {industry.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-(--text-secondary) leading-relaxed">
                {industry.desc}
              </p>

              {/* Decorative Corner */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-(--color-primary)/5 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </Link>
          ))}
        </div>

        {/* Bottom Content */}
        <div className="mt-12 text-center max-w-3xl mx-auto" data-aos="fade-up">
          <p className="text-base text-(--text-secondary) leading-relaxed">
            Every business is different. Our{" "}
            <Link
              href="/services/seo"
              className="text-(--color-primary) font-bold hover:underline"
            >
              SEO services in Pune
            </Link>{" "}
            are built around how your specific customers search - whether you&apos;re a local startup or a growing enterprise.
          </p>
        </div>
      </div>
    </section>
  );
};

export default IndustriesWeServeSection;
