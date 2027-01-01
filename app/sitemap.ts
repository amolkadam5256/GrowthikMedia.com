import { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/lib/blog/data";
import { CONTACT_INFO } from "@/constants/contact";
import { locationMapping } from "@/constants/locationData";
import { portfolioData } from "@/lib/data/portfolio";

const serviceRoutes = [
  "/services",
  "/services/application-maintenance",
  "/services/brand-identity",
  "/services/brand-marketing-communications",
  "/services/brand-name",
  "/services/brand-strategy",
  "/services/branding-consulting",
  "/services/branding-design",
  "/services/brochure-design",
  "/services/business-card-design",
  "/services/content-marketing",
  "/services/ecommerce-development",
  "/services/ecommerce-website-development",
  "/services/educational-website-development",
  "/services/email-marketing",
  "/services/influencer-management",
  "/services/lead-generation",
  "/services/letterhead-design",
  "/services/local-seo",
  "/services/logo-design",
  "/services/media-planning-buying",
  "/services/meta-ads",
  "/services/mobile-app-development",
  "/services/performance-marketing",
  "/services/political-digital-marketing",
  "/services/ppc-google-ads",
  "/services/real-estate-website-development",
  "/services/seo",
  "/services/sms-marketing",
  "/services/social-media-marketing",
  "/services/social-media-promotions",
  "/services/software-development",
  "/services/video-production",
  "/services/web-application",
  "/services/website-design",
  "/services/website-design-company-pune",
  "/services/website-development",
  "/services/website-development/full-stack",
  "/services/website-development/nextjs",
  "/services/website-development/react",
  "/services/website-maintenance",
  "/services/whatsapp-marketing",
  "/services/wordpress-development",
  "/services/youtube-seo",
];

const staticRoutes = [
  "",
  "/about",
  "/audit",
  "/backlink-strategy",
  "/blog",
  "/boutique-marketing",
  "/contact",
  "/portfolio",
  "/portfolio/ads-performance",
  "/portfolio/case-studies",
  "/portfolio/digital-campaigns",
  "/portfolio/social-media-creatives",
  "/portfolio/website-projects",
  "/privacy-policy",
  "/refund-policy",
  "/shipping-policy",
  "/success-stories",
  "/success-stories/awards",
  "/success-stories/media",
  "/success-stories/testimonials",
  "/terms",
  ...serviceRoutes,
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = CONTACT_INFO.website;

  // Only blog posts carry lastModified, because only they have a real date.
  // Stamping every page with the build time teaches Google to ignore the field.
  const locationRoutes = Object.keys(locationMapping)
    .filter((slug) => slug !== "website-design-company-pune")
    .map((slug) => `/${slug}`);

  const projectRoutes = portfolioData.map((project) => `/portfolio/${project.slug}`);

  const pageRoutes = [...new Set([...staticRoutes, ...projectRoutes, ...locationRoutes])].map((route) => {
    const changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] =
      route === "/blog" || route === "/services" ? "weekly" : "monthly";

    return {
      url: `${baseUrl}${route === "" ? "" : route}/`,
      changeFrequency,
      priority: route === "" ? 1.0 : route === "/blog" || route === "/services" ? 0.9 : 0.8,
    };
  });

  const blogCategoryRoutes = [
    "seo",
    "local-seo",
    "google-ads",
    "meta-ads",
    "digital-marketing",
    "web-development",
    "ai-search",
  ].map((slug) => ({
    url: `${baseUrl}/blog/${slug}/`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const blogRoutes = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}/`,
    lastModified: new Date(post.updatedDate || post.publishDate),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // One English site for India: the same URL serves en-IN and every other visitor.
  return [...pageRoutes, ...blogCategoryRoutes, ...blogRoutes].map((entry) => ({
    ...entry,
    alternates: { languages: { "en-IN": entry.url, "x-default": entry.url } },
  }));
}
