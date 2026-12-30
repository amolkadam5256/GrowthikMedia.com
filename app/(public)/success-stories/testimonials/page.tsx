import { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PublicComponents/ui/PageHero';

const title = 'Client Testimonials | Growthik Media';
const description =
  'What clients say about working with Growthik Media in Pune, with links to the website and campaign case studies behind each testimonial.';
const url = 'https://www.growthikmedia.com/success-stories/testimonials/';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { locale: "en_IN", title, description, url, siteName: 'Growthik Media', images: [{ url: "/og-cover.png", type: "image/png", width: 1200, height: 630, alt: "Growthik Media, digital marketing agency in Pune" }], type: 'website' },
};

const testimonials = [
  {
    quote:
      'Growthik Media built our corporate gifting website and made it straightforward for Pune companies to understand our hampers and request a quotation. The site is clean, fast and easy for our team to manage.',
    name: 'Shraddha Kharate',
    role: 'Co-founder, Reet Foods, Hinjewadi, Pune',
    work: 'Corporate gifting website with quotation flow and WhatsApp enquiries.',
    href: '/portfolio/reet-foods-corporate-gifting-website/',
  },
  {
    quote:
      'For the PULA Bazaar event we needed real footfall from Pune shoppers. The Meta Ads campaign reached 124,600 people with a ₹600 spend and drove genuine local awareness on a tight budget.',
    name: 'House of Bunkar Team',
    role: 'Ethnic fashion boutique, Bhoslenagar, Pune',
    work: 'Social media management, reels production and Meta Ads.',
    href: '/portfolio/house-of-bunkar-digital-marketing-case-study/',
  },
];

export default function TestimonialsPage() {
  return (
    <div className="pt-24 pb-16 min-h-screen bg-gray-50 dark:bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PageHero
          art="message"
          eyebrow="Testimonials"
          title="What Our Clients Say"
          description="Feedback from businesses we have worked with, linked to the work itself."
          ctaText="Start a Project"
          ctaLink="/contact/"
        />

        <section className="py-16 border-t border-gray-200 dark:border-gray-800">
          <h2 className="text-3xl font-black mb-8 text-gray-900 dark:text-white">Client Feedback</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((item) => (
              <figure key={item.name} className="p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 flex flex-col">
                <blockquote className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">&ldquo;{item.quote}&rdquo;</blockquote>
                <figcaption className="mt-6">
                  <span className="block font-bold text-gray-900 dark:text-white">{item.name}</span>
                  <span className="block text-gray-500 dark:text-gray-400">{item.role}</span>
                </figcaption>
                <p className="mt-6 pt-6 border-t border-gray-200 dark:border-zinc-800 text-gray-600 dark:text-gray-400">
                  <strong className="text-gray-900 dark:text-white">Work delivered:</strong> {item.work}
                </p>
                <Link href={item.href} className="mt-4 text-red-600 font-bold hover:underline">
                  Read the {item.name.replace(' Team', '')} project
                </Link>
              </figure>
            ))}
          </div>
        </section>

        <section className="py-16 border-t border-gray-200 dark:border-gray-800 max-w-3xl">
          <h2 className="text-3xl font-black mb-6 text-gray-900 dark:text-white">More Reviews</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
            Each testimonial here links to the project it describes. You can also read independent reviews on our{' '}
            <a href="https://share.google/0OoJEAVJyM0LuBFcT" target="_blank" rel="noopener noreferrer" className="text-red-600 font-bold hover:underline">
              Google Business Profile
            </a>
            . Worked with us? A Google review helps other businesses decide.
          </p>
        </section>
      </div>
    </div>
  );
}
