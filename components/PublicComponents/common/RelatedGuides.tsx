import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GUIDE_LINKS, type GuideKey } from "@/lib/blog/guideLinks";

export default function RelatedGuides({ guides, title = "Helpful guides" }: { guides: GuideKey[]; title?: string }) {
  return (
    <nav aria-label={title} className="mx-auto mt-12 max-w-4xl">
      <h3 className="text-lg font-bold text-(--text-primary)">{title}</h3>
      <ul className="mt-4 grid list-none gap-x-8 p-0 sm:grid-cols-2">
        {guides.map((key) => (
          <li key={key} className="border-b border-(--border)">
            <Link
              href={GUIDE_LINKS[key].href}
              className="flex min-h-12 items-center justify-between gap-4 py-3 font-medium text-(--text-primary) hover:text-(--color-primary)"
            >
              {GUIDE_LINKS[key].label}
              <ArrowRight className="h-4 w-4 shrink-0 text-(--color-primary)" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
