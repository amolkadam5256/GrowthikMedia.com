import type { Metadata } from "next";
import NicheLandingPage from "@/components/PublicComponents/landing/NicheLandingPage";
import { boutiqueLanding } from "@/lib/data/nicheLanding";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: boutiqueLanding.seo.title,
  description: boutiqueLanding.seo.description,
  path: boutiqueLanding.path,
  image: boutiqueLanding.seo.image,
  keywords: [
    "boutique marketing Pune",
    "saree shop marketing",
    "Instagram reels for boutiques",
    "Meta ads for boutiques",
  ],
});

export default function BoutiqueMarketingPage() {
  return <NicheLandingPage landing={boutiqueLanding} />;
}
