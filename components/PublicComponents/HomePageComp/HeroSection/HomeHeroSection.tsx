import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/PublicComponents/ui/GButton";
import PageArt from "@/components/PublicComponents/ui/PageArt";

const points = ["ROI focused", "Pune-based team", "Real-time reporting"];

export default function HomeHeroSection() {
  return (
    <header className="gm-hero relative overflow-hidden border-b border-(--border) px-6 pb-14 pt-32 lg:pb-20 lg:pt-36">
      <div className="relative z-10">
        <p className="mb-5 inline-flex items-center gap-2 text-xs font-bold sm:text-sm text-(--color-primary)">
          <span className="gm-play" aria-hidden="true" />
          Pune-based digital marketing agency since 2020
        </p>
        <h1 className="mb-6 text-4xl font-extrabold leading-[1.04] text-(--text-primary) sm:text-5xl xl:text-6xl">
          Digital Marketing Agency <span className="gm-mark text-(--color-primary)">in Pune</span> Built for
          Measurable Growth
        </h1>
        <p className="mx-auto mb-8 max-w-xl text-lg leading-relaxed text-(--text-secondary) lg:text-xl">
          Grow traffic, leads and revenue with SEO, Google Ads, Meta Ads and high-performance
          websites, planned and managed by our Pune-based team.
        </p>
        <div className="mb-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/contact/" className="w-full sm:w-auto">
            <Button
              size="lg"
              className="flex w-full items-center whitespace-nowrap justify-center gap-2 rounded-xl border-0 px-7 py-4 text-base font-bold text-white shadow-lg shadow-(--color-primary)/25 transition-transform hover:-translate-y-0.5"
              style={{ backgroundColor: "#d90b1c" }}
              fbEvent="cta_intent"
              fbEventData={{ content_name: "Hero Strategy Call" }}
            >
              Book Your Free Strategy Call
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
          <Link href="/portfolio/" className="w-full sm:w-auto">
            <Button
              variant="outline"
              size="lg"
              className="w-full whitespace-nowrap rounded-xl border-2 border-(--border) bg-(--background)! px-7 py-4 text-base font-bold text-(--text-primary)! transition-colors hover:border-(--color-primary)!"
              fbEvent="ViewContent"
              fbEventData={{ content_name: "Hero Portfolio View" }}
            >
              View Case Studies
            </Button>
          </Link>
        </div>
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold text-(--text-secondary)">
          {points.map((point) => (
            <li key={point} className="flex items-center gap-2">
              <Check className="h-4 w-4 text-(--color-primary)" aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
      </div>
      <PageArt name="growth" priority />
    </header>
  );
}
