"use client";

import { problems } from "@/data/site";
import { AnimatedHeading } from "./ui/AnimatedHeading";
import { Icon } from "./ui/Icon";
import { Photo } from "./ui/Photo";
import { ClipReveal, Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";

const shapes = [
  "rounded-[24px] rounded-tr-[120px]",
  "rounded-[24px] rounded-bl-[120px]",
  "rounded-t-full rounded-b-[24px]",
];

export function ProblemSection() {
  return (
    <section className="relative overflow-hidden bg-ivory py-20 sm:py-28 lg:py-32">
      <div aria-hidden="true" className="absolute -right-32 top-10 h-72 w-72 rounded-full bg-sun/15" />
      <div className="wrap relative">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <Reveal><SectionLabel tone="sun">The problem</SectionLabel></Reveal>
            <AnimatedHeading text={"The Challenges\nWe *Cannot* Ignore."} className="h-section mt-5 text-heading" />
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-[32rem] text-[16.5px] leading-[1.7] text-ink/70 lg:justify-self-end">
              Across the world, families still go without safe water, enough food or a place to learn. These
              challenges are connected — and so are the solutions.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-3 lg:gap-8">
          {problems.map((p, i) => {
            const flip = i % 2 === 1;
            return (
              <article
                key={p.title}
                className={`grid grid-cols-[1fr_0.85fr] items-center gap-5 sm:gap-8 lg:flex lg:flex-col lg:items-stretch ${flip ? "lg:mt-16" : ""}`}
              >
                <ClipReveal className={`${flip ? "order-2" : "order-1"} lg:order-1`}>
                  <Photo
                    id={p.image}
                    alt={p.alt}
                    className={`aspect-[3/4] w-full lg:aspect-[4/5] ${shapes[i]}`}
                    imgClassName={i === 2 ? "grayscale" : ""}
                    sizes="(max-width: 1024px) 45vw, 380px"
                  />
                </ClipReveal>
                <Reveal className={`${flip ? "order-1" : "order-2"} lg:order-2`} delay={0.15} x={flip ? -16 : 16} y={10}>
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-forest text-sun">
                    <Icon name={p.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-serif text-[22px] leading-tight text-heading sm:text-[26px]">{p.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-ink/65 sm:text-[15.5px]">{p.text}</p>
                </Reveal>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
