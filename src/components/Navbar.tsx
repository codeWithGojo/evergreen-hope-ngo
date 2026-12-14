"use client";

import { useLowMotion } from "@/lib/perf";
import { motion, useScroll, useSpring } from "framer-motion";
import { Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { navLinks } from "@/data/site";
import { useUI } from "@/lib/ui";
import { Logo } from "./ui/Logo";
import { MagneticButton } from "./ui/MagneticButton";
import { MobileMenu } from "./MobileMenu";
import { ThemeToggle } from "./ui/ThemeToggle";

export function Navbar() {
  const { menuOpen, setMenuOpen } = useUI();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("#home");
  const reduce = useLowMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });

  // Header dissolves away while scrolling down and returns on any upward scroll
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y < 140) setHidden(false);
      else if (y > last + 6) setHidden(true);
      else if (y < last - 6) setHidden(false);
      last = y;
      ticking = false;
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const away = hidden && !menuOpen;

  // Highlight the nav link for the section in view
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  return (
    <>
      <motion.header
        initial={reduce ? false : { y: -24, opacity: 0 }}
        animate={away ? { y: "-110%", opacity: 0 } : { y: 0, opacity: 1 }}
        transition={{ duration: away ? 0.45 : 0.55, ease: [0.22, 1, 0.36, 1] }}
        onFocusCapture={() => setHidden(false)}
        className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-[background-color,box-shadow] duration-500 ${
          scrolled || menuOpen ? "bg-deep/95 shadow-float" : "bg-transparent"
        }`}
      >
        <nav aria-label="Main" className="wrap flex h-[68px] items-center justify-between gap-4 lg:h-[78px]">
          <Logo />

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={active === l.href ? "true" : undefined}
                  className="group relative inline-flex min-h-[44px] items-center px-3.5 text-[14.5px] font-semibold text-white/75 transition-colors hover:text-white aria-[current=true]:text-white"
                >
                  {l.label}
                  <span className="absolute inset-x-3.5 bottom-2 h-[2px] origin-left scale-x-0 rounded-full bg-sun transition-transform duration-500 ease-soft group-hover:scale-x-100 group-aria-[current=true]:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <MagneticButton href="#donate" className="hidden !min-h-[44px] !px-5 sm:inline-flex">
              <Heart className="h-4 w-4 fill-onsun transition-transform duration-300 group-hover:scale-125" /> Donate
            </MagneticButton>
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="relative grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/15 transition hover:bg-white/15 lg:hidden"
            >
              <span className="relative block h-3.5 w-5">
                <span className={`absolute left-0 h-[2px] w-5 rounded-full bg-current transition-all duration-500 ease-soft ${menuOpen ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-[2px] rounded-full bg-sun transition-all duration-500 ease-soft ${menuOpen ? "top-1/2 w-5 -translate-y-1/2 -rotate-45 !bg-current" : "bottom-0 w-3"}`} />
              </span>
            </button>
          </div>
        </nav>
        <motion.div aria-hidden="true" style={{ scaleX: progress }} className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-sun" />
      </motion.header>
      <MobileMenu />
    </>
  );
}
