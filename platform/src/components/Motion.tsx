"use client";
import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

/** Reveals [data-reveal] elements as they scroll into view. Mounted once in the layout. */
export default function Motion() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          (target as HTMLElement).dataset.state = "in";
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );

    for (const el of document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-state])")) {
      if (el.getBoundingClientRect().top < window.innerHeight) continue;
      el.dataset.state = "wait";
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
