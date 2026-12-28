import Link from "next/link";
import { LogoMark, Wordmark } from "@/components/Logo";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

const columns = [
  { title: "Services", links: services.map((s) => ({ label: s.name, href: `/services/${s.slug}` })) },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Our team", href: "/about#team" },
      { label: "Projects", href: "/projects" },
      { label: "E-Mboni", href: "/projects/e-mboni" },
      { label: "Pricing", href: "/services#pricing" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-page">
      <div className="wrap py-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.7fr_1.2fr_1fr]">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link href="/" aria-label="VisionGuard home" className="inline-block">
            <LogoMark className="h-16 w-auto" />
            <Wordmark className="mt-4 h-[13px] w-auto" />
          </Link>
          <p className="mt-4 text-soft">{site.tagline}</p>
          <address className="mt-6 not-italic text-soft grid gap-1.5 justify-items-start">
            {site.phones.map(({ label, href }) => <a key={href} href={href} className="hover:text-accent transition-colors">{label}</a>)}
            <a href={`mailto:${site.email}`} className="hover:text-accent transition-colors">{site.email}</a>
            <span>{site.location}</span>
            <span>{site.hours}</span>
          </address>
        </div>
        {columns.map(({ title, links }) => (
          <div key={title}>
            <h2 className="font-semibold">{title}</h2>
            <ul className="mt-4 grid gap-1">
              {links.map(({ label, href }) => (
                <li key={href}><Link href={href} className="inline-block py-1 text-soft hover:text-accent transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="wrap">
        <div className="border-t border-rule py-6 flex flex-wrap justify-between gap-3 text-sm text-soft">
          <p>© {new Date().getFullYear()} {site.name}</p>
          {site.socials.map(({ label, handle, href }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">{label} {handle}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}
