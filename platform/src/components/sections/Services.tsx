import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/services";

/** Every service as one row, linking to its own page. */
export default function ServiceRows({ exclude, as: Heading = "h3" }: { exclude?: string; as?: "h2" | "h3" }) {
  return (
    <ul className="border-b border-rule">
      {services.filter((s) => s.slug !== exclude).map((s) => (
        <li key={s.slug} className="row" data-reveal>
          <Link href={`/services/${s.slug}`} className="grid gap-x-10 gap-y-2 py-5 md:py-6 md:grid-cols-[1.1fr_1fr_auto] items-baseline">
            <Heading className="title !text-[clamp(1.12rem,1.6vw,1.4rem)] nudge">{s.name}</Heading>
            <p className="text-soft leading-relaxed">{s.short}</p>
            <ArrowRight size={20} aria-hidden className="hidden md:block self-center text-accent" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
