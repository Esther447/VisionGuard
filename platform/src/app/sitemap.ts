import type { MetadataRoute } from 'next';
import { posts } from '@/lib/posts';
import { site } from '@/lib/site';

const pages = ['', '/about', '/services', '/projects', '/projects/e-mboni', '/blog', '/contact', '/features', '/docs'];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((path) => ({ url: `${site.url}${path}`, priority: path === '' ? 1 : 0.7 })),
    ...posts.map((post) => ({ url: `${site.url}/blog/${post.slug}`, lastModified: post.date, priority: 0.5 })),
  ];
}
