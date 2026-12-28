import Link from "next/link";
import { ArrowRight } from "lucide-react";
import EMboniMark from "@/components/EMboniMark";
import Page from "@/components/Page";
import PageHead from "@/components/PageHead";
import CTA from "@/components/sections/CTA";
import { eMboni } from "@/lib/e-mboni";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Projects",
  description: "What VisionGuard has built, starting with E-Mboni, a wearable smart assistant for people who are blind or visually impaired, made in Kigali, Rwanda.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <Page>
      <PageHead trail={[{ label: "Projects", href: "/projects" }]} title="Technology we designed and built ourselves" />
      <article className="bg-night text-white">
        <div className="wrap section grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20 items-center">
          <div className="max-w-[30rem] mx-auto w-full"><EMboniMark eager /></div>
          <div>
            <h2 className="display">{eMboni.name}</h2>
            <p className="mt-3 text-xl font-semibold text-[#8fb0ff]">{eMboni.tagline}</p>
            <p className="lede !text-[#b6bfcd] mt-6 max-w-[36rem]">{eMboni.solution}</p>
            <ul className="mt-7 flex flex-wrap gap-x-7 gap-y-3">
              {eMboni.features.map(({ icon: Icon, title }) => <li key={title} className="flex items-center gap-2.5"><Icon size={20} aria-hidden className="text-[#8fb0ff]" />{title}</li>)}
            </ul>
            <Link href="/projects/e-mboni" className="btn mt-9 bg-white text-[#07090d] hover:bg-[#cfdcff]">See the project <ArrowRight size={18} aria-hidden /></Link>
          </div>
        </div>
      </article>
      <CTA title="Your project could be next." />
    </Page>
  );
}
