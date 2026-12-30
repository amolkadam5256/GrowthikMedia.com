import { pageSharing } from "@/lib/seo/metadata";
import { Metadata } from 'next';
import { portfolioData } from '@/lib/data/portfolio';
import ClientPortfolioGrid from '@/components/PublicComponents/portfolio/ClientPortfolioGrid';
import PageHero from '@/components/PublicComponents/ui/PageHero';
import { buildCollectionSchema, buildPortfolioItemListItems } from '@/lib/seo/collectionSchema';

export const metadata: Metadata = {
  title: 'Social Media Creatives & Ads | Growthik Media',
  description: 'See social media creatives, reels and Meta Ads campaigns by Growthik Media for Pune businesses, with the case study behind each project.',
  alternates: {
    canonical: 'https://www.growthikmedia.com/portfolio/social-media-creatives/',
  },
  ...pageSharing({
    title: 'Social Media Creatives & Ads | Growthik Media',
    description: 'See social media creatives, reels and Meta Ads campaigns by Growthik Media for Pune businesses, with the case study behind each project.',
    path: "/portfolio/social-media-creatives/",
  }),
};

export default function SocialMediaPage() {
  // Let's filter digital marketing or anything tagged for social media
  const socials = portfolioData.filter((p) => p.category === 'digital-marketing');
  const schema = buildCollectionSchema({
    path: '/portfolio/social-media-creatives/',
    name: 'Social Media Creatives Portfolio | Growthik Media',
    description: 'Social media campaign and creative portfolio examples focused on engagement and conversion support.',
    breadcrumbName: 'Social Media Creatives',
    itemName: 'Social Media Projects',
    items: buildPortfolioItemListItems(socials),
  });

  return (
    <div className="pt-24 pb-16 min-h-screen bg-gray-50 dark:bg-black overflow-hidden relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <PageHero
          eyebrow="Social Media Creatives"
          title="Scroll-Stopping Content."
          description="A selection of high-impact visual campaigns built for Instagram and Facebook."
          ctaText="Discuss Campaigns"
          ctaLink="/contact/"
        />

        <ClientPortfolioGrid initialData={socials} />
      </div>
    </div>
  );
}
