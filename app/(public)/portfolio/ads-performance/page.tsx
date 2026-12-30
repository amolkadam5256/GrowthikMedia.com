import { pageSharing } from "@/lib/seo/metadata";
import { Metadata } from 'next';
import { portfolioData } from '@/lib/data/portfolio';
import ClientPortfolioGrid from '@/components/PublicComponents/portfolio/ClientPortfolioGrid';
import PortfolioNotes from '@/components/PublicComponents/portfolio/PortfolioNotes';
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

        <PortfolioNotes
          sections={[
            {
              title: "Awareness Campaign: House of Bunkar",
              text: "House of Bunkar, a home boutique in Bhoslenagar, wanted local shoppers to know about its stall at the PULA Bazaar exhibition. We ran Meta Ads for awareness and footfall, using product videos and creatives.",
              items: [
                "Reach: 124,600 people",
                "Impressions: 161,100",
                "Link clicks: 166",
                "Cost per 1,000 impressions: ₹3.13",
              ],
            },
            {
              title: "Lead Campaign: PCMC Retirement Community",
              text: "This client needed enquiries, not reach. The ads were shown to people aged 50 and above in areas such as Nigdi, Akurdi, Wakad and Moshi, and a lead form asked about retirement status, age group and locality.",
              items: [
                "Leads: 40",
                "Reach: 3,321 people",
                "Impressions: 6,285",
                "Period: 4 to 11 July 2026",
              ],
            },
            {
              title: "Why the Two Results Look So Different",
              text: "The first campaign was bought for reach, so it reached many people at a low cost and few of them clicked. The second asked for personal details from a narrow age group, so it reached far fewer people and collected leads. Choose the goal first, then judge the campaign on that goal.",
            },
            {
              title: "What We Track in an Ad Account",
              text: "We agree on one main result before launch and report it alongside the supporting numbers.",
              items: [
                "Leads or enquiries, and the cost of each",
                "Reach and frequency in the chosen area",
                "Clicks and cost per click for each ad",
                "Which creative and audience brought the result",
              ],
            },
          ]}
          links={[
            { label: "Read the House of Bunkar project", href: "/portfolio/house-of-bunkar-digital-marketing-case-study/" },
            { label: "Read the PCMC lead generation project", href: "/portfolio/pcmc-lead-generation-case-study-pune/" },
            { label: "Meta Ads services", href: "/services/meta-ads/" },
            { label: "Google Ads services", href: "/services/ppc-google-ads/" },
          ]}
        />
      </div>
    </div>
  );
}
