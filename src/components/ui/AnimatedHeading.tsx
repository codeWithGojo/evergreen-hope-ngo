"use client";

import { useLowMotion } from "@/lib/perf";
import { motion, type Variants } from "framer-motion";
import { createElement, Fragment } from "react";

const word: Variants = {
  hidden: { y: "110%" },
  show: (d: number) => ({ y: "0%", transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: d } }),
};

/**
 * Editorial headline with a masked word-by-word reveal.
 * Wrap a word in *asterisks* to set it in italic; use "\n" for intentional line breaks.
 * The un-clipped wrapper is what's observed, so the reveal always triggers.
 */
export function AnimatedHeading({
  text, as = "h2", className = "", emClass = "", immediate = false, delay = 0,
}: { text: string; as?: "h1" | "h2" | "h3"; className?: string; emClass?: string; immediate?: boolean; delay?: number }) {
  const reduce = useLowMotion();
  const lines = text.split("\n");
  let i = 0;
  let inEm = false; // supports multi-word *italic phrases*
  const plain = text.replace(/\*/g, "").replace(/\n/g, " ");

  const content = (
    <>
      <span className="sr-only">{plain}</span>
      <motion.span
        aria-hidden="true"
        className="block"
        initial={reduce ? "show" : "hidden"}
        {...(immediate ? { animate: "show" } : { whileInView: "show", viewport: { once: true, amount: 0.4 } })}
      >
        {lines.map((line, li) => (
          <span key={li} className="block">
            {line.split(" ").filter(Boolean).map((raw, wi) => {
              if (raw.startsWith("*")) inEm = true;
              const em = inEm;
              if (raw.endsWith("*") || /\*[^\w]*$/.test(raw)) inEm = false;
              const w = raw.replace(/\*/g, "");
              const d = delay + i++ * 0.06;
              return (
                <Fragment key={wi}>
                  <span className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-top">
                    <motion.span variants={word} custom={d} className={`inline-block ${em ? `italic ${emClass}` : ""}`}>
                      {w}
                    </motion.span>
                  </span>{" "}
                </Fragment>
              );
            })}
          </span>
        ))}
      </motion.span>
    </>
  );
  return createElement(as, { className }, content);
}
