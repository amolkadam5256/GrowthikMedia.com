import { pageSharing } from "@/lib/seo/metadata";
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { portfolioData } from '@/lib/data/portfolio';
import ClientPortfolioGrid from '@/components/PublicComponents/portfolio/ClientPortfolioGrid';
import PortfolioNotes from '@/components/PublicComponents/portfolio/PortfolioNotes';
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
          art="web"
          eyebrow="Website Projects"
          title="Digital Experiences Crafted for Growth."
          description="Websites we designed and built for businesses in Pune, with the problem, the work and the result explained."
          ctaText="Start Your Web Project"
          ctaLink="/contact/"
        />

        {/* Since ClientPortfolioGrid filters from initial data, we pass only 'website-dev' ones to narrow it. */}
        <ClientPortfolioGrid initialData={websites} />

        <PortfolioNotes
          sections={[
            {
              title: "The Project: Reet Foods",
              text: "Reet Foods is a dry fruit and corporate gifting brand based in Hinjewadi. It serves companies in Pune and ships across India. The founders, Shraddha Kharate and Harshad Kharate, needed a website where a company could review hampers and ask for a bulk quotation.",
            },
            {
              title: "What We Built",
              text: "We designed and developed the website in Next.js.",
              items: [
                "Product categories for dry fruits, hampers and corporate gifts",
                "Quotation request forms for bulk orders",
                "WhatsApp contact with the founders",
                "Business details for local search in Pune",
              ],
            },
            {
              title: "What the Client Says",
              text: "Shraddha Kharate, co-founder of Reet Foods, says: “Growthik Media built our corporate gifting website and made it straightforward for Pune companies to understand our hampers and request a quotation. The site is clean, fast and easy for our team to manage.”",
            },
            {
              title: "What to Prepare for a Website Project",
              text: "Having these ready helps a website project start quickly.",
              items: [
                "A list of pages and the one action a visitor should take",
                "Product or service details, prices you can publish and real photos",
                "Your logo, brand colours and business contact details",
                "Access to your domain and any existing website",
              ],
            },
          ]}
          links={[
            { label: "Read the Reet Foods project", href: "/portfolio/reet-foods-corporate-gifting-website/" },
            { label: "Website development services", href: "/services/website-development/" },
            { label: "Website cost in Pune", href: "/blog/website-cost-in-pune/" },
          ]}
        />
      </div>
    </div>
  );
}
