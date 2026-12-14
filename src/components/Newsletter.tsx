"use client";

import { Mail } from "lucide-react";
import { AnimatedHeading } from "./ui/AnimatedHeading";
import { Reveal } from "./ui/Reveal";
import { NewsletterForm } from "./NewsletterForm";

export function Newsletter() {
  return (
    <section id="newsletter" className="bg-ivory py-16 sm:py-24">
      <div className="wrap">
        <div className="relative overflow-hidden rounded-[30px] bg-sage px-6 py-10 sm:px-12 sm:py-14 lg:grid lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-12">
          <div aria-hidden="true" className="absolute -right-10 -top-10 h-40 w-40 rounded-bl-full bg-sun/50" />
          <div className="relative">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest text-sun"><Mail className="h-5 w-5" aria-hidden="true" /></span>
            <AnimatedHeading text={"Hope in your inbox,\n*once a month*."} className="mt-5 font-serif text-[32px] leading-[1.08] text-heading sm:text-[42px]" />
            <Reveal delay={0.1}>
              <p className="mt-4 max-w-[28rem] text-[16px] leading-[1.7] text-heading/75">
                Field stories, campaign updates and honest reports on where your support goes. No spam, unsubscribe anytime.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="relative mt-8 lg:mt-0">
            <NewsletterForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
