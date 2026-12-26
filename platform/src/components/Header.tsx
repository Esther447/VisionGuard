"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import emblem from "../../public/images/emblem.png";

const navLinks = [
  { label: "Home",       href: "/" },
  { label: "About Us",   href: "/about" },
  { label: "Services",   href: "/services" },
  { label: "Projects",   href: "/projects" },
  { label: "Blog",       href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className={`sticky top-0 z-40 bg-slate-900 border-b border-slate-800 transition-shadow duration-300 ${scrolled ? "shadow-lg shadow-slate-950/40" : ""}`}>
      <div className="flex items-center justify-between px-4 md:px-10 py-3">
        <Link href="/" className="flex items-center gap-3 flex-shrink-0" aria-label="VisionGuard home">
          <Image src={emblem} alt="" className="h-9 w-auto" />
          <span className="text-white font-semibold tracking-[0.18em] text-sm uppercase">Vision Guard</span>
        </Link>

        <nav aria-label="Main" className="hidden lg:flex items-center gap-1">
          {navLinks.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              aria-current={isActive(href) ? "page" : undefined}
              className={`relative px-3 py-2 text-sm font-medium hover:text-white transition-colors duration-200 group ${isActive(href) ? "text-white" : "text-slate-300"}`}
            >
              {label}
              <span className={`absolute bottom-1 left-3 right-3 h-0.5 bg-blue-500 group-hover:scale-x-100 transition-transform duration-200 origin-left rounded-full ${isActive(href) ? "scale-x-100" : "scale-x-0"}`} />
            </Link>
          ))}
        </nav>

        <Link href="/contact" className="hidden lg:inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2 rounded-full transition-colors duration-200">
          Let&apos;s Talk
        </Link>

        <button
          type="button"
          className="lg:hidden p-2 rounded-md text-white hover:bg-slate-800 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="lg:hidden border-t border-slate-800 bg-slate-900 overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive(href) ? "page" : undefined}
                  className={`py-3 px-3 text-sm font-medium rounded-md hover:bg-slate-800 transition-colors ${isActive(href) ? "text-white bg-slate-800" : "text-slate-300"}`}
                >
                  {label}
                </Link>
              ))}
              <Link href="/contact" onClick={() => setMenuOpen(false)} className="mt-3 text-center bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-3 rounded-full transition-colors">
                Let&apos;s Talk
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
