import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Street from "@/components/Street";
import StreetLens from "@/components/StreetLens";
import { services } from "@/lib/services";

const delay = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default function Hero() {
  return (
    <section className="overflow-clip">
      <div className="wrap grid gap-x-16 gap-y-5 pt-8 pb-8 md:pt-12 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:pb-4">
        <h1 className="display rise">Websites, software and smart devices, built in Kigali.</h1>
        <div>
          <p className="lede rise max-w-[34rem]" style={delay(1)}>
            We look at how your business or school works today, then build what would help. Here is what that could mean along one street.
          </p>
          <div className="rise mt-5 flex flex-wrap gap-3" style={delay(2)}>
            <Link href="/contact" className="btn btn-solid">Start a project <ArrowRight size={17} aria-hidden /></Link>
            <Link href="/services#pricing" className="btn btn-line">See prices</Link>
          </div>
        </div>
      </div>
      <StreetLens stops={services.map(({ slug, name, street }) => ({ slug, name, street }))} quiet={<Street />} lit={<Street lit />} />
    </section>
  );
}
