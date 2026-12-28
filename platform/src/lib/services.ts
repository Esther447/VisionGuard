export type Service = {
  slug: string; name: string; short: string;
  /** What this service does for its building on the homepage street. */
  street: string;
  /** Page title and heading: written the way people search. */
  seoTitle: string; heading: string; description: string;
  intro: string[];
  included: { title: string; desc: string }[];
  goodFor: string[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "web-design",
    name: "Web design and development",
    street: "The shop gets a fast website that opens well on any phone.",
    short: "Fast, mobile-first websites that explain what you do and make it easy to contact you.",
    seoTitle: "Website Design in Kigali, Rwanda",
    heading: "Website design and development in Kigali",
    description: "Custom, mobile-first websites for businesses, schools and organisations in Rwanda. Designed, built and supported by VisionGuard in Kigali.",
    intro: [
      "Most of your visitors will open your website on a phone, often on mobile data. We design for that screen first, then for larger ones.",
      "We write clean code, compress every photo, and test on real screen sizes before handing over. You see the design and approve it before we build.",
    ],
    included: [
      { title: "Design made for you", desc: "Your colours, your words and your photos, not a recycled template." },
      { title: "Works on every screen", desc: "Tested on phones, tablets and desktops before launch." },
      { title: "Ready for Google", desc: "Page titles, descriptions, sitemap and structure set up properly from the start." },
      { title: "A way to reach you", desc: "Contact form, tap-to-call number and directions where people expect them." },
      { title: "Support after launch", desc: "We stay available to fix issues and make updates." },
    ],
    goodFor: ["Local businesses", "Schools and academies", "Restaurants", "NGOs", "Clinics", "Real estate"],
    faqs: [
      { q: "How long does it take to build a website?", a: "A standard 5-page website typically takes 2 to 3 weeks. Larger projects with custom systems can take 4 to 8 weeks. We give you a clear timeline before we start." },
      { q: "Do I need to know anything technical?", a: "No. You tell us what you need, review the designs, and approve the final result. We handle everything technical and keep you informed at every step." },
      { q: "Will my website work on mobile phones?", a: "Yes. Every website we build is responsive and tested on phones, tablets, and desktops before we hand it over." },
      { q: "What happens after my website launches?", a: "All plans include post-launch support. We fix issues, make updates, and offer ongoing maintenance packages." },
    ],
  },
  {
    slug: "digital-systems",
    name: "Digital systems and platforms",
    street: "The clinic takes bookings online and sees its day in one place.",
    short: "Booking systems, dashboards, student portals and stock tools, built around how you already work.",
    seoTitle: "Custom Software & Management Systems in Rwanda",
    heading: "Custom software and management systems",
    description: "Booking systems, dashboards, student portals and inventory tools built around your workflow. Custom software development in Kigali, Rwanda.",
    intro: [
      "If your team runs on paper, WhatsApp messages and several spreadsheets, a small custom system can remove a lot of repeated work.",
      "We start by watching how the work gets done today, then build the smallest version that helps. More can be added once people are using it.",
    ],
    included: [
      { title: "Booking and scheduling", desc: "Let customers reserve online and see your day in one place." },
      { title: "Management dashboards", desc: "Records, reports and tasks behind a secure login." },
      { title: "Student and staff portals", desc: "One place for schools and academies to share information." },
      { title: "Inventory tools", desc: "Know what is in stock without counting shelves." },
      { title: "Training for your team", desc: "We show your staff how to use it and stay reachable afterwards." },
    ],
    goodFor: ["Schools", "Clinics", "Shops with stock", "Service businesses", "NGOs and programs"],
    faqs: [
      { q: "How long does a custom system take?", a: "Most take 4 to 8 weeks depending on what is included. We give you a clear timeline before we start." },
      { q: "Can you add a system to my existing website?", a: "Often, yes. Send us the address of your site and what you want it to do, and we will tell you honestly whether to extend it or start again." },
      { q: "Do you offer payment plans?", a: "Yes. A common arrangement is 50% upfront and 50% on delivery, and larger projects can be arranged differently." },
    ],
  },
  {
    slug: "seo",
    name: "SEO and online visibility",
    street: "The café turns up when people nearby search on Google.",
    short: "Help local customers find you on Google Search and Google Maps.",
    seoTitle: "SEO Services in Rwanda",
    heading: "SEO and Google visibility for businesses in Rwanda",
    description: "Get found on Google Search and Google Maps. Local SEO, Google Business Profile setup, keyword planning and analytics for businesses in Rwanda.",
    intro: [
      "When someone nearby searches for what you sell, your business should be one of the answers. We fix the things that stop that from happening.",
      "Nobody can honestly promise first place on Google. What we can do is get the foundations right, then measure what changes.",
    ],
    included: [
      { title: "Google Business Profile", desc: "Set up and completed so you appear on Google Maps with the right details." },
      { title: "Keyword plan", desc: "The words your customers really type, matched to the right pages." },
      { title: "Page improvements", desc: "Titles, headings, speed and structure corrected across your site." },
      { title: "Local consistency", desc: "The same name, phone number and location everywhere you are listed." },
      { title: "Analytics", desc: "Search Console and analytics connected, so you can see what is working." },
    ],
    goodFor: ["Shops and restaurants", "Clinics", "Hotels and tours", "Local services", "Schools"],
    faqs: [
      { q: "Can you help my business show up on Google?", a: "Yes. We set up your Google Business listing and improve your website for local searches. Every website we build also includes the basics." },
      { q: "How long before I see results?", a: "Changes usually take weeks to months to show in Google. A completed Google Business Profile is often the quickest win." },
      { q: "Do I need a new website first?", a: "Not always. We check your current site first and only suggest rebuilding if it is holding you back." },
    ],
  },
  {
    slug: "smart-iot",
    name: "Smart IoT systems",
    street: "The farm gets sensors that report to a phone.",
    short: "Connected devices and the software behind them, from sensors to companion apps.",
    seoTitle: "IoT Development in Rwanda",
    heading: "Smart IoT devices and connected systems",
    description: "IoT product development in Kigali: device design, sensors, cameras, companion apps and integrations, from the team behind E-Mboni.",
    intro: [
      "We design connected devices and the software that makes them useful. Our own project, E-Mboni, is a wearable that detects obstacles and guides people who are blind or visually impaired by voice.",
      "That project brings together hardware, sensing, and a mobile app that has to be simple enough to use without looking. We bring the same thinking to yours.",
    ],
    included: [
      { title: "Device design", desc: "From an idea to a prototype you can hold and test." },
      { title: "Sensors and cameras", desc: "Choosing and connecting the parts that notice what matters." },
      { title: "Companion apps", desc: "Clear mobile apps that control the device and show its data." },
      { title: "Integrations", desc: "Connecting devices to the systems you already use." },
    ],
    goodFor: ["Assistive technology", "Schools and labs", "Startups with a hardware idea", "Monitoring and safety"],
    faqs: [
      { q: "I only have an idea. Is that enough?", a: "Yes. Tell us the problem you want to solve and we will help you work out what a first prototype could look like." },
      { q: "Can I see something you have built?", a: "Yes. The E-Mboni page shows our wearable assistant and its mobile app." },
    ],
  },
  {
    slug: "branding",
    name: "Brand and digital identity",
    street: "The new business gets a logo and colours people remember.",
    short: "A logo, colours and guidelines that make you look like the same company everywhere.",
    seoTitle: "Logo & Brand Identity Design in Kigali",
    heading: "Logo and brand identity design",
    description: "Logo design, colour palettes, typography, brand guidelines and social media assets for businesses and organisations in Rwanda.",
    intro: [
      "People often see your logo on a WhatsApp profile, a signboard and an invoice before they ever meet you. It should look like the same business each time.",
      "We design the identity, then give you the files and simple rules to keep it consistent.",
    ],
    included: [
      { title: "Logo design", desc: "Drawn as vector files that stay sharp at any size, for light and dark backgrounds." },
      { title: "Colours and typography", desc: "A small set that works on screen and in print." },
      { title: "Brand guide", desc: "Short, practical rules your team and printers can follow." },
      { title: "Social media assets", desc: "Profile pictures and post layouts that match." },
    ],
    goodFor: ["New businesses", "Startups", "Schools", "Organisations refreshing an old logo"],
    faqs: [
      { q: "Can you improve the logo I already have?", a: "Yes. We can redraw it cleanly and prepare proper files without changing what people recognise." },
      { q: "Which files will I receive?", a: "Vector files for print and signs, plus image files ready for your website and social media." },
    ],
  },
  {
    slug: "internships-training",
    name: "Internships and training",
    street: "Students learn by building real projects with our team.",
    short: "Hands-on programs for students and graduates who want to build real digital skills.",
    seoTitle: "Web Development Internships & Training in Kigali",
    heading: "Tech internships and training in Kigali",
    description: "Hands-on internship and training program for students and graduates in Rwanda. Learn web development and IoT on real projects, with mentorship.",
    intro: [
      "Our program gives students and young professionals practical experience building websites and digital products alongside our team.",
      "Applications are open throughout the year to students, recent graduates and self-taught developers.",
    ],
    included: [
      { title: "Real projects", desc: "Work on real client projects from day one." },
      { title: "Mentorship", desc: "Guidance from experienced developers and designers." },
      { title: "Flexible attendance", desc: "Remote and on-site options are available." },
      { title: "Certificate and portfolio", desc: "A certificate of completion, and work you can show." },
      { title: "Job support", desc: "Job placement assistance when you finish." },
    ],
    goodFor: ["University students", "Recent graduates", "Self-taught developers", "Career changers"],
    faqs: [
      { q: "Who can apply?", a: "Students, recent graduates, and self-taught developers. Applications are open throughout the year." },
      { q: "How do I apply?", a: "Send us a message from the contact page, choose Internships & Training as the topic, and tell us what you want to learn." },
    ],
  },
];

export const plans = [
  { name: "Starter", price: "$299", note: "one-time", desc: "For small businesses and local services getting online.", features: ["5-page website", "Mobile responsive", "Contact form", "Google listing setup", "1 month support"] },
  { name: "Growth", price: "$699", note: "one-time", desc: "For businesses ready to do more with their website.", features: ["Up to 10 pages", "Custom design", "SEO optimisation", "Blog setup", "Social media integration", "3 months support"], recommended: true },
  { name: "Pro", price: "Custom", note: "quote", desc: "For full digital systems, platforms, and ongoing work.", features: ["Unlimited pages", "Custom digital system", "Admin dashboard", "Training & onboarding", "Priority support", "Dedicated manager"] },
];

export const generalFaqs = [
  services[0].faqs[0], services[0].faqs[1], services[0].faqs[2], services[2].faqs[0], services[0].faqs[3], services[1].faqs[2],
  { q: "Can students join your training program?", a: "Yes. We welcome students, recent graduates, and self-taught developers, and applications are open throughout the year." },
];

export const steps = [
  { title: "We listen", desc: "A free first call about your goals, your audience, and where you stand online today." },
  { title: "We plan and design", desc: "You see a plan and a prototype before we write a single line of code." },
  { title: "We build and launch", desc: "We build it, test it on real screens, and put it live." },
  { title: "We stay", desc: "After launch we fix, update, and help it grow." },
];
