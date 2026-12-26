import type { Metadata } from "next";
import Link from "next/link";
import BlogHero from "@/components/sections/blog/BlogHero";
import CTA from "@/components/sections/CTA";
import { posts, formatDate } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description: "Project news from VisionGuard and practical guides for businesses growing online in Rwanda.",
};

export default function BlogPage() {
  return (
    <>
      <BlogHero />
      <section className="bg-white py-16 md:py-20 px-6 md:px-10">
        <ul className="max-w-4xl mx-auto divide-y divide-slate-200">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="group block py-10">
                <p className="text-slate-500 text-sm">{post.category}, {formatDate(post.date)}</p>
                <h2 className="mt-2 text-slate-800 group-hover:text-blue-700 font-bold text-2xl md:text-3xl leading-snug transition-colors">{post.title}</h2>
                <p className="mt-3 text-slate-600 leading-relaxed">{post.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CTA />
    </>
  );
}
