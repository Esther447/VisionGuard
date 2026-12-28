import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/lib/site";

export default function CTA({ title = "Tell us what you want to build.", text = "A rough idea is enough. We’ll help you work out what to build first." }: { title?: string; text?: string }) {
  return (
    <section className="bg-signal text-white">
      <div className="wrap section grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <div>
          <h2 className="display" data-reveal="wipe">{title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-pretty text-[#e3eaff] max-w-[32rem]" data-reveal>{text}</p>
          <Link href="/contact" data-reveal className="btn mt-6 bg-white text-[#14203a] hover:bg-[#14203a] hover:text-white">Start a project <ArrowRight size={18} aria-hidden /></Link>
        </div>
        <address className="not-italic grid gap-3 justify-items-start text-[clamp(1.05rem,1.4vw,1.2rem)] font-semibold" data-reveal>
          <a href={site.phoneHref} className="link hover:!text-white">{site.phone}</a>
          <a href={`mailto:${site.email}`} className="link hover:!text-white break-all">{site.email}</a>
        </address>
      </div>
    </section>
  );
}
