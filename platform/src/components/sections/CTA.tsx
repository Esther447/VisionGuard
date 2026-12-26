import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeUp } from "@/components/animations";
import { site } from "@/lib/site";

export default function CTA() {
  return (
    <section className="relative bg-slate-900 py-20 px-6 md:px-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(37,99,235,0.35),transparent_65%)]" />
      <FadeUp className="relative max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">Have something you want to build?</h2>
        <p className="mt-5 text-slate-300 leading-relaxed max-w-xl mx-auto">
          Tell us about your business, school, or idea. We&apos;ll help you work out what to build first.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/contact" className="group inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-9 py-3.5 rounded-full transition-colors duration-200 text-sm">
            Start Your Project
            <ArrowRight size={16} aria-hidden className="group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
          <a href={site.phoneHref} className="inline-flex items-center justify-center border border-slate-600 hover:border-white text-white font-semibold px-9 py-3.5 rounded-full transition-colors duration-200 text-sm">
            Call {site.phone}
          </a>
        </div>
      </FadeUp>
    </section>
  );
}
