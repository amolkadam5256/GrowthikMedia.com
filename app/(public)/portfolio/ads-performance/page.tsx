import { pageSharing } from "@/lib/seo/metadata";
import { Metadata } from 'next';
import { portfolioData } from '@/lib/data/portfolio';
import ClientPortfolioGrid from '@/components/PublicComponents/portfolio/ClientPortfolioGrid';
import PageHero from '@/components/PublicComponents/ui/PageHero';
import { buildCollectionSchema, buildPortfolioItemListItems } from '@/lib/seo/collectionSchema';

export const metadata: Metadata = {
  title: 'Meta Ads Performance Portfolio | Growthik Media',
  description: 'See Meta Ads campaigns by Growthik Media in Pune: reach for an ethnic fashion store and lead generation for a PCMC retirement community.',
  alternates: {
    canonical: 'https://www.growthikmedia.com/portfolio/ads-performance/',
  },
  ...pageSharing({
    title: 'Meta Ads Performance Portfolio | Growthik Media',
    description: 'See Meta Ads campaigns by Growthik Media in Pune: reach for an ethnic fashion store and lead generation for a PCMC retirement community.',
    path: "/portfolio/ads-performance/",
  }),
};

export default function AdsPerformancePage() {
  const ads = portfolioData.filter((p) => p.industry === 'Real Estate' || p.category === 'digital-marketing');
  const schema = buildCollectionSchema({
    path: '/portfolio/ads-performance/',
    name: 'Ads Performance Portfolio | Growthik Media',
    description: 'Paid media and performance marketing examples with lead-generation and ROI-oriented outcomes.',
    breadcrumbName: 'Ads Performance',
    itemName: 'Ads Performance Projects',
    items: buildPortfolioItemListItems(ads),
  });

  return (
    <div className="pt-24 pb-16 min-h-screen bg-gray-50 dark:bg-black overflow-hidden relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <PageHero
          eyebrow="Ads Performance"
          title="Conversion by The Numbers."
          description="A selection of paid campaigns we ran on Facebook and Instagram, with the numbers behind them."
          ctaText="Audit My Ad Campaigns"
          ctaLink="/contact/"
        />

        <ClientPortfolioGrid initialData={ads} />
      </div>
    </div>
  );
}
