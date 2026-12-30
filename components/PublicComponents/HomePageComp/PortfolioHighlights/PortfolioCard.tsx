import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface PortfolioCardProps {
  category: string;
  title: string;
  link: string;
  image: string;
  metric?: string;
  delay?: number;
}

export default function PortfolioCard({
  category,
  title,
  link,
  image,
  metric,
  delay = 0,
}: PortfolioCardProps) {
  return (
    <Link
      href={link}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-(--border) bg-(--background) transition-all duration-300 hover:-translate-y-1 hover:border-(--color-primary) hover:shadow-xl"
      data-aos="fade-up"
      data-aos-delay={delay}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-(--surface-secondary)">
        <Image
          src={image}
          alt={`${title} project preview`}
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex grow flex-col p-7">
        <p className="mb-2 text-sm font-semibold text-(--color-primary)">{category}</p>
        <h3 className="mb-5 text-2xl font-bold leading-tight text-(--text-primary)">{title}</h3>
        <div className="mt-auto flex items-end justify-between gap-4 border-t border-(--border) pt-4">
          {metric && <span className="text-sm font-bold text-(--text-primary)">{metric}</span>}
          <span className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-(--color-primary)">
            See the work
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}
