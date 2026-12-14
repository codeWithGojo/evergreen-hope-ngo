"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { ReactNode } from "react";

/** Cross-swaps one icon for another (rotate + scale + blur-free fade). */
export function IconSwap({ id, children, className = "" }: { id: string; children: ReactNode; className?: string }) {
  return (
    <span className={`relative inline-grid h-[1em] w-[1em] place-items-center ${className}`}>
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={id}
          className="col-start-1 row-start-1 grid place-items-center"
          initial={{ opacity: 0, scale: 0.4, rotate: -60 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 0.4, rotate: 60 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        >
          {children}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
