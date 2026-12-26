import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeUp } from "@/components/animations";
import { eMboni } from "@/lib/e-mboni";

export default function FeaturedProject() {
  return (
    <section className="bg-slate-950 py-20 md:py-24 px-6 md:px-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-12 lg:gap-20">
        <FadeUp>
          <h2 className="text-white text-3xl md:text-5xl font-bold leading-tight">{eMboni.name}</h2>
          <p className="mt-3 text-blue-400 font-medium">{eMboni.tagline}</p>
          <p className="mt-6 text-slate-300 leading-relaxed">{eMboni.solution}</p>
          <Link href="/projects/e-mboni" className="group mt-8 inline-flex items-center gap-2 text-white font-semibold border-b border-blue-500 pb-1 hover:text-blue-300 transition-colors">
            See the full project
            <ArrowRight size={16} aria-hidden className="group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </FadeUp>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-9">
          {eMboni.features.map(({ icon: Icon, title, desc }) => (
            <li key={title} className="border-t border-slate-800 pt-6">
              <Icon size={24} aria-hidden className="text-blue-400" />
              <h3 className="mt-4 text-white font-semibold text-lg">{title}</h3>
              <p className="mt-2 text-slate-400 text-sm leading-relaxed">{desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
