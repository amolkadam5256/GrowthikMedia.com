import { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PublicComponents/ui/PageHero';
import { CONTACT_INFO } from '@/constants/contact';

const title = 'Media Kit & Press Contact | Growthik Media';
const description =
  'Company facts, logo files and press contact for Growthik Media, a digital marketing and web development agency based in Pune, India.';
const url = 'https://www.growthikmedia.com/success-stories/media/';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { locale: "en_IN", title, description, url, siteName: 'Growthik Media', images: [{ url: "/og-cover.png", type: "image/png", width: 1200, height: 630, alt: "Growthik Media, digital marketing agency in Pune" }], type: 'website' },
};

const facts = [
  ['Company', CONTACT_INFO.companyName],
  ['Founded', '2020'],
  ['Founder', 'Amol Kadam'],
  ['Location', CONTACT_INFO.address.full],
  ['Services', 'SEO, Google Ads, Meta Ads, social media, branding and website development'],
];

const logos = [
  { label: 'Full logo (PNG)', href: '/brand/growthik-media-transparent-logo.png' },
  { label: 'Wordmark (SVG)', href: '/brand/growthik-media-wordmark.svg' },
  { label: 'Brand mark (SVG)', href: '/brand/growthik-media-brand-mark.svg' },
];

const topics = [
  'Search visibility for local businesses in Pune',
  'How AI search and AI answers change SEO',
  'Google Ads and Meta Ads for small budgets',
  'Building fast business websites with Next.js',
];

export default function MediaPage() {
  return (
    <div className="pt-24 pb-16 min-h-screen bg-gray-50 dark:bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PageHero
          art="video"
          eyebrow="Media Kit"
          title="Media Kit and Press Contact"
          description="Facts, logos and contact details for journalists, event organisers and partners."
          ctaText="Press Enquiries"
          ctaLink={`mailto:${CONTACT_INFO.email.info}`}
        />

        <div className="py-16 border-t border-gray-200 dark:border-gray-800 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <section>
            <h2 className="text-3xl font-black mb-6 text-gray-900 dark:text-white">Company Facts</h2>
            <dl className="divide-y divide-gray-200 dark:divide-zinc-800">
              {facts.map(([label, value]) => (
                <div key={label} className="py-3 grid grid-cols-3 gap-4">
                  <dt className="font-bold text-gray-900 dark:text-white">{label}</dt>
                  <dd className="col-span-2 text-gray-600 dark:text-gray-400">{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section>
            <h2 className="text-3xl font-black mb-6 text-gray-900 dark:text-white">About Growthik Media</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              Growthik Media is a digital marketing and web development agency based in Pune, India. Founded in 2020 by Amol Kadam, it helps
              businesses get enquiries through search, paid advertising, branding and better websites. You may reuse this description in articles
              and event listings.
            </p>
            <h2 className="text-2xl font-black mt-10 mb-4 text-gray-900 dark:text-white">Logo Files</h2>
            <ul className="flex flex-wrap gap-3">
              {logos.map((logo) => (
                <li key={logo.href}>
                  <a href={logo.href} download className="inline-block px-5 py-2.5 rounded-full border border-gray-300 dark:border-zinc-700 font-bold text-sm text-gray-900 dark:text-white hover:border-red-500 hover:text-red-600">
                    {logo.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-gray-600 dark:text-gray-400">Please do not stretch, recolour or add effects to the logo.</p>
          </section>
        </div>

        <section className="py-16 border-t border-gray-200 dark:border-gray-800 max-w-3xl">
          <h2 className="text-3xl font-black mb-6 text-gray-900 dark:text-white">Topics We Can Comment On</h2>
          <ul className="list-disc pl-5 space-y-3 text-gray-700 dark:text-gray-300">
            {topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
          <p className="mt-8 text-gray-600 dark:text-gray-400">
            Our views are published on the <Link href="/blog/" className="text-red-600 font-bold hover:underline">Growthik Media blog</Link>. For
            interviews, email{' '}
            <a href={`mailto:${CONTACT_INFO.email.info}`} className="text-red-600 font-bold hover:underline">{CONTACT_INFO.email.info}</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
