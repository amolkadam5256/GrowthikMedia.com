import { Metadata } from "next";
import { notFound } from "next/navigation";
import { CONTACT_INFO } from "@/constants/contact";
import { pageSharing } from "@/lib/seo/metadata";
import { locationMapping } from "@/constants/locationData";
import LocationPageTemplate from "@/app/(public)/_locationPage/LocationPageTemplate";
import { LEGACY_CANONICALS, LegacyPageContent, legacyRootPages } from "@/lib/seo/legacyPages";

const RESERVED_ROOT_SLUGS = new Set([
  "about",
  "contact",
  "services",
  "audit",
  "blog",
  "portfolio",
  "privacy-policy",
  "terms",
  "refund-policy",
  "shipping-policy",
  "backlink-strategy",
  "success-stories",
  "admin",
  "chat",
  "api",
]);

export const dynamicParams = true;

export async function generateStaticParams() {
  return Object.keys(locationMapping)
    .filter((slug) => !RESERVED_ROOT_SLUGS.has(slug))
    .map((slug) => ({
      slug,
    }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = locationMapping[slug];
  const legacyPage = legacyRootPages[slug];

  if (!data && !legacyPage) return {};

  if (legacyPage) {
    return {
      title: legacyPage.title,
      description: legacyPage.description,
      alternates: {
        canonical: `${CONTACT_INFO.website}${LEGACY_CANONICALS[slug] ?? `/${slug}/`}`,
      },
      ...pageSharing({ title: legacyPage.title, description: legacyPage.description, path: LEGACY_CANONICALS[slug] ?? `/${slug}/` }),
      robots: legacyPage.noIndex ? { index: false, follow: true } : { index: true, follow: true },
    };
  }

  // The full Pune page lives under /services/.
  const canonicalPath = slug === "website-design-company-pune" ? `/services/${slug}/` : `/${slug}/`;

  return {
    title: data.title,
    description: data.description,
    keywords: data.keywords,
    alternates: {
      canonical: `${CONTACT_INFO.website}${canonicalPath}`,
    },
    openGraph: { locale: "en_IN",
    images: [{ url: "/og-cover.png", type: "image/png", width: 1200, height: 630, alt: "Growthik Media, digital marketing agency in Pune" }],
      title: data.ogTitle,
      description: data.ogDescription,
      url: `${CONTACT_INFO.website}${canonicalPath}`,
      siteName: "Growthik Media",
      type: "website",
    },
  };
}

export default async function GenericLocationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = locationMapping[slug];
  const legacyPage = legacyRootPages[slug];

  if (legacyPage) {
    return <LegacyPageContent page={legacyPage} />;
  }

  if (!data) {
    return notFound();
  }

  return (
    <LocationPageTemplate
      area={data.area}
      city={data.city}
      primaryService={data.primaryService}
      slug={slug}
      headline={data.headline}
      subheadline={data.subheadline}
      areaDescription={data.areaDescription}
      services={data.services}
      faqs={data.faqs}
    />
  );
}
