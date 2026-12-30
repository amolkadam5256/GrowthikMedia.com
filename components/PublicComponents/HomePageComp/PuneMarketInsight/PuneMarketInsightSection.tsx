"use client";

import React from "react";
import { MapPin, TrendingUp, Users, ArrowRight } from "lucide-react";
import Link from "next/link";
import PageArt from "@/components/PublicComponents/ui/PageArt";

const PuneMarketInsightSection = () => {
  return (
    <section className="py-12 md:py-16 bg-(--background) border-b border-(--border) relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Content - Takes up 7 columns */}
          <div className="lg:col-span-7" data-aos="fade-up">
            <div className="flex items-center gap-4 mb-6">
              <span className="w-12 h-[2px] bg-(--color-primary)" />
              <span className="text-(--color-primary) font-bold uppercase tracking-[0.3em] text-xs">
                Pune Market Insights
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-(--text-primary) uppercase tracking-tighter mb-6 leading-[1.1]">
              Why Pune Brands Need a <br />
              <span className="text-(--color-primary)">
                Digital-First Strategy
              </span>{" "}
              in 2026
            </h2>

            <div className="prose prose-lg text-(--text-secondary) mb-8">
              <p className="leading-relaxed mb-4">
                Pune businesses now compete in search, ads and social before they
                compete on the street. Customers compare options online, then call
                or visit the brand that looks most trustworthy.
              </p>
              <p className="leading-relaxed">
                Whether you are a manufacturing unit in PCMC or a retail brand in
                Koregaon Park, your next customer is already searching. Growthik
                Media helps you turn that demand into visibility, qualified leads
                and measurable revenue.
              </p>
            </div>

            <Link
              href="/services/seo"
              className="inline-flex items-center gap-2 bg-(--color-primary) text-white px-8 py-4 font-bold uppercase tracking-wider hover:bg-opacity-90 transition-all group"
            >
               Grow Your Presence in Pune
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Stats/Visuals - Takes up 5 columns */}
          <div
            className="lg:col-span-5"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <PageArt name="local" className="mb-6 max-w-sm!" />
            <div className="bg-(--surface) p-8 rounded-3xl border border-(--border) relative">
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-(--color-primary)/10 rounded-full blur-2xl pointer-events-none" />

              <div className="space-y-8">
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 bg-(--color-primary)/20 flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-(--color-primary)" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-(--text-primary) mb-1">
                      Local Intent
                    </h3>
                    <p className="text-sm text-(--text-secondary)">
                      Local search and Maps visibility matter across{" "}
                      <Link
                        href="/services/local-seo"
                        className="text-(--color-primary) hover:underline font-semibold"
                      >
                        Pune and PCMC
                      </Link>
                      .
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 bg-(--color-primary)/20 flex items-center justify-center shrink-0">
                    <Users className="w-6 h-6 text-(--color-primary)" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-(--text-primary) mb-1">
                      Digital Adoption
                    </h3>
                    <p className="text-sm text-(--text-secondary)">
                      Buyers research services, compare options and enquire online
                      before they visit or call.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 bg-(--color-primary)/20 flex items-center justify-center shrink-0">
                    <TrendingUp className="w-6 h-6 text-(--color-primary)" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-(--text-primary) mb-1">
                      Competition
                    </h3>
                    <p className="text-sm text-(--text-secondary)">
                      More and more Pune businesses are now investing in{" "}
                      <Link
                        href="/services/seo"
                        className="text-(--color-primary) hover:underline font-semibold"
                      >
                        SEO
                      </Link>
                      .
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PuneMarketInsightSection;
