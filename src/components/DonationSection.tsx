"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Clock, Heart, Lock, Sparkles } from "lucide-react";
import { useId, useRef, useState } from "react";
import { amountImpact, donationAmounts, photos } from "@/data/site";
import { useUI } from "@/lib/ui";
import { AnimatedHeading } from "./ui/AnimatedHeading";
import { MagneticButton } from "./ui/MagneticButton";
import { Photo } from "./ui/Photo";
import { ClipReveal, Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";
import { useShake } from "./ui/useShake";

type Choice = number | "custom";

export function DonationSection() {
  const { open } = useUI();
  const [choice, setChoice] = useState<Choice>(25);
  const [custom, setCustom] = useState("");
  const [freq, setFreq] = useState<"once" | "monthly">("once");
  const [error, setError] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const errId = useId();
  const [boxRef, shake] = useShake<HTMLDivElement>();

  const amount = choice === "custom" ? Number(custom) : choice;

  const pick = (c: Choice) => {
    setChoice(c);
    setError("");
    if (c === "custom") setTimeout(() => input.current?.focus(), 50);
  };

  const submit = () => {
    if (choice === "custom") {
      const fail = (m: string) => { setError(m); shake(); input.current?.focus(); };
      if (!custom.trim()) return fail("Enter an amount to continue.");
      if (!Number.isFinite(amount) || amount < 1) return fail("Please enter at least $1.");
      if (amount > 100000) return fail("For gifts above $100,000 please contact our team directly.");
    }
    setError("");
    open({ kind: "donate", amount: Math.round(amount * 100) / 100, frequency: freq });
  };

  const options: Choice[] = [...donationAmounts, "custom"];

  return (
    <section id="donate" className="relative overflow-hidden bg-cream py-20 sm:py-28 lg:py-32">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <div>
          <Reveal>
            <span className="eyebrow bg-sun/20 text-ink">
              <Clock className="h-3.5 w-3.5 text-heading" aria-hidden="true" />
              <span className="shimmer">The lean season is weeks away</span>
            </span>
          </Reveal>
          <AnimatedHeading text={"Your Kindness Can\n*Change* a Life."} className="h-section mt-5 text-heading" />
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-[32rem] text-[16.5px] leading-[1.7] text-ink/70">
              Choose how you&rsquo;d like to contribute. Families are planning today for the hungry months ahead, and{" "}
              <span className="mark font-semibold text-ink">a gift this week</span> reaches them before the shelves run empty.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-8 rounded-[28px] bg-card p-4 shadow-lift ring-1 ring-ink/5 sm:p-6">
            <div ref={boxRef}>
            {/* Frequency toggle */}
            <div role="radiogroup" aria-label="Donation frequency" className="relative grid grid-cols-2 rounded-full bg-cream p-1">
              {(["once", "monthly"] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  role="radio"
                  aria-checked={freq === f}
                  onClick={() => setFreq(f)}
                  className="relative z-10 min-h-[44px] rounded-full text-[14.5px] font-bold transition-colors aria-checked:text-white"
                >
                  {freq === f && (
                    <motion.span layoutId="freq-pill" className="absolute inset-0 -z-10 rounded-full bg-forest" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
                  )}
                  {f === "once" ? "One-time" : "Monthly"}
                </button>
              ))}
            </div>

            {/* Amounts */}
            <div role="radiogroup" aria-label="Donation amount" className="mt-4 grid grid-cols-2 gap-3 xs:grid-cols-4">
              {options.map((o) => {
                const sel = choice === o;
                return (
                  <motion.button
                    key={String(o)}
                    type="button"
                    role="radio"
                    aria-checked={sel}
                    onClick={() => pick(o)}
                    whileTap={{ scale: 0.95 }}
                    className={`relative min-h-[60px] rounded-2xl border-2 text-[18px] font-extrabold transition-colors duration-300 ${
                      sel ? "border-forest bg-forest text-white" : "border-ink/10 bg-card text-ink hover:border-heading/40"
                    }`}
                  >
                    {o === "custom" ? <span className="text-[15px]">Custom</span> : `$${o}`}
                    <AnimatePresence>
                      {sel && (
                        <motion.span
                          initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                          className="absolute -right-1.5 -top-1.5 grid h-6 w-6 place-items-center rounded-full bg-sun text-onsun"
                        >
                          <Check className="h-3.5 w-3.5" strokeWidth={3} />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>
                );
              })}
            </div>

            <AnimatePresence initial={false}>
              {choice === "custom" && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  <label htmlFor="custom-amount" className="mt-4 block text-[13px] font-bold text-ink/70">Custom amount (USD)</label>
                  <div className="relative mt-2">
                    <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[18px] font-bold text-heading">$</span>
                    <input
                      ref={input}
                      id="custom-amount"
                      inputMode="decimal"
                      type="number"
                      min={1}
                      step="1"
                      placeholder="100"
                      value={custom}
                      onChange={(e) => { setCustom(e.target.value); setError(""); }}
                      onKeyDown={(e) => e.key === "Enter" && submit()}
                      aria-invalid={!!error}
                      aria-describedby={error ? errId : undefined}
                      className="field pl-9 text-[18px] font-bold"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-4 min-h-[44px] text-[14px] leading-snug" aria-live="polite">
              {error ? (
                <p id={errId} role="alert" className="font-semibold text-[#b42318] dark:text-[#ff9b8f]">{error}</p>
              ) : amount > 0 && amountImpact[amount] ? (
                <p className="flex gap-2 text-heading">
                  <Sparkles className="mt-0.5 h-4 w-4 flex-none text-sun" aria-hidden="true" />
                  <span><strong>${amount}</strong> {amountImpact[amount]}. <span className="text-ink/45">(Illustrative)</span></span>
                </p>
              ) : (
                <p className="font-medium text-ink/60">Every amount helps, and it helps most when it arrives early.</p>
              )}
            </div>

            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <MagneticButton onClick={submit} className="flex-1">
                <Heart className="h-4 w-4 fill-onsun" /> Donate Now
              </MagneticButton>
              <MagneticButton href="#volunteer" variant="outline" className="flex-1">Become a Volunteer</MagneticButton>
            </div>
            <p className="mt-4 flex items-center justify-center gap-1.5 text-[12.5px] font-medium text-ink/50">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" /> Demo only — payment integration is not connected.
            </p>
            </div>
          </Reveal>
        </div>

        {/* Portrait with quarter-circle shapes */}
        <div className="relative mx-auto hidden w-full max-w-[460px] sm:block">
          <div aria-hidden="true" className="absolute inset-0 grid grid-cols-2 grid-rows-2">
            <span className="rounded-tl-full bg-sun/40" />
            <span className="bg-sage" />
            <span className="bg-sage" />
            <span className="rounded-br-full bg-sun/40" />
          </div>
          <ClipReveal className="relative mx-[12%] mt-[10%]">
            <Photo id={photos.donate} alt="Portrait of a young boy looking towards the camera" className="aspect-[4/5] w-full" imgClassName="grayscale" sizes="380px" />
          </ClipReveal>
        </div>
      </div>
    </section>
  );
}
