import { ScanEye, Mic, Footprints, Smartphone } from "lucide-react";

/** Copy taken from the official E-Mboni poster. */
export const eMboni = {
  name: "E-Mboni",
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
