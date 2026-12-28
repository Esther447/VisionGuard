"use client";
import { useEffect, useRef } from "react";
import { Circuit, Iris, Lens, Lids, Pupil, traces } from "@/components/Logo";

/** The logo, alive: it opens on load, blinks now and then, and looks toward the cursor. */
export default function HeroEye({ className = "" }: { className?: string }) {
  const svg = useRef<SVGSVGElement>(null);
  const iris = useRef<SVGGElement>(null);
  const pupil = useRef<SVGGElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const target = { x: 0, y: 0 };
    const now = { x: 0, y: 0 };
    let frame = 0;

    const step = () => {
      now.x += (target.x - now.x) * 0.09;
      now.y += (target.y - now.y) * 0.09;
      iris.current?.setAttribute("transform", `translate(${now.x * 42} ${now.y * 30})`);
      pupil.current?.setAttribute("transform", `translate(${now.x * 34} ${now.y * 30})`);
      frame = Math.abs(target.x - now.x) + Math.abs(target.y - now.y) > 0.002 ? requestAnimationFrame(step) : 0;
    };
    const look = (e: PointerEvent) => {
      const box = svg.current?.getBoundingClientRect();
      if (!box || box.bottom < 0) return;
      const clamp = (n: number) => Math.max(-1, Math.min(1, n));
      target.x = clamp((e.clientX - (box.left + box.width * 0.54)) / (window.innerWidth * 0.45));
      target.y = clamp((e.clientY - (box.top + box.height / 2)) / (window.innerHeight * 0.5));
      frame ||= requestAnimationFrame(step);
    };
    window.addEventListener("pointermove", look, { passive: true });
    window.addEventListener("pointerdown", look, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", look);
      window.removeEventListener("pointerdown", look);
    };
  }, []);

  return (
    <svg ref={svg} viewBox="20 20 1770 985" className={`hero-eye eye-metal ${className}`} aria-hidden>
      <defs>
        <linearGradient id="eye-metal" gradientUnits="userSpaceOnUse" x1="600" y1="20" x2="1150" y2="1000">
          <stop offset="0" stopColor="var(--metal-1)" />
          <stop offset="1" stopColor="var(--metal-2)" />
        </linearGradient>
      </defs>
      <g className="eye-circuit">
        <Circuit />
        {traces.map((d) => <path key={d} d={d} pathLength={100} className="pulse" />)}
      </g>
      <g className="eye-blink">
        <Lids />
        <g className="eye-iris">
          <g ref={iris}>
            <Lens />
            <Iris />
            <g ref={pupil}><Pupil /></g>
          </g>
        </g>
      </g>
    </svg>
  );
}
