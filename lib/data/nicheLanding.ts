import { CONTACT_INFO } from "@/constants/contact";

export interface ReelCover {
  title: string;
  line: string;
  href: string;
  image: string;
  /** Describes what the cover shows, for people who cannot see it. */
  alt: string;
}

export interface NicheLanding {
  path: string;
  pageName: string;
  seo: { title: string; description: string; serviceType: string; areas: string[]; image: string };
  /** For phone calls only. WhatsApp uses CONTACT_INFO.phone.whatsapp. */
  callNumber: string;
  whatsappText: string;
  ctaLabel: string;
  hero: {
    eyebrow: string;
    title: string;
    text: string;
    secondaryLabel: string;
    /** Positions in `reels.items`: left, middle (larger), right. */
    covers: [number, number, number];
  };
  reels: { title: string; intro: string; items: ReelCover[]; moreLabel: string; moreHref: string };
  result: {
    title: string;
    figures: { value: string; label: string }[];
    linkLabel: string;
    href: string;
    cover: number;
  };
  services: {
    title: string;
    /** `focus` is the part of the cover to keep when it is cropped. */
    items: { title: string; text: string; cover: number; focus: string }[];
  };
  steps: { title: string; items: string[] };
  questions: { title: string; items: { question: string; answer: string }[] };
  closing: { title: string; byline: string; pdfLabel: string; pdfHref: string };
}

const images = "/images/boutique";

export const boutiqueLanding: NicheLanding = {
  path: "/boutique-marketing/",
  pageName: "Boutique Marketing",
  seo: {
    title: "Boutique Marketing in Pune: Reels, Posts and Ads",
    description:
      "Reels, posts and Meta ads for boutiques and saree stores in Pune and Mumbai. See our work for House of Bunkar and get 2-3 free ideas on WhatsApp.",
    serviceType: "Boutique marketing",
    areas: ["Pune", "Mumbai"],
    image: `${images}/share.jpg`,
  },
  callNumber: CONTACT_INFO.phone.secondary.replace(/(\d{5})(\d{5})$/, "$1 $2"),
  whatsappText: "Hi Amol, I saw your boutique page. My Instagram ID is: ",
  ctaLabel: "Get 2-3 free ideas on WhatsApp",
  hero: {
    eyebrow: "For boutiques and saree stores in Pune and Mumbai",
    title: "Reels, posts and ads for your boutique",
    text: "You shoot on your phone. We edit the reels, design the posts and run the Meta ads, so more people see your collection and message you.",
    secondaryLabel: "See the reels",
    covers: [1, 0, 3],
  },
  reels: {
    title: "Reels we made for House of Bunkar",
    intro:
      "House of Bunkar is a Banarasi saree and suit boutique in Pune. We manage its Instagram, posts, reels and ads.",
    items: [
      {
        title: "How to shop with us",
        line: "Answers the question customers ask most",
        href: "https://www.instagram.com/reel/DhkMXu2N6lf/",
        image: `${images}/how-to-shop.webp`,
        alt: "Woman greeting viewers in front of folded sarees, with the words How to shop with us",
      },
      {
        title: "Knock knock",
        line: "A hook that opens like a door",
        href: "https://www.instagram.com/reel/DhUeQZkSHL3/",
        image: `${images}/knock-knock.webp`,
        alt: "Closed maroon and gold double door with the words Knock Knock",
      },
      {
        title: "Day 1 at PULA Bazaar",
        line: "Brings people to an exhibition stall",
        href: "https://www.instagram.com/reel/DhXWJENo-qM/",
        image: `${images}/pula-day-1.webp`,
        alt: "Woman speaking at the House of Bunkar stall at PULA Bazaar",
      },
      {
        title: "Floral Forest georgette",
        line: "One saree, shown closely",
        href: "https://www.instagram.com/reel/DhGPkyfBpIg/",
        image: `${images}/floral-forest.webp`,
        alt: "Green, pink and red georgette sarees with a leaf pattern, titled Floral Forest",
      },
      {
        title: "Banarasi georgette sarees",
        line: "Colours and pallu in one reel",
        href: "https://www.instagram.com/reel/DhKNshVQPDZ/",
        image: `${images}/banarasi-georgette.webp`,
        alt: "Purple and red Banarasi georgette sarees with silver motifs",
      },
      {
        title: "Diwali exhibition, stall 84",
        line: "Stall number, dates and place at a glance",
        href: "https://www.instagram.com/reel/DfIBqpJFJv9/",
        image: `${images}/diwali-stall-84.webp`,
        alt: "House of Bunkar stall with stall number 84, dates, place and time",
      },
    ],
    moreLabel: "See the full page on Instagram",
    moreHref: "https://www.instagram.com/houseofbunkar/",
  },
  // Cost figures stay out until they are confirmed in Ads Manager.
  result: {
    title: "Ads for a PULA Bazaar stall in Pune",
    figures: [
      { value: "124,600", label: "people reached" },
      { value: "161,100", label: "impressions" },
    ],
    linkLabel: "Read the full case study",
    href: "/portfolio/house-of-bunkar-digital-marketing-case-study/",
    cover: 2,
  },
  services: {
    title: "What we do for you",
    items: [
      {
        title: "Reels",
        text: "Edited from videos you shoot on your phone, with titles, captions and music.",
        cover: 0,
        focus: "50% 72%",
      },
      {
        title: "Posts and stories",
        text: "New collections, festivals, offers and customer photos.",
        cover: 4,
        focus: "50% 96%",
      },
      {
        title: "Exhibition promotion",
        text: "Stall number, dates and place, before the event and on each day.",
        cover: 5,
        focus: "50% 97%",
      },
      {
        title: "Meta ads",
        text: "Shown to people near your store or stall. The ad budget is paid by you, directly to Meta.",
        cover: 1,
        focus: "50% 46%",
      },
    ],
  },
  steps: {
    title: "How it works",
    items: [
      "Send your Instagram ID on WhatsApp.",
      "I send 2-3 ideas made for your page. Free, no obligation.",
      "If you like them, we agree the monthly work and start.",
    ],
  },
  questions: {
    title: "Questions",
    items: [
      {
        question: "Do you come and shoot?",
        answer: "No. You send photos and videos from your phone, and we tell you what to shoot.",
      },
      {
        question: "I run my boutique from home. Is this for me?",
        answer: "Yes. House of Bunkar is a home boutique too, and visits are by appointment.",
      },
      {
        question: "What does it cost?",
        answer:
          "It depends on how many reels and posts you need. Message me and I will send a clear price.",
      },
      {
        question: "Is the ad budget included?",
        answer: "No. You pay it directly to Meta and choose the amount.",
      },
      {
        question: "Do you already work with a saree brand?",
        answer:
          "Yes, House of Bunkar in Pune. Your designs, prices and customer details stay private.",
      },
    ],
  },
  closing: {
    title: "Want ideas for your page?",
    byline: "Amol Kadam, Growthik Media, Pune",
    pdfLabel: "Download this as a PDF",
    pdfHref: "/downloads/growthik-boutique-portfolio.pdf",
  },
};

export function nicheWhatsAppUrl(landing: NicheLanding) {
  const number = CONTACT_INFO.phone.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(landing.whatsappText)}`;
}
