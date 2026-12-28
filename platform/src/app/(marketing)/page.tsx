import Link from "next/link";
import Page from "@/components/Page";
import TeamPhoto from "@/components/TeamPhoto";
import CTA from "@/components/sections/CTA";
import FeaturedProject from "@/components/sections/FeaturedProject";
import Hero from "@/components/sections/Hero";
import PostList from "@/components/sections/PostList";
import ServiceRows from "@/components/sections/Services";
import Steps from "@/components/sections/Steps";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { team } from "@/lib/team";

export const metadata = pageMeta({ title: site.title, description: site.description, path: "" });

export default function Home() {
  return (
    <Page>
      <Hero />
      <FeaturedProject />

      <section className="wrap section">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-end mb-12 md:mb-16">
          <h2 className="title" data-reveal="wipe">What we do for businesses, schools and organisations</h2>
          <p className="lede" data-reveal>From a first website to a full system, including startups, NGOs, restaurants, clinics, real estate and online shops.</p>
        </div>
        <ServiceRows />
      </section>

      <section className="bg-band">
        <div className="wrap section">
          <h2 className="title mb-14" data-reveal="wipe">How a project runs</h2>
          <Steps />
        </div>
      </section>

      <section className="wrap section grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div>
          <h2 className="title" data-reveal="wipe">You talk to the people doing the work</h2>
          <p className="lede mt-6" data-reveal>We are a team of five in Kigali. The people who plan your project also design, build and support it.</p>
          <p className="mt-7"><Link href="/about" className="link">More about us</Link></p>
        </div>
        <ul className="border-b border-rule">
          {team.map(({ name, role, photo }) => (
            <li key={name} data-reveal className="flex items-center gap-5 border-t border-rule py-4">
              <TeamPhoto name={name} photo={photo} sizes="64px" className="size-16 rounded-lg" />
              <span className="flex grow flex-wrap items-baseline justify-between gap-x-6 gap-y-1"><span className="item">{name}</span><span className="text-soft">{role}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pb-[clamp(4.5rem,9vw,8rem)]">
        <h2 className="title mb-10" data-reveal="wipe">From the blog</h2>
        <PostList />
      </section>
      <CTA />
    </Page>
  );
}
