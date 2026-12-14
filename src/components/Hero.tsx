"use client";

import { useLowMotion } from "@/lib/perf";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Heart, ShieldCheck } from "lucide-react";
import { useRef } from "react";
import { photos } from "@/data/site";
import { AnimatedHeading } from "./ui/AnimatedHeading";
import { MagneticButton } from "./ui/MagneticButton";
import { Photo } from "./ui/Photo";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useLowMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yA = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60]);
  const yB = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -110]);

  const fade = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease, delay: d },
  });
  const wipe = (d: number) => ({
    initial: reduce ? false : { clipPath: "inset(100% 0% 0% 0%)", scale: 1.08 },
    animate: { clipPath: "inset(0% 0% 0% 0%)", scale: 1 },
    transition: { duration: 1.2, ease, delay: d },
  });

  return (
    <section
      id="home"
      ref={ref}
      className="relative overflow-hidden bg-forest pb-28 lg:flex lg:min-h-[100svh] lg:items-center pt-[calc(92px+env(safe-area-inset-top))] text-white sm:pb-32 lg:pb-40 lg:pt-[140px]"
    >
      {/* Layered background shapes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-24 h-[420px] w-[420px] rounded-full bg-deep/70" />
        <div className="absolute -right-20 bottom-0 h-[260px] w-[260px] rounded-tl-full bg-deep/60 lg:h-[420px] lg:w-[420px]" />
        <svg className="absolute right-6 top-28 hidden h-24 w-24 text-white/10 lg:block" viewBox="0 0 100 100">
          {Array.from({ length: 25 }).map((_, i) => (
            <circle key={i} cx={10 + (i % 5) * 20} cy={10 + Math.floor(i / 5) * 20} r="2" fill="currentColor" />
          ))}
        </svg>
      </div>

      <div className="wrap relative grid w-full items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div>
          <motion.span {...fade(0.15)} className="eyebrow bg-white/10 text-mint ring-1 ring-white/15">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sun opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sun" />
            </span>
            <span className="shimmer">Lean-season appeal closes 31 December</span>
          </motion.span>

          <AnimatedHeading
            as="h1"
            immediate
            delay={0.25}
            text={"Together, We Can\n*Change* Lives."}
            emClass="text-sun"
            className="mt-5 font-serif text-[46px] font-medium leading-[1.02] tracking-[-0.02em] xs:text-[52px] sm:text-[64px] lg:text-[76px]"
          />
          <motion.svg {...fade(0.9)} aria-hidden="true" viewBox="0 0 220 14" className="-mt-1 ml-1 h-3 w-40 text-sun sm:w-52">
            <path d="M2 10C50 3 130 1 218 7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </motion.svg>

          <motion.p {...fade(0.6)} className="mt-5 max-w-[30rem] text-[16.5px] leading-[1.65] text-white/75 sm:text-[18px]">
            Every small act can make a lasting difference. Together, we can create opportunities, strengthen
            communities, and build a better future.
          </motion.p>

          <motion.div {...fade(0.75)} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <MagneticButton href="#donate" className="sm:min-w-[170px]">
              <Heart className="h-4 w-4 fill-onsun" /> Donate Now
            </MagneticButton>
            <MagneticButton href="#volunteer" variant="light">
              Become a Volunteer <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>
          </motion.div>

          <motion.div {...fade(0.9)} className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="#gallery" className="group inline-flex min-h-[44px] items-center gap-2 text-[15px] font-bold text-sun">
              <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:100%_1.5px] bg-left-bottom bg-no-repeat pb-0.5">See our work in pictures</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <span className="flex items-center gap-2 text-[13px] font-medium text-white/55">
              <ShieldCheck className="h-4 w-4 text-sun" aria-hidden="true" />
              Transparent reporting on every programme
            </span>
          </motion.div>
        </div>

        {/* Geometric photo collage */}
        <div className="relative mx-auto w-full max-w-[520px]">
          <div className="grid aspect-[1/1.02] grid-cols-6 grid-rows-6 gap-3 sm:gap-4">
            <motion.div style={{ y: yA }} className="col-span-4 row-span-4">
              <motion.div {...wipe(0.35)} className="h-full overflow-hidden rounded-[28px] rounded-tl-[160px]">
                <Photo id={photos.heroMain} priority alt="A smiling boy surrounded by other children" className="h-full w-full" sizes="(max-width: 1024px) 65vw, 340px" />
              </motion.div>
            </motion.div>

            <motion.div style={{ y: yB }} className="col-span-2 row-span-2 self-end">
              <motion.div {...wipe(0.5)} className="aspect-square overflow-hidden rounded-full ring-4 ring-sun/90">
                <Photo id={photos.heroCircle} priority alt="Three boys laughing together" className="h-full w-full" sizes="180px" />
              </motion.div>
            </motion.div>

            <motion.div {...fade(0.7)} aria-hidden="true" className="col-span-2 row-span-2 rounded-tr-full bg-sun" />

            <motion.div style={{ y: yB }} className="col-span-2 row-span-2">
              <motion.div {...fade(0.8)} className="flex h-full flex-col justify-end rounded-bl-[56px] rounded-br-[24px] rounded-t-[24px] bg-sage p-3 pl-4 text-heading sm:p-5">
                <span className="font-serif text-[26px] leading-none sm:text-[32px]">3</span>
                <span className="mt-1 text-[11px] font-semibold leading-tight sm:text-[12.5px]">focus areas</span>
                <span className="mb-3 mt-0.5 text-[10.5px] font-medium leading-tight text-heading/70 sm:mb-5 sm:text-[12px]">water · food · learning</span>
              </motion.div>
            </motion.div>

            <motion.div style={{ y: yA }} className="col-span-4 row-span-2">
              <motion.div {...wipe(0.65)} className="h-full overflow-hidden rounded-[24px] rounded-br-[120px]">
                <Photo id={photos.heroWide} priority alt="A group of children standing together outdoors" className="h-full w-full" sizes="(max-width: 1024px) 65vw, 340px" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
