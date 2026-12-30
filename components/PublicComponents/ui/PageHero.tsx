import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageArt, { type ArtName } from "./PageArt";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  ctaText?: string;
  ctaLink?: string;
  art?: ArtName;
}

export default function PageHero({
  eyebrow,
  title,
  description,
  ctaText,
  ctaLink,
  art = "growth",
}: PageHeroProps) {
  return (
    <section className="mb-16 grid items-center gap-10 rounded-[2rem] bg-(--surface) p-6 text-center md:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:p-14 lg:text-left">
      <div>
        <p className="mb-4 inline-flex items-center gap-2 text-sm font-bold text-(--color-primary)">
          <span className="gm-play" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="mb-5 text-4xl font-extrabold leading-[1.08] text-(--text-primary) md:text-5xl">
          {title}
        </h1>
        <p className="text-lg leading-relaxed text-(--text-secondary)">{description}</p>
        {ctaText && ctaLink && (
          <Link
            href={ctaLink}
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-(--color-primary) px-7 py-4 font-bold text-white transition-transform hover:-translate-y-0.5"
          >
            {ctaText}
            <ArrowRight className="h-5 w-5" />
          </Link>
        )}
      </div>
      <PageArt name={art} priority />
    </section>
  );
}
