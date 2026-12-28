import { ViewTransition } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import Page from "@/components/Page";
import CTA from "@/components/sections/CTA";
import PostList from "@/components/sections/PostList";
import { posts, formatDate } from "@/lib/posts";
import { articleSchema, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));
const find = async (params: Props["params"]) => { const { slug } = await params; return posts.find((p) => p.slug === slug); };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await find(params);
  return post ? pageMeta({ title: post.seoTitle ?? post.title, description: post.description, path: `/blog/${post.slug}`, published: post.date }) : {};
}

export default async function PostPage({ params }: Props) {
  const post = await find(params);
  if (!post) notFound();

  return (
    <Page>
      <JsonLd data={articleSchema(post)} />
      <article className="wrap pt-10 md:pt-14 pb-[clamp(4.5rem,9vw,8rem)]">
        <Breadcrumbs trail={[{ label: "Blog", href: "/blog" }, { label: post.title, href: `/blog/${post.slug}` }]} />
        <ViewTransition name={`post-${post.slug}`} share="morph" default="none">
          <h1 className="display !text-[clamp(2.1rem,4.4vw,3.8rem)] mt-8 max-w-[56rem]">{post.title}</h1>
        </ViewTransition>
        <p className="mt-6 text-soft">VisionGuard Team, <time dateTime={post.date}>{formatDate(post.date)}</time></p>
        <div className="mt-12 max-w-[43rem] text-[1.17rem] leading-[1.7]">
          {post.sections.map((s, i) => (
            <section key={i} className="mt-10 first:mt-0">
              {s.heading && <h2 className="item !text-[1.55rem] mb-3">{s.heading}</h2>}
              {s.paragraphs?.map((p) => <p key={p} className="mb-4">{p}</p>)}
              {s.list && <ul className="list-disc pl-5 marker:text-accent grid gap-2">{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
            </section>
          ))}
          <p className="mt-12"><Link href={post.next.href} className="link">{post.next.label}</Link></p>
        </div>
      </article>
      <section className="wrap pb-[clamp(4.5rem,9vw,8rem)]">
        <h2 className="title mb-10">Read next</h2>
        <PostList items={posts.filter((p) => p.slug !== post.slug)} />
      </section>
      <CTA />
    </Page>
  );
}
