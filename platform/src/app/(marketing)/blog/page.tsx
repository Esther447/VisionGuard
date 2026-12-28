import Link from "next/link";
import { Trophy } from "lucide-react";
import { ChequePhoto } from "@/components/AwardPhotos";
import AwardPost from "@/components/AwardPost";
import Page from "@/components/Page";
import PageHead from "@/components/PageHead";
import CTA from "@/components/sections/CTA";
import PostList from "@/components/sections/PostList";
import { eMboni } from "@/lib/e-mboni";
import { posts } from "@/lib/posts";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Blog: Web, SEO and Project News",
  description: "Project news from VisionGuard and practical guides on websites and Google for businesses growing online in Rwanda.",
  path: "/blog",
});

const news = posts.find((p) => p.slug === eMboni.recognition.article)!;

export default function BlogPage() {
  return (
    <Page>
      <PageHead trail={[{ label: "Blog", href: "/blog" }]} title="Notes from our work" lede="Project news, and practical guides for businesses growing online in Rwanda." />
      <section className="bg-night text-white">
        <div className="wrap grid gap-x-10 gap-y-6 py-10 md:grid-cols-[22rem_1fr] md:items-center">
          <ChequePhoto eager sizes="(min-width: 768px) 352px, 90vw" className="h-auto w-full max-w-[27rem]" />
          <div>
            <p className="flex items-center gap-2 font-semibold text-[#ffd27a]"><Trophy size={18} aria-hidden className="shrink-0" />{news.category}</p>
            <h2 className="title mt-2">{news.title}</h2>
            <p className="mt-2 max-w-[40rem] text-pretty leading-relaxed text-[#b6bfcd]">{news.excerpt}</p>
            <div className="mt-5 flex flex-wrap gap-3">
            <Link href={`/blog/${news.slug}`} className="btn bg-white text-[#07090d] hover:bg-[#cfdcff]">Read the story</Link>
              <AwardPost onDark />
            </div>
          </div>
        </div>
      </section>
      <section className="wrap pt-10 pb-[clamp(3.5rem,6.5vw,5.75rem)]"><PostList as="h2" items={posts.filter((p) => p !== news)} /></section>
      <CTA />
    </Page>
  );
}
