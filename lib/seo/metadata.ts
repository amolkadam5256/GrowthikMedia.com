import type { Metadata } from "next";
import { CONTACT_INFO } from "@/constants/contact";

/**
 * Site-wide GEO (generative engine optimisation) tags.
 * geo.* and ICBM are legacy location hints. The ai-* names are experimental and
 * not part of any published standard, so visible content and JSON-LD stay the
 * primary source. Keep every value consistent with constants/contact.ts.
 */
export const SITE_CONFIG = {
  name: CONTACT_INFO.companyName,
  baseUrl: CONTACT_INFO.website,
  title: "Growthik Media | AI-Powered SEO, Google Ads & Web Development",
  description:
    "Growthik Media helps modern businesses grow with performance SEO, paid media, web development, branding and AI-powered marketing systems.",
  locale: "en_IN",
  keywords: [
    "Growthik Media",
    "SEO services Pune",
    "Google Ads agency Pune",
    "web development company Pune",
    "digital marketing agency",
    "AI-powered marketing",
  ],
  image: "/og-cover.png",
} as const;

export function buildCanonicalUrl(path = "/"): string {
  const normalizedPath = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}/`;
  return `${SITE_CONFIG.baseUrl}${normalizedPath}`;
}

/** Open Graph and X tags for one page, so a shared link shows that page and not the homepage. */
export function pageSharing({ title, description, path, image = SITE_CONFIG.image }: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Pick<Metadata, "openGraph" | "twitter"> {
  const imageUrl = new URL(image, SITE_CONFIG.baseUrl).toString();
  return {
    openGraph: {
      title,
      description,
      url: buildCanonicalUrl(path),
      siteName: SITE_CONFIG.name,
      locale: SITE_CONFIG.locale,
      type: "website",
      images: [
        image === SITE_CONFIG.image
          ? { url: imageUrl, type: "image/png", width: 1200, height: 630, alt: title }
          : { url: imageUrl, alt: title },
      ],
    },
    twitter: {
      // Title, description and image are filled from each page's Open Graph tags.
      card: "summary_large_image",
      site: "@growthikmedia",
      creator: "@growthikmedia",
    },
  };
}

export function buildMetadata({
  title,
  description = SITE_CONFIG.description,
  path = "/",
  keywords = [...SITE_CONFIG.keywords],
  image = SITE_CONFIG.image,
  noIndex = false,
  type = "website",
  canonical,
}: {
  title: string;
  description?: string;
  path?: string;
  keywords?: string[];
  image?: string;
  noIndex?: boolean;
  type?: "website" | "article";
  canonical?: string;
}): Metadata {
  const pageTitle = title.includes(SITE_CONFIG.name) ? title : `${title} | ${SITE_CONFIG.name}`;
  const canonicalUrl = canonical ?? buildCanonicalUrl(path);
  const imageUrl = new URL(image, SITE_CONFIG.baseUrl).toString();

  return {
    title: pageTitle,
    description,
    keywords,
    metadataBase: new URL(SITE_CONFIG.baseUrl),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: canonicalUrl,
      },
    },
    openGraph: {
      title: pageTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      images: [
        {
          url: imageUrl,
          ...(image === SITE_CONFIG.image && { type: "image/png" }),
          width: 1200,
          height: 630,
          alt: SITE_CONFIG.name,
        },
      ],
      locale: SITE_CONFIG.locale,
      type,
    },
    twitter: {
      // Title, description and image are filled from each page's Open Graph tags.
      card: "summary_large_image",
      site: "@growthikmedia",
      creator: "@growthikmedia",
    },
    robots: {
      index: !noIndex,
      follow: true,
      googleBot: {
        index: !noIndex,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    verification: {
      google: "ybGEytV5_yuay3YAScOKEMjM1ZsreR4YgA1ex4oqEMs",
      yandex: "e4be77a6ce273fd5",
    },
    other: {
    },
    icons: {
      icon: [
        { url: "/brand/favicon-96x96.png", sizes: "96x96", type: "image/png" },
        { url: "/brand/favicon.svg", type: "image/svg+xml" },
      ],
      shortcut: "/brand/favicon.ico",
      apple: [{ url: "/brand/apple-touch-icon.png", sizes: "180x180" }],
    },
    manifest: "/manifest.webmanifest",
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    authors: [{ name: SITE_CONFIG.name }],
    creator: SITE_CONFIG.name,
    publisher: SITE_CONFIG.name,
  };
}
