import Link from "next/link";
import { ArrowRight } from "lucide-react";
import EMboniMark from "@/components/EMboniMark";

export default function Hero() {
  return (
    <section className="relative bg-slate-900 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_45%,rgba(37,99,235,0.28),transparent_60%)]" />
      <div className="relative max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-14 items-center">
        <div>
          <h1 className="text-white text-4xl sm:text-5xl xl:text-6xl font-bold leading-[1.1] tracking-tight">
            We develop vision. <br />
            <span className="text-slate-400">We drive innovation.</span>
          </h1>
          <p className="mt-6 text-slate-300 text-base sm:text-lg max-w-xl leading-relaxed">
            VisionGuard is a technology company in Kigali. We build websites and
            platforms, smart IoT systems, and assistive technology like E-Mboni,
            our wearable assistant for people who are blind or visually impaired.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row gap-4">
            <Link href="/projects/e-mboni" className="group inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3.5 rounded-full transition-colors duration-200 text-sm">
              Discover E-Mboni
              <ArrowRight size={15} aria-hidden className="group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
            <Link href="/contact" className="inline-flex items-center justify-center border border-slate-600 hover:border-white text-white font-semibold px-8 py-3.5 rounded-full transition-colors duration-200 text-sm">
              Start Your Project
            </Link>
          </div>
        </div>
        <Link href="/projects/e-mboni" className="block w-full max-w-[320px] sm:max-w-[420px] mx-auto rounded-[22%] shadow-2xl shadow-blue-950">
          <EMboniMark eager />
        </Link>
      </div>
    </section>
  );
}
