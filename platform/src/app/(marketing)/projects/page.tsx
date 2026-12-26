import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import EMboniMark from "@/components/EMboniMark";
import CTA from "@/components/sections/CTA";
import { eMboni } from "@/lib/e-mboni";

export const metadata: Metadata = {
  title: "Projects",
  description: "What VisionGuard has built, starting with E-Mboni, a wearable smart assistant for people who are blind or visually impaired.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="bg-slate-900 px-6 md:px-10 pt-20 pb-24">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-white font-bold text-5xl md:text-7xl tracking-tight">Our projects</h1>
          <p className="mt-6 text-slate-300 text-lg leading-relaxed max-w-xl">
            Technology we have designed and built ourselves.
          </p>
          <article className="mt-14 grid grid-cols-1 lg:grid-cols-2 bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden">
            <div className="p-10 md:p-14 flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.3),transparent_70%)]">
              <div className="w-full max-w-[380px]"><EMboniMark eager /></div>
            </div>
            <div className="p-8 md:p-14 flex flex-col justify-center">
              <h2 className="text-white font-bold text-3xl md:text-4xl">{eMboni.name}</h2>
              <p className="mt-2 text-blue-400 font-medium">{eMboni.tagline}</p>
              <p className="mt-6 text-slate-300 leading-relaxed">{eMboni.solution}</p>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                {eMboni.features.map(({ icon: Icon, title }) => (
                  <li key={title} className="flex items-center gap-2 text-slate-300 text-sm"><Icon size={16} aria-hidden className="text-blue-400" />{title}</li>
                ))}
              </ul>
              <Link href="/projects/e-mboni" className="group mt-9 self-start inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3.5 rounded-full text-sm transition-colors">
                See the full project <ArrowRight size={15} aria-hidden className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </article>
        </div>
      </section>
      <CTA />
    </>
  );
}
