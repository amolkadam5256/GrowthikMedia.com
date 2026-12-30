import { pageSharing } from "@/lib/seo/metadata";
import { Metadata } from 'next';
import { portfolioData } from '@/lib/data/portfolio';
import ClientPortfolioGrid from '@/components/PublicComponents/portfolio/ClientPortfolioGrid';
import PortfolioNotes from '@/components/PublicComponents/portfolio/PortfolioNotes';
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
          art="social"
          eyebrow="Social Media Creatives"
          title="Scroll-Stopping Content."
          description="A selection of high-impact visual campaigns built for Instagram and Facebook."
          ctaText="Discuss Campaigns"
          ctaLink="/contact/"
        />

        <ClientPortfolioGrid initialData={socials} />

        <PortfolioNotes
          sections={[
            {
              title: "What We Make for House of Bunkar",
              text: "The boutique sells Banarasi sarees, suits and dupattas, so the creatives have to show colour, fabric and detail clearly on a phone.",
              items: [
                "Product posts and carousels",
                "Festive and exhibition graphics",
                "Instagram Reels and product videos",
                "Captions, hashtags and a monthly content calendar",
              ],
            },
            {
              title: "Video Results From One Campaign",
              text: "The PULA Bazaar campaign ran on Meta Ads for awareness and footfall. It recorded 9,226 three-second video views, 1,300 ThruPlays and 9,500 post engagements.",
            },
            {
              title: "Ads for an Older Audience: PCMC",
              text: "The retirement community campaign spoke to retired professionals aged 50 and above in PCMC. It used a lead form, because the aim was for interested people to leave their details.",
            },
            {
              title: "How to Judge a Creative",
              text: "A good-looking post is only the start. Look at what people did after seeing it.",
              items: [
                "Did people stop and watch?",
                "Is the offer clear without sound?",
                "Does it look like the same brand every time?",
                "Did it bring a message, a click or a visit?",
              ],
            },
          ]}
          links={[
            { label: "Read the House of Bunkar project", href: "/portfolio/house-of-bunkar-digital-marketing-case-study/" },
            { label: "Read the PCMC lead generation project", href: "/portfolio/pcmc-lead-generation-case-study-pune/" },
            { label: "Social media marketing services", href: "/services/social-media-marketing/" },
          ]}
        />
      </div>
    </div>
  );
}
