import Breadcrumbs from "@/components/Breadcrumbs";

/** The opening of every inner page: where you are, what it is, one sentence on why. */
export default function PageHead({ trail, title, lede, aside, children }: { trail: { label: string; href: string }[]; title: string; lede?: string; aside?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <header className="wrap pt-8 md:pt-10 pb-10 md:pb-14">
      <Breadcrumbs trail={trail} />
      <div className={aside ? "grid items-center gap-8 md:grid-cols-[1.6fr_1fr] lg:gap-16" : ""}>
        <div>
          <h1 className="display rise mt-5 max-w-[42rem]">{title}</h1>
          {lede && <p className="lede rise mt-4 max-w-[38rem]" style={{ "--i": 1 } as React.CSSProperties}>{lede}</p>}
          {children}
        </div>
        {aside}
      </div>
    </header>
  );
}
