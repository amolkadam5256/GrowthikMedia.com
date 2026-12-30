import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { Award, ArrowRight } from "lucide-react";
import { CONTACT_INFO } from "@/constants/contact";
import ServiceDetails from "@/components/PublicComponents/common/ServiceDetails";
import PageArt from "@/components/PublicComponents/ui/PageArt";

const slug = "brand-marketing-communications";
const title = "Brand Marketing & Communications in Pune | Growthik";
const description = "Strategic brand marketing and communications in Pune. Messaging frameworks, PR campaigns and brand voice development.";
const h1 = "Brand Marketing & Communications in Pune";
const canonical = `https://www.growthikmedia.com/services/${slug}/`;

export const metadata: Metadata = {
  title, description, alternates: { canonical },
  openGraph: {
    images: [{ url: "/og-cover.png", type: "image/png", width: 1200, height: 630, alt: "Growthik Media, digital marketing agency in Pune" }], title, description, url: canonical, siteName: "Growthik Media", locale: "en_IN", type: "website" }};

export default function BrandMarketingCommsPage() {
  const service = "Brand Marketing";
  return (
    <>
      <script id={`schema-${slug}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "Service", serviceType: service, provider: { "@id": `${CONTACT_INFO.website}/#localbusiness` }, areaServed: { "@type": "City", name: "Pune" }})}} />
      <div className="bg-(--background) min-h-screen pt-24 overflow-hidden text-(--text-primary) font-sans">
        <header className="gm-hero relative px-6 py-16 lg:py-20 overflow-hidden border-b border-(--border)">
          <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-(--color-primary)/5 blur-[120px] rounded-full pointer-events-none" />
          <div className="relative z-10 max-w-5xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-(--background) border border-(--border) shadow-sm mb-6 text-sm font-bold text-(--color-primary) tracking-wide uppercase">
              <Award className="w-4 h-4" />Specialized Agency Services
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-5xl font-black mb-6 tracking-tighter leading-[1.1] uppercase text-(--text-primary)">
              <span className="text-transparent bg-clip-text bg-linear-to-r from-(--color-primary) to-(--color-primary-light)">{h1}</span>
            </h1>
            <p className="text-lg md:text-xl text-(--text-secondary) font-medium max-w-3xl mx-auto mb-10 leading-relaxed">
              We understand that scaling your message is your biggest hurdle. That's why Growthik Media builds data-driven revenue systems designed specifically for your needs.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Link href="/contact/" className="px-8 py-4 bg-(--color-primary) text-white font-bold rounded-xl hover:bg-black transition-all duration-300 shadow-lg shadow-(--color-primary)/30 flex items-center justify-center gap-2 w-full sm:w-auto">Book Your Free Strategy Call <ArrowRight className="w-5 h-5" /></Link>
            </div>
          </div>
          <PageArt name="ads" priority />
        </header>
        <ServiceDetails slug="brand-marketing-communications" name="Brand Marketing and Communications" />
      </div>
    </>
  );
}
