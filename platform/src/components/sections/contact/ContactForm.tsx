"use client";
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { enquiryBody, enquirySubject, limits, topics, type Enquiry } from "@/lib/contact";
import { site } from "@/lib/site";

const info: { label: string; items: { label: string; href?: string }[] }[] = [
  { label: "Phone", items: site.phones },
  { label: "Email", items: [{ label: site.email, href: `mailto:${site.email}` }] },
  { label: "Location", items: [{ label: site.location }] },
  { label: "Working hours", items: [{ label: site.hours }] },
];

const inputClass =
  "w-full bg-page border border-[#7d8798] hover:border-ink focus:border-accent focus:ring-2 focus:ring-accent/40 text-ink text-base px-4 py-3 rounded-lg outline-none transition-colors duration-200";
const labelClass = "block font-semibold mb-2";

const problems: Record<string, string> = {
  too_many: "You have sent several messages in the last hour, so this one was not sent.",
  invalid: "Something in the form looks wrong, so your message was not sent. Please check your email address.",
};

type State = { step: "idle" | "sending" | "sent" } | { step: "failed"; problem: string; mailto: string };

export default function ContactForm() {
  const [state, setState] = useState<State>({ step: "idle" });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state.step === "sending") return;
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Enquiry;
    setState({ step: "sending" });

    let error = "offline";
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(45_000),
      });
      const result = await response.json();
      if (response.ok && result.ok) return setState({ step: "sent" });
      error = result.error;
    } catch { /* no connection, or no readable answer: handled below */ }

    setState({
      step: "failed",
      problem: problems[error] ?? "We could not confirm that your message was sent.",
      mailto: `mailto:${site.email}?subject=${encodeURIComponent(enquirySubject(data))}&body=${encodeURIComponent(enquiryBody(data))}`,
    });
  };

  return (
    <section className="bg-band">
      <div className="wrap section grid gap-14 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <dl className="grid content-start">
          {info.map(({ label, items }) => (
            <div key={label} className="border-t border-rule py-5">
              <dt className="text-soft">{label}</dt>
              {items.map(({ label: text, href }) => (
                <dd key={text} className="item mt-1 break-words">{href ? <a href={href} className="hover:text-accent transition-colors">{text}</a> : text}</dd>
              ))}
            </div>
          ))}
        </dl>

        {state.step === "sent" ? (
          <div role="status" className="rise self-center">
            <Check size={44} aria-hidden className="text-accent" />
            <h2 className="title mt-4">Your message is on its way</h2>
            <p className="lede mt-4 max-w-[32rem]">Thank you. We will reply to the email address you gave us.</p>
            <button type="button" onClick={() => setState({ step: "idle" })} className="btn btn-line mt-8">Write another message</button>
          </div>
        ) : (
        <form onSubmit={handleSubmit} className="grid gap-6">
          <h2 className="title">Write us a message</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className={labelClass}>Your name</label>
              <input id="name" name="name" autoComplete="name" required maxLength={limits.name} className={inputClass} />
            </div>
            <div>
              <label htmlFor="email" className={labelClass}>Your email</label>
              <input id="email" name="email" type="email" autoComplete="email" required maxLength={limits.email} className={inputClass} />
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
            <textarea id="message" name="message" rows={6} required maxLength={limits.message} className={inputClass + " resize-y"} />
          </div>
          {/* Trap for spam bots: people never see or reach this field. */}
          <div className="hidden" aria-hidden>
            <label htmlFor="website">Leave this empty</label>
            <input id="website" name="website" tabIndex={-1} autoComplete="off" />
          </div>
          <div>
            <button type="submit" aria-disabled={state.step === "sending"} className="btn btn-solid aria-disabled:opacity-70 aria-disabled:cursor-progress">
              {state.step === "sending" ? "Sending…" : <>Send message <ArrowRight size={18} aria-hidden /></>}
            </button>
          </div>
          <div role="alert" className="empty:hidden">
            {state.step === "failed" && (
              <p className="border-l-4 border-[#d43c3c] pl-4 leading-relaxed">
                {state.problem} Your text is still here, so you can try again. You can also <a href={state.mailto} className="text-accent underline">send it from your email app</a> or call <a href={site.phones[0].href} className="text-accent underline">{site.phones[0].label}</a>.
              </p>
            )}
          </div>
        </form>
        )}
      </div>
    </section>
  );
}
