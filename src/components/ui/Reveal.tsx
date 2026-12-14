"use client";

import { useLowMotion } from "@/lib/perf";
import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

/** Fade-up reveal triggered once when the element enters the viewport. */
export function Reveal({
  children, delay = 0, y = 26, x = 0, className, amount = 0.25,
}: { children?: ReactNode; delay?: number; y?: number; x?: number; className?: string; amount?: number }) {
  const reduce = useLowMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.85, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

export const staggerParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};
export const staggerChild: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease } },
};

/** Stagger container: children should be <motion.* variants={staggerChild}>. */
export function Stagger({ children, className, amount = 0.2 }: { children: ReactNode; className?: string; amount?: number }) {
  const reduce = useLowMotion();
  return (
    <motion.div
      className={className}
      variants={staggerParent}
      initial={reduce ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount }}
    >
      {children}
    </motion.div>
  );
}

/** Image clip reveal — wipes the frame open from the bottom.
 *  The outer wrapper (never clipped) is observed so the reveal reliably triggers. */
export function ClipReveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useLowMotion();
  return (
    <motion.div className={className} initial={reduce ? "show" : "hidden"} whileInView="show" viewport={{ once: true, amount: 0.25 }}>
      <motion.div
        variants={{
          hidden: { clipPath: "inset(100% 0% 0% 0%)" },
          show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.1, ease, delay } },
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
