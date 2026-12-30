"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import PageArt, { type ArtName } from "@/components/PublicComponents/ui/PageArt";

type PageLink = [label: string, href: string];

// Every page in a group links to the next ones in the list, so each page is
// linked from several others and none depends on the JavaScript menu alone.
const GROUPS: PageLink[][] = [
  [
    ["SEO Services", "/services/seo/"],
    ["Local SEO", "/services/local-seo/"],
    ["Google Ads", "/services/ppc-google-ads/"],
    ["Meta Ads", "/services/meta-ads/"],
    ["Performance Marketing", "/services/performance-marketing/"],
    ["Lead Generation", "/services/lead-generation/"],
    ["Social Media Marketing", "/services/social-media-marketing/"],
    ["Social Media Promotions", "/services/social-media-promotions/"],
    ["Influencer Management", "/services/influencer-management/"],
    ["Content Marketing", "/services/content-marketing/"],
    ["Email Marketing", "/services/email-marketing/"],
    ["SMS Marketing", "/services/sms-marketing/"],
    ["WhatsApp Marketing", "/services/whatsapp-marketing/"],
    ["YouTube SEO", "/services/youtube-seo/"],
    ["Video Production", "/services/video-production/"],
    ["Media Planning and Buying", "/services/media-planning-buying/"],
    ["Political Digital Marketing", "/services/political-digital-marketing/"],
    ["Backlink Strategy", "/backlink-strategy/"],
    ["Free SEO Audit", "/audit/"],
  ],
  [
    ["Website Development", "/services/website-development/"],
    ["Website Design Company in Pune", "/services/website-design-company-pune/"],
    ["Website Design", "/services/website-design/"],
    ["WordPress Development", "/services/wordpress-development/"],
    ["Ecommerce Development", "/services/ecommerce-development/"],
    ["Ecommerce Website Development", "/services/ecommerce-website-development/"],
    ["Real Estate Websites", "/services/real-estate-website-development/"],
    ["Educational Websites", "/services/educational-website-development/"],
    ["Next.js Development", "/services/website-development/nextjs/"],
    ["React Development", "/services/website-development/react/"],
    ["Full-Stack Development", "/services/website-development/full-stack/"],
    ["Web Applications", "/services/web-application/"],
    ["Mobile App Development", "/services/mobile-app-development/"],
    ["Software Development", "/services/software-development/"],
    ["Website Maintenance", "/services/website-maintenance/"],
    ["Application Maintenance", "/services/application-maintenance/"],
  ],
  [
    ["Branding Consulting", "/services/branding-consulting/"],
    ["Brand Strategy", "/services/brand-strategy/"],
    ["Brand Identity", "/services/brand-identity/"],
    ["Brand Name", "/services/brand-name/"],
    ["Branding Design", "/services/branding-design/"],
    ["Logo Design", "/services/logo-design/"],
    ["Brochure Design", "/services/brochure-design/"],
    ["Business Card Design", "/services/business-card-design/"],
    ["Letterhead Design", "/services/letterhead-design/"],
    ["Brand Marketing and Communications", "/services/brand-marketing-communications/"],
  ],
  [
    ["Website Design in Aundh", "/website-design-company-aundh/"],
    ["Website Design in Baner", "/website-design-company-baner/"],
    ["Website Design in Hadapsar", "/website-design-company-hadapsar/"],
    ["Website Design in Kothrud", "/website-design-company-kothrud/"],
    ["Website Design in PCMC", "/website-design-company-pcmc/"],
    ["Website Design in Viman Nagar", "/website-design-company-viman-nagar/"],
    ["Website Design in Wakad", "/website-design-company-wakad/"],
    ["SEO in Hinjewadi", "/seo-company-hinjewadi/"],
  ],
  [
    ["Case Studies", "/portfolio/case-studies/"],
    ["Website Projects", "/portfolio/website-projects/"],
    ["Digital Campaigns", "/portfolio/digital-campaigns/"],
    ["Ads Performance", "/portfolio/ads-performance/"],
    ["Social Media Creatives", "/portfolio/social-media-creatives/"],
    ["Client Success Stories", "/success-stories/"],
    ["Client Testimonials", "/success-stories/testimonials/"],
    ["Quality Standards", "/success-stories/awards/"],
    ["Media Kit", "/success-stories/media/"],
  ],
];

// One illustration per group, in the same order as GROUPS.
const GROUP_ART: ArtName[] = ["growth", "web", "brand", "local", "analytics"];

const LINKS_PER_PAGE = 6;

export default function RelatedPages() {
  const pathname = `${usePathname().replace(/\/+$/, "")}/`;
  const group = GROUPS.find((links) => links.some(([, href]) => href === pathname));
  if (!group) return null;

  const current = group.findIndex(([, href]) => href === pathname);
  const links = Array.from(
    { length: Math.min(LINKS_PER_PAGE, group.length - 1) },
    (_, step) => group[(current + step + 1) % group.length],
  );

  return (
    <nav
      aria-label="More from Growthik Media"
      className="border-t border-(--border) bg-(--surface) px-6 py-16 lg:px-12"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_2.2fr]">
        <div>
          <h2 className="mb-6 text-3xl font-bold text-(--text-primary)">More from Growthik Media</h2>
          <PageArt name={GROUP_ART[GROUPS.indexOf(group)]} decorative className="hidden lg:block" />
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {links.map(([label, href]) => (
            <li key={href}>
              <Link
                href={href}
                className="group flex h-full items-center justify-between gap-4 rounded-2xl border border-(--border) bg-(--background) px-6 py-5 font-bold text-(--text-primary) transition-all hover:-translate-y-0.5 hover:border-(--color-primary) hover:shadow-md"
              >
                {label}
                <ArrowRight
                  className="h-5 w-5 shrink-0 text-(--color-primary) transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
