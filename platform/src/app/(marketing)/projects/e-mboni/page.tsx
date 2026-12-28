import Image from "next/image";
import Link from "next/link";
import { Trophy } from "lucide-react";
import AwardPhotos from "@/components/AwardPhotos";
import AwardPost from "@/components/AwardPost";
import Breadcrumbs from "@/components/Breadcrumbs";
import EMboniMark from "@/components/EMboniMark";
import Page from "@/components/Page";
import WalkScene from "@/components/WalkScene";
import CTA from "@/components/sections/CTA";
import { eMboni } from "@/lib/e-mboni";
import { pageMeta } from "@/lib/seo";
import poster from "../../../../../public/images/e-mboni-poster.jpg";

export const metadata = pageMeta({
  title: "E-Mboni: Wearable Smart Assistant for the Blind",
  description: "E-Mboni is a wearable that detects obstacles and gives real-time voice guidance to people who are blind or visually impaired. Made in Kigali, Rwanda.",
  path: "/projects/e-mboni",
  image: "/og-e-mboni.png",
  imageAlt: "E-Mboni, a clip-on wearable assistant for people who are blind or visually impaired",
});

export default function EMboniPage() {
  return (
    <Page>
      <section className="bg-night text-white">
        <div className="wrap pt-10 md:pt-14 pb-16 lg:pb-8">
          <Breadcrumbs trail={[{ label: "Projects", href: "/projects" }, { label: "E-Mboni", href: "/projects/e-mboni" }]} className="text-[#aab4c4]" />
          <div className="mt-10 grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20 items-center">
            <div>
              <p className="rise mb-3 flex items-center gap-2 font-semibold text-[#ffd27a]"><Trophy size={18} aria-hidden className="shrink-0" />{eMboni.award}</p>
              <h1 className="display rise">E-Mboni, a wearable assistant for people who are blind</h1>
              <p className="rise mt-4 text-lg font-semibold text-[#8fb0ff]" style={{ "--i": 1 } as React.CSSProperties}>{eMboni.tagline}</p>
              <p className="lede rise !text-[#b6bfcd] mt-5 max-w-[36rem]" style={{ "--i": 2 } as React.CSSProperties}>{eMboni.solution}</p>
              <div className="rise mt-7 flex flex-wrap gap-3" style={{ "--i": 3 } as React.CSSProperties}>
                <Link href="/contact" className="btn bg-white text-[#07090d] hover:bg-[#cfdcff]">Ask about E-Mboni</Link>
                <AwardPost onDark />
              </div>
            </div>
            <div className="max-w-[23rem] mx-auto w-full"><EMboniMark eager /></div>
          </div>
        </div>
        <div className="wrap pt-6 pb-10 lg:pt-10">
          <div className="grid items-center gap-x-16 gap-y-10 border-t border-white/15 pt-12 lg:grid-cols-2">
            <div className="max-w-[36rem]">
              <h2 className="title">Winner at the DSE Startup Hackathon 2026</h2>
              <p className="mt-4 text-lg leading-relaxed text-pretty">{eMboni.recognition.text}</p>
              <p className="mt-3 leading-relaxed text-[#b6bfcd]">{eMboni.recognition.programme}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4">
                <Link href={`/blog/${eMboni.recognition.article}`} className="link hover:!text-[#8fb0ff]">Read our article</Link>
                {eMboni.recognition.links.map(({ label, href }) => <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="link hover:!text-[#8fb0ff]">{label}</a>)}
              </div>
            </div>
            <div data-reveal className="lg:justify-self-end"><AwardPhotos ring="border-night" muted="text-[#b6bfcd]" /></div>
          </div>
        </div>
        <WalkScene as="h2" />
      </section>

      <section className="wrap section">
        <h2 className="title mb-12" data-reveal="wipe">How it helps</h2>
        <ul className="grid gap-x-12 sm:grid-cols-2 border-b border-rule">
          {eMboni.features.map(({ icon: Icon, title, desc }) => (
            <li key={title} data-reveal className="flex gap-5 border-t border-rule py-7">
              <Icon size={32} strokeWidth={1.6} aria-hidden className="text-accent shrink-0" />
              <div><h3 className="item">{title}</h3><p className="mt-1.5 text-soft leading-relaxed">{desc}</p></div>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-band">
        <div className="wrap section grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20 items-center">
          <div className="grid gap-12">
            <div data-reveal><h2 className="item">Our mission</h2><p className="mt-3 text-[clamp(1.08rem,1.5vw,1.3rem)] leading-snug text-pretty">{eMboni.mission}</p></div>
            <div data-reveal><h2 className="item">Our vision</h2><p className="mt-3 text-[clamp(1.08rem,1.5vw,1.3rem)] leading-snug text-pretty">{eMboni.vision}</p></div>
            <div data-reveal>
              <h2 className="item">In the app</h2>
              <p className="mt-3 text-soft leading-relaxed max-w-[36rem]">Tap to Speak sits at the centre of the screen, with three quick actions below it: {eMboni.appActions.join(", ").replace(/, ([^,]*)$/, ", and $1")}.</p>
            </div>
          </div>
          <Image src={poster} alt="E-Mboni poster showing three VisionGuard team members, the wearable device, and the mobile app" placeholder="blur" sizes="(min-width: 480px) 440px, 90vw" quality={90} data-reveal className="w-full max-w-[440px] mx-auto h-auto rounded-xl" />
        </div>
      </section>
      <CTA title="Want to try, support or partner on E-Mboni?" text="If you work with people who are blind or visually impaired, we would like to hear from you." />
    </Page>
  );
}
