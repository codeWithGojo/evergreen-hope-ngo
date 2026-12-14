"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, type ReactNode, type MouseEvent } from "react";

const styles = {
  sun: "bg-sun text-onsun hover:bg-[#ffd43b] shadow-[0_10px_30px_-12px_rgba(245,197,24,.7)]",
  light: "border border-white/35 text-white hover:bg-card hover:text-heading",
  forest: "bg-forest text-white hover:bg-deep shadow-[0_12px_30px_-14px_rgba(6,78,59,.8)]",
  outline: "border border-heading/30 text-heading hover:bg-forest hover:text-white",
  white: "bg-card text-heading hover:bg-ivory",
} as const;

type Props = {
  children: ReactNode;
  variant?: keyof typeof styles;
  href?: string;
  onClick?: (e: MouseEvent) => void;
  type?: "button" | "submit";
  className?: string;
  disabled?: boolean;
  ariaLabel?: string;
};

/** Pill button with a subtle magnetic pull on fine pointers and press feedback everywhere. */
export function MagneticButton({ children, variant = "sun", href, onClick, type = "button", className = "", disabled, ariaLabel }: Props) {
  const ref = useRef<HTMLElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.4 });

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.22);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.3);
  };
  const leave = () => { x.set(0); y.set(0); };

  const cls = `group relative inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 text-[15px] font-bold tracking-[-0.005em] transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-60 ${styles[variant]} ${className}`;
  const common = {
    ref: ref as never,
    style: { x, y },
    onPointerMove: move,
    onPointerLeave: leave,
    whileTap: { scale: 0.96 },
    className: cls,
    "aria-label": ariaLabel,
  };
  if (href)
    return <motion.a href={href} onClick={onClick} {...common}>{children}</motion.a>;
  return <motion.button type={type} onClick={onClick} disabled={disabled} {...common}>{children}</motion.button>;
}
