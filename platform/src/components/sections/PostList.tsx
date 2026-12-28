import { ViewTransition } from "react";
import Link from "next/link";
import { posts, formatDate, type Post } from "@/lib/posts";

export default function PostList({ items = posts, as: Heading = "h3" }: { items?: Post[]; as?: "h2" | "h3" }) {
  return (
    <ul className="border-b border-rule">
      {items.map((post) => (
        <li key={post.slug} className="row" data-reveal>
          <Link href={`/blog/${post.slug}`} className="grid gap-x-10 gap-y-2 py-7 md:grid-cols-[13rem_1fr]">
            <p className="text-soft md:pt-1">{post.category}<br className="hidden md:block" /><span className="md:hidden">, </span><time dateTime={post.date}>{formatDate(post.date)}</time></p>
            <div>
              <ViewTransition name={`post-${post.slug}`} share="morph" default="none">
                <Heading className="item !text-[clamp(1.3rem,2.2vw,1.8rem)] nudge">{post.title}</Heading>
              </ViewTransition>
              <p className="mt-2 text-soft leading-relaxed max-w-[44rem]">{post.excerpt}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
