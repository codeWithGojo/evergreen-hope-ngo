"use client";

import { useLowMotion } from "@/lib/perf";
import { animate, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

export function CountUp({ value, suffix = "", duration = 2 }: { value: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useLowMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;
    if (reduce) { el.textContent = value.toLocaleString() + suffix; return; }
    const c = animate(0, value, {
      duration, ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => { el.textContent = Math.round(v).toLocaleString() + suffix; },
    });
    return () => c.stop();
  }, [inView, value, suffix, duration, reduce]);
  return <span ref={ref} className="tabular-nums">0{suffix}</span>;
}
