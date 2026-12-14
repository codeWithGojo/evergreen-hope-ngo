"use client";

import { useLowMotion } from "@/lib/perf";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Heart, Mail } from "lucide-react";
import { useEffect, useRef } from "react";
import { navLinks, org, socials } from "@/data/site";
import { useUI } from "@/lib/ui";
import { SocialIcon } from "./ui/Icon";

export function MobileMenu() {
  const { menuOpen, setMenuOpen } = useUI();
  const reduce = useLowMotion();
  const first = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => first.current?.focus(), 200);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen, setMenuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <AnimatePresence>
      {menuOpen && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-x-0 top-0 z-40 flex h-[100svh] flex-col bg-deep px-5 pb-[max(24px,env(safe-area-inset-bottom))] pt-[calc(88px+env(safe-area-inset-top))] text-white lg:hidden"
          initial={reduce ? { opacity: 0 } : { clipPath: "circle(0% at calc(100% - 44px) 34px)" }}
          animate={reduce ? { opacity: 1 } : { clipPath: "circle(150% at calc(100% - 44px) 34px)" }}
          exit={reduce ? { opacity: 0 } : { clipPath: "circle(0% at calc(100% - 44px) 34px)" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* decorative shapes */}
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full border border-white/10" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-10 -right-10 h-40 w-40 rounded-tl-full bg-forest" />

          <ul className="relative flex flex-col">
            {navLinks.map((l, i) => (
              <motion.li
                key={l.href}
                initial={reduce ? false : { opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10, transition: { duration: 0.15 } }}
                transition={{ delay: 0.2 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="border-b border-white/10"
              >
                <a
                  ref={i === 0 ? first : undefined}
                  href={l.href}
                  onClick={close}
                  className="group flex min-h-[64px] items-center justify-between font-serif text-[34px] leading-none tracking-[-0.01em] xs:text-[38px]"
                >
                  <span className="transition-transform duration-500 ease-soft group-active:translate-x-2">{l.label}</span>
                  <ArrowUpRight className="h-6 w-6 text-sun opacity-60 transition group-hover:rotate-45 group-hover:opacity-100" aria-hidden="true" />
                </a>
              </motion.li>
            ))}
          </ul>

          <motion.div
            className="relative mt-auto space-y-5"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6 }}
          >
            <a href="#donate" onClick={close} className="flex min-h-[56px] w-full items-center justify-center gap-2 rounded-full bg-sun text-[16px] font-bold text-onsun active:scale-[.98]">
              <Heart className="h-5 w-5 fill-onsun" /> Donate now
            </a>
            <div className="flex items-center justify-between gap-3">
              <span className="flex min-w-0 items-center gap-2 text-sm text-white/65">
                <Mail className="h-4 w-4 flex-none" /> <span className="truncate">{org.email}</span>
              </span>
              <div className="flex gap-1">
                {socials.slice(0, 3).map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid h-11 w-11 place-items-center rounded-full text-white/70 hover:text-sun">
                    <SocialIcon name={s.icon} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
