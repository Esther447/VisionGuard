import Link from "next/link";
import Page from "@/components/Page";
import TeamPhoto from "@/components/TeamPhoto";
import CTA from "@/components/sections/CTA";
import Hero from "@/components/sections/Hero";
import OwnProduct from "@/components/sections/OwnProduct";
import PostList from "@/components/sections/PostList";
import Steps from "@/components/sections/Steps";
import { pageMeta } from "@/lib/seo";
import { posts } from "@/lib/posts";
import { site } from "@/lib/site";
import { team } from "@/lib/team";

export const metadata = pageMeta({ title: site.title, description: site.description, path: "" });

export default function Home() {
  return (
    <Page>
      <Hero />
      <section className="bg-band">
        <div className="wrap section">
          <h2 className="title mb-7" data-reveal="wipe">How a project runs</h2>
          <Steps />
        </div>
      </section>

      <OwnProduct />

      <section className="wrap section">
        <div className="mb-9 grid gap-x-16 gap-y-4 lg:grid-cols-2 lg:items-end">
          <h2 className="title" data-reveal="wipe">You talk to the people doing the work</h2>
          <p className="lede" data-reveal>We are a team of five in Kigali. The people who plan your project also design, build and support it. <Link href="/about" className="link text-ink">More about us</Link></p>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {team.map(({ name, role, photo }, i) => (
            <li key={name} data-reveal style={{ "--i": i } as React.CSSProperties} className="flex items-center gap-4 lg:block">
              <TeamPhoto name={name} photo={photo} sizes="(min-width: 1024px) 210px, 80px" className="size-20 rounded-xl lg:h-auto lg:w-full lg:aspect-square lg:text-3xl" />
              <div className="lg:mt-3"><h3 className="item">{name}</h3><p className="mt-0.5 text-[0.94rem] text-soft">{role}</p></div>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pb-[clamp(3.5rem,6.5vw,5.75rem)]">
        <h2 className="title mb-7" data-reveal="wipe">From the blog</h2>
        <PostList items={posts.slice(0, 3)} />
      </section>
      <CTA />
    </Page>
  );
}
