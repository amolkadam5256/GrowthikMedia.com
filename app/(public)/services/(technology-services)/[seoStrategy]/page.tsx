import { Metadata } from "next";
import { notFound } from "next/navigation";
import { CONTACT_INFO } from "@/constants/contact";
import { pageSharing } from "@/lib/seo/metadata";
import { locationMapping } from "@/constants/locationData";
import LocationPageTemplate from "@/app/(public)/_locationPage/LocationPageTemplate";
import { LEGACY_CANONICALS, LegacyPageContent, legacyServicePages } from "@/lib/seo/legacyPages";

// The same short text with only the city name changed. Growthik Media has no office
// in these cities, so the pages stay open for visitors but out of search results.
const OTHER_CITY = /-in-(delhi|mumbai|bangalore|hyderabad)$/;

// Generate paths for static generation
export async function generateStaticParams() {
  return Array.from(
    new Set([...Object.keys(locationMapping), ...Object.keys(legacyServicePages)]),
  ).map((slug) => ({
    seoStrategy: slug,
  }));
}

// Dynamic Metadata
export async function generateMetadata({
  params,
}: {
  params: Promise<{ seoStrategy: string }>;
}): Promise<Metadata> {
  const { seoStrategy } = await params;
  const data = locationMapping[seoStrategy];
  const legacyPage = legacyServicePages[seoStrategy];

  if (!data && !legacyPage) return {};

  if (legacyPage) {
    return {
      title: legacyPage.title,
      description: legacyPage.description,
      alternates: {
        canonical: `${CONTACT_INFO.website}${LEGACY_CANONICALS[seoStrategy] ?? `/services/${seoStrategy}/`}`,
      },
      ...pageSharing({ title: legacyPage.title, description: legacyPage.description, path: LEGACY_CANONICALS[seoStrategy] ?? `/services/${seoStrategy}/` }),
      robots: legacyPage.noIndex || OTHER_CITY.test(seoStrategy) ? { index: false, follow: true } : { index: true, follow: true },
    };
  }

  return {
    title: data.title,
    description: data.description,
    keywords: data.keywords,
    alternates: {
      canonical: `${CONTACT_INFO.website}/services/${seoStrategy}/`,
    },
    openGraph: { locale: "en_IN",
    images: [{ url: "/og-cover.png", type: "image/png", width: 1200, height: 630, alt: "Growthik Media, digital marketing agency in Pune" }],
      title: data.ogTitle,
      description: data.ogDescription,
      url: `${CONTACT_INFO.website}/services/${seoStrategy}/`,
      siteName: "Growthik Media",
      type: "website",
    },
  };
}

export default async function GenericLocationPage({
  params,
}: {
  params: Promise<{ seoStrategy: string }>;
}) {
  const { seoStrategy } = await params;
  const data = locationMapping[seoStrategy];
  const legacyPage = legacyServicePages[seoStrategy];

  if (legacyPage) {
    return <LegacyPageContent page={legacyPage} pathPrefix="/services" />;
  }

  if (!data) {
    return notFound();
  }

  return (
    <LocationPageTemplate
      area={data.area}
      city={data.city}
      primaryService={data.primaryService}
      slug={seoStrategy}
      headline={data.headline}
      subheadline={data.subheadline}
      areaDescription={data.areaDescription}
      services={data.services}
      faqs={data.faqs}
    />
  );
}
