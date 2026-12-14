"use client";

import { useCallback, useRef } from "react";

/** Returns a ref and a trigger that replays the CSS `.shake` error animation on that element. */
export function useShake<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const shake = useCallback(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.classList.remove("shake");
    void el.offsetWidth; // restart animation
    el.classList.add("shake");
    const done = () => { el.classList.remove("shake"); el.removeEventListener("animationend", done); };
    el.addEventListener("animationend", done);
    navigator.vibrate?.(30);
  }, []);
  return [ref, shake] as const;
}
