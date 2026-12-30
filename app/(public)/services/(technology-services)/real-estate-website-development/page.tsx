import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2,
  Award,
  ArrowRight} from "lucide-react";
import { CONTACT_INFO } from "@/constants/contact";
import ServiceDetails from "@/components/PublicComponents/common/ServiceDetails";
import PageArt from "@/components/PublicComponents/ui/PageArt";

export const metadata: Metadata = {
  title: "Real Estate Website Development in Pune | Growthik Media",
  description: "Capture high-intent leads with specialized real estate website development in Pune. CRM integration, MLS mapping and virtual tours.",
  alternates: {
    canonical: "https://www.growthikmedia.com/services/real-estate-website-development/"},
  openGraph: {
    images: [{ url: "/og-cover.png", type: "image/png", width: 1200, height: 630, alt: "Growthik Media, digital marketing agency in Pune" }],
    title: "Real Estate Website Development in Pune | Growthik Media",
    description: "Capture high-intent leads with specialized real estate website development in Pune. CRM integration, MLS mapping and virtual tours.",
    url: `${CONTACT_INFO.website}/services/real-estate-website-development/`,
    siteName: "Growthik Media",
    locale: "en_IN",
    type: "website"}};

export default function RealEstateWebsiteDevelopmentPage() {
  const serviceName = "Real Estate Website Development";
  const h1 = "Real Estate Website Development in Pune";

  return (
    <>
      <script
        id="schema-real-estate-development"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: serviceName,
            provider: { "@id": `${CONTACT_INFO.website}/#localbusiness` },
            areaServed: { "@type": "City", name: "Pune" }})}}
      />
      <div className="bg-(--background) min-h-screen pt-24 overflow-hidden text-(--text-primary) font-sans">
        <header className="gm-hero relative px-6 py-16 lg:py-20 overflow-hidden border-b border-(--border)">
          <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-(--color-primary)/5 blur-[120px] rounded-full pointer-events-none" />
          <div className="relative z-10 max-w-5xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-(--background) border border-(--border) shadow-sm mb-6 text-sm font-bold text-(--color-primary) tracking-wide uppercase">
              <Award className="w-4 h-4" /> Specialized Agency Services
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-5xl font-black mb-6 tracking-tighter leading-[1.1] uppercase text-(--text-primary)">{h1}</h1>
            <p className="text-lg md:text-xl text-(--text-secondary) font-medium max-w-3xl mx-auto mb-10 leading-relaxed">
              Websites for developers, agents and property consultants, built to present projects clearly and send enquiries to your sales team quickly.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Link href="/contact/" className="px-8 py-4 bg-(--color-primary) text-white font-bold rounded-xl hover:bg-black transition-all duration-300 shadow-lg shadow-(--color-primary)/30 flex items-center justify-center gap-2 w-full sm:w-auto">
                Book Your Free Strategy Call <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="flex items-center justify-center gap-6 text-sm font-bold text-(--text-secondary) uppercase tracking-wider flex-wrap">
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Professional Service</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Data-Driven Approach</span>
            </div>
          </div>
          <PageArt name="local" priority />
        </header>
        <ServiceDetails slug="real-estate-website-development" name="Real Estate Website Development" />
      </div>
    </>
  );
}
