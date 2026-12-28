import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import HeroEye from "@/components/HeroEye";
import Page from "@/components/Page";
import PageHead from "@/components/PageHead";
import TeamPhoto from "@/components/TeamPhoto";
import CTA from "@/components/sections/CTA";
import { pageMeta } from "@/lib/seo";
import { team } from "@/lib/team";

export const metadata = pageMeta({
  title: "About Our Team in Kigali",
  description: "Meet the five people behind VisionGuard, a technology company in Kigali, Rwanda building websites, smart IoT systems and assistive technology.",
  path: "/about",
});

const values = [
  { title: "Responsibility", desc: "Each of us owns our role, and we deliver what we commit to." },
  { title: "Collaboration", desc: "Leadership, engineering, and marketing work on every project together." },
  { title: "Growth", desc: "We keep learning, so our clients get current and relevant solutions." },
  { title: "Innovation", desc: "We build new things, from web platforms to IoT devices, that solve real problems." },
  { title: "Professionalism", desc: "What we deliver is made with care and tested before it reaches you." },
  { title: "Real impact", desc: "We prefer long partnerships to one-off jobs, and judge our work by how it helps you grow." },
];

const perks = [
  "Work on real client projects from day one",
  "Mentorship from experienced developers and designers",
  "Remote and on-site options",
  "Certificate of completion and portfolio support",
  "Job placement assistance when you finish",
];

export default function AboutPage() {
  return (
    <Page>
      <PageHead trail={[{ label: "About", href: "/about" }]} title="A small technology team with a clear purpose" lede="We build websites and platforms, smart IoT systems, and training programs from Kigali." aside={<HeroEye className="w-full h-auto" />} />

      <section className="bg-band">
        <div className="wrap section grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div data-reveal>
            <h2 className="item">Our mission</h2>
            <p className="mt-3 text-[clamp(1.08rem,1.5vw,1.3rem)] leading-snug text-pretty">To deliver digital solutions that help businesses, schools, and startups become visible, competitive, and digitally empowered.</p>
          </div>
          <div data-reveal style={{ "--i": 1 } as React.CSSProperties}>
            <h2 className="item">Our vision</h2>
            <p className="mt-3 text-[clamp(1.08rem,1.5vw,1.3rem)] leading-snug text-pretty">A future where every organisation, whatever its size, has access to modern technology and the skills to use it.</p>
          </div>
        </div>
      </section>

      <section id="team" className="wrap section">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-end mb-12">
          <h2 className="title" data-reveal="wipe">The team</h2>
          <p className="lede" data-reveal>Every technical member contributes to engineering and also owns a clear area of the company.</p>
        </div>
        <ul className="border-b border-rule">
          {team.map(({ name, role, focus, desc, photo }) => (
            <li key={name} data-reveal className="grid grid-cols-[6rem_1fr] items-start gap-x-6 gap-y-2 border-t border-rule py-8 sm:grid-cols-[8rem_1fr] sm:gap-x-8 lg:grid-cols-[8rem_1.2fr_1fr_1.4fr] lg:items-center lg:gap-x-10">
              <TeamPhoto name={name} photo={photo} sizes="(min-width: 640px) 144px, 96px" className="row-span-3 size-24 rounded-xl text-2xl sm:size-32 sm:text-3xl lg:row-span-1" />
              <h3 className="title !text-[clamp(1.15rem,1.6vw,1.4rem)]">{name}</h3>
              <p><span className="font-semibold">{role}</span><br /><span className="text-soft">{focus}</span></p>
              <p className="text-soft leading-relaxed">{desc}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-rule">
        <div className="wrap section grid gap-10 lg:grid-cols-[1fr_1.7fr]">
          <h2 className="title" data-reveal="wipe">What we hold ourselves to</h2>
          <dl className="grid gap-x-12 gap-y-9 sm:grid-cols-2">
            {values.map(({ title, desc }) => <div key={title} data-reveal><dt className="item">{title}</dt><dd className="mt-1.5 text-soft leading-relaxed">{desc}</dd></div>)}
          </dl>
        </div>
      </section>

      <section id="program" className="bg-[#14203a] text-white">
        <div className="wrap section grid gap-12 lg:grid-cols-2 lg:gap-20 items-center">
          <div>
            <h2 className="title" data-reveal="wipe">Learn with us</h2>
            <p className="mt-6 leading-relaxed text-[#c9d3e6]" data-reveal>Our internship and training program gives students and young professionals hands-on experience building real websites and digital products alongside our team.</p>
            <Link href="/services/internships-training" data-reveal className="btn mt-8 bg-white text-[#14203a] hover:bg-[#cfdcff]">See the program <ArrowRight size={18} aria-hidden /></Link>
          </div>
          <ul className="grid">
            {perks.map((p) => <li key={p} data-reveal className="flex gap-4 border-t border-white/20 py-3.5"><Check size={22} aria-hidden className="mt-0.5 shrink-0 text-[#8fb0ff]" />{p}</li>)}
          </ul>
        </div>
      </section>
      <CTA />
    </Page>
  );
}
