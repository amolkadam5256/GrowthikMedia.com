import { pageSharing } from "@/lib/seo/metadata";
import { Metadata } from 'next';
import { portfolioData } from '@/lib/data/portfolio';
import ClientPortfolioGrid from '@/components/PublicComponents/portfolio/ClientPortfolioGrid';
import PortfolioNotes from '@/components/PublicComponents/portfolio/PortfolioNotes';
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
          art="analytics"
          eyebrow="Case Studies"
          title="See The Deep Method."
          description="Read how we planned, built and measured our work in corporate gifting, ethnic fashion and retirement living."
          ctaText="Discuss Complex Tech"
          ctaLink="/contact/"
        />

        <ClientPortfolioGrid initialData={caseStudies} />

        <PortfolioNotes
          sections={[
            {
              title: "Corporate Gifting: Reet Foods",
              text: "Reet Foods sells premium dry fruits and festive hampers from Hinjewadi. Companies had to be able to compare collections and ask for a bulk quotation. We built a Next.js website with clear product categories, quotation buttons and WhatsApp contact with the founders.",
            },
            {
              title: "Ethnic Fashion: House of Bunkar",
              text: "House of Bunkar sells Banarasi sarees and ethnic wear from Bhoslenagar. The work covers monthly content calendars, product creatives, Reels and Meta Ads. Its PULA Bazaar campaign reached 124,600 people.",
            },
            {
              title: "Retirement Living: PCMC Campaign",
              text: "A retirement community initiative wanted to hear from retired professionals aged 50 and above. A seven-day Meta Ads campaign in July 2026 collected 40 leads through a form. The client name is kept confidential.",
            },
            {
              title: "What Each Case Study Contains",
              text: "The case studies follow the same order, so they are easy to compare.",
              items: [
                "The business and the problem it brought to us",
                "What we built or ran, step by step",
                "The channels and tools used",
                "The results, with the campaign they belong to",
              ],
            },
          ]}
          links={[
            { label: "Read the Reet Foods project", href: "/portfolio/reet-foods-corporate-gifting-website/" },
            { label: "Read the House of Bunkar project", href: "/portfolio/house-of-bunkar-digital-marketing-case-study/" },
            { label: "Read the PCMC lead generation project", href: "/portfolio/pcmc-lead-generation-case-study-pune/" },
          ]}
        />
      </div>
    </div>
  );
}
