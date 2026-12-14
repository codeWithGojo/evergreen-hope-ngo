"use client";

import { motion } from "framer-motion";

/** Animated success badge: ring draws, then the check draws, then a soft pulse. */
export function SuccessCheck({ size = 64, className = "" }: { size?: number; className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 52 52"
      width={size}
      height={size}
      className={className}
      initial={{ scale: 0.6, opacity: 0 }}
      animate={{ scale: [0.6, 1.08, 1], opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
    >
      <circle cx="26" cy="26" r="26" className="fill-sage" />
      <motion.circle
        cx="26" cy="26" r="23" fill="none" stroke="#F5C518" strokeWidth="2.5" strokeLinecap="round"
        initial={{ pathLength: 0, rotate: -90 }} animate={{ pathLength: 1 }} style={{ originX: "50%", originY: "50%" }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
      />
      <motion.path
        d="M15 27.5l7.2 7L37.5 18.5" fill="none" className="stroke-heading" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
        transition={{ duration: 0.45, ease: [0.65, 0, 0.35, 1], delay: 0.55 }}
      />
    </motion.svg>
  );
}
