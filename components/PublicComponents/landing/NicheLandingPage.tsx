import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Download, Phone, Play, Plus } from "lucide-react";
import { images } from "@/app/assets/images/images";
import { CONTACT_INFO, STRUCTURED_DATA_IDS } from "@/constants/contact";
import { nicheWhatsAppUrl, type NicheLanding } from "@/lib/data/nicheLanding";
import { buildCanonicalUrl } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";
import StickyWhatsApp from "./StickyWhatsApp";
import WhatsAppButton from "./WhatsAppButton";

const wrap = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";
const heading =
  "font-[family-name:var(--font-display)] text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-balance sm:text-4xl";
const textLink =
  "inline-flex min-h-11 items-center gap-1.5 font-semibold underline decoration-(--color-primary) decoration-2 underline-offset-4";

function buildServiceSchema(landing: NicheLanding) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: landing.pageName,
    serviceType: landing.seo.serviceType,
    description: landing.seo.description,
    url: buildCanonicalUrl(landing.path),
    areaServed: landing.seo.areas.map((name) => ({ "@type": "City", name })),
    provider: {
      "@type": "Organization",
      "@id": STRUCTURED_DATA_IDS.organization,
      name: CONTACT_INFO.companyName,
      url: CONTACT_INFO.website,
    },
  };
}

function Logo({ className = "" }: { className?: string }) {
  const size = `h-8 w-auto sm:h-9 ${className}`;
  return (
    <>
      <Image src={images.BlackLogo} alt="Growthik Media" sizes="150px" className={`${size} dark:hidden`} />
      <Image src={images.WhiteLogo} alt="Growthik Media" sizes="150px" className={`${size} hidden dark:block`} />
    </>
  );
}

export default function NicheLandingPage({ landing }: { landing: NicheLanding }) {
  const { hero, reels, result, services, steps, questions, closing } = landing;
  const whatsapp = nicheWhatsAppUrl(landing);
  const phone = landing.callNumber;
  const resultCover = reels.items[result.cover];

  return (
    <>
      {[buildBreadcrumbSchema(landing.path), buildServiceSchema(landing)].map((schema) => (
        <script
          key={schema["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <header className={`${wrap} flex h-14 items-center sm:h-16 justify-between gap-4`}>
        <Link href="/" prefetch={false} aria-label="Growthik Media home">
          <Logo />
        </Link>
        <WhatsAppButton
          href={whatsapp}
          label="WhatsApp"
          pageName={landing.pageName}
          position="header"
          className="min-h-11 px-4 text-sm"
        />
      </header>

      <main id="main-content" tabIndex={-1} className="outline-none">
        <section
          data-whatsapp-zone
          className={`${wrap} grid items-center gap-8 pt-1 pb-14 min-[380px]:pt-3 md:grid-cols-[1.05fr_1fr] md:gap-10 md:pt-10 md:pb-20`}
        >
          <div>
            <p className="text-[0.8125rem] text-(--text-secondary) sm:text-base">{hero.eyebrow}</p>
            <h1 className="mt-1.5 max-w-[13ch] font-[family-name:var(--font-display)] text-[2rem] font-extrabold min-[380px]:text-[2.25rem] leading-[1.02] tracking-[-0.03em] sm:text-5xl md:mt-4 lg:text-[4rem]">
              {hero.title}
            </h1>
            <p className="mt-2.5 max-w-[46ch] text-pretty text-[0.9375rem] leading-[1.45] text-(--text-secondary) min-[380px]:text-base md:mt-5 md:text-lg md:leading-relaxed">
              {hero.text}
            </p>
            <div className="mt-3.5 flex flex-col items-start gap-x-6 gap-y-1 md:mt-7 lg:flex-row lg:items-center">
              <WhatsAppButton
                href={whatsapp}
                label={landing.ctaLabel}
                pageName={landing.pageName}
                position="hero"
                className="min-h-12 w-full px-4 sm:min-h-13 sm:w-auto sm:px-6"
              />
              <a href="#reels" className={textLink}>
                {hero.secondaryLabel}
                <ArrowDown className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="flex items-center justify-center">
            {hero.covers.map((cover, place) => (
              <Image
                key={cover}
                src={reels.items[cover].image}
                alt={reels.items[cover].alt}
                width={480}
                height={854}
                preload={place === 1}
                loading={place === 1 ? undefined : "eager"}
                fetchPriority={place === 1 ? "high" : "low"}
                sizes="(min-width: 768px) 240px, 40vw"
                className={`aspect-[9/16] rounded-[1.25rem] border-4 border-[#111] object-cover md:rounded-[1.75rem] md:border-6 ${
                  place === 1
                    ? "relative z-10 w-[41%] max-w-60 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.5)]"
                    : `w-[33%] max-w-48 ${place === 0 ? "-mr-[3%]" : "-ml-[3%]"}`
                }`}
              />
            ))}
          </div>
        </section>

        <section id="reels" className="scroll-mt-4 border-t border-(--border) py-14 md:py-20">
          <div className={wrap}>
            <h2 className={heading}>{reels.title}</h2>
            <p className="mt-3 max-w-[56ch] text-(--text-secondary) md:text-lg">{reels.intro}</p>
          </div>
          <ul
            className={`${wrap} mt-7 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto pb-3 [scrollbar-width:none] md:grid md:grid-cols-3 md:gap-x-8 md:gap-y-12 md:overflow-visible lg:px-8`}
          >
            {reels.items.map((reel) => (
              <li key={reel.href} className="w-[64vw] max-w-72 shrink-0 snap-start md:w-auto md:max-w-none">
                <a href={reel.href} target="_blank" rel="noopener noreferrer" className="group block">
                  <span className="relative block overflow-hidden rounded-2xl">
                    <Image
                      src={reel.image}
                      alt={reel.alt}
                      width={480}
                      height={854}
                      sizes="(min-width: 1152px) 340px, (min-width: 768px) 30vw, 64vw"
                      className="aspect-[9/16] w-full object-cover"
                    />
                  </span>
                  <span className="mt-3 flex items-baseline justify-between gap-3">
                    <span className="text-lg font-bold group-hover:underline">{reel.title}</span>
                    <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold">
                      <Play className="size-3 fill-(--color-primary) text-(--color-primary)" aria-hidden="true" />
                      Watch
                      <span className="sr-only"> on Instagram</span>
                    </span>
                  </span>
                  <span className="mt-0.5 block text-(--text-secondary)">{reel.line}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className={`${wrap} mt-5 md:mt-10`}>
            <a href={reels.moreHref} target="_blank" rel="noopener noreferrer" className={textLink}>
              {reels.moreLabel}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="border-y border-(--border) bg-(--surface-secondary) py-14 md:py-20">
          <div className={`${wrap} grid items-center gap-8 md:grid-cols-[1fr_1.4fr] md:gap-14`}>
            <Image
              src={resultCover.image}
              alt={resultCover.alt}
              width={480}
              height={854}
              sizes="(min-width: 768px) 400px, 92vw"
              className="aspect-[4/3] w-full max-w-[480px] rounded-2xl object-cover object-[50%_32%] md:aspect-[4/5]"
            />
            <div>
              <h2 className={heading}>{result.title}</h2>
              <dl className="mt-6 flex flex-col gap-5 sm:flex-row sm:gap-12">
                {result.figures.map((figure) => (
                  <div key={figure.label} className="flex flex-col-reverse">
                    <dt className="text-(--text-secondary)">{figure.label}</dt>
                    <dd className="font-[family-name:var(--font-display)] text-5xl font-extrabold tracking-[-0.03em] lg:text-6xl">
                      {figure.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <Link href={result.href} prefetch={false} className={`${textLink} mt-6`}>
                {result.linkLabel}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className={`${wrap} py-14 md:py-20`}>
          <h2 className={heading}>{services.title}</h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-2 md:gap-x-12 md:gap-y-10">
            {services.items.map((item) => (
              <li key={item.title} className="grid grid-cols-[7rem_1fr] items-center gap-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <Image
                  src={reels.items[item.cover].image}
                  alt=""
                  width={480}
                  height={854}
                  sizes="160px"
                  style={{ objectPosition: item.focus }}
                  className="aspect-square w-full rounded-xl object-cover"
                />
                <div>
                  <h3 className="text-lg font-bold">{item.title}</h3>
                  <p className="mt-1 text-(--text-secondary)">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-t border-(--border) py-14 md:py-20">
          <div className={`${wrap} grid gap-14 md:grid-cols-2 md:gap-16`}>
            <div>
              <h2 className={heading}>{steps.title}</h2>
              <ol className="mt-7 space-y-6">
                {steps.items.map((step, index) => (
                  <li key={step} className="grid grid-cols-[2.25rem_1fr] items-baseline gap-3">
                    <span
                      aria-hidden="true"
                      className="font-[family-name:var(--font-display)] text-3xl font-extrabold text-(--color-primary) dark:text-(--color-primary-light)"
                    >
                      {index + 1}
                    </span>
                    <span className="text-lg">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h2 className={heading}>{questions.title}</h2>
              <div className="mt-5 divide-y divide-(--border)">
                {questions.items.map((item) => (
                  <details key={item.question} className="group">
                    <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold [&::-webkit-details-marker]:hidden">
                      {item.question}
                      <Plus className="size-5 shrink-0 group-open:rotate-45" aria-hidden="true" />
                    </summary>
                    <p className="pr-9 pb-5 text-(--text-secondary)">{item.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section data-whatsapp-zone className="border-t border-(--border) bg-(--surface-secondary) py-14 md:py-20">
          <div className={wrap}>
            <h2 className={heading}>{closing.title}</h2>
            <p className="mt-3 text-(--text-secondary)">{closing.byline}</p>
            <WhatsAppButton
              href={whatsapp}
              label={landing.ctaLabel}
              pageName={landing.pageName}
              position="closing"
              className="mt-6 min-h-13 w-full px-6 sm:w-auto"
            />
            <div className="mt-4 flex flex-col items-start gap-x-8 sm:flex-row">
              <a href={`tel:${phone.replace(/\s/g, "")}`} className={textLink}>
                <Phone className="size-4" aria-hidden="true" />
                {phone}
              </a>
              <a href={closing.pdfHref} target="_blank" rel="noopener" className={textLink}>
                <Download className="size-4" aria-hidden="true" />
                {closing.pdfLabel}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className={`${wrap} flex flex-wrap items-center justify-between gap-x-6 py-5 text-sm text-(--text-secondary)`}>
        <p>© {CONTACT_INFO.companyName}, Pune</p>
        <Link href="/privacy-policy/" prefetch={false} className="inline-flex min-h-11 items-center underline underline-offset-4">
          Privacy policy
        </Link>
      </footer>

      <StickyWhatsApp>
        <WhatsAppButton
          href={whatsapp}
          label={landing.ctaLabel}
          pageName={landing.pageName}
          position="sticky"
          className="min-h-12 w-full px-5"
        />
      </StickyWhatsApp>
    </>
  );
}
