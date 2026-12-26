import Image from "next/image";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { SlideLeft, SlideRight } from "@/components/animations";
import teamwork from "../../../public/images/Hero.jpg";

const reasons = [
  "Websites and platforms built around how you actually work",
  "Smart IoT and assistive devices, designed in Rwanda",
  "Affordable options for startups, schools, and local services",
  "Internships and training for young professionals",
];

export default function About() {
  return (
    <section className="bg-slate-50 py-24 px-6 md:px-10 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        <SlideLeft>
          <Image src={teamwork} alt="Three people working together around a laptop" placeholder="blur" sizes="(min-width: 1024px) 560px, 100vw" className="w-full h-auto rounded-3xl" />
        </SlideLeft>
        <SlideRight>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 leading-tight">Why work with VisionGuard</h2>
          <p className="mt-6 text-slate-600 leading-relaxed">
            We are a small team that designs, builds, and supports what we make. You talk directly to the people doing the work.
          </p>
          <ul className="mt-7 flex flex-col gap-4">
            {reasons.map((r) => (
              <li key={r} className="flex items-start gap-3 text-slate-700">
                <CheckCircle size={20} aria-hidden className="text-blue-600 flex-shrink-0 mt-0.5" />
                {r}
              </li>
            ))}
          </ul>
          <Link href="/about" className="mt-9 inline-flex bg-slate-800 hover:bg-slate-900 text-white font-semibold px-8 py-3.5 rounded-full text-sm transition-colors duration-200">
            Learn More About Us
          </Link>
        </SlideRight>
      </div>
    </section>
  );
}
