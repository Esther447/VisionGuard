import { Plus } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { faqSchema } from "@/lib/seo";

export default function Faq({ items, title = "Common questions" }: { items: { q: string; a: string }[]; title?: string }) {
  return (
    <section className="wrap section grid gap-10 lg:grid-cols-[1fr_1.7fr]">
      <h2 className="title" data-reveal="wipe">{title}</h2>
      <div className="border-b border-rule">
        {items.map(({ q, a }) => (
          <details key={q} name="faq" className="border-t border-rule">
            <summary className="item flex items-center justify-between gap-6 py-5 hover:text-accent transition-colors">{q}<Plus size={22} aria-hidden className="shrink-0" /></summary>
            <p className="pb-6 text-soft text-lg leading-relaxed max-w-[42rem]">{a}</p>
          </details>
        ))}
      </div>
      <JsonLd data={faqSchema(items)} />
    </section>
  );
}
