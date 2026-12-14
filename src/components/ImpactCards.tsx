"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, TrendingUp } from "lucide-react";
import { impact } from "@/data/site";
import { useUI } from "@/lib/ui";
import { useCarousel } from "@/lib/useCarousel";
import { AnimatedHeading } from "./ui/AnimatedHeading";
import { CarouselControls } from "./ui/CarouselControls";
import { Icon } from "./ui/Icon";
import { Photo } from "./ui/Photo";
import { Reveal, Stagger, staggerChild } from "./ui/Reveal";
import { SampleNote, SectionLabel } from "./ui/SectionLabel";
import { TiltCard } from "./ui/TiltCard";

export function ImpactCards() {
  const { open } = useUI();
  const c = useCarousel(impact.length);

  return (
    <section id="work" className="relative overflow-hidden bg-forest py-20 text-white sm:py-28 lg:py-32">
      <div aria-hidden="true" className="absolute -left-24 bottom-10 h-64 w-64 rounded-tr-full bg-deep/70" />
      <div className="wrap relative">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal><SectionLabel tone="dark">Your support made this possible</SectionLabel></Reveal>
            <AnimatedHeading text="Our *Impact* So Far" className="h-section mt-5" emClass="text-sun" />
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-[26rem] text-[16px] leading-[1.7] text-white/70">
              Three programmes, one goal: communities that no longer need us. Tap a card to see how each one works.
            </p>
          </Reveal>
        </div>

        <Stagger amount={0.1}>
          <div
            ref={c.ref}
            onKeyDown={c.onKeyDown}
            tabIndex={0}
            role="region"
            aria-label="Impact programmes, scroll horizontally"
            className="snap-row -mx-5 mt-12 px-5 pb-6 pt-2 outline-none sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-7 lg:overflow-visible lg:px-0"
          >
            {impact.map((item) => (
              <motion.article key={item.title} variants={staggerChild} className="w-[82%] flex-none snap-start xs:w-[74%] sm:w-[46%] lg:w-auto">
                <TiltCard className="h-full rounded-[26px] bg-card text-ink">
                  <button
                    type="button"
                    onClick={() => open({ kind: "detail", item })}
                    className="flex h-full w-full flex-col rounded-[26px] p-3 text-left"
                    aria-label={`Learn more about ${item.title}`}
                  >
                    <div className="relative overflow-hidden rounded-[20px]">
                      <div className="tilt-img">
                        <Photo id={item.image} alt={item.alt} className="aspect-[4/3] w-full" sizes="(max-width: 640px) 80vw, 400px" />
                      </div>
                      <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-card/95 px-3 py-1.5 text-[12px] font-bold text-heading">
                        <Icon name={item.icon} className="h-3.5 w-3.5" /> {item.category}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
                      <h3 className="font-serif text-[24px] leading-tight text-heading">{item.title}</h3>
                      <p className="mt-2 text-[14.5px] leading-relaxed text-ink/65">{item.text}</p>
                      <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                        <span className="inline-flex items-center gap-2 rounded-full bg-sage px-3 py-2 text-[13px] font-bold text-heading">
                          <TrendingUp className="h-4 w-4" aria-hidden="true" /> {item.indicator}
                        </span>
                        <span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-forest text-sun transition-transform duration-500 ease-soft group-hover:rotate-45 [.tilt.is-active_&]:rotate-45">
                          <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </button>
                </TiltCard>
              </motion.article>
            ))}
          </div>
        </Stagger>

        <div className="lg:hidden">
          <CarouselControls progress={c.progress} index={c.index} prev={c.prev} next={c.next} count={impact.length} dark label="programme" />
        </div>
        <div className="mt-6"><SampleNote dark>Programme indicators are sample figures.</SampleNote></div>
      </div>
    </section>
  );
}
