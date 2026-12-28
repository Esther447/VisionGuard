import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/seo";

/** The last item is the current page. */
export default function Breadcrumbs({ trail, className = "text-soft" }: { trail: { label: string; href: string }[]; className?: string }) {
  const full = [{ label: "Home", href: "/" }, ...trail];
  return (
    <nav aria-label="Breadcrumb" className={`text-sm ${className}`}>
      <ol className="flex flex-wrap items-center gap-x-2">
        {full.map(({ label, href }, i) => (
          <li key={href} className="flex items-center gap-2 py-2.5">
            {i < full.length - 1
              ? <><Link href={href} className="-my-2.5 -mx-1 px-1 py-2.5 underline-offset-4 hover:underline">{label}</Link><span aria-hidden>/</span></>
              : <span aria-current="page">{label}</span>}
          </li>
        ))}
      </ol>
      <JsonLd data={breadcrumbSchema(full)} />
    </nav>
  );
}
