import Page from "@/components/Page";
import PageHead from "@/components/PageHead";
import CTA from "@/components/sections/CTA";
import PostList from "@/components/sections/PostList";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Blog: Web, SEO and Project News",
  description: "Project news from VisionGuard and practical guides on websites and Google for businesses growing online in Rwanda.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <Page>
      <PageHead trail={[{ label: "Blog", href: "/blog" }]} title="Notes from our work" lede="Project news, and practical guides for businesses growing online in Rwanda." />
      <section className="wrap pb-[clamp(4.5rem,9vw,8rem)]"><PostList as="h2" /></section>
      <CTA />
    </Page>
  );
}
