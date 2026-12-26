import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, Clock, MapPin } from "lucide-react";
import { site } from "@/lib/site";
import emblem from "../../public/images/emblem.png";

const footerLinks = {
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Our Team", href: "/about#team" },
    { label: "Blog",     href: "/blog" },
    { label: "Contact",  href: "/contact" },
  ],
  Work: [
    { label: "E-Mboni",      href: "/projects/e-mboni" },
    { label: "All Projects", href: "/projects" },
    { label: "Services",     href: "/services" },
    { label: "Pricing",      href: "/services#pricing" },
  ],
  Programs: [
    { label: "Internships & Training", href: "/about#program" },
    { label: "Apply Now",              href: "/contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] gap-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Image src={emblem} alt="" className="h-9 w-auto" />
            <p className="text-white font-semibold tracking-[0.18em] text-sm uppercase">Vision Guard</p>
          </div>
          <p className="text-sm leading-relaxed mb-5">We develop vision. We drive innovation.</p>
          <div className="flex flex-col gap-2.5 text-sm">
            <a href={site.phoneHref} className="flex items-center gap-2 hover:text-white transition-colors"><Phone size={14} aria-hidden /> {site.phone}</a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-white transition-colors"><Mail size={14} aria-hidden /> {site.email}</a>
            <span className="flex items-center gap-2"><Clock size={14} aria-hidden /> {site.hours}</span>
            <span className="flex items-center gap-2"><MapPin size={14} aria-hidden /> {site.location}</span>
          </div>
        </div>

        {Object.entries(footerLinks).map(([title, links]) => (
          <div key={title}>
            <h2 className="text-white text-sm font-semibold mb-4">{title}</h2>
            <ul className="flex flex-col gap-2.5">
              {links.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="text-sm hover:text-white transition-colors duration-200">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-800 px-6 md:px-10 py-5 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs">
        <p>© {new Date().getFullYear()} VisionGuard. All rights reserved.</p>
        <div className="flex gap-4">
          {site.socials.map(({ label, handle, href }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-200">{label} {handle}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}
