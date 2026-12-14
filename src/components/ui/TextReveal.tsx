"use client";

import { motion, type Variants } from "framer-motion";
import { createElement } from "react";
import { useLowMotion } from "@/lib/perf";

const parent: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.025 } } };
const char: Variants = {
  hidden: { opacity: 0, y: "0.35em", filter: "blur(8px)" },
  show: { opacity: 1, y: "0em", filter: "blur(0px)", transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

/** Character-by-character reveal (fade + rise + de-blur). "*word*" sets italic. */
export function TextReveal({ text, as = "h2", className = "", emClass = "" }: { text: string; as?: "h2" | "h3" | "p"; className?: string; emClass?: string }) {
  const low = useLowMotion();
  const plain = text.replace(/\*/g, "");
  let em = false;
  const words = text.split(" ");
  return createElement(
    as,
    { className },
    <>
      <span className="sr-only">{plain}</span>
      <motion.span aria-hidden="true" variants={parent} initial={low ? "show" : "hidden"} whileInView="show" viewport={{ once: true, amount: 0.5 }}>
        {words.map((raw, wi) => {
          if (raw.startsWith("*")) em = true;
          const italic = em;
          if (raw.endsWith("*") || /\*[^\w]*$/.test(raw)) em = false;
          const w = raw.replace(/\*/g, "");
          return (
            <span key={wi} className={`inline-block whitespace-nowrap ${italic ? `italic ${emClass}` : ""}`}>
              {w.split("").map((ch, ci) => (
                <motion.span key={ci} variants={char} className="inline-block">{ch}</motion.span>
              ))}
              {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
            </span>
          );
        })}
      </motion.span>
    </>
  );
}
