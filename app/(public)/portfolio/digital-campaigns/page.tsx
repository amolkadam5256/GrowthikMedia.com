import { pageSharing } from "@/lib/seo/metadata";
import { Metadata } from 'next';
import { portfolioData } from '@/lib/data/portfolio';
import ClientPortfolioGrid from '@/components/PublicComponents/portfolio/ClientPortfolioGrid';
import PortfolioNotes from '@/components/PublicComponents/portfolio/PortfolioNotes';
import PageHero from '@/components/PublicComponents/ui/PageHero';
import { buildCollectionSchema, buildPortfolioItemListItems } from '@/lib/seo/collectionSchema';

export const metadata: Metadata = {
  title: 'Holistic Digital Campaigns | Growthik Media',
  description: 'Digital campaigns by Growthik Media in Pune that combine websites, social media and Meta Ads. See the work, the approach and the results.',
  alternates: {
    canonical: 'https://www.growthikmedia.com/portfolio/digital-campaigns/',
  },
  ...pageSharing({
    title: 'Holistic Digital Campaigns | Growthik Media',
    description: 'Digital campaigns by Growthik Media in Pune that combine websites, social media and Meta Ads. See the work, the approach and the results.',
    path: "/portfolio/digital-campaigns/",
  }),
};

export default function DigitalCampaignsPage() {
  const campaigns = portfolioData.filter((p) => p.category === 'digital-marketing' || p.category === 'website-dev');
  const schema = buildCollectionSchema({
    path: '/portfolio/digital-campaigns/',
    name: 'Digital Campaign Portfolio | Growthik Media',
    description: 'Campaign-focused portfolio examples that combine SEO, paid media and conversion-ready web experiences.',
    breadcrumbName: 'Digital Campaigns',
    itemName: 'Digital Campaign Projects',
    items: buildPortfolioItemListItems(campaigns),
  });

  return (
    <div className="pt-24 pb-16 min-h-screen bg-gray-50 dark:bg-black overflow-hidden relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <PageHero
          art="growth"
          eyebrow="Digital Campaigns"
          title="360 Growth Execution."
          description="Looking beyond a single ad or website, our campaigns orchestrate search, social and web infrastructure directly together."
          ctaText="Let's Plan Your Growth"
          ctaLink="/contact/"
        />

        <ClientPortfolioGrid initialData={campaigns} />

        <PortfolioNotes
          sections={[
            {
              title: "Website and Enquiries: Reet Foods",
              text: "The Reet Foods website gives corporate buyers a quotation form and a WhatsApp contact, so every enquiry has a clear place to go.",
            },
            {
              title: "Content and Ads: House of Bunkar",
              text: "Organic content and paid ads are coordinated. Monthly content calendars cover posts and Reels, while Meta Ads promote the boutique and its exhibitions to shoppers in Pune.",
            },
            {
              title: "One Goal in Seven Days: PCMC",
              text: "The retirement community campaign had one job: collect enquiries from people aged 50 and above in PCMC. It ran from 4 to 11 July 2026 and brought in 40 leads.",
            },
            {
              title: "How to Plan a Campaign",
              text: "These steps suit most channels and budgets.",
              items: [
                "Agree on the one action a customer should take",
                "Choose the area and audience",
                "Prepare the page or form before the ads",
                "Set up tracking, then launch",
                "Review results and move budget to what works",
              ],
            },
          ]}
          links={[
            { label: "Read the Reet Foods project", href: "/portfolio/reet-foods-corporate-gifting-website/" },
            { label: "Read the House of Bunkar project", href: "/portfolio/house-of-bunkar-digital-marketing-case-study/" },
            { label: "Read the PCMC lead generation project", href: "/portfolio/pcmc-lead-generation-case-study-pune/" },
            { label: "Performance marketing services", href: "/services/performance-marketing/" },
          ]}
        />
      </div>
    </div>
  );
}

