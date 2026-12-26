"use client";
import { useState } from "react";
import { Send, Mail, Phone, MapPin, Clock } from "lucide-react";
import { SlideLeft, SlideRight } from "@/components/animations";
import { site } from "@/lib/site";

const info = [
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: Phone, label: "Phone", value: site.phone, href: site.phoneHref },
  { icon: MapPin, label: "Location", value: site.location },
  { icon: Clock, label: "Working hours", value: site.hours },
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
  "w-full bg-slate-800 border border-slate-600 hover:border-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-500/40 text-white placeholder-slate-400 text-sm px-4 py-3.5 rounded-xl outline-none transition-colors duration-200";
const labelClass = "block text-slate-200 text-sm font-medium mb-2";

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
    <section className="bg-slate-950 py-20 px-6 md:px-10 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20">
        <SlideLeft className="lg:col-span-2">
          <h2 className="text-white font-bold text-3xl md:text-4xl leading-tight">Talk to us directly</h2>
          <p className="mt-4 text-slate-400 leading-relaxed">
            Ready to start, or still working out what you need? Either is fine. Call, email, or use the form.
          </p>
          <dl className="mt-9 flex flex-col gap-6">
            {info.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex items-start gap-4">
                <Icon size={20} aria-hidden className="text-blue-400 mt-1 flex-shrink-0" />
                <div>
                  <dt className="text-slate-400 text-sm">{label}</dt>
                  <dd className="text-white font-medium mt-0.5">
                    {href ? <a href={href} className="hover:text-blue-300 transition-colors">{value}</a> : value}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </SlideLeft>

        <SlideRight className="lg:col-span-3">
          <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-10 flex flex-col gap-5">
            <h3 className="text-white font-bold text-xl">Write us a message</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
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
              <button type="submit" className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3.5 rounded-full text-sm transition-colors duration-200">
                Continue in email <Send size={14} aria-hidden />
              </button>
              <p className="text-slate-400 text-sm">Opens your email app with this message ready to send.</p>
            </div>
            <p role="status" className="text-slate-300 text-sm empty:hidden">
              {draft && (
                <>
                  Press send in your email app to finish. Nothing opened? <a href={draft} className="text-blue-300 underline">Try again</a> or write to {site.email}.
                </>
              )}
            </p>
          </form>
        </SlideRight>
      </div>
    </section>
  );
}
