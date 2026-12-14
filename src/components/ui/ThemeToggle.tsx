"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

type Theme = "light" | "dark";
const KEY = "eh-theme";

function apply(t: Theme) {
  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) {
    root.classList.add("theme-anim");
    window.setTimeout(() => root.classList.remove("theme-anim"), 500);
  }
  root.classList.toggle("dark", t === "dark");
}

/** Light/dark switch. Remembers the visitor's choice; defaults to their OS setting. */
export function ThemeToggle({ className = "", withLabel = false }: { className?: string; withLabel?: boolean }) {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
    // Follow OS changes until the visitor makes an explicit choice
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e: MediaQueryListEvent) => {
      let saved: string | null = null;
      try { saved = localStorage.getItem(KEY); } catch {}
      if (saved) return;
      const t: Theme = e.matches ? "dark" : "light";
      apply(t); setTheme(t);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    apply(next);
    setTheme(next);
    try { localStorage.setItem(KEY, next); } catch {}
  };

  const isDark = theme === "dark";
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      aria-pressed={isDark}
      className={`relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-full bg-white/10 text-white ring-1 ring-white/15 transition hover:bg-white/15 active:scale-95 ${withLabel ? "px-5" : "w-12"} ${className}`}
    >
      <span className="relative grid h-5 w-5 place-items-center">
        <AnimatePresence initial={false} mode="wait">
          {theme && (
            <motion.span
              key={theme}
              initial={{ y: 14, rotate: -90, opacity: 0 }}
              animate={{ y: 0, rotate: 0, opacity: 1 }}
              exit={{ y: -14, rotate: 90, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 grid place-items-center"
            >
              {isDark ? <Moon className="h-[18px] w-[18px] text-sun" /> : <Sun className="h-[18px] w-[18px] text-sun" />}
            </motion.span>
          )}
        </AnimatePresence>
      </span>
      {withLabel && <span className="text-[14px] font-bold">{isDark ? "Dark mode" : "Light mode"}</span>}
    </button>
  );
}
