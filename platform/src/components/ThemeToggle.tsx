"use client";
import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { themeColors } from "@/lib/theme";

type Theme = keyof typeof themeColors;

function apply(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", themeColors[theme]));
}

const saved = () => {
  try { return localStorage.getItem("theme"); } catch { return null; }
};

export default function ThemeToggle({ className = "" }: { className?: string }) {
  // Follow the device setting until the visitor picks a theme.
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const follow = () => { if (!saved()) apply(media.matches ? "dark" : "light"); };
    media.addEventListener("change", follow);
    return () => media.removeEventListener("change", follow);
  }, []);

  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const next: Theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", next); } catch { /* private mode: applies to this page only */ }

    if (!document.startViewTransition) return apply(next);
    const box = e.currentTarget.getBoundingClientRect();
    const x = box.left + box.width / 2, y = box.top + box.height / 2;
    root.style.setProperty("--x", `${x}px`);
    root.style.setProperty("--y", `${y}px`);
    root.style.setProperty("--r", `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px`);
    root.classList.add("theme-switching");
    document.startViewTransition(() => apply(next)).finished.finally(() => root.classList.remove("theme-switching"));
  };

  return (
    <button type="button" onClick={toggle} aria-label="Switch between light and dark mode" title="Light or dark mode"
      className={`grid size-11 place-items-center rounded-lg text-ink hover:bg-band transition-colors cursor-pointer ${className}`}>
      <Moon size={20} aria-hidden className="dark:hidden" />
      <Sun size={20} aria-hidden className="hidden dark:block" />
    </button>
  );
}
