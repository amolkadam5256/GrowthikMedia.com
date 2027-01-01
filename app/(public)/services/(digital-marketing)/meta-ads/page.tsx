import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Instagram, Facebook, Rocket, Palette, Target } from "lucide-react";
import { CONTACT_INFO } from "@/constants/contact";
import { ServiceFAQ } from "@/components/PublicComponents/common/ServiceFAQ";
import { META_ADS_FAQ } from "@/constants/faqData";
import PageArt from "@/components/PublicComponents/ui/PageArt";

const slug = "meta-ads";
const title = "Meta Ads Agency in Pune | Facebook & Instagram Ads";
const description = "ROI-driven Meta Ads (Facebook & Instagram) management in Pune. Custom creative strategies and data-led scaling for brands in Baner, Hinjewadi & Wakad.";
const h1 = "Meta Ads Agency in Pune";
const canonical = `https://www.growthikmedia.com/services/${slug}/`;
const features = ["Instagram Reels Strategy", "Facebook Advantage+ Ads", "UGC Creative Production", "Dynamic Product Catalog", "Multi-Stage Retargeting", "Custom CAPI Integration"];
const marketIntents = [
  "Meta Ads agency for Pune service businesses that need qualified WhatsApp and form leads.",
  "Facebook and Instagram ads for Bangalore, Mumbai and Hyderabad brands expanding beyond referrals.",
  "Real estate Meta Ads campaigns with creative testing, project-aware retargeting and lead quality checks."];

export const metadata: Metadata = {
  title, description, alternates: { canonical },
  openGraph: {
    title,
    description,
    url: canonical,
    siteName: "Growthik Media",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/og-cover.png", type: "image/png", width: 1200, height: 630, alt: "Meta Ads Agency Pune" }]
  }};

export default function MetaAdsPage() {
  const service = "Meta Ads";
  return (
    <>
      <script id={`schema-${slug}`} type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "name": "Meta Ads Management Pune",
          "serviceType": service,
          "provider": { "@id": `${CONTACT_INFO.website}/#localbusiness` },
          "areaServed": { "@type": "City", name: "Pune" }})
      }} />
      <div className="bg-(--background) min-h-screen pt-24 overflow-hidden text-(--text-primary) font-sans">
        <header className="gm-hero relative px-6 py-16 lg:py-20 overflow-hidden border-b border-(--border)">
          <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-(--color-primary)/5 blur-[120px] rounded-full pointer-events-none" />
          <div className="relative z-10 max-w-5xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-(--background) border border-(--border) shadow-sm mb-6 text-sm font-bold text-(--color-primary) tracking-wide uppercase">
              <Instagram className="w-4 h-4" /> Scroll-Stopping Creativity
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-5xl font-black mb-6 tracking-tighter leading-[1.1] uppercase text-(--text-primary)">
              Scale Your Feed: <br /><span className="text-transparent bg-clip-text bg-linear-to-r from-(--color-primary) to-(--color-primary-light)">{h1}</span>
            </h1>
            <p className="text-lg md:text-xl text-(--text-secondary) font-medium max-w-3xl mx-auto mb-10 leading-relaxed">
              We build visual-first ad systems for Pune brands near <strong>Balewadi High Street, Aundh, and Baner</strong> that turn casual browsers into loyal customers.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Link href="/audit" className="px-8 py-4 bg-(--color-primary) text-white font-bold rounded-xl hover:bg-black transition-all duration-300 shadow-lg shadow-(--color-primary)/30 flex items-center justify-center gap-2 w-full sm:w-auto">Get Free Ad Audit <ArrowRight className="w-5 h-5" /></Link>
              <Link href="/contact/" className="px-8 py-4 bg-(--surface) text-(--text-primary) border border-(--border) font-bold rounded-xl hover:bg-(--border) transition-all flex items-center justify-center gap-2 w-full sm:w-auto">Book Strategy Call</Link>
            </div>
          </div>
          <PageArt name="ads" priority />
        </header>

        <section className="px-6 lg:px-12 py-20 bg-(--background)">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-black mb-6 uppercase tracking-tight text-(--text-primary)">Targeting That Actually Converts</h2>
              <div className="w-16 h-1.5 bg-(--color-primary) mb-8"></div>
              <p className="text-(--text-secondary) font-medium text-lg mb-6 leading-relaxed">
                Generic targeting is dead. We use <strong>machine-learning algorithms, custom audiences, and high-velocity testing</strong> to find your ideal Pune customers.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                 {[
                    { icon: Palette, title: "Creative Focus", desc: "Ads that don't look like ads. Reels that trend in Pune." },
                    { icon: Target, title: "Pixel & CAPI", desc: "No more data gaps. We track every click and conversion." }
                 ].map((item, idx) => (
                    <div key={idx} className="p-4 bg-(--surface) rounded-2xl border border-(--border)">
                      <item.icon className="w-6 h-6 text-(--color-primary) mb-2" />
                      <h3 className="font-bold text-sm">{item.title}</h3>
                      <p className="text-xs text-(--text-secondary)">{item.desc}</p>
                    </div>
                 ))}
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, idx) => (
                <div key={idx} className="bg-(--surface) p-6 rounded-2xl border border-(--border) group hover:border-(--color-primary) transition-all">
                  <CheckCircle2 className="w-10 h-10 text-(--color-primary) mb-4 opacity-70 group-hover:opacity-100" />
                  <h3 className="font-bold text-lg mb-2 text-(--text-primary)">{feature}</h3>
                  <p className="text-xs text-(--text-secondary)">Engineered for the 2026 Meta algorithm.</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ServiceFAQ 
          guides={["metaAds", "compare", "sarees", "cost"]}
          faqs={META_ADS_FAQ} 
          title="Meta Ads: Scale & Creative"
          subtitle="Discover how we engineer high-performance Facebook & Instagram campaigns for Pune's market leaders."
        />

        <section className="px-6 lg:px-12 py-20 bg-(--background)">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-black mb-8 uppercase tracking-tight text-(--text-primary)">Campaign Intent We Consolidate</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {marketIntents.map((intent) => (
                <div key={intent} className="bg-(--surface) border border-(--border) rounded-2xl p-6">
                  <Facebook className="w-8 h-8 text-(--color-primary) mb-4" />
                  <p className="text-sm leading-6 text-(--text-secondary)">{intent}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Audit Callout */}
        <section className="px-6 lg:px-12 py-20 bg-(--surface) border-y border-(--border)">
          <div className="max-w-4xl mx-auto text-center">
             <h2 className="text-3xl font-black mb-6 uppercase">Is Your Meta Pixel Firing Correctly?</h2>
             <p className="text-(--text-secondary) mb-10">Most agencies ignore technical setup. We audit your CAPI, Pixel, and Catalog to ensure you&apos;re not flying blind.</p>
             <Link href="/audit" className="inline-flex items-center gap-3 px-10 py-5 bg-black text-white dark:bg-white dark:text-black font-black rounded-2xl hover:scale-105 transition-all">Audit My Meta Account <Rocket className="w-5 h-5" /></Link>
          </div>
        </section>
      </div>
    </>
  );
}
