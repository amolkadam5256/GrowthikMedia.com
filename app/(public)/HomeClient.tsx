"use client";

import React from "react";
import dynamic from "next/dynamic";
import HomeHeroSection from "@/components/PublicComponents/HomePageComp/HeroSection/HomeHeroSection";
import TrustStrip from "@/components/PublicComponents/HomePageComp/TrustStrip/TrustStrip";

// Code-split below-fold sections, but keep them in the server HTML so
// search engines and first-time visitors receive the full page.
const IndustriesWeServeSection = dynamic(
  () =>
    import("@/components/PublicComponents/HomePageComp/IndustriesWeServe/IndustriesWeServeSection"),
  { ssr: true },
);
const ProblemSolutionSection = dynamic(
  () =>
    import("@/components/PublicComponents/HomePageComp/ProblemSolution/ProblemSolutionSection"),
  { ssr: true },
);
const LeadMagnetSection = dynamic(
  () =>
    import("@/components/PublicComponents/HomePageComp/LeadMagnet/LeadMagnetSection"),
  { ssr: true },
);
const AboutCompanySection = dynamic(
  () =>
    import("@/components/PublicComponents/HomePageComp/AboutCompany/AboutCompanySection"),
  { ssr: true },
);
const FounderSection = dynamic(
  () =>
    import("@/components/PublicComponents/HomePageComp/Founder/FounderSection"),
  { ssr: true },
);
const OurServicesSection = dynamic(
  () =>
    import("@/components/PublicComponents/HomePageComp/OurServices/OurServicesSection"),
  { ssr: true },
);
const TechStackSection = dynamic(
  () =>
    import("@/components/PublicComponents/HomePageComp/TechStack/TechStackSection"),
  { ssr: true },
);
const SEOAuthoritySection = dynamic(
  () =>
    import("@/components/PublicComponents/HomePageComp/SEOAuthority/SEOAuthoritySection"),
  { ssr: true },
);
const LocalSEOAuthoritySection = dynamic(
  () =>
    import("@/components/PublicComponents/HomePageComp/LocalSEOAuthority/LocalSEOAuthoritySection"),
  { ssr: true },
);
const PuneMarketInsightSection = dynamic(
  () =>
    import("@/components/PublicComponents/HomePageComp/PuneMarketInsight/PuneMarketInsightSection"),
  { ssr: true },
);
const GrowthFrameworkSection = dynamic(
  () =>
    import("@/components/PublicComponents/HomePageComp/OurApproach").then(
      (m) => m.GrowthFrameworkSection,
    ),
  { ssr: true },
);
const AIPositioningSection = dynamic(
  () =>
    import("@/components/PublicComponents/HomePageComp/AIPositioning/AIPositioningSection"),
  { ssr: true },
);
const WhyChooseUsSection = dynamic(
  () =>
    import("@/components/PublicComponents/HomePageComp/WhyChooseUs/WhyChooseUsSection"),
  { ssr: true },
);
const ComparisonSection = dynamic(
  () =>
    import("@/components/PublicComponents/HomePageComp/Comparison/ComparisonSection"),
  { ssr: true },
);
const GrowthResourcesSection = dynamic(
  () =>
    import("@/components/PublicComponents/HomePageComp/GrowthResources/GrowthResourcesSection"),
  { ssr: true },
);
const PortfolioHighlightsSection = dynamic(
  () =>
    import("@/components/PublicComponents/HomePageComp/PortfolioHighlights").then(
      (m) => m.PortfolioHighlightsSection,
    ),
  { ssr: true },
);
const ClientSuccessMetricsSection = dynamic(
  () =>
    import("@/components/PublicComponents/HomePageComp/ClientSuccessMetrics/ClientSuccessMetricsSection"),
  { ssr: true },
);
const PerformanceRoadmapSection = dynamic(
  () =>
    import("@/components/PublicComponents/HomePageComp/PerformanceRoadmap/PerformanceRoadmapSection"),
  { ssr: true },
);
const InvestmentSection = dynamic(
  () =>
    import("@/components/PublicComponents/HomePageComp/Investment/InvestmentSection"),
  { ssr: true },
);
const TestimonialSection = dynamic(
  () =>
    import("@/components/PublicComponents/HomePageComp/Testimonials").then(
      (m) => m.TestimonialSection,
    ),
  { ssr: true },
);
const FAQSection = dynamic(
  () =>
    import("@/components/PublicComponents/HomePageComp/FAQSection/FAQSection"),
  { ssr: true },
);
const FinalCTASection = dynamic(
  () =>
    import("@/components/PublicComponents/HomePageComp/FinalCTA/FinalCTASection"),
  { ssr: true },
);

import AIOptimizedBlocks from "@/components/PublicComponents/HomePageComp/GEO/AIOptimizedBlocks";

const HomeClient = () => {
  return (
    <div className="relative bg-(--background)">
      {/* 1. Hero - First Impression & Value Proposition */}
      <HomeHeroSection />

      {/* 2. Trust Strip - Immediate Social Proof */}
      <TrustStrip />

      {/* 2.1 AEO definition — extractable answer for search and AI */}
      <AIOptimizedBlocks />

      {/* What we do, and for whom */}
      <OurServicesSection />
      <ProblemSolutionSection />
      <IndustriesWeServeSection />

      {/* Proof */}
      <PortfolioHighlightsSection />
      <ClientSuccessMetricsSection />
      <TestimonialSection />

      {/* How we work */}
      <GrowthFrameworkSection />
      <PerformanceRoadmapSection />
      <TechStackSection />
      <AIPositioningSection />
      <SEOAuthoritySection />

      {/* Who we are and why Pune */}
      <AboutCompanySection />
      <FounderSection />
      <LocalSEOAuthoritySection />
      <PuneMarketInsightSection />

      {/* Deciding */}
      <WhyChooseUsSection />
      <ComparisonSection />
      <InvestmentSection />
      <LeadMagnetSection />
      <GrowthResourcesSection />
      <FAQSection />
      <FinalCTASection />
    </div>
  );
};

HomeClient.displayName = "HomeClient";
export default HomeClient;
