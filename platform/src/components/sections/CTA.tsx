import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/lib/site";
import kigali from "../../../public/images/kigali-night.jpg";

export default function CTA({ title = "Tell us what you want to build.", text = "A rough idea is enough. We’ll help you work out what to build first." }: { title?: string; text?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-[#0d1730] text-white">
      <Image src={kigali} alt="" fill placeholder="blur" sizes="(min-width: 1024px) 100vw, 1100px" className="-z-20 object-cover object-[38%_100%]" />
      {/* Navy tint: ties the photo to the brand and keeps the text readable over the lights. */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#0d1730d9,#0d173099_55%,#0d1730b3)] lg:bg-[linear-gradient(90deg,#0d1730e6,#0d1730a6_45%,#0d173040_75%,#0d173066)]" />
      <div className="wrap section !pb-28 grid gap-10 lg:!pb-40 lg:grid-cols-[1.3fr_1fr] lg:items-start">
        <div>
          <h2 className="display" data-reveal="wipe">{title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-pretty text-[#e3eaff] max-w-[32rem]" data-reveal>{text}</p>
          <Link href="/contact" data-reveal className="btn mt-6 bg-white text-[#14203a] hover:bg-[#cfdcff]">Start a project <ArrowRight size={18} aria-hidden /></Link>
        </div>
        <address className="not-italic grid gap-3 lg:pt-2 justify-items-start text-[clamp(1.05rem,1.4vw,1.2rem)] font-semibold" data-reveal>
          {site.phones.map(({ label, href }) => <a key={href} href={href} className="link hover:!text-white">{label}</a>)}
          <a href={`mailto:${site.email}`} className="link hover:!text-white break-all">{site.email}</a>
        </address>
      </div>
      <p className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#0d1730] to-[#0d173000] pt-8 pb-3 text-xs text-[#d5def5]">
        <span className="wrap block text-right">
          Kigali at night. Photo by Tom Corser, <a href="http://www.tomcorser.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">www.tomcorser.com</a>, cropped and tinted. <a href="https://creativecommons.org/licenses/by-sa/3.0/legalcode" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">CC BY-SA 3.0</a>
        </span>
      </p>
    </section>
  );
}
