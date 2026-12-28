import { ViewTransition } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AwardPhotos from "@/components/AwardPhotos";
import AwardPost from "@/components/AwardPost";
import Breadcrumbs from "@/components/Breadcrumbs";
import EMboniPoster from "@/components/EMboniPoster";
import JsonLd from "@/components/JsonLd";
import Page from "@/components/Page";
import CTA from "@/components/sections/CTA";
import PostList from "@/components/sections/PostList";
import { eMboni } from "@/lib/e-mboni";
import { posts, formatDate } from "@/lib/posts";
import { articleSchema, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));
const find = async (params: Props["params"]) => { const { slug } = await params; return posts.find((p) => p.slug === slug); };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await find(params);
  return post ? pageMeta({ title: post.seoTitle ?? post.title, description: post.description, path: `/blog/${post.slug}`, published: post.date, ...(post.award && { image: post.picture === "award" ? "/og-award.jpg" : "/og-e-mboni.png", imageAlt: post.title }) }) : {};
}

export default async function PostPage({ params }: Props) {
  const post = await find(params);
  if (!post) notFound();

  return (
    <Page>
      <JsonLd data={articleSchema(post)} />
      <article className="wrap pt-8 md:pt-10 pb-[clamp(3.5rem,6.5vw,5.75rem)]">
        <Breadcrumbs trail={[{ label: "Blog", href: "/blog" }, { label: post.title, href: `/blog/${post.slug}` }]} />
        <ViewTransition name={`post-${post.slug}`} share="morph" default="none">
          <h1 className="display mt-5 max-w-[44rem]">{post.title}</h1>
        </ViewTransition>
        <p className="mt-4 text-soft">VisionGuard Team, <time dateTime={post.date}>{formatDate(post.date)}</time></p>
        <div className={post.picture === "award" ? "grid gap-x-14 lg:grid-cols-[1fr_1.05fr]" : post.picture ? "grid gap-x-16 lg:grid-cols-[minmax(0,41rem)_minmax(0,22rem)] lg:justify-between" : ""}>
        {post.picture === "award" && <div className="mt-8 lg:order-2"><AwardPhotos eager ring="border-page" muted="text-soft" /></div>}
        {post.picture === "poster" && <EMboniPoster eager sizes="352px" className="mt-8 h-auto w-full max-w-[22rem] rounded-xl lg:order-2" />}
        <div className="mt-8 max-w-[41rem] text-[1.06rem] leading-[1.7]">
          {post.sections.map((s, i) => (
            <section key={i} className="mt-8 first:mt-0">
              {s.heading && <h2 className="item !text-[1.25rem] mb-2">{s.heading}</h2>}
              {s.paragraphs?.map((p) => <p key={p} className="mb-4">{p}</p>)}
              {s.list && <ul className="list-disc pl-5 marker:text-accent grid gap-2">{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
            </section>
          ))}
          {post.award && (
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-rule pt-7">
              <AwardPost />
              {eMboni.recognition.links.map(({ label, href }) => <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="link">{label}</a>)}
            </div>
          )}
          <p className="mt-9"><Link href={post.next.href} className="link">{post.next.label}</Link></p>
        </div>
        </div>
      </article>
      <section className="wrap pb-[clamp(3.5rem,6.5vw,5.75rem)]">
        <h2 className="title mb-7">Read next</h2>
        <PostList items={posts.filter((p) => p.slug !== post.slug)} />
      </section>
      <CTA />
    </Page>
  );
}
