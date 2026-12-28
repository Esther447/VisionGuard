import Breadcrumbs from "@/components/Breadcrumbs";

/** The opening of every inner page: where you are, what it is, one sentence on why. */
export default function PageHead({ trail, title, lede, children }: { trail: { label: string; href: string }[]; title: string; lede?: string; children?: React.ReactNode }) {
  return (
    <header className="wrap pt-10 md:pt-14 pb-14 md:pb-20">
      <Breadcrumbs trail={trail} />
      <h1 className="display rise mt-8 max-w-[58rem]">{title}</h1>
      {lede && <p className="lede rise mt-6 max-w-[42rem]" style={{ "--i": 1 } as React.CSSProperties}>{lede}</p>}
      {children}
    </header>
  );
}
