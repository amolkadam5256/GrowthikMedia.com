import { pageSharing } from "@/lib/seo/metadata";
import { Metadata } from "next";
import { CONTACT_INFO } from "@/constants/contact";
import AuditRequestForm from "@/components/PublicComponents/common/AuditRequestForm";
import { ShieldCheck, Zap, BarChart4 } from "lucide-react";
import { buildFaqSchema } from "@/lib/seo/schema";
import PageArt from "@/components/PublicComponents/ui/PageArt";

const auditAreas = [
  { title: "Technical SEO", text: "Indexing, sitemap, redirects, broken links, page titles and structured data." },
  { title: "Speed and Mobile Use", text: "Core Web Vitals, image sizes and how the site behaves on a phone." },
  { title: "Content and Keywords", text: "Which searches your pages answer, and the topics that are missing." },
  { title: "Local Visibility", text: "Google Business Profile, reviews and consistent contact details for local searches." },
  { title: "AI Search Readiness", text: "Whether AI assistants can read, understand and quote your pages." },
  { title: "Enquiries and Tracking", text: "Forms, call and WhatsApp buttons, and whether analytics records them correctly." },
];

const auditFaqs = [
  { question: "Is the growth audit free?", answer: "Yes. The initial audit is free and does not commit you to a project." },
  { question: "What do you need from me?", answer: "Your website address, contact details and main goal. We do not need your logins. If a deeper review needs Search Console or Analytics, you can give view-only access." },
  { question: "What will I receive?", answer: "A list of the main issues we found, why each one matters and which to fix first. You can use it with us, your own team or another agency." },
  { question: "I do not have a website yet. Can I still apply?", answer: "Yes. Tell us about the business in the form and we will review your current online presence and suggest where to begin." },
];

export const metadata: Metadata = {
  title: `Free SEO & Growth Audit Pune | ${CONTACT_INFO.companyName}`,
  description: `Get a professional digital marketing and SEO audit for your Pune-based business. Data-driven strategy to scale your brand and maximize ROI.`,
  alternates: {
    canonical: `${CONTACT_INFO.website}/audit/`,
  },
  ...pageSharing({
    title: `Free SEO & Growth Audit Pune | ${CONTACT_INFO.companyName}`,
    description: `Get a professional digital marketing and SEO audit for your Pune-based business. Data-driven strategy to scale your brand and maximize ROI.`,
    path: "/audit/",
  }),
};

export default function GrowthAudit() {
  return (
    <div className="min-h-screen py-24 md:py-32 px-4 bg-linear-to-b from-(--background) via-(--surface) to-(--background)">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Side: Copy & Social Proof Intro */}
        <div className="space-y-8 animate-in slide-in-from-left duration-700">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-(--color-primary)/10 text-(--color-primary) font-black text-xs uppercase tracking-[0.2em] mb-4">
             <Zap className="w-4 h-4 fill-current" /> Free Growth Audit
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-(--text-primary) leading-[1.1] uppercase tracking-tighter">
            Stop Guessing. <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-(--color-primary) to-(--color-primary-light)">Start Scaling.</span>
          </h1>
          <p className="text-lg md:text-xl text-(--text-secondary) leading-relaxed font-medium">
            Most businesses fly blind when it comes to their digital growth. Our experts manually analyze 50+ data points to build your roadmap to market dominance in Pune.
          </p>
          
          <PageArt name="analytics" priority className="lg:mx-0! max-w-md!" />

          <h2 className="sr-only">What you get</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
             <div className="p-4 bg-(--background) border border-(--border) rounded-2xl">
                <ShieldCheck className="w-8 h-8 text-(--color-primary) mb-3" />
                <h3 className="font-bold text-sm text-(--text-primary)">Security & Tech Audit</h3>
             </div>
             <div className="p-4 bg-(--background) border border-(--border) rounded-2xl">
                <BarChart4 className="w-8 h-8 text-(--color-primary) mb-3" />
                <h3 className="font-bold text-sm text-(--text-primary)">Conversion (CRO) Audit</h3>
             </div>
             <div className="p-4 bg-(--background) border border-(--border) rounded-2xl">
                <Zap className="w-8 h-8 text-(--color-primary) mb-3" />
                <h3 className="font-bold text-sm text-(--text-primary)">Speed & SEO Audit</h3>
             </div>
          </div>
        </div>

        {/* Right Side: Specialized Audit Form */}
        <div className="relative animate-in slide-in-from-right duration-700">
          <div className="absolute inset-0 bg-linear-to-r from-(--color-primary)/10 to-blue-600/10 blur-[120px] rounded-full" />
          <div className="relative p-8 md:p-12 rounded-[2.5rem] border border-(--border) bg-(--background)/80 backdrop-blur-xl shadow-2xl">
            <h2 className="text-2xl font-black text-(--text-primary) mb-8 uppercase tracking-tight text-center lg:text-left underline decoration-(--color-primary) decoration-4">Request Your Report</h2>
            <AuditRequestForm />
          </div>
        </div>
      </div>

      <section className="max-w-7xl mx-auto mt-24">
        <h2 className="text-3xl font-black text-(--text-primary) mb-8">What the Audit Covers</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {auditAreas.map((area) => (
            <div key={area.title} className="p-6 bg-(--surface) border border-(--border) rounded-2xl">
              <h3 className="font-bold text-lg text-(--text-primary) mb-2">{area.title}</h3>
              <p className="text-(--text-secondary) leading-relaxed">{area.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto mt-24">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqSchema(auditFaqs)) }}
        />
        <h2 className="text-3xl font-black text-(--text-primary) mb-8">Audit Questions</h2>
        <div className="space-y-4">
          {auditFaqs.map((faq) => (
            <details key={faq.question} className="p-5 bg-(--surface) border border-(--border) rounded-2xl">
              <summary className="cursor-pointer font-bold text-(--text-primary)">{faq.question}</summary>
              <p className="mt-3 text-(--text-secondary) leading-relaxed">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
