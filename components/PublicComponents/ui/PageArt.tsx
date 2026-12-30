import Image from "next/image";

// Files are drawn by scripts/illustrations/generate.mjs.
const ART = {
  growth: "Illustration of a team growing a business step by step",
  seo: "Illustration of a person searching for a business online",
  ads: "Illustration of a person announcing an offer with a megaphone",
  web: "Illustration of two people building a website page",
  social: "Illustration of friends reacting to social media posts",
  analytics: "Illustration of a person explaining campaign numbers on a chart",
  brand: "Illustration of a designer creating a logo and brand colours",
  shop: "Illustration of a customer ordering from an online shop",
  message: "Illustration of a person chatting with customers by message and email",
  care: "Illustration of an engineer keeping a website healthy",
  local: "Illustration of a person finding a local business on a map",
  video: "Illustration of a creator recording a video",
  contact: "Illustration of a team member taking a client call",
  reading: "Illustration of a person reading a marketing guide",
  policy: "Illustration of a clear policy document with a safety shield",
  lost: "Illustration of a person looking for a missing page",
  team: "Illustration of a team planning work together",
  code: "Illustration of a developer building an app",
} as const;

export type ArtName = keyof typeof ART;

export default function PageArt({
  name,
  className = "",
  priority = false,
  decorative = false,
}: {
  name: ArtName;
  className?: string;
  priority?: boolean;
  decorative?: boolean;
}) {
  return (
    <div className={`gm-art ${className}`}>
      <Image
        src={`/images/illustrations/${name}.svg`}
        alt={decorative ? "" : ART[name]}
        width={440}
        height={340}
        priority={priority}
        className="h-auto w-full"
      />
    </div>
  );
}
