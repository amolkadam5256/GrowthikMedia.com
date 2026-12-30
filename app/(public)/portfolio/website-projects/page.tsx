import { pageSharing } from "@/lib/seo/metadata";
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { portfolioData } from '@/lib/data/portfolio';
import ClientPortfolioGrid from '@/components/PublicComponents/portfolio/ClientPortfolioGrid';
import PageHero from '@/components/PublicComponents/ui/PageHero';
import { buildCollectionSchema, buildPortfolioItemListItems } from '@/lib/seo/collectionSchema';

export const metadata: Metadata = {
  title: 'Website Development Projects | Growthik Media',
  description: 'Website development projects by Growthik Media in Pune: business websites and lead generation builds, with what we built and why.',
  alternates: {
    canonical: 'https://www.growthikmedia.com/portfolio/website-projects/',
  },
  ...pageSharing({
    title: 'Website Development Projects | Growthik Media',
    description: 'Website development projects by Growthik Media in Pune: business websites and lead generation builds, with what we built and why.',
    path: "/portfolio/website-projects/",
  }),
};

export default function WebsiteProjectsPage() {
  const websites = portfolioData.filter((p) => p.category === 'website-dev');

  // If no website projects exist yet, serve a proper 404
  if (websites.length === 0) {
    notFound();
  }

  const schema = buildCollectionSchema({
    path: '/portfolio/website-projects/',
    name: 'Website Projects Portfolio | Growthik Media',
    description: 'Website development work delivered by Growthik Media across lead generation, business sites and performance-focused builds.',
    breadcrumbName: 'Website Projects',
    itemName: 'Website Projects',
    items: buildPortfolioItemListItems(websites),
  });

  return (
    <div className="pt-24 pb-16 min-h-screen bg-gray-50 dark:bg-black overflow-hidden relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <PageHero
          eyebrow="Website Projects"
          title="Digital Experiences Crafted for Growth."
          description="We've built high-converting websites connecting businesses in Pune and Dubai with their ideal customers. From Real Estate to Logistics, our solutions scale."
          ctaText="Start Your Web Project"
          ctaLink="/contact/"
        />

        {/* Since ClientPortfolioGrid filters from initial data, we pass only 'website-dev' ones to narrow it. */}
        <ClientPortfolioGrid initialData={websites} />
      </div>
    </div>
  );
}
