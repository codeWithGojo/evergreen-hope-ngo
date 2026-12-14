"use client";

import { Pause, Play, Quote } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { testimonials } from "@/data/site";
import { useCarousel } from "@/lib/useCarousel";
import { AnimatedHeading } from "./ui/AnimatedHeading";
import { Reveal } from "./ui/Reveal";
import { SampleNote, SectionLabel } from "./ui/SectionLabel";

export function Testimonials() {
  const c = useCarousel(testimonials.length);
  const [playing, setPlaying] = useState(true);
  const [hold, setHold] = useState(false); // paused by hover / focus / touch
  const [visible, setVisible] = useState(false);
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    if (section.current) io.observe(section.current);
    return () => io.disconnect();
  }, []);

  const { index, goTo, scrollable } = c;
  useEffect(() => {
    if (!playing || hold || !visible || !scrollable) return;
    const t = setTimeout(() => goTo(index >= testimonials.length - 1 ? 0 : index + 1), 5500);
    return () => clearTimeout(t);
  }, [playing, hold, visible, index, goTo, scrollable]);

  return (
    <section ref={section} className="bg-ivory py-20 sm:py-28 lg:py-32">
      <div className="wrap">
        <div>
          <Reveal><SectionLabel>See how your support changes lives</SectionLabel></Reveal>
          <AnimatedHeading text="Real *Stories*, Real Impact" className="h-section mt-5 text-heading" />
          <Reveal delay={0.1} className="mt-4">
            <SampleNote>Sample stories with fictional names — replace with real, consented testimonials.</SampleNote>
          </Reveal>
        </div>

        <div
          onPointerEnter={(e) => e.pointerType === "mouse" && setHold(true)}
          onPointerLeave={() => setHold(false)}
          onTouchStart={() => setHold(true)}
          onTouchEnd={() => setTimeout(() => setHold(false), 4000)}
          onFocus={() => setHold(true)}
          onBlur={() => setHold(false)}
        >
          <div
            ref={c.ref}
            onKeyDown={c.onKeyDown}
            tabIndex={0}
            role="region"
            aria-roledescription="carousel"
            aria-label="Community stories"
            className="snap-row -mx-5 mt-12 px-5 pb-4 pt-2 outline-none sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0"
          >
            {testimonials.map((t, i) => (
              <figure
                key={t.name}
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${testimonials.length}`}
                className={`flex w-[86%] flex-none snap-start flex-col rounded-[26px] bg-card p-6 ring-1 ring-ink/5 transition-[transform,box-shadow] duration-700 ease-soft sm:w-[48%] sm:p-8 lg:w-[calc((100%-32px)/3)] ${
                  i === c.index ? "shadow-lift" : ""
                }`}
              >
                <Quote className="-ml-1 h-8 w-8 fill-sun text-sun" aria-hidden="true" />
                <blockquote className="hang mt-4 flex-1 font-serif text-[19px] leading-[1.5] text-ink/85 sm:text-[20px]">
                  <span className="hang-q" aria-hidden="true">&ldquo;</span>{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-ink/10 pt-5">
                  <span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-full bg-forest font-serif text-[17px] text-sun">
                    {t.name.split(" ").map((p) => p[0]).join("")}
                  </span>
                  <span>
                    <span className="block font-bold text-ink">{t.name}</span>
                    <span className="block text-[13px] font-medium text-ink/55">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-4">
            <div className="flex gap-1" role="group" aria-label="Choose story">
              {testimonials.map((t, i) => (
                <button key={t.name} type="button" onClick={() => goTo(i)} aria-label={`Show story ${i + 1}`} aria-current={i === c.index} className="grid h-11 w-8 place-items-center">
                  <span className={`block h-2 rounded-full transition-all duration-500 ease-soft ${i === c.index ? "w-7 bg-forest" : "w-2 bg-ink/20"}`} />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause automatic rotation" : "Play automatic rotation"}
              className="grid h-11 w-11 place-items-center rounded-full bg-card text-heading ring-1 ring-ink/10 transition hover:bg-forest hover:text-white active:scale-90"
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
