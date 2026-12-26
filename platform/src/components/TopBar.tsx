import { Phone, Mail, Clock } from "lucide-react";
import { site } from "@/lib/site";

export default function TopBar() {
  return (
    <div className="bg-slate-950 px-4 md:px-10 text-xs text-slate-300 py-2 flex justify-between items-center gap-4">
      <div className="hidden sm:flex items-center gap-3">
        {site.socials.map(({ label, handle, href }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in a new tab)`} className="hover:text-white transition-colors duration-200">
            {label} {handle}
          </a>
        ))}
      </div>
      <div className="flex flex-1 sm:flex-none items-center justify-between sm:justify-end gap-5">
        <a href={site.phoneHref} className="flex items-center gap-1.5 hover:text-white transition-colors"><Phone size={12} aria-hidden /> {site.phone}</a>
        <a href={`mailto:${site.email}`} className="flex items-center gap-1.5 hover:text-white transition-colors"><Mail size={12} aria-hidden /> {site.email}</a>
        <span className="hidden lg:flex items-center gap-1.5"><Clock size={12} aria-hidden /> {site.hours}</span>
      </div>
    </div>
  );
}
