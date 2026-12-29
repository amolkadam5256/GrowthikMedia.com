import { Metadata } from "next";
import { notFound } from "next/navigation";
import { CONTACT_INFO } from "@/constants/contact";
import { locationMapping } from "@/constants/locationData";
import LocationPageTemplate from "@/app/(public)/_locationPage/LocationPageTemplate";
import { LegacyPageContent, legacyRootPages } from "@/lib/seo/legacyPages";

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
        canonical: `${CONTACT_INFO.website}/${slug}/`,
      },
      robots: legacyPage.noIndex ? { index: false, follow: true } : { index: true, follow: true },
    };
  }

  return {
    title: data.title,
    description: data.description,
    keywords: data.keywords,
    alternates: {
      canonical: `${CONTACT_INFO.website}/${slug}/`,
    },
    openGraph: {
    images: ["/og-cover.png"],
      title: data.ogTitle,
      description: data.ogDescription,
      url: `${CONTACT_INFO.website}/${slug}/`,
      siteName: "Growthik Media",
      type: "website",
    },
    robots: { index: true, follow: true },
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
