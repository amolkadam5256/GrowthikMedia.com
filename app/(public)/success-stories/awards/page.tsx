import { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PublicComponents/ui/PageHero';

const title = 'Quality Standards | Growthik Media';
const description =
  'The quality standards Growthik Media applies to websites, SEO and advertising work, and how to verify any digital agency before you hire one.';
const url = 'https://www.growthikmedia.com/success-stories/awards/';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { locale: "en_IN", title, description, url, siteName: 'Growthik Media', images: [{ url: "/og-cover.png", type: "image/png", width: 1200, height: 630, alt: "Growthik Media, digital marketing agency in Pune" }], type: 'website' },
};

const standards = [
  {
    title: 'Website speed',
    text: "We check pages against Google's Core Web Vitals: loading, responsiveness and visual stability. You can run the same test on any website with PageSpeed Insights.",
  },
  {
    title: 'Search readiness',
    text: 'Every page needs a unique title, a clear main heading, a canonical address, structured data and a place in the sitemap before launch.',
  },
  {
    title: 'Accessibility',
    text: 'We design for readable contrast, keyboard use, descriptive image text and layouts that work on small screens.',
  },
  {
    title: 'Advertising accounts',
    text: 'Campaigns are measured on enquiries, not only on clicks. We agree on what counts as a lead before spending starts.',
  },
  {
    title: 'Honest reporting',
    text: 'Reports show what was done, what changed and what did not work. We do not promise fixed rankings, because no agency controls search results.',
  },
  {
    title: 'Clear ownership',
    text: 'Before work starts, agree in writing who owns the website, ad accounts, analytics and design files.',
  },
];

const checks = [
  'Ask for live websites or campaigns the agency worked on, and visit them yourself.',
  'Read reviews on its Google Business Profile, including the critical ones.',
  'Ask who will own the website, ad accounts and analytics after the project.',
  'If a certificate is mentioned, ask for the verification link and check the name and expiry date.',
  'Be careful with guaranteed rankings or guaranteed lead numbers.',
];

export default function StandardsPage() {
  return (
    <div className="pt-24 pb-16 min-h-screen bg-gray-50 dark:bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PageHero
          art="policy"
          eyebrow="Quality Standards"
          title="The Standards We Work To"
          description="Good work should be easy to check. These are the standards we apply to websites, SEO and advertising."
          ctaText="Talk to Us"
          ctaLink="/contact/"
        />

        <section className="py-16 border-t border-gray-200 dark:border-gray-800">
          <h2 className="text-3xl font-black mb-8 text-gray-900 dark:text-white">What We Check</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {standards.map((item) => (
              <div key={item.title} className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800">
                <h3 className="text-lg font-bold mb-2 text-gray-900 dark:text-white">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-16 border-t border-gray-200 dark:border-gray-800 max-w-3xl">
          <h2 className="text-3xl font-black mb-6 text-gray-900 dark:text-white">How to Verify an Agency</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
            Use this list for any agency you are considering, including ours.
          </p>
          <ul className="list-disc pl-5 space-y-3 text-gray-700 dark:text-gray-300">
            {checks.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-8 text-gray-600 dark:text-gray-400">
            See our <Link href="/portfolio/" className="text-red-600 font-bold hover:underline">portfolio</Link>, read{' '}
            <Link href="/success-stories/testimonials/" className="text-red-600 font-bold hover:underline">client testimonials</Link> or{' '}
            <Link href="/audit/" className="text-red-600 font-bold hover:underline">request a free audit</Link>.
          </p>
        </section>
      </div>
    </div>
  );
}
