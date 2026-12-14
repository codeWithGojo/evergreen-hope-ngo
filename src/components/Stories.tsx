"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { stories } from "@/data/site";
import { useUI } from "@/lib/ui";
import { AnimatedHeading } from "./ui/AnimatedHeading";
import { Photo } from "./ui/Photo";
import { Reveal, Stagger, staggerChild } from "./ui/Reveal";
import { SampleNote, SectionLabel } from "./ui/SectionLabel";

export function Stories() {
  const { open } = useUI();
  return (
    <section id="stories" className="relative overflow-hidden bg-forest py-20 text-white sm:py-28 lg:py-32">
      <div aria-hidden="true" className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10" />
      <div className="wrap relative">
        <div className="mx-auto max-w-[44rem] text-center">
          <Reveal><SectionLabel tone="dark">From the field</SectionLabel></Reveal>
          <AnimatedHeading text={"Stories and Updates\nFrom Our *Mission*."} className="h-section mt-5" emClass="text-sun" />
        </div>

        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7" amount={0.1}>
          {stories.map((s, i) => (
            <motion.article
              key={s.title}
              variants={staggerChild}
              className={`group flex flex-col rounded-[26px] bg-white/[.06] p-3 ring-1 ring-white/10 transition-colors duration-500 hover:bg-white/[.1] ${i === 0 ? "sm:col-span-2 lg:col-span-1" : ""}`}
            >
              <button type="button" onClick={() => open({ kind: "detail", item: s })} className="flex h-full flex-col text-left" aria-label={`Read: ${s.title}`}>
                <div className="overflow-hidden rounded-[20px]">
                  <Photo
                    id={s.image}
                    alt={s.alt}
                    className={`w-full transition-transform duration-[1.2s] ease-soft group-hover:scale-[1.06] ${i === 0 ? "aspect-[4/3] sm:aspect-[16/8] lg:aspect-[4/3]" : "aspect-[4/3]"}`}
                    sizes="(max-width: 640px) 90vw, 400px"
                  />
                </div>
                <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
                  <p className="text-[12.5px] font-semibold text-mint/80">
                    <span className="text-sun">{s.category}</span> · <time>{s.date}</time>
                  </p>
                  <h3 className="mt-2 font-serif text-[23px] leading-[1.2]">{s.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-white/65">{s.excerpt}</p>
                  <span className="mt-auto inline-flex min-h-[44px] items-center gap-2 pt-5 text-[14px] font-bold text-sun">
                    Read more
                    <span className="grid h-8 w-8 place-items-center rounded-full ring-1 ring-sun/40 transition-transform duration-500 ease-soft group-hover:rotate-45">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </span>
                </div>
              </button>
            </motion.article>
          ))}
        </Stagger>
        <div className="mt-8 flex justify-center"><SampleNote dark>Stories are sample editorial content.</SampleNote></div>
      </div>
    </section>
  );
}
