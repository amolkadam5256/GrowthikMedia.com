import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Target, MousePointer2, TrendingUp, BarChart, Rocket } from "lucide-react";
import { CONTACT_INFO } from "@/constants/contact";
import { ServiceFAQ } from "@/components/PublicComponents/common/ServiceFAQ";
import { PPC_FAQ } from "@/constants/faqData";
import PageArt from "@/components/PublicComponents/ui/PageArt";

const slug = "ppc-google-ads";
const title = "Google Ads & PPC Agency in Pune | Growthik Media";
const description = "Google Ads agency in Pune. We manage search and Performance Max campaigns to improve lead quality for Pune businesses in Baner, Hinjewadi and Kharadi.";
const h1 = "Google Ads Agency in Pune";
const canonical = `https://www.growthikmedia.com/services/${slug}/`;
const features = ["Search & Performance Max", "Remarketing Display Ads", "E-commerce Shopping Ads", "B2B Lead Generation Ads", "Landing Page CRO", "Negative Keyword Scrubbing"];
const googleAdsIntents = [
  { title: "Startups", desc: "Lean search campaigns for early-stage companies that need pipeline without wasting budget on broad discovery terms." },
  { title: "Real Estate", desc: "Project and location-led campaigns with call tracking, lead forms, landing page testing and negative keyword control." },
  { title: "Healthcare", desc: "Compliant, intent-focused Google Ads for clinics and healthcare providers that depend on local appointment searches." },
  { title: "Mumbai Expansion", desc: "Campaign structures for Pune teams selling into Mumbai with separate geo bidding, copy and conversion tracking." }];

export const metadata: Metadata = {
  title, description, alternates: { canonical },
  openGraph: {
    title,
    description,
    url: canonical,
    siteName: "Growthik Media",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/og-cover.png", type: "image/png", width: 1200, height: 630, alt: "Google Ads Agency Pune" }]
  }};

export default function GoogleAdsPage() {
  const service = "Google Ads";
  return (
    <>
      <script id={`schema-${slug}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Google Ads PPC Management Pune",
        "serviceType": service,
        "provider": { "@id": `${CONTACT_INFO.website}/#localbusiness` },
        "areaServed": { "@type": "City", name: "Pune" }})}} />
      <div className="bg-(--background) min-h-screen pt-24 overflow-hidden text-(--text-primary) font-sans">
        <header className="gm-hero relative px-6 py-16 lg:py-20 overflow-hidden border-b border-(--border)">
          <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-(--color-primary)/5 blur-[120px] rounded-full pointer-events-none" />
          <div className="relative z-10 max-w-5xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-(--background) border border-(--border) shadow-sm mb-6 text-sm font-bold text-(--color-primary) tracking-wide uppercase">
              <Target className="w-4 h-4" /> Google Ads Specialists
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-5xl font-black mb-6 tracking-tighter leading-[1.1] uppercase text-(--text-primary)">
              Buy Leads, Not Clicks: <br /><span className="text-transparent bg-clip-text bg-linear-to-r from-(--color-primary) to-(--color-primary-light)">{h1}</span>
            </h1>
            <p className="text-lg md:text-xl text-(--text-secondary) font-medium max-w-3xl mx-auto mb-10 leading-relaxed">
              Stop bleeding budget on broad keywords. We build surgical PPC campaigns for Pune companies targeting <strong>IT professionals in Hinjewadi and HNIs in Baner & Aundh</strong>.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Link href="/audit" className="px-8 py-4 bg-(--color-primary) text-white font-bold rounded-xl hover:bg-black transition-all duration-300 shadow-lg shadow-(--color-primary)/30 flex items-center justify-center gap-2 w-full sm:w-auto">Get Free Ad Audit <ArrowRight className="w-5 h-5" /></Link>
              <Link href="tel:+918055754054" className="px-8 py-4 bg-(--surface) text-(--text-primary) border border-(--border) font-bold rounded-xl hover:bg-(--border) transition-all flex items-center justify-center gap-2 w-full sm:w-auto">Talk to Strategist</Link>
            </div>
            <p className="text-sm text-(--text-secondary)">We report cost per lead every month, so you can see what each enquiry costs.</p>
          </div>
          <PageArt name="ads" priority />
        </header>

        <section className="px-6 lg:px-12 py-20 bg-(--background)">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-black mb-6 uppercase tracking-tight text-(--text-primary)">Scale Your Revenue With Precision {service}</h2>
              <div className="w-16 h-1.5 bg-(--color-primary) mb-8"></div>
              <p className="text-(--text-secondary) font-medium text-lg mb-6 leading-relaxed">
                Generic ad campaigns don't work in competitive markets. We've engineered a data-led approach that focuses on <strong>Lead Quality, Search Impression Share, and Conversion Value</strong>.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                 {[
                   { icon: MousePointer2, title: "Lower CPC", desc: "Optimizing Quality Score to pay less than your competitors." },
                   { icon: TrendingUp, title: "Higher ROAS", desc: "Scientific bidding strategies that maximize your return." }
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
                  <BarChart className="w-10 h-10 text-(--color-primary) mb-4 opacity-70 group-hover:opacity-100" />
                  <h3 className="font-bold text-lg mb-2 text-(--text-primary)">{feature}</h3>
                  <p className="text-xs text-(--text-secondary)">Engineered for maximum ROI in the Pune market.</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Audit Callout */}
        <section className="px-6 lg:px-12 py-20 bg-(--surface) border-y border-(--border)">
          <div className="max-w-4xl mx-auto text-center">
             <h2 className="text-3xl font-black mb-6 uppercase">Are You Wasting 30% of Your Ad Budget?</h2>
             <p className="text-(--text-secondary) mb-10">Most Pune businesses are losing money on 'Broad Match' keywords and poor landing pages. We'll audit your account for FREE and show you the gaps.</p>
             <Link href="/audit" className="inline-flex items-center gap-3 px-10 py-5 bg-black text-white dark:bg-white dark:text-black font-black rounded-2xl hover:scale-105 transition-all">Analyze My Google Ads <Rocket className="w-5 h-5" /></Link>
          </div>
        </section>

        <section className="px-6 lg:px-12 py-20 bg-(--background)">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-black mb-8 uppercase tracking-tight text-(--text-primary)">Google Ads Use Cases Covered</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {googleAdsIntents.map((intent) => (
                <article key={intent.title} className="bg-(--surface) border border-(--border) rounded-2xl p-6">
                  <h3 className="text-lg font-black mb-3 text-(--text-primary)">{intent.title}</h3>
                  <p className="text-sm leading-6 text-(--text-secondary)">{intent.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <ServiceFAQ 
          guides={["googleAds", "compare", "cost", "choose"]}
          faqs={PPC_FAQ} 
          title="Google Ads & PPC: Frequently Asked Questions"
          subtitle="Everything you need to know about scaling your revenue with precision search advertising."
        />
      </div>
    </>
  );
}
