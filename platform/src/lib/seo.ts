import type { Metadata } from "next";
import { site } from "@/lib/site";

type PageMeta = { title: string; description: string; path: string; image?: string; imageAlt?: string; published?: string };

/** Title, description, canonical URL and link previews for one page. */
export function pageMeta({ title, description, path, image = "/og-image.png", imageAlt = "VisionGuard. We develop vision. We drive innovation.", published }: PageMeta): Metadata {
  const url = `${site.url}${path}`;
  const images = [{ url: image, width: 1200, height: 630, alt: imageAlt }];
  const base = { title, description, url, siteName: site.name, locale: "en_US", images };
  return {
    title: path === "" ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: published ? { ...base, type: "article", publishedTime: published } : { ...base, type: "website" },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

const orgId = `${site.url}/#organization`;

/** Tells Google who the company is, where it is, and how to reach it. */
export const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": orgId,
      name: site.name,
      alternateName: "Vision Guard",
      slogan: site.tagline,
      description: site.description,
      url: site.url,
      logo: `${site.url}/brand/visionguard-icon.png`,
      image: `${site.url}/og-image.png`,
      email: site.email,
      telephone: site.phones.map((p) => p.label),
      address: { "@type": "PostalAddress", addressLocality: "Kigali", addressCountry: "RW" },
      areaServed: { "@type": "Country", name: "Rwanda" },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: site.openingHours.days,
        opens: site.openingHours.opens,
        closes: site.openingHours.closes,
      },
      sameAs: site.socials.map((s) => s.href),
    },
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, inLanguage: "en", publisher: { "@id": orgId } },
  ],
};

export const serviceSchema = (s: { name: string; description: string; path: string }) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: s.name,
  description: s.description,
  url: `${site.url}${s.path}`,
  provider: { "@id": orgId },
  areaServed: { "@type": "Country", name: "Rwanda" },
});

export const articleSchema = (p: { title: string; excerpt: string; date: string; slug: string; picture?: string }) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: p.title,
  description: p.excerpt,
  datePublished: p.date,
  image: `${site.url}${p.picture === "award" ? "/og-award.jpg" : p.picture ? "/og-e-mboni.png" : "/og-image.png"}`,
  mainEntityOfPage: `${site.url}/blog/${p.slug}`,
  author: { "@id": orgId },
  publisher: { "@id": orgId },
});

export const faqSchema = (items: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});

export const breadcrumbSchema = (trail: { label: string; href: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map(({ label, href }, i) => ({ "@type": "ListItem", position: i + 1, name: label, item: `${site.url}${href === "/" ? "" : href}` })),
});
