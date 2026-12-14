"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { org, photos, principles } from "@/data/site";
import { AnimatedHeading } from "./ui/AnimatedHeading";
import { Icon } from "./ui/Icon";
import { Photo } from "./ui/Photo";
import { ClipReveal, Reveal, Stagger, staggerChild } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";

export function About() {
  return (
    <section id="about" className="bg-card py-20 sm:py-28 lg:py-32">
      <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Portrait with geometric shapes */}
        <div className="relative mx-auto w-full max-w-[460px]">
          <div aria-hidden="true" className="absolute inset-0 grid grid-cols-2 grid-rows-2">
            <Reveal className="rounded-tl-full bg-sun/35" y={0} x={-20} />
            <Reveal className="rounded-tr-full bg-sage" y={-20} delay={0.1} />
            <Reveal className="bg-sage" y={20} delay={0.2} />
            <Reveal className="rounded-br-full bg-sun/35" x={20} y={0} delay={0.3} />
          </div>
          <ClipReveal className="relative mx-[10%] mt-[8%]" delay={0.2}>
            <Photo
              id={photos.about}
              alt="Portrait of a smiling boy"
              className="aspect-[4/5] w-full"
              imgClassName="grayscale contrast-[1.05]"
              sizes="(max-width: 1024px) 80vw, 380px"
            />
          </ClipReveal>
          <Reveal delay={0.5} className="absolute -bottom-6 left-0 rounded-2xl bg-forest px-5 py-4 text-white shadow-float sm:-left-6">
            <p className="font-serif text-[24px] italic leading-none text-sun">With, not for.</p>
            <p className="mt-1 text-[12.5px] font-semibold text-white/80">Communities set the priorities</p>
          </Reveal>
        </div>

        <div>
          <Reveal><SectionLabel>Who we are</SectionLabel></Reveal>
          <AnimatedHeading text={"A Passion for Creating\n*Lasting* Change."} className="h-section mt-5 text-heading" />
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-[34rem] text-[16.5px] leading-[1.7] text-ink/70">
              {org.legalName} is a nonprofit working alongside rural and urban communities to deliver clean water,
              nourishing food and quality education. We believe lasting change is built <span className="mark font-semibold text-ink">with people, not for them</span>.
            </p>
          </Reveal>

          <Stagger className="mt-9 space-y-3">
            {principles.map((p) => (
              <motion.div
                key={p.title}
                variants={staggerChild}
                className="group flex gap-4 rounded-2xl p-4 ring-1 ring-ink/10 transition-colors duration-300 hover:bg-cream"
              >
                <span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-sage text-heading transition-colors duration-300 group-hover:bg-forest group-hover:text-sun">
                  <Icon name={p.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-bold text-ink">{p.title}</h3>
                  <p className="mt-1 text-[14.5px] leading-relaxed text-ink/65">{p.text}</p>
                </div>
              </motion.div>
            ))}
          </Stagger>

          <Reveal delay={0.2}>
            <a href="#work" className="group mt-8 inline-flex min-h-[44px] items-center gap-2 font-bold text-heading">
              <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 group-hover:bg-[length:100%_2px]">
                See what we do
              </span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
