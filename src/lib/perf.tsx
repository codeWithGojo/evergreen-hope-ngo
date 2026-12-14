"use client";

import { MotionConfig, useReducedMotion } from "framer-motion";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

/**
 * Frame-rate guard.
 * Samples requestAnimationFrame while the page is visible. If the average frame
 * rate over a 1.5 s window falls under 30 fps (two windows in a row), the site
 * switches to "lite" motion so animations never drop below 24 fps:
 * parallax, tilt, shimmer and long transitions are turned off and Framer Motion
 * keeps only opacity changes. Very low-end devices start in lite mode.
 */
const LiteCtx = createContext(false);

export function PerfProvider({ children }: { children: ReactNode }) {
  const [lite, setLite] = useState(false);

  useEffect(() => {
    const nav = navigator as Navigator & { deviceMemory?: number };
    if ((nav.deviceMemory ?? 8) <= 2 && (nav.hardwareConcurrency ?? 8) <= 4) { setLite(true); return; }

    let frames = 0, start = 0, raf = 0, slow = 0, stopped = false;
    const begin = performance.now() + 2500; // ignore load-time jank
    const tick = (t: number) => {
      if (stopped) return;
      if (t < begin || document.hidden) { start = t; frames = 0; raf = requestAnimationFrame(tick); return; }
      if (!start) start = t;
      frames++;
      const span = t - start;
      if (span >= 1500) {
        const fps = (frames * 1000) / span;
        slow = fps < 30 ? slow + 1 : 0;
        if (slow >= 2) { setLite(true); stopped = true; return; }
        start = t; frames = 0;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { stopped = true; cancelAnimationFrame(raf); };
  }, []);

  useEffect(() => { document.documentElement.classList.toggle("lite", lite); }, [lite]);

  return (
    <LiteCtx.Provider value={lite}>
      <MotionConfig reducedMotion={lite ? "always" : "user"}>{children}</MotionConfig>
    </LiteCtx.Provider>
  );
}

/** True when the visitor prefers reduced motion OR the device can't hold 24fps+. */
export function useLowMotion() {
  const reduce = useReducedMotion();
  const lite = useContext(LiteCtx);
  return !!reduce || lite;
}
