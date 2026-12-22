import Link from "next/link";

// Plain links rendered on the server, so visitors and crawlers can reach every
// page that is otherwise only listed in the JavaScript menu.
const groups = [
  {
    title: "Marketing",
    links: [
      ["Email Marketing", "/services/email-marketing/"],
      ["SMS Marketing", "/services/sms-marketing/"],
      ["WhatsApp Marketing", "/services/whatsapp-marketing/"],
      ["Influencer Management", "/services/influencer-management/"],
      ["Media Planning and Buying", "/services/media-planning-buying/"],
      ["Political Digital Marketing", "/services/political-digital-marketing/"],
      ["Video Production", "/services/video-production/"],
      ["Brand Marketing and Communications", "/services/brand-marketing-communications/"],
      ["Backlink Strategy", "/backlink-strategy/"],
    ],
  },
  {
    title: "Websites and Apps",
    links: [
      ["Mobile App Development", "/services/mobile-app-development/"],
      ["Ecommerce Website Development", "/services/ecommerce-website-development/"],
      ["Educational Website Development", "/services/educational-website-development/"],
      ["Real Estate Website Development", "/services/real-estate-website-development/"],
      ["Next.js Development", "/services/website-development/nextjs/"],
      ["React Development", "/services/website-development/react/"],
      ["Full-Stack Development", "/services/website-development/full-stack/"],
    ],
  },
  {
    title: "Areas We Serve",
    links: [
      ["Website Design in Aundh", "/website-design-company-aundh/"],
      ["Website Design in Baner", "/website-design-company-baner/"],
      ["Website Design in Hadapsar", "/website-design-company-hadapsar/"],
      ["Website Design in Kothrud", "/website-design-company-kothrud/"],
      ["Website Design in PCMC", "/website-design-company-pcmc/"],
      ["Website Design in Viman Nagar", "/website-design-company-viman-nagar/"],
      ["Website Design in Wakad", "/website-design-company-wakad/"],
      ["SEO in Hinjewadi", "/seo-company-hinjewadi/"],
    ],
  },
  {
    title: "Our Work",
    links: [
      ["Case Studies", "/portfolio/case-studies/"],
      ["Digital Campaigns", "/portfolio/digital-campaigns/"],
      ["Ads Performance", "/portfolio/ads-performance/"],
      ["Social Media Creatives", "/portfolio/social-media-creatives/"],
      ["Quality Standards", "/success-stories/awards/"],
      ["Media Kit", "/success-stories/media/"],
    ],
  },
];

export default function ServiceDirectory() {
  return (
    <section className="px-6 lg:px-12 py-20 bg-(--background) border-t border-(--border)">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-black mb-10 text-(--text-primary)">
          More Services, Areas and Work
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="text-lg font-bold mb-4 text-(--text-primary)">{group.title}</h3>
              <ul className="space-y-3">
                {group.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="font-medium text-(--text-secondary) hover:text-(--color-primary)">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
