"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";

export function CarouselControls({
  progress, index, count, prev, next, dark = false, label,
}: { progress: number; index: number; count: number; prev: () => void; next: () => void; dark?: boolean; label: string }) {
  const btn = dark
    ? "bg-white/10 text-white ring-1 ring-white/20 hover:bg-sun hover:text-onsun"
    : "bg-card text-heading ring-1 ring-ink/10 hover:bg-forest hover:text-white";
  return (
    <div className="flex items-center gap-4">
      <div className={`relative h-[3px] flex-1 overflow-hidden rounded-full ${dark ? "bg-white/15" : "bg-ink/10"}`} aria-hidden="true">
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-sun transition-[width] duration-200"
          style={{ width: `${Math.max(100 / count, progress * 100)}%` }}
        />
      </div>
      <span className={`text-[13px] font-bold tabular-nums ${dark ? "text-white/60" : "text-ink/50"}`} aria-live="polite">
        {index + 1} / {count}
      </span>
      <div className="flex gap-2">
        <button type="button" onClick={prev} disabled={index === 0} aria-label={`Previous ${label}`} className={`grid h-11 w-11 place-items-center rounded-full transition active:scale-90 disabled:opacity-35 ${btn}`}>
          <ArrowLeft className="h-4 w-4" />
        </button>
        <button type="button" onClick={next} disabled={index >= count - 1} aria-label={`Next ${label}`} className={`grid h-11 w-11 place-items-center rounded-full transition active:scale-90 disabled:opacity-35 ${btn}`}>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
