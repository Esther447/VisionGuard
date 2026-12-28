import { ScanEye, Mic, Footprints, Smartphone } from "lucide-react";

/** Copy taken from the official E-Mboni poster. */
export const eMboni = {
  name: "E-Mboni",
  award: "Winner, DSE Startup Hackathon 2026",
  /** Facts from KURA (27 August 2026), The New Times, and the hackathon certificate. */
  recognition: {
    text: "E-Mboni was one of the winning projects of the Digital Skills for Employability (DSE) Startup Hackathon, honoured at the DSE Talent Connect awards in Kigali in June 2026. It received Rwf 7.5 million in seed funding to develop the device further and work towards bringing it to market.",
    programme: "The DSE programme is a partnership with the Mastercard Foundation, run by a consortium led by DOT Rwanda with partners including IGIRE Rwanda Organization, kLab and SOLVIT Africa.",
    /** DOT Rwanda's post, 17 June 2026. */
    post: "https://x.com/DOTRwanda/status/2067230430374363290",
    /** Our own article about it, in lib/posts. */
    article: "e-mboni-wins-dse-talent-connect-2026",
    links: [
      { label: "Read the story on KURA", href: "https://kura.rw/how-esther-turned-a-disability-challenge-into-an-ai-solution/" },
      { label: "Read about the awards in The New Times", href: "https://www.newtimes.co.rw/article/36612/news/featured/dse-talent-connect-showcases-youth-innovation-awards-rwf90m-in-seed-funding" },
    ],
  },
  tagline: "See more. Move safely. Live freely.",
  mission: "To empower people who are blind or visually impaired through intelligent assistive technology that enhances safety, confidence, and independence.",
  vision: "A world where every visually impaired person can move freely, safely, and independently.",
  solution: "E-Mboni is a wearable smart assistant that detects obstacles and hazards, then provides real-time voice guidance to help users navigate safely and confidently.",
  features: [
    { icon: ScanEye,    title: "AI vision",       desc: "A built-in camera detects obstacles and hazards in the wearer's surroundings." },
    { icon: Mic,        title: "Voice guidance",  desc: "What the device detects is spoken aloud in real time, so there is no screen to look at." },
    { icon: Footprints, title: "Safe navigation", desc: "Guidance arrives while the wearer is moving, to help them walk with confidence." },
    { icon: Smartphone, title: "Mobile app",      desc: "A companion app built around one large Tap to Speak button." },
  ],
  appActions: ["Detect Surroundings", "Voice Guidance", "Emergency Alert"],
};
