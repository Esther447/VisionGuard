import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import Page from "@/components/Page";
import PageHead from "@/components/PageHead";
import StreetView from "@/components/StreetView";
import CTA from "@/components/sections/CTA";
import Faq from "@/components/sections/Faq";
import ServiceRows from "@/components/sections/Services";
import { pageMeta, serviceSchema } from "@/lib/seo";
import { services } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));
const find = async (params: Props["params"]) => { const { slug } = await params; return services.find((s) => s.slug === slug); };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = await find(params);
  return s ? pageMeta({ title: s.seoTitle, description: s.description, path: `/services/${s.slug}` }) : {};
}

export default async function ServicePage({ params }: Props) {
  const s = await find(params);
  if (!s) notFound();
  const path = `/services/${s.slug}`;

  return (
    <Page>
      <JsonLd data={serviceSchema({ name: s.name, description: s.description, path })} />
      <PageHead trail={[{ label: "Services", href: "/services" }, { label: s.name, href: path }]} title={s.heading} lede={s.short} aside={<StreetView index={services.indexOf(s)} />}>
        <Link href="/contact" className="btn btn-solid rise mt-6" style={{ "--i": 2 } as React.CSSProperties}>Ask about this <ArrowRight size={18} aria-hidden /></Link>
      </PageHead>

      <section className="bg-band">
        <div className="wrap section grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <div className="grid gap-6 content-start">
            {s.intro.map((p) => <p key={p} data-reveal className="text-[clamp(1.05rem,1.4vw,1.22rem)] leading-relaxed text-pretty">{p}</p>)}
          </div>
          <div data-reveal>
            <h2 className="item">A good fit for</h2>
            <ul className="mt-4">
              {s.goodFor.map((g) => <li key={g} className="border-t border-rule py-2.5 text-soft">{g}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="wrap section grid gap-10 lg:grid-cols-[1fr_1.7fr]">
        <h2 className="title" data-reveal="wipe">What is included</h2>
        <dl className="border-b border-rule">
          {s.included.map(({ title, desc }) => (
            <div key={title} data-reveal className="grid gap-x-8 gap-y-1 border-t border-rule py-5 sm:grid-cols-[15rem_1fr]">
              <dt className="item">{title}</dt><dd className="text-soft leading-relaxed">{desc}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="border-t border-rule"><Faq items={s.faqs} /></div>

      <section className="wrap pb-[clamp(3.5rem,6.5vw,5.75rem)]">
        <h2 className="title mb-7" data-reveal="wipe">Our other services</h2>
        <ServiceRows exclude={s.slug} />
      </section>
      <CTA />
    </Page>
  );
}
