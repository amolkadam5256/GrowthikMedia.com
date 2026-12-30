import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Shield, Search, MapPin } from "lucide-react";
import { CONTACT_INFO } from "@/constants/contact";
import ServiceDetails from "@/components/PublicComponents/common/ServiceDetails";
import { images } from "@/app/assets/images/images";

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
        <header
          className="relative w-full pt-32 pb-40 flex flex-col items-center overflow-x-hidden min-h-[100vh] bg-(--background)"
          aria-label="Hero Section"
        >
          {/* Subtle Grid Pattern Overlay */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0wIDAuNWg0ME0wLjUgMHY0MCIgc3Ryb2tlPSJyZ2JhKDE1MCwxNTAsMTUwLDAuMSkiLz48L3N2Zz4=')] opacity-50 dark:opacity-10 pointer-events-none mix-blend-multiply dark:mix-blend-screen" />

          {/* Main Title Content */}
          <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center px-4 md:px-6">
            <h4 className="font-extrabold uppercase tracking-[0.2em] text-xs md:text-sm text-(--text-primary) mb-6 flex items-center gap-2 bg-(--surface) border border-(--border) px-6 py-2.5 rounded-full shadow-sm">
              <span className="w-2 h-2 rounded-full bg-(--color-primary) animate-pulse" />
              Application Maintenance Company In Pune
            </h4>

            <h1 className="text-5xl sm:text-5xl md:text-5xl lg:text-5xl font-black mb-6 tracking-tighter leading-[0.95] uppercase text-(--text-primary) text-center drop-shadow-sm">
              Application
              <br /> Maintenance Pune
            </h1>

            <div className="inline-flex items-center gap-2 border-y-2 border-(--border) py-3 mb-10">
              <p className="font-bold text-center text-(--color-primary) tracking-[0.1em] md:tracking-[0.2em] uppercase text-xs md:text-sm px-4 md:px-8">
                Custom • SEO-Friendly • Conversion-Focused
              </p>
            </div>

            <p className="text-base md:text-xl text-(--text-secondary) font-medium max-w-3xl mx-auto mb-12 leading-relaxed text-center px-2">
              Looking for a professional Application Maintenance in Pune? We
              build high-performance digital assets that rank on Google and
              convert visitors into customers.{" "}
              <strong className="text-(--text-primary)">
                Predictable Revenue Systems, Not Just Ads.
              </strong>
            </p>

            {/* CTA section with Growthik Dash Border style */}
            <div className="relative flex flex-col sm:flex-row items-center justify-center gap-6 z-20">
              {/* Annotation like Growthik */}
              <div className="absolute -left-20 md:-left-32 -top-8 hidden lg:block text-(--text-primary)">
                <p className="text-lg md:text-xl transform -rotate-12 mb-2 font-medium italic">
                  Let’s Grow Together
                </p>
                <svg
                  className="w-16 h-8 transform -scale-y-100 rotate-180 opacity-60"
                  viewBox="0 0 60 30"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M50,25 Q30,5 5,20 L10,15 M5,20 L15,22" />
                </svg>
              </div>

              {/* Growthik Highlighted Dash Button */}
              <div className="relative p-1.5 md:p-2 border-2 border-dashed rounded-full border-(--color-primary) bg-(--background)">
                <Link
                  href={`tel:${CONTACT_INFO.phone.primary.replace(/\s+/g, "")}`}
                >
                  <button className="rounded-full px-8 py-3.5 md:px-10 md:py-4 text-sm md:text-lg font-black text-white shadow-xl hover:shadow-(--color-primary)/30 transform hover:-translate-y-1 transition-all flex items-center gap-2 bg-(--color-primary)">
                    Call Now: {CONTACT_INFO.phone.primary}
                  </button>
                </Link>
              </div>

              <Link
                href="/contact/"
                className="rounded-full px-8 py-4 md:py-5 text-sm md:text-lg font-black border-2 border-(--text-primary) bg-transparent text-(--text-primary) hover:bg-(--text-primary) hover:text-(--background) transition-all shadow-md mx-2"
              >
                Get Free Consultation
              </Link>
            </div>
          </div>

          {/* -------------------- DEVICE MOCKUPS & 3D CIRCLES ZONE ------------------- */}
          <div className="relative mt-24 md:mt-32 w-full max-w-6xl mx-auto z-10 flex justify-center px-4 md:px-12 pointer-events-none">
            {/* Vibrant Concentric SVG Circles Background */}
            <div className="absolute bottom-[-15%] xl:bottom-[-25%] left-1/2 -translate-x-1/2 w-[220%] max-w-[1600px] h-[400px] md:h-[600px] opacity-25 dark:opacity-15 -z-10">
              <svg
                viewBox="0 0 1200 600"
                className="w-full h-full text-(--color-primary)"
              >
                <g
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="2"
                  className="animate-[spin_40s_linear_infinite]"
                  style={{ transformOrigin: "center" }}
                >
                  {Array.from({ length: 15 }).map((_, i) => (
                    <ellipse
                      key={i}
                      cx="600"
                      cy="300"
                      rx={(i + 1) * 75}
                      ry={(i + 1) * 75}
                      strokeDasharray={i % 3 === 0 ? "8,12" : "none"}
                    />
                  ))}
                </g>
              </svg>
              {/* Floor Flattening Effect */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-(--background) z-10 block"></div>
            </div>

            {/* Laptop Mockup Component */}
            <div className="relative w-full md:w-[850px] aspect-[16/10] bg-zinc-900 rounded-t-2xl md:rounded-t-3xl rounded-b-md border-4 md:border-[8px] border-zinc-800 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] p-1 md:p-2 pointer-events-auto group">
              <div className="w-full h-full bg-(--background) rounded-lg md:rounded-xl overflow-hidden relative flex flex-col border border-zinc-700">
                {/* Top Chrome UI */}
                <div className="h-6 md:h-10 bg-(--surface-secondary) flex items-center px-3 gap-2 md:gap-4 border-b border-(--border)">
                  <div className="flex gap-1 md:gap-1.5 opacity-80">
                    <div className="w-2 md:w-3 h-2 md:h-3 rounded-full bg-red-500"></div>
                    <div className="w-2 md:w-3 h-2 md:h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-2 md:w-3 h-2 md:h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="text-[9px] md:text-sm font-mono font-medium md:font-bold w-[70%] bg-(--background) py-0.5 md:py-1 px-3 rounded text-center text-(--text-secondary) border border-(--border)">
                    {CONTACT_INFO.website.replace("https://", "")}
                  </div>
                </div>

                {/* Fake Site UI Image Overlay */}
                <div className="flex-1 relative bg-black/50 overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80"
                    alt="Enterprise Website Dashboard Mockup"
                    fill
                    priority
                    className="object-cover opacity-30 transform group-hover:scale-105 transition-transform duration-1000"
                    sizes="(max-width: 768px) 100vw, 850px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-(--color-primary)/20 to-transparent"></div>

                  {/* Inner Mockup Blocks */}
                  <div className="relative z-10 flex flex-col items-center justify-center p-6 md:p-12 h-full text-white text-center">
                    <Shield className="w-10 h-10 md:w-16 md:h-16 text-(--color-primary) mb-4 drop-shadow-lg" />
                    <p className="text-xl md:text-4xl font-black mb-3">
                      Enterprise Standard <br /> Web Development
                    </p>
                    <div className="flex gap-4 mt-6">
                      <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-lg font-bold text-xs md:text-sm border border-white/20">
                        ISO 9001:2015
                      </div>
                      <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-lg font-bold text-xs md:text-sm border border-white/20 hover:bg-(--color-primary) transition-colors cursor-pointer">
                        View Projects
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Laptop Base Stand */}
              <div className="absolute -bottom-[20px] md:-bottom-[30px] left-1/2 -translate-x-1/2 w-[115%] h-[20px] md:h-[30px] bg-zinc-400 dark:bg-zinc-800 rounded-b-[2rem] shadow-[0_40px_60px_-10px_rgba(0,0,0,0.8)] border-t border-zinc-500 dark:border-zinc-700 flex justify-center pt-1 md:pt-1.5 z-0">
                <div className="w-20 md:w-32 h-1.5 md:h-2 bg-zinc-300 dark:bg-zinc-900 rounded-full inset-shadow-sm"></div>
              </div>

              {/* Floating Mobile Phone Mockup Overlay */}
              <div className="absolute -right-2 md:-right-12 -bottom-10 md:-bottom-20 w-[100px] md:w-[200px] aspect-[9/19] bg-zinc-900 rounded-[2rem] md:rounded-[3rem] border-[4px] md:border-[8px] border-zinc-800 shadow-[0_20px_40px_rgba(0,0,0,0.4)] p-1 z-30 pointer-events-auto transform transition-transform duration-500 hover:-translate-y-4">
                <div className="w-full h-full bg-(--background) rounded-[1.5rem] md:rounded-[2.4rem] overflow-hidden relative border border-(--border)">
                  {/* Phone Notch */}
                  <div className="absolute top-0 inset-x-0 h-4 md:h-6 bg-zinc-900 rounded-b-[1rem] mx-auto w-[45%] z-20 flex justify-center items-center">
                    <div className="w-1 md:w-1.5 h-1 md:h-1.5 rounded-full bg-zinc-700 ml-2"></div>
                  </div>

                  {/* Phone UI Graphic */}
                  <div className="absolute inset-0 opacity-30">
                    <Image
                      src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=400&q=80"
                      alt="Mobile Responsive Website Mockup"
                      fill
                      priority
                      className="object-cover"
                      sizes="(max-width: 768px) 100px, 200px"
                    />
                  </div>
                  <div className="relative z-10 flex flex-col justify-end h-full p-4 md:p-6 pb-8 md:pb-12 bg-gradient-to-t from-black via-black/60 to-transparent">
                    <p className="text-white text-[10px] md:text-sm font-bold uppercase tracking-widest leading-tight">
                      Responsive <br />{" "}
                      <span className="text-(--color-primary)">
                        Perfection.
                      </span>
                    </p>
                    <div className="w-6 md:w-10 h-1 bg-(--color-primary) mt-3 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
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

          <div className="max-w-4xl mx-auto text-center relative z-10 bg-(--surface) p-10 md:p-16 rounded-[3rem] border border-(--border) shadow-2xl shadow-(--color-primary)/5">
            <div className="inline-block bg-(--color-primary)/10 text-(--color-primary) px-4 py-1.5 rounded-full font-black text-sm tracking-widest mb-6 animate-pulse border border-(--color-primary)/20">
              LIMITED TIME: FREE SEO AUDIT INCLUDED
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-5xl font-black text-(--text-primary) mb-6 uppercase tracking-tight">
              Contact Us
            </h2>
            <p className="text-xl md:text-2xl text-(--text-secondary) font-medium mb-12 max-w-2xl mx-auto">
              Partner with the best Application Maintenance in Pune to build a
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

            <address className="flex flex-wrap justify-center gap-8 text-(--text-secondary) text-sm font-bold uppercase tracking-wider bg-(--background) py-4 px-8 rounded-2xl inline-flex w-auto mx-auto border border-(--border) not-italic shadow-inner">
              <div className="flex items-center gap-2">
                <MapPin
                  className="w-5 h-5 text-(--color-primary)"
                  aria-hidden="true"
                />{" "}
                Baner, Pune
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
