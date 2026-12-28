import { steps } from "@/lib/services";

/** How a project runs, drawn as one of the circuit traces from the logo. */
export default function Steps() {
  return (
    <ol data-reveal="draw" className="grid lg:grid-cols-4">
      {steps.map(({ title, desc }, i) => {
        const style = { "--i": i } as React.CSSProperties;
        const last = i === steps.length - 1;
        const [y, next] = i % 2 ? [44, 12] : [12, 44];
        return (
          <li key={title} className="relative pl-12 pb-10 lg:pl-0 lg:pb-0 lg:pr-8" style={style}>
            {/* wide screens: the trace steps across */}
            <div className="hidden lg:block relative h-14 -mr-8 mb-5" aria-hidden>
              {!last && (
                <svg viewBox="0 0 100 56" preserveAspectRatio="none" className="absolute inset-0 size-full text-ink">
                  <path className="trace" d={`M0 ${y}H62L76 ${next}H100`} pathLength={1} fill="none" stroke="currentColor" strokeWidth="3" />
                </svg>
              )}
              <span className="absolute left-0 size-6 -translate-y-1/2 rounded-full border-[5px] border-ink bg-band" style={{ top: y }} />
            </div>
            {/* narrow screens: the trace runs down */}
            {!last && (
              <svg viewBox="0 0 4 100" preserveAspectRatio="none" aria-hidden className="lg:hidden absolute left-2.5 top-3 w-1 h-full text-ink">
                <path className="trace" d="M2 0V100" pathLength={1} stroke="currentColor" strokeWidth="3" />
              </svg>
            )}
            <span aria-hidden className="lg:hidden absolute left-0 top-1 size-6 rounded-full border-[5px] border-ink bg-band" />
            <h3 className="item">{title}</h3>
            <p className="mt-2 text-soft leading-relaxed max-w-[26rem]">{desc}</p>
          </li>
        );
      })}
    </ol>
  );
}
