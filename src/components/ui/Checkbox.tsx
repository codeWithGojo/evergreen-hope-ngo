"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/** Custom checkbox: box fills and the tick draws itself. Native input keeps it accessible. */
export function Checkbox({
  id, checked, onChange, children, invalid = false, describedBy,
}: { id: string; checked: boolean; onChange: (v: boolean) => void; children: ReactNode; invalid?: boolean; describedBy?: string }) {
  return (
    <label htmlFor={id} className="group flex min-h-[44px] cursor-pointer items-start gap-3 py-1.5 text-[14px] font-medium leading-snug text-ink/80">
      <span className="relative mt-0.5 grid h-6 w-6 flex-none place-items-center">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          className="peer absolute inset-0 h-full w-full cursor-pointer appearance-none rounded-[7px] border-2 border-ink/25 bg-card transition-colors duration-200 checked:border-forest checked:bg-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sun aria-[invalid=true]:border-[#c0392b] group-hover:border-heading/60"
        />
        <svg viewBox="0 0 24 24" className="pointer-events-none relative h-4 w-4" aria-hidden="true">
          <motion.path
            d="M5 12.5l4.2 4.2L19 7"
            fill="none"
            stroke="#F5C518"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={false}
            animate={{ pathLength: checked ? 1 : 0, opacity: checked ? 1 : 0 }}
            transition={{ duration: checked ? 0.32 : 0.15, ease: [0.65, 0, 0.35, 1], delay: checked ? 0.06 : 0 }}
          />
        </svg>
      </span>
      <span>{children}</span>
    </label>
  );
}
