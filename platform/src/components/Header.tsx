"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { LogoMark, Wordmark } from "@/components/Logo";
import ThemeToggle from "@/components/ThemeToggle";
import { site } from "@/lib/site";

const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "About",    href: "/about" },
  { label: "Blog",     href: "/blog" },
  { label: "Contact",  href: "/contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const current = (href: string) => (pathname.startsWith(href) ? "page" as const : undefined);

  return (
    <header className={`site-header sticky top-0 z-40 bg-page border-b transition-colors duration-300 ${scrolled || menuOpen ? "border-rule" : "border-transparent"}`}>
      <div className="wrap flex items-center justify-between gap-6 py-3">
        <Link href="/" aria-label="VisionGuard home" onClick={() => setMenuOpen(false)} className="flex items-center gap-3 shrink-0">
          <LogoMark className="h-9 sm:h-10 w-auto" />
          <Wordmark className="h-[11px] sm:h-[13px] w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden lg:flex items-center gap-7">
          {navLinks.map(({ label, href }) => (
            <Link key={href} href={href} aria-current={current(href)}
              className="relative py-2 font-medium text-soft hover:text-ink aria-[current=page]:text-ink transition-colors after:absolute after:inset-x-0 after:bottom-0.5 after:h-0.5 after:bg-accent after:origin-left after:scale-x-0 hover:after:scale-x-100 aria-[current=page]:after:scale-x-100 after:transition-transform after:duration-300">
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-3">
          <a href={site.phones[0].href} className="hidden xl:block font-medium text-soft hover:text-ink transition-colors tabular-nums">{site.phones[0].label}</a>
          <ThemeToggle />
          <Link href="/contact" className="btn btn-solid !hidden lg:!inline-flex !min-h-11 !py-2">Start a project</Link>
          <button type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-menu"
            className="lg:hidden grid size-11 place-items-center rounded-lg hover:bg-band transition-colors cursor-pointer">
            {menuOpen ? <X size={24} aria-hidden /> : <Menu size={24} aria-hidden />}
          </button>
        </div>
      </div>

      {/* Grid rows animate from 0fr to 1fr, so the menu opens to its natural height. */}
      <div id="mobile-menu" inert={!menuOpen} className={`lg:hidden grid transition-[grid-template-rows] duration-400 ease-out ${menuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <nav aria-label="Mobile" className="overflow-hidden">
          <ul className="wrap pb-6 pt-1">
            {navLinks.map(({ label, href }) => (
              <li key={href} className="border-t border-rule first:border-0">
                <Link href={href} onClick={() => setMenuOpen(false)} aria-current={current(href)} className="title block py-3.5 aria-[current=page]:text-accent">{label}</Link>
              </li>
            ))}
            <li className="mt-4 grid gap-3 sm:grid-cols-2">
              <Link href="/contact" onClick={() => setMenuOpen(false)} className="btn btn-solid">Start a project</Link>
              <a href={site.phones[0].href} className="btn btn-line">Call {site.phones[0].label}</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
