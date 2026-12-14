"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { forwardRef, useState, type InputHTMLAttributes } from "react";
import { useLowMotion } from "@/lib/perf";

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "onChange"> & {
  value: string;
  onValueChange: (v: string) => void;
  inputClassName?: string;
};

/**
 * Text input with a clear button. Clearing "dissolves" the text: each character
 * drifts up, blurs and fades in a quick stagger before the field empties.
 */
export const ClearableInput = forwardRef<HTMLInputElement, Props>(function ClearableInput(
  { value, onValueChange, inputClassName = "", className = "", ...rest }, ref
) {
  const low = useLowMotion();
  const [ghost, setGhost] = useState<string | null>(null);

  const clear = () => {
    if (!value) return;
    if (low) { onValueChange(""); return; }
    setGhost(value.length > 48 ? value.slice(0, 48) : value);
    onValueChange("");
    window.setTimeout(() => setGhost(null), 650);
    (ref && typeof ref !== "function" ? ref.current : null)?.focus();
  };

  return (
    <div className={`relative ${className}`}>
      <input
        ref={ref}
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        className={`field pr-12 ${inputClassName}`}
        {...rest}
      />
      {/* dissolving ghost text, laid over the input at the same position */}
      <AnimatePresence>
        {ghost && (
          <motion.span
            key="ghost"
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 right-12 flex items-center overflow-hidden whitespace-pre pl-4 text-[16px] text-ink"
            exit={{ opacity: 0 }}
          >
            {ghost.split("").map((ch, i) => (
              <motion.span
                key={i}
                className="inline-block"
                initial={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                animate={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                transition={{ duration: 0.38, delay: i * 0.012, ease: [0.22, 1, 0.36, 1] }}
              >
                {ch}
              </motion.span>
            ))}
          </motion.span>
        )}
      </AnimatePresence>
      <span className="pointer-events-none absolute inset-y-0 right-1.5 flex items-center">
      <AnimatePresence>
        {value && (
          <motion.button
            type="button"
            onClick={clear}
            aria-label="Clear field"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            whileTap={{ scale: 0.85 }}
            className="pointer-events-auto grid h-10 w-10 place-items-center rounded-full text-ink/50 transition-colors hover:bg-sage hover:text-heading"
          >
            <X className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>
      </span>
    </div>
  );
});
