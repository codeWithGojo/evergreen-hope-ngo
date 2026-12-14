"use client";

import { useLowMotion } from "@/lib/perf";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import type { GalleryItem } from "@/data/site";
import { Photo } from "./ui/Photo";

/** Full-screen-style viewer: arrow keys, buttons and swipe to move between photos. */
export function GalleryViewer({ items, start }: { items: GalleryItem[]; start: number }) {
  const [i, setI] = useState(start);
  const [dir, setDir] = useState(0);
  const reduce = useLowMotion();
  const go = useCallback((d: number) => { setDir(d); setI((p) => (p + d + items.length) % items.length); }, [items.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [go]);

  const it = items[i];
  return (
    <div className="pt-2 sm:pt-0">
      <div className="relative overflow-hidden bg-night sm:rounded-t-[28px]">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={it.id}
            custom={dir}
            initial={reduce ? { opacity: 0 } : { x: dir >= 0 ? "100%" : "-100%", opacity: 0.4 }}
            animate={{ x: 0, opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { x: dir >= 0 ? "-100%" : "100%", opacity: 0.4 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            drag={reduce ? false : "x"}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            onDragEnd={(_, info) => { if (info.offset.x < -60) go(1); else if (info.offset.x > 60) go(-1); }}
            className="touch-pan-y"
          >
            <Photo id={it.id} alt={it.alt} className="aspect-[4/3] w-full sm:aspect-[16/10]" sizes="(max-width: 640px) 100vw, 900px" priority />
          </motion.div>
        </AnimatePresence>
        <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-night/60 text-white transition hover:bg-sun hover:text-onsun active:scale-90">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Next photo" className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-night/60 text-white transition hover:bg-sun hover:text-onsun active:scale-90">
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
      <div className="flex items-start justify-between gap-4 px-6 pb-2 pt-5 sm:px-8">
        <div aria-live="polite">
          <p className="text-[12.5px] font-bold text-heading/70">{it.category}</p>
          <h2 className="mt-1 font-serif text-[26px] leading-tight text-heading">{it.title}</h2>
          <p className="mt-1 flex items-center gap-1.5 text-[14px] text-ink/60"><MapPin className="h-4 w-4" aria-hidden="true" />{it.place}</p>
        </div>
        <span className="mt-1 flex-none rounded-full bg-sage px-3 py-1.5 text-[13px] font-bold tabular-nums text-heading">{i + 1} / {items.length}</span>
      </div>
      <div className="no-scrollbar flex gap-2 overflow-x-auto px-6 pb-3 pt-3 sm:px-8" role="group" aria-label="Choose photo">
        {items.map((g, n) => (
          <button
            key={g.id}
            type="button"
            onClick={() => { setDir(n > i ? 1 : -1); setI(n); }}
            aria-label={`Show ${g.title}`}
            aria-current={n === i}
            className={`h-14 w-20 flex-none overflow-hidden rounded-lg ring-2 transition ${n === i ? "ring-sun" : "opacity-60 ring-transparent hover:opacity-100"}`}
          >
            <Photo id={g.id} alt="" className="h-full w-full" sizes="80px" />
          </button>
        ))}
      </div>
      <p className="px-6 pb-2 text-[12px] font-medium text-ink/45 sm:px-8">Sample captions. Swipe or use ← → to browse.</p>
    </div>
  );
}
