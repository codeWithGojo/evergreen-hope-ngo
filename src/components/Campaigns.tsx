"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CalendarDays, MapPin, Users } from "lucide-react";
import { campaigns } from "@/data/site";
import { useUI } from "@/lib/ui";
import { useCarousel } from "@/lib/useCarousel";
import { AnimatedHeading } from "./ui/AnimatedHeading";
import { CarouselControls } from "./ui/CarouselControls";
import { MagneticButton } from "./ui/MagneticButton";
import { Photo } from "./ui/Photo";
import { Reveal, Stagger, staggerChild } from "./ui/Reveal";
import { SampleNote, SectionLabel } from "./ui/SectionLabel";
import { TiltCard } from "./ui/TiltCard";

export function Campaigns() {
  const { open } = useUI();
  const reduce = useReducedMotion();
  const c = useCarousel(campaigns.length);

  return (
    <section id="campaigns" className="bg-card py-20 sm:py-28 lg:py-32">
      <div className="wrap">
        <div className="mx-auto max-w-[44rem] text-center">
          <Reveal><SectionLabel>Upcoming campaigns</SectionLabel></Reveal>
          <AnimatedHeading text={"*Join us* in feeding hope\nand fighting hunger."} className="h-section mt-5 text-heading" />
        </div>

        <Stagger amount={0.1}>
          <div
            ref={c.ref}
            onKeyDown={c.onKeyDown}
            tabIndex={0}
            role="region"
            aria-label="Campaigns, scroll horizontally"
            className="snap-row -mx-5 mt-12 px-5 pb-6 pt-2 outline-none sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-7 lg:overflow-visible lg:px-0"
          >
            {campaigns.map((item) => {
              const pct = Math.min(100, Math.round((item.raised / item.goal) * 100));
              return (
                <motion.article key={item.title} variants={staggerChild} className="w-[84%] flex-none snap-start xs:w-[76%] sm:w-[46%] lg:w-auto">
                  <TiltCard className="flex h-full flex-col rounded-[26px] bg-forest p-3 text-white">
                    <div className="relative overflow-hidden rounded-[20px]">
                      <div className="tilt-img">
                        <Photo id={item.image} alt={item.alt} className="aspect-[4/3] w-full" sizes="(max-width: 640px) 80vw, 400px" />
                      </div>
                      <div className="absolute inset-x-3 top-3 flex flex-wrap gap-2 text-[12px] font-bold">
                        <span className="inline-flex items-center gap-1 rounded-full bg-card/95 px-2.5 py-1 text-heading"><CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />{item.date}</span>
                        <span className={`rounded-full px-2.5 py-1 ${item.status === "Open" ? "bg-sun text-onsun" : "bg-night/80 text-white"}`}>{item.status}</span>
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
                      <p className="flex items-center gap-1.5 text-[12.5px] font-semibold text-mint/80"><MapPin className="h-3.5 w-3.5" aria-hidden="true" />{item.location}</p>
                      <h3 className="mt-1.5 font-serif text-[24px] leading-tight text-sun">{item.title}</h3>
                      <p className="mt-2 text-[14.5px] leading-relaxed text-white/75">{item.text}</p>

                      <div className="mt-5">
                        <div className="flex items-baseline justify-between text-[13px]">
                          <span className="font-bold">${item.raised.toLocaleString()} <span className="font-medium text-white/55">raised</span></span>
                          <span className="text-white/55">of ${item.goal.toLocaleString()}</span>
                        </div>
                        <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/15" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`${item.title} funding progress`}>
                          <motion.div
                            className="h-full rounded-full bg-sun"
                            initial={reduce ? false : { width: 0 }}
                            whileInView={{ width: `${pct}%` }}
                            style={reduce ? { width: `${pct}%` } : undefined}
                            viewport={{ once: true }}
                            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
                          />
                        </div>
                      </div>

                      <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                        <span className="inline-flex min-w-0 items-center gap-1.5 text-[13px] font-semibold text-white/75"><Users className="h-4 w-4 text-sun" aria-hidden="true" />{item.volunteers} volunteers</span>
                        <button
                          type="button"
                          onClick={() => open({ kind: "campaign", item })}
                          className="inline-flex min-h-[44px] flex-none items-center gap-1.5 whitespace-nowrap rounded-full bg-card px-4 text-[14px] font-bold text-heading transition hover:bg-sun hover:text-onsun active:scale-95"
                          aria-label={`Learn more about ${item.title}`}
                        >
                          Learn more <ArrowUpRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </TiltCard>
                </motion.article>
              );
            })}
          </div>
        </Stagger>

        <div className="lg:hidden">
          <CarouselControls progress={c.progress} index={c.index} prev={c.prev} next={c.next} count={campaigns.length} label="campaign" />
        </div>
        <div className="mt-8 flex flex-col items-center gap-4">
          <MagneticButton href="#volunteer">Register now</MagneticButton>
          <SampleNote>Campaign details, dates and funding totals are sample data.</SampleNote>
        </div>
      </div>
    </section>
  );
}
