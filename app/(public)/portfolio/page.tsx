import Link from 'next/link';
import { Metadata } from 'next';
import { portfolioData } from '@/lib/data/portfolio';
import ClientPortfolioGrid from '@/components/PublicComponents/portfolio/ClientPortfolioGrid';
import PortfolioNotes from '@/components/PublicComponents/portfolio/PortfolioNotes';
import { buildCollectionSchema, buildPortfolioItemListItems } from '@/lib/seo/collectionSchema';
import PageArt from "@/components/PublicComponents/ui/PageArt";

export const metadata: Metadata = {
  title: 'Web Design & Marketing Portfolio | Growthik Media Pune',
  description:
    'See web design, SEO and digital marketing work by Growthik Media for businesses in Pune and across India, with case studies and campaign results.',
  keywords:
    'digital marketing portfolio pune, web design portfolio pune, SEO case studies pune, Growthik Media projects, website development portfolio India, marketing agency work samples, web app portfolio pune, branding portfolio India',
  alternates: {
    canonical: 'https://www.growthikmedia.com/portfolio/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'Web Design & Digital Marketing Portfolio | Growthik Media',
    description:
      'See client case studies by Growthik Media: website development, social media and Meta Ads work for businesses in Pune.',
    url: 'https://www.growthikmedia.com/portfolio/',
    siteName: 'Growthik Media',
    images: [
      {
        url: '/og-cover.png',
        type: "image/png",
        width: 1200,
        height: 630,
        alt: 'Growthik Media Portfolio - Web Design & Digital Marketing Projects Pune',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    site: "@growthikmedia",
    title: 'Web Design & Digital Marketing Portfolio | Growthik Media',
    description:
      'See client case studies by Growthik Media, Pune: websites, social media and Meta Ads.',
    images: [{ url: "/og-cover.png", type: "image/png", width: 1200, height: 630, alt: "Growthik Media, digital marketing agency in Pune" }],
    creator: '@growthikmedia',
  },
};

const portfolioSchema = buildCollectionSchema({
  path: '/portfolio/',
  name: 'Growthik Media Portfolio - Web Design and Digital Marketing Projects',
  description:
    'Explore Growthik Media portfolio projects covering websites, SEO campaigns, branding and digital marketing work for businesses in Pune and beyond.',
  breadcrumbName: 'Portfolio',
  itemName: 'Portfolio Projects',
  items: buildPortfolioItemListItems(portfolioData),
});

export default function PortfolioPage() {
  return (
    <div className="pt-24 pb-16 min-h-screen bg-gray-50 dark:bg-black overflow-hidden relative">
      <div className="absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-red-600/10 to-transparent pointer-events-none" />

      {/* Portfolio Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioSchema) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header Section */}
        <section className="text-center md:text-left mb-16 grid items-center gap-10 rounded-[2rem] bg-(--surface) p-6 md:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:p-14">
          <div className="min-w-0 max-w-2xl">
            <span className="text-red-600 font-bold tracking-wider uppercase text-sm mb-3 block">
              Our Complete Portfolio
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
              Web Design &amp; Digital Marketing <br className="hidden md:block" /> Portfolio - Real Results.
            </h1>
            <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
              A selection of our website, social media and Meta Ads work, with the full case study behind each project.
            </p>
            <div className="mt-8 md:inline-flex">
          {/* Stats Bar Component */}
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-4 md:p-6 shadow-lg flex justify-center gap-4 md:gap-8">
            <div className="text-center">
              <span className="block text-3xl font-black text-gray-900 dark:text-white">30+</span>
              <span className="text-xs text-gray-500 uppercase font-semibold">Projects Completed</span>
            </div>
            <div className="w-px bg-gray-200 dark:bg-gray-800" />
            <div className="text-center">
              <span className="block text-3xl font-black text-gray-900 dark:text-white">3</span>
              <span className="text-xs text-gray-500 uppercase font-semibold">Industries Shown</span>
            </div>
            <div className="w-px bg-gray-200 dark:bg-gray-800" />
            <div className="text-center">
              <span className="block text-3xl font-black text-gray-900 dark:text-white">3</span>
              <span className="text-xs text-gray-500 uppercase font-semibold">Full Case Studies</span>
            </div>
          </div>
            </div>
          </div>

          <PageArt name="analytics" priority />
        </section>

        {/* Client Side Grid with Filtering */}
        <ClientPortfolioGrid initialData={portfolioData} />

        <PortfolioNotes
          sections={[
            {
              title: "What This Portfolio Shows",
              text: "Three client projects are published here in full. Each one covers a different kind of work, so you can start with the one closest to your business.",
              items: [
                "Reet Foods: a Next.js website with corporate gifting enquiry and quotation flows",
                "House of Bunkar: social media management, creatives, Reels and Meta Ads",
                "PCMC retirement community: a seven-day Meta Ads lead generation campaign",
              ],
            },
            {
              title: "How to Read the Numbers",
              text: "Every figure belongs to one named campaign and period. Reach and impressions show how many people saw an ad. Leads show how many people sent their details. Results from one campaign do not predict another, because budget, offer and season all change the outcome.",
            },
          ]}
          links={[
            { label: "Read the Reet Foods project", href: "/portfolio/reet-foods-corporate-gifting-website/" },
            { label: "Read the House of Bunkar project", href: "/portfolio/house-of-bunkar-digital-marketing-case-study/" },
            { label: "Read the PCMC lead generation project", href: "/portfolio/pcmc-lead-generation-case-study-pune/" },
          ]}
        />

        {/* Internal CTA Links */}
        <section className="mt-20 text-center">
          <p className="text-gray-600 dark:text-gray-400 text-lg mb-6">
            Like what you see? Let&apos;s build your project next.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact/"
              className="inline-block px-8 py-4 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition-colors"
            >
              Start Your Project
            </Link>
            <Link
              href="/services"
              className="inline-block px-8 py-4 border-2 border-red-600 text-red-600 font-bold rounded-xl hover:bg-red-600 hover:text-white transition-colors"
            >
              View Our Services
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
}
