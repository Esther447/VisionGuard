import Link from "next/link";
import { Check } from "lucide-react";
import Page from "@/components/Page";
import PageHead from "@/components/PageHead";
import CTA from "@/components/sections/CTA";
import Faq from "@/components/sections/Faq";
import ServiceRows from "@/components/sections/Services";
import Steps from "@/components/sections/Steps";
import { pageMeta } from "@/lib/seo";
import { generalFaqs, plans } from "@/lib/services";

export const metadata = pageMeta({
  title: "Web Design, Software & IoT Services in Rwanda",
  description: "Web design, custom software, SEO, smart IoT, branding and training for businesses and schools in Rwanda. See what is included and what it costs.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <Page>
      <PageHead trail={[{ label: "Services", href: "/services" }]} title="Six ways we can help" lede="Choose one, or start with a conversation and we’ll suggest where to begin. Each page explains what is included." />
      <section className="wrap pb-[clamp(3.5rem,6.5vw,5.75rem)]"><ServiceRows as="h2" /></section>

      <section className="bg-band">
        <div className="wrap section">
          <h2 className="title mb-7" data-reveal="wipe">How a project runs</h2>
          <Steps />
        </div>
      </section>

      <section id="pricing" className="wrap section">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-end mb-12">
          <h2 className="title" data-reveal="wipe">Website prices</h2>
          <p className="lede" data-reveal>No hidden fees. You know the price before we start.</p>
        </div>
        <div className="grid md:grid-cols-3 rounded-2xl border border-rule overflow-hidden">
          {plans.map(({ name, price, note, desc, features, recommended }) => (
            <div key={name} className={`flex flex-col p-7 lg:p-9 border-rule not-first:border-t md:not-first:border-t-0 md:not-first:border-l ${recommended ? "bg-[#14203a] text-white dark:bg-[#26334d]" : ""}`}>
              <div className="flex items-baseline justify-between gap-3"><h3 className="item">{name}</h3>{recommended && <span className="text-[#b9ccff]">Recommended</span>}</div>
              <p className="mt-6 flex items-baseline gap-2"><span className="display !text-[clamp(1.8rem,2.6vw,2.3rem)]">{price}</span>{price.startsWith("$") && <span className={recommended ? "text-[#c9d3e6]" : "text-soft"}>{note}</span>}</p>
              <p className={`mt-3 leading-relaxed ${recommended ? "text-[#c9d3e6]" : "text-soft"}`}>{desc}</p>
              <ul className="mt-7 mb-9 grid gap-2.5">
                {features.map((f) => <li key={f} className="flex gap-3"><Check size={20} aria-hidden className={`mt-0.5 shrink-0 ${recommended ? "text-[#8fb0ff]" : "text-accent"}`} />{f}</li>)}
              </ul>
              <Link href="/contact" className={`btn mt-auto ${recommended ? "btn-solid" : "btn-line"}`}>{price === "Custom" ? "Ask for a quote" : `Choose ${name}`}</Link>
            </div>
          ))}
        </div>
      </section>

      <div className="border-t border-rule"><Faq items={generalFaqs} /></div>
      <CTA />
    </Page>
  );
}
