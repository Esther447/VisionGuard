/** Single source of truth for company details. Edit here, not in components. */
export const site = {
  name: "VisionGuard",
  url: "https://visionguard.digital",
  tagline: "We develop vision. We drive innovation.",
  title: "VisionGuard | Websites, Software & Smart IoT in Rwanda",
  description:
    "VisionGuard is a technology company in Kigali, Rwanda. We build websites, booking and management systems, smart devices and brands.",
  email: "info@visionguard.digital",
  /** The first number is the main one: it is the one shown in the header. */
  phones: [
    { label: "+250 798 334 054", href: "tel:+250798334054" },
    { label: "+250 793 316 246", href: "tel:+250793316246" },
  ],
  hours: "Sun–Fri, 9:00 AM – 5:00 PM",
  openingHours: { days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "17:00" },
  location: "Kigali, Rwanda",
  // Add LinkedIn and Facebook here once the exact page URLs are confirmed.
  socials: [
    { label: "Instagram", handle: "@vision_guard01", href: "https://www.instagram.com/vision_guard01" },
  ],
};
