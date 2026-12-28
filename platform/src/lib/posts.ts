import { eMboni } from "@/lib/e-mboni";

export type Post = {
  slug: string; title: string; date: string; category: string; excerpt: string;
  /** Shown in Google results. seoTitle is only needed when the title is long. */
  description: string; seoTitle?: string;
  /** The page this article naturally leads to. */
  next: { href: string; label: string };
  /** Shows the button to the award post on X, and links to press coverage. */
  award?: boolean;
  /** Picture beside the text. */
  picture?: "award" | "poster";
  sections: { heading?: string; paragraphs?: string[]; list?: string[] }[];
};

export const posts: Post[] = [
  {
    slug: eMboni.recognition.article,
    title: "E-Mboni wins seed funding at DSE Talent Connect 2026",
    seoTitle: "E-Mboni Wins at DSE Talent Connect 2026",
    date: "2026-12-28",
    category: "Company news",
    excerpt: "Our wearable for people who are blind was one of the winning projects at the awards in Kigali.",
    description: "E-Mboni, VisionGuard's wearable for people who are blind or visually impaired, won Rwf 7.5 million in seed funding at DSE Talent Connect 2026 in Kigali.",
    next: { href: "/projects/e-mboni", label: "See the E-Mboni project" },
    award: true,
    picture: "award",
    sections: [
      { paragraphs: [eMboni.recognition.text] },
      { heading: "About the awards", paragraphs: ["Twenty young innovators shared Rwf 90 million in seed funding. Their projects covered healthcare, education, agriculture, business and financial inclusion.", eMboni.recognition.programme] },
      { heading: "What E-Mboni does", paragraphs: [eMboni.solution] },
      { heading: "What comes next", paragraphs: ["The funding goes towards developing the device further and working towards bringing it to market. If you work with people who are blind or visually impaired, or would like to support the project, we would like to hear from you."] },
    ],
  },
  {
    slug: "website-mistakes-that-cost-you-clients",
    title: "5 website mistakes that cost you clients",
    date: "2026-12-26",
    category: "Web Design",
    excerpt: "Five common problems you can check on your own website in ten minutes.",
    description: "Slow pages, unclear headings, hidden contact details, broken forms and stock photos: five website mistakes you can check for yourself in ten minutes.",
    next: { href: "/services/web-design", label: "See how we design websites" },
    sections: [
      { paragraphs: ["Most visitors decide quickly whether a business looks trustworthy. These five problems push them away, and you can check for all of them yourself."] },
      { heading: "1. It is slow on a phone", paragraphs: ["Open your site on mobile data, not office Wi-Fi. If you find yourself waiting, so do your customers. Oversized photos are the most common cause, and compressing them is usually the quickest fix."] },
      { heading: "2. Visitors cannot tell what you do", paragraphs: ["Show your homepage to someone who does not know your business for five seconds, then ask what you sell. If they cannot answer, rewrite the first heading in plain words."] },
      { heading: "3. Contact details are hard to find or out of date", paragraphs: ["Put your phone number and email on every page, and make them tappable. Then check that every page shows the same ones."] },
      { heading: "4. The contact form does not work", paragraphs: ["Send yourself a test message through your own form today. A broken form looks fine from the outside, so you may never know what you missed."] },
      { heading: "5. The photos could belong to anyone", paragraphs: ["Stock photos make a business feel anonymous. A few clear pictures of your real team, shop, or product do more to earn trust."] },
    ],
  },
  {
    slug: "get-your-business-found-on-google",
    title: "How to get your local business found on Google",
    date: "2026-12-26",
    category: "SEO",
    excerpt: "A practical starting point for business owners, with no technical knowledge needed.",
    description: "How to get a local business in Rwanda found on Google and Google Maps: business profile, keywords, reviews and consistent details, explained simply.",
    seoTitle: "Get Your Business Found on Google in Rwanda",
    next: { href: "/services/seo", label: "See our SEO service" },
    sections: [
      { paragraphs: ["Nobody can promise you first place on Google. But many local businesses skip the basics, so doing them well already helps."] },
      { heading: "Create a Google Business Profile", paragraphs: ["It is free, and it is how you appear on Google Maps. Add your exact name, category, location, phone number, opening hours, and real photos. Then complete Google's verification step."] },
      { heading: "Use the same details everywhere", paragraphs: ["Your name, address, and phone number should match on your website, your Google profile, and your social media pages."] },
      { heading: "Use the words your customers use", paragraphs: ["Think about what someone would type: \"car repair in Nyamirambo\", not \"automotive solutions\". Use those words in your page titles and headings, and give each main service its own page."] },
      { heading: "Ask for honest reviews", paragraphs: ["After a good job, send the customer your review link. Reply to every review, including the critical ones. Never buy or invent reviews: it breaks Google's rules, and customers notice."] },
      { heading: "Give it time", paragraphs: ["Changes can take weeks or months to show. Google Search Console is free and shows which searches bring people to your site."] },
    ],
  },
  {
    slug: "introducing-e-mboni",
    title: "Introducing E-Mboni, a wearable assistant for people with visual impairments",
    date: "2026-12-26",
    category: "Projects",
    excerpt: "What E-Mboni is, who it is for, and how the device and the app work together.",
    description: "What E-Mboni is, who it is for, and how the wearable and its app use AI vision and voice guidance to help people who are blind or visually impaired.",
    seoTitle: "Introducing E-Mboni, a Wearable for the Blind",
    next: { href: "/projects/e-mboni", label: "See the E-Mboni project" },
    award: true,
    picture: "poster",
    sections: [
      { paragraphs: [eMboni.solution, "It clips on, so the wearer's hands stay free."] },
      { heading: "Why we are building it", paragraphs: [eMboni.mission, `Our vision is ${eMboni.vision.charAt(0).toLowerCase()}${eMboni.vision.slice(1)}`] },
      { heading: "How it works", list: eMboni.features.map((f) => `${f.title}: ${f.desc}`) },
      { heading: "The app", paragraphs: ["The companion app centres on a single Tap to Speak button. Below it are three quick actions: Detect Surroundings, Voice Guidance, and Emergency Alert."] },
      { heading: "Recognition", paragraphs: [eMboni.recognition.text] },
      { heading: "Get involved", paragraphs: ["If you work with people who are blind or visually impaired, or would like to support the project, we would like to hear from you. Our contact details are at the bottom of this page."] },
    ],
  },
];

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
