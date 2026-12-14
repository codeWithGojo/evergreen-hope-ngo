"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** Native scroll-snap carousel helper: progress, active index, prev/next, arrow keys. */
export function useCarousel(count: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [index, setIndex] = useState(0);
  const [scrollable, setScrollable] = useState(true);

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setScrollable(max > 4);
    setProgress(max > 0 ? el.scrollLeft / max : 0);
    const kids = Array.from(el.children) as HTMLElement[];
    let best = 0, dist = Infinity;
    kids.forEach((k, i) => {
      const d = Math.abs(k.offsetLeft - el.offsetLeft - el.scrollLeft);
      if (d < dist) { dist = d; best = i; }
    });
    // At the very end, mark the last item active
    setIndex(max > 0 && el.scrollLeft >= max - 4 ? count - 1 : best);
  }, [count]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => { el.removeEventListener("scroll", update); ro.disconnect(); };
  }, [update]);

  const goTo = useCallback((i: number) => {
    const el = ref.current;
    if (!el) return;
    const kids = Array.from(el.children) as HTMLElement[];
    const n = Math.max(0, Math.min(kids.length - 1, i));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: kids[n].offsetLeft - el.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft || "0"), behavior: reduce ? "auto" : "smooth" });
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); goTo(index + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); goTo(index - 1); }
  };

  return { ref, progress, index, scrollable, goTo, next: () => goTo(index + 1), prev: () => goTo(index - 1), onKeyDown };
}
