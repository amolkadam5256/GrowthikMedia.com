/** Short link text for guides, kept apart from the posts so client pages stay light. */
export const GUIDE_LINKS = {
  cost: { label: "How much does digital marketing cost in Pune?", href: "/blog/digital-marketing-cost-in-pune/" },
  googleAds: { label: "What do Google Ads cost in India?", href: "/blog/google-ads-cost-in-india/" },
  metaAds: { label: "What do Instagram and Facebook ads cost?", href: "/blog/instagram-facebook-ads-cost-in-india/" },
  chatgpt: { label: "How do I get my business on ChatGPT?", href: "/blog/how-to-get-your-business-on-chatgpt/" },
  notOnGoogle: { label: "Why is my website not showing on Google?", href: "/blog/website-not-showing-on-google/" },
  notOnMaps: { label: "Why is my business not showing on Google Maps?", href: "/blog/google-business-profile-not-showing-on-maps/" },
  choose: { label: "How do I choose a digital marketing agency?", href: "/blog/how-to-choose-digital-marketing-agency-in-pune/" },
  sarees: { label: "How do I sell sarees on Instagram?", href: "/blog/how-to-sell-sarees-on-instagram/" },
  website: { label: "How much does a website cost in Pune?", href: "/blog/website-cost-in-pune/" },
  compare: { label: "Google Ads or Meta Ads: which one first?", href: "/blog/google-ads-vs-meta-ads/" },
} as const;

export type GuideKey = keyof typeof GUIDE_LINKS;
