"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUp, Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { useUI } from "@/lib/ui";

/** Mobile donate pill + scroll-to-top with a progress ring. */
export function FloatingActions() {
  const { menuOpen } = useUI();
  const [pastHero, setPastHero] = useState(false);
  const [hideDonate, setHideDonate] = useState(false);
  const { scrollYProgress } = useScroll();
  const ring = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    // Hide the donate pill while the donation form, volunteer form or footer is on screen
    const seen = new Set<string>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target.id) : seen.delete(e.target.id)));
      setHideDonate(seen.size > 0);
    }, { threshold: 0.15 });
    ["donate", "volunteer", "contact"].forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  const show = pastHero && !menuOpen;

  return (
    <>
      <AnimatePresence>
        {show && !hideDonate && (
          <motion.a
            href="#donate"
            initial={{ y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 90, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            whileTap={{ scale: 0.95 }}
            className="fixed bottom-[max(16px,env(safe-area-inset-bottom))] left-4 z-40 inline-flex min-h-[52px] items-center gap-2 rounded-full bg-sun pl-4 pr-5 text-[15px] font-extrabold text-onsun shadow-[0_16px_40px_-12px_rgba(4,41,31,.6)] lg:hidden"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full bg-ink/10"><Heart className="h-4 w-4 fill-onsun" aria-hidden="true" /></span>
            Donate
          </motion.a>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {show && (
          <motion.button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
            aria-label="Back to top"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileTap={{ scale: 0.9 }}
            className="fixed bottom-[max(16px,env(safe-area-inset-bottom))] right-4 z-40 grid h-[52px] w-[52px] place-items-center rounded-full bg-forest text-white shadow-[0_16px_40px_-12px_rgba(4,41,31,.7)] lg:bottom-8 lg:right-8"
          >
            <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 52 52" aria-hidden="true">
              <circle cx="26" cy="26" r="24" fill="none" stroke="rgba(255,255,255,.15)" strokeWidth="2" />
              <motion.circle cx="26" cy="26" r="24" fill="none" stroke="#F5C518" strokeWidth="2" strokeLinecap="round" style={{ pathLength: ring }} />
            </svg>
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
