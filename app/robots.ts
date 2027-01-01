import { MetadataRoute } from "next";
import { CONTACT_INFO } from "@/constants/contact";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/", "/login/", "/api/", "/dashboard/", "/profile/"],
      },
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: ["/admin/", "/api/"],
      },
      // A named group replaces the "*" rules, so private paths are repeated here.
      {
        userAgent: [
          "Bingbot",
          // AI search: lets the site appear in answers with a link.
          "OAI-SearchBot",
          "ChatGPT-User",
          "PerplexityBot",
          "Perplexity-User",
          "Claude-SearchBot",
          "Claude-User",
          // AI training and grounding.
          "GPTBot",
          "ClaudeBot",
          "Google-Extended",
        ],
        allow: "/",
        disallow: ["/admin/", "/login/", "/api/", "/dashboard/", "/profile/"],
      },
    ],
    sitemap: `${CONTACT_INFO.website}/sitemap.xml`,
    host: CONTACT_INFO.website,
  };
}
