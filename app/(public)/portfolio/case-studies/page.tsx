import { pageSharing } from "@/lib/seo/metadata";
import { Metadata } from 'next';
import { portfolioData } from '@/lib/data/portfolio';
import ClientPortfolioGrid from '@/components/PublicComponents/portfolio/ClientPortfolioGrid';
import PageHero from '@/components/PublicComponents/ui/PageHero';
import { buildCollectionSchema, buildPortfolioItemListItems } from '@/lib/seo/collectionSchema';

export const metadata: Metadata = {
  title: 'In-Depth Case Studies | Growthik Media',
  description: 'Read Growthik Media case studies: a corporate gifting website, social media for an ethnic wear store, and Meta Ads lead generation in PCMC.',
  alternates: {
    canonical: 'https://www.growthikmedia.com/portfolio/case-studies/',
  },
  ...pageSharing({
    title: 'In-Depth Case Studies | Growthik Media',
    description: 'Read Growthik Media case studies: a corporate gifting website, social media for an ethnic wear store, and Meta Ads lead generation in PCMC.',
    path: "/portfolio/case-studies/",
  }),
};

export default function CaseStudiesPage() {
  const caseStudies = portfolioData.filter((p) => p.featured || p.category === 'full-stack');
  const schema = buildCollectionSchema({
    path: '/portfolio/case-studies/',
    name: 'Case Studies Portfolio | Growthik Media',
    description: 'Detailed case studies showing how Growthik Media approaches website projects, SEO and campaign execution.',
    breadcrumbName: 'Case Studies',
    itemName: 'Case Study Projects',
    items: buildPortfolioItemListItems(caseStudies),
  });

  return (
    <div className="pt-24 pb-16 min-h-screen bg-gray-50 dark:bg-black overflow-hidden relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <PageHero
          eyebrow="Case Studies"
          title="See The Deep Method."
          description="Read how we planned, built and measured our work in corporate gifting, ethnic fashion and retirement living."
          ctaText="Discuss Complex Tech"
          ctaLink="/contact/"
        />

        <ClientPortfolioGrid initialData={caseStudies} />
      </div>
    </div>
  );
}
