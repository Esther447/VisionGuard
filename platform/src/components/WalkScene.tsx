"use client";
import { useEffect, useRef } from "react";

/** What the wearer hears, and the stretch of the walk (in drawing units) where it applies. */
const cues = [
  { text: "Obstacle ahead. Keep left.", from: 190, to: 500, item: "pole" },
  { text: "Path blocked. Keep right.", from: 500, to: 850, item: "moto" },
  { text: "Step down ahead.", from: 850, to: 1130, item: "step" },
  { text: "Path is clear.", from: 1130, to: 2000, item: "" },
];

const START = 210, END = 1290, H = 440;
/** The walker's line: left around the pole, right around the motorbike, then over the kerb. */
const wave = (x: number, at: number, width: number) => Math.exp(-(((x - at) / width) ** 2));
const lineY = (x: number) => 225 - 95 * wave(x, 480, 105) + 92 * wave(x, 810, 125);
const route = Array.from({ length: 121 }, (_, i) => 60 + i * 11).map((x, i) => `${i ? "L" : "M"}${x} ${lineY(x).toFixed(1)}`).join("");

export default function WalkScene({ as: Heading = "h3" }: { as?: "h2" | "h3" }) {
  const root = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const walker = useRef<SVGGElement>(null);
  const trail = useRef<SVGPathElement>(null);

  useEffect(() => {
    const el = root.current, view = svg.current;
    if (!el || !view) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const draw = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const travel = box.height - window.innerHeight;
      const p = still ? 0.12 : Math.max(0, Math.min(1, -box.top / Math.max(travel, 1)));
      const x = START + (END - START) * p;
      const y = lineY(x);
      const angle = (Math.atan2(lineY(x + 6) - lineY(x - 6), 12) * 180) / Math.PI;
      walker.current?.setAttribute("transform", `translate(${x} ${y}) rotate(${angle})`);
      trail.current?.setAttribute("stroke-dashoffset", String(1 - (x - 60) / 1320));

      // On narrow screens the view follows the walker, so the drawing never shrinks.
      const width = Math.min(1400, (H * view.clientWidth) / view.clientHeight);
      const left = Math.max(0, Math.min(1400 - width, x - width * 0.32));
      view.setAttribute("viewBox", `${left} 0 ${width} ${H}`);

      const active = cues.findIndex((c) => x >= c.from && x < c.to);
      el.querySelectorAll<HTMLElement>("[data-cue]").forEach((n, i) => { n.dataset.on = String(i === active); });
      el.querySelectorAll<SVGElement>("[data-item]").forEach((n) => { n.dataset.on = String(n.dataset.item === cues[active]?.item); });
    };
    const queue = () => { frame ||= requestAnimationFrame(draw); };
    draw();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  return (
    <div ref={root} className="walk">
      <div className="walk-stage">
        <div className="wrap grid gap-6 md:grid-cols-[1fr_1.5fr] md:items-end">
          <Heading className="title">What the wearer hears</Heading>
          <ol className="grid gap-x-8 gap-y-1 sm:grid-cols-2">
            {cues.map(({ text }) => <li key={text} data-cue data-on={text === cues[0].text} className="walk-cue">{text}</li>)}
          </ol>
        </div>

        <svg ref={svg} viewBox={`0 0 1400 ${H}`} role="img" className="walk-map"
          aria-label="Plan view of a pavement. A person wearing E-Mboni walks around a pole and a parked motorbike, then over a step.">
          <defs>
            <linearGradient id="beam" x1="0" x2="1"><stop offset="0" stopColor="#3b82ff" stopOpacity=".75" /><stop offset="1" stopColor="#3b82ff" stopOpacity="0" /></linearGradient>
          </defs>
          {/* wall and planting, pavement, kerb, road. Drawn wider than the view so it always reaches the screen edges. */}
          <rect x="-1200" width="3800" height={H} fill="#0d1017" />
          <rect x="-1200" y="52" width="2340" height="306" fill="#1a1f29" />
          {Array.from({ length: 28 }, (_, i) => <path key={i} d={`M${(i - 14) * 82} 52V358`} stroke="#252b37" strokeWidth="2" />)}
          <path d="M-1200 205H1140" stroke="#252b37" strokeWidth="2" />
          <rect x="-1200" y="358" width="2340" height="10" fill="#48505f" />
          {[-420, -190, 60, 214, 640, 1010].map((x) => <g key={x} fill="#1f3a32"><circle cx={x} cy="26" r="25" /><circle cx={x + 34} cy="20" r="19" fill="#284a3f" /></g>)}
          <path d="M-1200 410H1120" stroke="#2b313d" strokeWidth="5" strokeDasharray="44 34" />
          {/* crossing after the step */}
          {Array.from({ length: 5 }, (_, i) => <rect key={i} x="1186" y={78 + i * 56} width="190" height="26" fill="#2b313d" />)}

          <path d={route} fill="none" stroke="#3a4353" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" />
          <path ref={trail} d={route} pathLength={1} fill="none" stroke="#3b82ff" strokeWidth="3" strokeDasharray="1" strokeDashoffset="0.9" />

          <g data-item="pole" className="walk-item">
            <circle cx="480" cy="238" r="36" className="walk-ring" />
            <circle cx="480" cy="238" r="17" fill="#8d96a6" /><circle cx="480" cy="238" r="8" fill="#5a6373" />
          </g>
          <g data-item="moto" className="walk-item">
            <ellipse cx="810" cy="178" rx="92" ry="54" className="walk-ring" />
            <g fill="#8d96a6">
              <rect x="742" y="171" width="38" height="14" rx="7" /><rect x="842" y="171" width="38" height="14" rx="7" />
              <path d="M770 170Q800 158 832 166L856 173V183L832 190Q800 198 770 186Z" />
              <rect x="838" y="148" width="7" height="60" rx="3.5" />
            </g>
            <path d="M776 172Q796 166 812 170V186Q796 190 776 184Z" fill="#5a6373" />
          </g>
          <g data-item="step" className="walk-item">
            <rect x="1126" y="62" width="34" height="286" rx="8" className="walk-ring" />
            <rect x="1138" y="52" width="10" height="306" fill="#8d96a6" />
          </g>

          <g ref={walker} transform={`translate(${START} ${lineY(START)})`}>
            <path d="M14 0L205 -78A220 220 0 0 1 205 78Z" fill="url(#beam)" />
            <ellipse rx="15" ry="31" fill="#e9edf3" />
            <circle cx="2" r="13" fill="#2a2320" />
            <circle cx="15" r="5" fill="#3b82ff" />
          </g>
        </svg>
        <p className="wrap text-sm text-[#98a1b0]">An illustration of how guidance works. The exact wording may differ.</p>
      </div>
    </div>
  );
}
