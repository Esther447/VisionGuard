import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CTA from "@/components/sections/CTA";
import { posts, formatDate } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  return { title: post?.title, description: post?.excerpt };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <article className="bg-white px-6 md:px-10 py-16 md:py-24">
        <div className="max-w-2xl mx-auto">
          <Link href="/blog" className="text-slate-500 hover:text-slate-800 text-sm transition-colors">← All articles</Link>
          <h1 className="mt-6 text-slate-900 font-bold text-3xl md:text-5xl leading-tight tracking-tight">{post.title}</h1>
          <p className="mt-5 text-slate-500 text-sm">VisionGuard Team, <time dateTime={post.date}>{formatDate(post.date)}</time></p>
          {post.sections.map((s, i) => (
            <section key={i} className="mt-10">
              {s.heading && <h2 className="text-slate-800 font-bold text-2xl mb-3">{s.heading}</h2>}
              {s.paragraphs?.map((p) => <p key={p} className="text-slate-700 text-lg leading-relaxed mb-4">{p}</p>)}
              {s.list && <ul className="list-disc pl-5 marker:text-blue-600 text-slate-700 text-lg leading-relaxed flex flex-col gap-2">{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
            </section>
          ))}
        </div>
      </article>
      <CTA />
    </>
  );
}
