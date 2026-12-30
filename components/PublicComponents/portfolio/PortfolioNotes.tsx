import Link from "next/link";

type NoteSection = {
  title: string;
  text: string;
  items?: string[];
};

/** Plain explanation shown under a portfolio grid. Use only facts from published projects. */
export default function PortfolioNotes({
  sections,
  links,
}: {
  sections: NoteSection[];
  links: { label: string; href: string }[];
}) {
  return (
    <div className="mt-20 border-t border-gray-200 pt-14 dark:border-gray-800">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="mb-4 text-2xl font-black text-gray-900 dark:text-white">{section.title}</h2>
            <p className="leading-relaxed text-gray-600 dark:text-gray-400">{section.text}</p>
            {section.items && (
              <ul className="mt-4 list-disc space-y-2 pl-5 text-gray-600 dark:text-gray-400">
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
      <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="font-bold text-red-600 hover:underline">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
