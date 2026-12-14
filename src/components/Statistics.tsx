"use client";

import { motion } from "framer-motion";
import { stats } from "@/data/site";
import { CountUp } from "./ui/CountUp";
import { Icon } from "./ui/Icon";
import { Stagger, staggerChild } from "./ui/Reveal";
import { SampleNote } from "./ui/SectionLabel";

export function Statistics() {
  return (
    <section aria-label="Impact statistics" className="relative z-10 -mt-20 sm:-mt-24">
      <div className="wrap">
        <Stagger className="grid grid-cols-2 overflow-hidden rounded-[28px] bg-ivory shadow-[0_30px_70px_-35px_rgba(4,41,31,.55)] ring-1 ring-ink/5 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              variants={staggerChild}
              className={`group relative flex flex-col gap-3 p-5 sm:p-7 ${i % 2 === 0 ? "border-r border-ink/10" : ""} ${i < 2 ? "border-b border-ink/10 lg:border-b-0" : ""} ${i === 1 ? "lg:border-r" : ""}`}
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-sage text-heading transition-transform duration-500 ease-soft group-hover:-rotate-12 group-hover:scale-110">
                <Icon name={s.icon} className="h-5 w-5" />
              </span>
              <span className="font-serif text-[34px] leading-none text-heading sm:text-[44px]">
                <CountUp value={s.value} suffix={s.suffix} />
              </span>
              <span className="text-[13.5px] font-semibold leading-snug text-ink/65 sm:text-[14.5px]">{s.label}</span>
            </motion.div>
          ))}
        </Stagger>
        <div className="mt-3 px-1"><SampleNote>Illustrative figures — replace with verified organisational data.</SampleNote></div>
      </div>
    </section>
  );
}
