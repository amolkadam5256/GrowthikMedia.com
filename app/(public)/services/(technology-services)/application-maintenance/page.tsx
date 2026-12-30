import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { Search, MapPin } from "lucide-react";
import { CONTACT_INFO } from "@/constants/contact";
import ServiceDetails from "@/components/PublicComponents/common/ServiceDetails";
import { images } from "@/app/assets/images/images";
import PageArt from "@/components/PublicComponents/ui/PageArt";

export const metadata: Metadata = {
  title:
    "Application Maintenance Services in Pune | Growthik",
  description:
    "Professional application maintenance in Pune. Custom, SEO-optimized, and mobile-responsive website services for business growth. Get a free audit today!",
  keywords:
    "Application Maintenance in Pune, SEO Company in Pune, Digital Marketing Agency in Pune, Custom Application Maintenance Pune",
  alternates: {
    canonical: "https://www.growthikmedia.com/services/application-maintenance/"},
  openGraph: {
    title:
      "Application Maintenance Services in Pune | Growthik",
    description:
      "Looking for a professional application maintenance company in Pune? We provide custom, SEO-optimized, mobile-responsive website development services for businesses.",
    url: `${CONTACT_INFO.website}/services/application-maintenance`,
    siteName: "Growthik Media",
    images: [
      {
        url: "/og-cover.png",
        type: "image/png",
        width: 1200,
        height: 630,
        alt: "Growthik Media - Application Maintenance in Pune"}],
    locale: "en_IN",
    type: "website"},
  twitter: {
    card: "summary_large_image",
    site: "@growthikmedia",
    creator: "@growthikmedia",
    title: "Application Maintenance in Pune",
    description:
      "Custom, SEO-optimized, mobile-responsive website development.",
    images: [{ url: "/og-cover.png", type: "image/png", width: 1200, height: 630, alt: "Growthik Media, digital marketing agency in Pune" }]},
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1}}};

export default function ServicePage() {
  return (
    <>
      {/* STRUCTURED DATA SCHEMA */}
      <script
        id="schema-local-business"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "LocalBusiness",
                "@id": `${CONTACT_INFO.website}/#localbusiness`,
                name: "Growthik Media",
                image: `${CONTACT_INFO.website}/brand/growthik-media-transparent-logo.png`,
                description:
                  "Application maintenance in Pune offering custom, SEO-friendly websites.",
                url: CONTACT_INFO.website,
                telephone: CONTACT_INFO.phone.primary,
                address: {
                  "@type": "PostalAddress",
                  addressLocality: "Pune",
                  addressRegion: "Maharashtra",
                  addressCountry: "IN"}},
              {
                "@type": "Service",
                "@id": `${CONTACT_INFO.website}/services/application-maintenance/#service`,
                name: "Application Maintenance Services Pune",
                provider: {
                  "@id": `${CONTACT_INFO.website}/#localbusiness`},
                areaServed: {
                  "@type": "City",
                  name: "Pune"},
                description:
                  "Custom, mobile-responsive, SEO-optimized website development services."},
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    item: {
                      "@id": CONTACT_INFO.website,
                      name: "Home"}},
                  {
                    "@type": "ListItem",
                    position: 2,
                    item: {
                      "@id": `${CONTACT_INFO.website}/services`,
                      name: "Services"}},
                  {
                    "@type": "ListItem",
                    position: 3,
                    item: {
                      "@id": `${CONTACT_INFO.website}/services/application-maintenance`,
                      name: "Application Maintenance Company Pune"}}]}]})}}
      />
      <div
        className="bg-(--background) min-h-screen pt-10 overflow-hidden text-(--text-primary) font-sans"
        id="main-content"
      >
        {/* 1. HERO SECTION */}
        <header className="gm-hero relative overflow-hidden border-b border-(--border) px-6 pb-14 pt-24 lg:pb-20 lg:pt-24">
          <div className="flex flex-col items-center lg:items-start!">
            <p className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-(--color-primary)">
              <span className="gm-play" aria-hidden="true" />
              Application Maintenance Company In Pune
            </p>
            <h1 className="mb-6 text-4xl font-extrabold leading-[1.06] text-(--text-primary) md:text-5xl">
              Application Maintenance Pune
            </h1>
            <p className="mb-8 max-w-2xl text-lg leading-relaxed text-(--text-secondary)">
              Looking for a professional Application Maintenance in Pune? We
              build high-performance digital assets that rank on Google and
              convert visitors into customers.{" "}
              <strong className="text-(--text-primary)">
                Predictable Revenue Systems, Not Just Ads.
              </strong>
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contact/"
                className="inline-flex items-center justify-center rounded-xl bg-(--color-primary) px-7 py-4 font-bold text-white transition-transform hover:-translate-y-0.5"
              >
                Get Free Consultation
              </Link>
              <Link
                href={`tel:${CONTACT_INFO.phone.primary.replace(/\s+/g, "")}`}
                className="inline-flex items-center justify-center rounded-xl border-2 border-(--border) bg-(--background) px-7 py-4 font-bold text-(--text-primary) transition-colors hover:border-(--color-primary)"
              >
                Call {CONTACT_INFO.phone.primary}
              </Link>
            </div>
          </div>
          <PageArt name="care" priority />
        </header>

        <ServiceDetails slug="application-maintenance" name="Application Maintenance" />

        {/* 12. CTA SECTION */}
        <section
          className="px-6 lg:px-12 py-24 relative overflow-hidden border-t border-(--border) bg-fixed bg-cover bg-center"
          style={{ backgroundImage: `url(${images.bg.src})` }}
        >
          {/* Optional overlay to soften the background image slightly */}
          <div className="absolute inset-0 bg-(--background)/60 pointer-events-none z-0"></div>

          <div className="absolute -top-40 -right-40 w-96 h-96 bg-(--color-primary)/20 blur-[100px] rounded-full pointer-events-none z-0"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-(--color-primary)/10 blur-[100px] rounded-full pointer-events-none z-0"></div>

          <div className="max-w-4xl mx-auto text-center relative z-10 bg-(--surface) p-6 md:p-16 rounded-[2rem] border border-(--border) shadow-xl shadow-(--color-primary)/5">
            <div className="inline-block bg-(--color-primary)/10 text-(--color-primary) px-4 py-1.5 rounded-full font-black text-sm tracking-widest mb-6 animate-pulse border border-(--color-primary)/20">
              Free SEO audit included
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-5xl font-black text-(--text-primary) mb-6 uppercase tracking-tight">
              Contact Us
            </h2>
            <p className="text-xl md:text-2xl text-(--text-secondary) font-medium mb-12 max-w-2xl mx-auto">
              Partner with our application maintenance team in Pune to build a
              high-performance digital presence.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mb-12">
              <Link
                href={`tel:${CONTACT_INFO.phone.primary.replace(/\s+/g, "")}`}
                className="flex items-center justify-center w-full sm:w-auto gap-3 px-8 py-5 bg-(--text-primary) text-(--background) rounded-2xl font-black text-lg hover:scale-[1.02] hover:-translate-y-1 transition-all shadow-xl"
              >
                Call: {CONTACT_INFO.phone.primary}
              </Link>
              <Link
                href="/contact/"
                className="flex items-center justify-center w-full sm:w-auto gap-3 px-8 py-5 bg-(--surface) text-(--text-primary) border-2 border-(--border) rounded-2xl font-black text-lg hover:border-(--text-primary) hover:scale-[1.02] hover:-translate-y-1 transition-all shadow-sm"
              >
                Book Free Consultation
              </Link>
            </div>

            <address className="flex max-w-full flex-wrap justify-center gap-x-8 gap-y-3 text-(--text-secondary) text-sm font-bold uppercase tracking-wider bg-(--background) py-4 px-4 md:px-8 rounded-2xl w-fit mx-auto not-italic break-all border border-(--border) not-italic shadow-inner">
              <div className="flex items-center gap-2">
                <MapPin
                  className="w-5 h-5 text-(--color-primary)"
                  aria-hidden="true"
                />{" "}
                Warje, Pune
              </div>
              <div className="flex items-center gap-2">
                <Search
                  className="w-5 h-5 text-(--color-primary)"
                  aria-hidden="true"
                />{" "}
                Get Instant Quote
              </div>
              <a
                href={`mailto:${CONTACT_INFO.email.info}`}
                className="flex items-center gap-2 hover:text-(--color-primary) transition-colors"
                aria-label={`Email us at ${CONTACT_INFO.email.info}`}
              >
                <MailIcon
                  className="w-5 h-5 text-(--color-primary)"
                  aria-hidden="true"
                />{" "}
                {CONTACT_INFO.email.info}
              </a>
            </address>
          </div>
        </section>

        {/* 13. FOOTER NAV (SEO Strategy) */}
        <footer className="px-6 lg:px-12 py-8 bg-(--surface) text-center text-xs font-bold uppercase tracking-widest border-t border-(--border)">
          <nav
            aria-label="Footer Contextual Links"
            className="max-w-5xl mx-auto flex flex-wrap justify-center gap-x-6 gap-y-3"
          >
            <Link
              href="/blog/why-seo-is-important/"
              className="text-(--text-secondary) hover:text-(--color-primary) transition-colors"
            >
              Importance of SEO for Website
            </Link>
            <span className="text-(--border)" aria-hidden="true">
              •
            </span>
            <Link
              href="/blog/how-to-choose-website-design-company"
              className="text-(--text-secondary) hover:text-(--color-primary) transition-colors"
            >
              How to Choose Application Maintenance Company
            </Link>
            <span className="text-(--border)" aria-hidden="true">
              •
            </span>
            <Link
              href="/blog/website-cost-in-pune"
              className="text-(--text-secondary) hover:text-(--color-primary) transition-colors"
            >
              Website Cost in Pune
            </Link>
            <span className="text-(--border)" aria-hidden="true">
              •
            </span>
            <Link
              href="/services/seo"
              className="text-(--text-secondary) hover:text-(--color-primary) transition-colors"
            >
              SEO Services
            </Link>
          </nav>
        </footer>
      </div>
    </>
  );
}

// Inline Mail icon helper
function MailIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}
