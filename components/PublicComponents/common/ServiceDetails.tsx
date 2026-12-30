import Link from "next/link";
import { SERVICE_CONTENT, type ServiceContent, type ServiceContentSlug } from "@/constants/serviceContent";
import { buildFaqSchema } from "@/lib/seo/schema";

const heading =
  "text-3xl md:text-4xl font-black mb-6 uppercase tracking-tight text-(--text-primary)";
const card = "bg-(--background) p-7 rounded-3xl border border-(--border) transition-colors hover:border-(--color-primary)";
const body = "text-(--text-secondary) font-medium leading-relaxed";

export default function ServiceDetails({
  slug,
  name,
}: {
  slug: ServiceContentSlug;
  name: string;
}) {
  const content: ServiceContent = SERVICE_CONTENT[slug];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqSchema(content.faqs)) }}
      />

      <section className="px-6 lg:px-12 py-20 bg-(--background)">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <h2 className={heading}>What is {name}?</h2>
            <p className={`${body} text-lg`}>{content.summary}</p>
          </div>
          <div className={card}>
            <h2 className="text-xl font-black mb-4 text-(--text-primary)">This is a good fit if</h2>
            <ul className={`${body} list-disc pl-5 space-y-3`}>
              {content.goodFit.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="px-6 lg:px-12 py-20 bg-(--surface) border-y border-(--border)">
        <div className="max-w-7xl mx-auto">
          <h2 className={heading}>What You Get</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {content.deliverables.map((item) => (
              <div key={item.title} className={card}>
                <h3 className="font-bold text-lg mb-2 text-(--text-primary)">{item.title}</h3>
                <p className={body}>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 lg:px-12 py-20 bg-(--background)">
        <div className="max-w-7xl mx-auto">
          <h2 className={heading}>How We Work</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {content.process.map((step, index) => (
              <li key={step.title} className={card}>
                <span className="text-(--color-primary) font-black text-2xl" aria-hidden="true">
                  {index + 1}
                </span>
                <h3 className="font-bold text-lg my-2 text-(--text-primary)">{step.title}</h3>
                <p className={body}>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-6 lg:px-12 py-20 bg-(--surface) border-t border-(--border)">
        <div className="max-w-4xl mx-auto">
          <h2 className={heading}>Frequently Asked Questions</h2>
          <div className="space-y-4">
            {content.faqs.map((faq) => (
              <details key={faq.question} className="rounded-2xl border border-(--border) bg-(--background) p-5">
                <summary className="cursor-pointer font-bold text-(--text-primary)">
                  {faq.question}
                </summary>
                <p className={`${body} mt-3`}>{faq.answer}</p>
              </details>
            ))}
          </div>

          <h2 className="text-xl font-black mt-12 mb-4 text-(--text-primary)">Related Pages</h2>
          <ul className="flex flex-wrap gap-3">
            {content.related.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-block px-5 py-2.5 rounded-full border border-(--border) font-bold text-sm text-(--text-primary) hover:border-(--color-primary) hover:text-(--color-primary) transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
