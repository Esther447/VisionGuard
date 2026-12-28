"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";

type Stop = { slug: string; name: string; street: string };

/** Drawing units: six buildings, 200 apart, first one centred on 100. */
const TOP = 70, HEIGHT = 370, WIDTH = 1200, RADIUS = 152, REST_Y = 240;
const centre = (i: number) => 100 + i * 200;
const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));

/**
 * The street with a lens over it. On wide screens the lens follows the mouse or the service being pointed at.
 * On small screens the services are a strip you swipe, and the lens travels along with it.
 */
export default function StreetLens({ stops, quiet, lit }: { stops: Stop[]; quiet: React.ReactNode; lit: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const strip = useRef<HTMLUListElement>(null);
  const hole = useRef<SVGCircleElement>(null);
  const ring = useRef<SVGGElement>(null);
  const goTo = useRef<(i: number) => void>(() => {});

  useEffect(() => {
    const el = root.current, view = svg.current, list = strip.current;
    if (!el || !view || !list) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wide = window.matchMedia("(min-width: 1024px)");
    const now = { x: centre(0), y: REST_Y }, target = { ...now };
    let frame = 0, tour = 0, active = -1;

    const paint = () => {
      hole.current?.setAttribute("cx", String(now.x));
      hole.current?.setAttribute("cy", String(now.y));
      ring.current?.setAttribute("transform", `translate(${now.x} ${now.y})`);
      if (wide.matches) view.setAttribute("viewBox", `0 ${TOP} ${WIDTH} ${HEIGHT}`);
      else {
        const width = (HEIGHT * view.clientWidth) / view.clientHeight;
        view.setAttribute("viewBox", `${width > WIDTH ? (WIDTH - width) / 2 : clamp(now.x - width / 2, -90, WIDTH + 90 - width)} ${TOP} ${width} ${HEIGHT}`);
      }
      const nearest = clamp(Math.round((now.x - 100) / 200), 0, stops.length - 1);
      if (nearest !== active) {
        active = nearest;
        [...list.children].forEach((li, i) => { (li as HTMLElement).dataset.on = String(i === active); });
      }
    };
    const step = () => {
      const ease = still ? 1 : 0.13;
      now.x += (target.x - now.x) * ease;
      now.y += (target.y - now.y) * ease;
      paint();
      frame = Math.abs(target.x - now.x) + Math.abs(target.y - now.y) > 0.3 ? requestAnimationFrame(step) : 0;
    };
    const aim = (x: number, y = REST_Y) => {
      cancelAnimationFrame(tour);
      target.x = x;
      target.y = y;
      frame ||= requestAnimationFrame(step);
    };
    goTo.current = (i) => { if (wide.matches) aim(centre(i)); };

    const follow = (e: PointerEvent) => {
      if (!wide.matches) return;
      const box = view.getBoundingClientRect(), scale = WIDTH / box.width;
      aim(clamp((e.clientX - box.left) * scale, -60, WIDTH + 60), clamp(TOP + (e.clientY - box.top) * scale, 205, 290));
    };
    const swipe = () => {
      const room = list.scrollWidth - list.clientWidth;
      if (!wide.matches && room > 0) aim(centre((list.scrollLeft / room) * (stops.length - 1)));
    };
    const resize = () => { if (wide.matches) paint(); else { swipe(); paint(); } };

    // One walk down the street when the page opens. It ends by itself, and any interaction takes over.
    if (wide.matches && !still && window.scrollY < 200) {
      const length = 4600;
      let start = 0;
      const walk = (t: number) => {
        start ||= t + 700;
        const p = clamp((t - start) / length, 0, 1);
        now.x = target.x = centre(0) + (centre(stops.length - 1) - centre(0)) * (p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2);
        paint();
        if (p < 1) tour = requestAnimationFrame(walk);
      };
      tour = requestAnimationFrame(walk);
    }
    paint();

    view.addEventListener("pointermove", follow, { passive: true });
    list.addEventListener("scroll", swipe, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(tour);
      view.removeEventListener("pointermove", follow);
      list.removeEventListener("scroll", swipe);
      window.removeEventListener("resize", resize);
    };
  }, [stops.length]);

  return (
    <div ref={root} className="street">
      <div className="wrap">
        <svg ref={svg} viewBox={`0 ${TOP} ${WIDTH} ${HEIGHT}`} preserveAspectRatio="xMinYMid slice" role="img" className="block h-[17rem] w-full overflow-visible sm:h-[20rem] lg:h-auto lg:aspect-[1200/370]"
          aria-label="A drawing of a street in Kigali: a shop, a clinic, a café, a farm, a new business and a school. A round lens shows each one with the technology we would build for it.">
          <clipPath id="street-lens"><circle ref={hole} cx={centre(0)} cy={REST_Y} r={RADIUS} /></clipPath>
          {quiet}
          <g clipPath="url(#street-lens)">{lit}</g>
          {/* the iris from the logo */}
          <g ref={ring} transform={`translate(${centre(0)} ${REST_Y})`} fill="none" className="pointer-events-none">
            <circle r={RADIUS + 5} stroke="var(--ink)" strokeWidth="11" />
            <circle r={RADIUS - 8} stroke="#fff" strokeWidth="3" strokeLinecap="round" pathLength="100" strokeDasharray="17 5 20 58" transform="rotate(150)" />
          </g>
        </svg>
      </div>
      <div className="street-services">
        <ul ref={strip} className="street-strip wrap">
          {stops.map(({ slug, name, street }, i) => (
            <li key={slug} data-on={i === 0} className="street-stop" onPointerEnter={() => goTo.current(i)} onFocus={() => goTo.current(i)}>
              <Link href={`/services/${slug}`} className="block h-full pt-4 pb-5 lg:pr-5">
                <h2 className="item">{name}</h2>
                <p className="mt-1.5 text-[0.94rem] leading-normal text-soft">{street}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
