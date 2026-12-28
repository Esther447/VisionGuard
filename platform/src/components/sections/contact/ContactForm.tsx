"use client";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { site } from "@/lib/site";

const info = [
  { label: "Phone", value: site.phone, href: site.phoneHref },
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "Location", value: site.location },
  { label: "Working hours", value: site.hours },
];

const topics = [
  "Web Design & Development",
  "Digital Systems",
  "Smart IoT Systems",
  "E-Mboni",
  "SEO & Online Visibility",
  "Branding & Identity",
  "Internships & Training",
  "Other",
];

const inputClass =
  "w-full bg-page border border-[#7d8798] hover:border-ink focus:border-accent focus:ring-2 focus:ring-accent/40 text-ink text-base px-4 py-3 rounded-lg outline-none transition-colors duration-200";
const labelClass = "block font-semibold mb-2";

export default function ContactForm() {
  const [draft, setDraft] = useState("");

  // There is no mail server behind the site, so this opens the visitor's own
  // email app with the message filled in. Nothing is lost silently.
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = `${data.get("topic")} enquiry from ${data.get("name")}`;
    const body = `${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`;
    const href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraft(href);
    window.location.href = href;
  };

  return (
    <section className="bg-band">
      <div className="wrap section grid gap-14 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <dl className="grid content-start">
          {info.map(({ label, value, href }) => (
            <div key={label} className="border-t border-rule py-5">
              <dt className="text-soft">{label}</dt>
              <dd className="item mt-1 break-words">{href ? <a href={href} className="hover:text-accent transition-colors">{value}</a> : value}</dd>
            </div>
          ))}
        </dl>

        <form onSubmit={handleSubmit} className="grid gap-6">
          <h2 className="title">Write us a message</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className={labelClass}>Your name</label>
              <input id="name" name="name" autoComplete="name" required className={inputClass} />
            </div>
            <div>
              <label htmlFor="email" className={labelClass}>Your email</label>
              <input id="email" name="email" type="email" autoComplete="email" required className={inputClass} />
            </div>
          </div>
          <div>
            <label htmlFor="topic" className={labelClass}>What is it about?</label>
            <select id="topic" name="topic" required defaultValue="" className={inputClass + " cursor-pointer"}>
              <option value="" disabled hidden>Choose a topic</option>
              {topics.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="message" className={labelClass}>Message</label>
            <textarea id="message" name="message" rows={6} required className={inputClass + " resize-y"} />
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <button type="submit" className="btn btn-solid">Continue in email <ArrowRight size={18} aria-hidden /></button>
            <p className="text-soft">Opens your email app with this message ready to send.</p>
          </div>
          <p role="status" className="empty:hidden">
            {draft && (
              <>Press send in your email app to finish. Nothing opened? <a href={draft} className="text-accent underline">Try again</a> or write to {site.email}.</>
            )}
          </p>
        </form>
      </div>
    </section>
  );
}
