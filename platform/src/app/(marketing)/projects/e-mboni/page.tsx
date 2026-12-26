import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import EMboniMark from "@/components/EMboniMark";
import CTA from "@/components/sections/CTA";
import { eMboni } from "@/lib/e-mboni";
import poster from "../../../../../public/images/e-mboni-poster.jpg";

export const metadata: Metadata = {
  title: "E-Mboni Smart Assistant",
  description: eMboni.solution,
};

export default function EMboniPage() {
  return (
    <>
      <section className="relative bg-slate-950 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_50%,rgba(37,99,235,0.3),transparent_60%)]" />
        <div className="relative max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-14 items-center">
          <div>
            <Link href="/projects" className="text-slate-400 hover:text-white text-sm transition-colors">← All projects</Link>
            <h1 className="mt-6 text-white font-bold text-5xl md:text-7xl tracking-tight">{eMboni.name}</h1>
            <p className="mt-4 text-blue-400 text-xl font-medium">{eMboni.tagline}</p>
            <p className="mt-6 text-slate-300 text-lg leading-relaxed max-w-xl">{eMboni.solution}</p>
            <Link href="/contact" className="mt-9 inline-flex bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3.5 rounded-full text-sm transition-colors">
              Ask about E-Mboni
            </Link>
          </div>
          <div className="w-full max-w-[320px] sm:max-w-[420px] mx-auto"><EMboniMark eager /></div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-24 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800">How it helps</h2>
          <ul className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {eMboni.features.map(({ icon: Icon, title, desc }) => (
              <li key={title} className="border-t-2 border-slate-800 pt-6">
                <Icon size={28} aria-hidden className="text-blue-600" />
                <h3 className="mt-4 text-slate-800 font-semibold text-lg">{title}</h3>
                <p className="mt-2 text-slate-600 leading-relaxed">{desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-slate-50 py-20 md:py-24 px-6 md:px-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_440px] gap-14 lg:gap-20 items-center">
          <div className="flex flex-col gap-10">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-800">Our mission</h2>
              <p className="mt-3 text-slate-600 text-lg leading-relaxed">{eMboni.mission}</p>
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-800">Our vision</h2>
              <p className="mt-3 text-slate-600 text-lg leading-relaxed">{eMboni.vision}</p>
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-800">In the app</h2>
              <p className="mt-3 text-slate-600 text-lg leading-relaxed">Tap to Speak sits at the centre of the screen, with three quick actions below it:</p>
              <ul className="mt-4 flex flex-col gap-2 list-disc pl-5 marker:text-blue-600 text-slate-700 text-lg">
                {eMboni.appActions.map((a) => <li key={a}>{a}</li>)}
              </ul>
            </div>
          </div>
          <Image
            src={poster}
            alt="E-Mboni poster showing three VisionGuard team members, the wearable device, and the mobile app"
            placeholder="blur"
            sizes="440px"
            quality={90}
            className="w-full max-w-[440px] mx-auto h-auto rounded-2xl shadow-xl"
          />
        </div>
      </section>
      <CTA />
    </>
  );
}
