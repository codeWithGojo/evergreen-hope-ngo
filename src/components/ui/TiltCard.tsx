"use client";

import { useRef, type ReactNode } from "react";

/**
 * 3D tilt card. Rotation, glare and inner-image parallax are driven by CSS variables
 * (see .tilt in globals.css) and only respond to mouse pointers; touch gets press feedback.
 * Mark an inner image wrapper with className="tilt-img" for the parallax effect.
 */
export function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      el.style.setProperty("--rx", (px * 2 - 1).toFixed(3));
      el.style.setProperty("--ry", (py * 2 - 1).toFixed(3));
      el.style.setProperty("--gx", `${px * 100}%`);
      el.style.setProperty("--gy", `${py * 100}%`);
      el.classList.add("is-active");
    });
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(frame.current);
    el.style.setProperty("--rx", "0");
    el.style.setProperty("--ry", "0");
    el.classList.remove("is-active");
  };

  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className={`tilt relative ${className}`}>
      {children}
    </div>
  );
}
