"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, CheckCircle2, Info, Loader2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { photos, volunteerInterests } from "@/data/site";
import { useUI } from "@/lib/ui";
import { AnimatedHeading } from "./ui/AnimatedHeading";
import { MagneticButton } from "./ui/MagneticButton";
import { Photo } from "./ui/Photo";
import { Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";
import { ClearableInput } from "./ui/ClearableInput";
import { MorphSelect } from "./ui/MorphSelect";
import { Checkbox } from "./ui/Checkbox";
import { SuccessCheck } from "./ui/SuccessCheck";
import { IconSwap } from "./ui/IconSwap";
import { useShake } from "./ui/useShake";
import { centerOf, confettiBurst } from "./ui/confetti";

type Fields = { name: string; email: string; interest: string; message: string; consent: boolean };
const empty: Fields = { name: "", email: "", interest: "", message: "", consent: false };
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(f: Fields) {
  const e: Partial<Record<keyof Fields, string>> = {};
  if (f.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!emailRe.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (!f.interest) e.interest = "Choose an area you'd like to help with.";
  if (f.message.length > 600) e.message = "Please keep your message under 600 characters.";
  if (!f.consent) e.consent = "Please confirm we can contact you about volunteering.";
  return e;
}

export function VolunteerSection() {
  const { interest, setInterest } = useUI();
  const [f, setF] = useState<Fields>(empty);
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "sent" | "done">("idle");
  const nameRef = useRef<HTMLInputElement>(null);
  const [formRef, shake] = useShake<HTMLFormElement>();
  const doneRef = useRef<HTMLDivElement>(null);
  const errors = validate(f);

  // A campaign's "Register interest" pre-selects the area of interest
  useEffect(() => {
    if (interest) {
      setF((p) => ({ ...p, interest }));
      setStatus("idle");
      setInterest("");
    }
  }, [interest, setInterest]);

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF((p) => ({ ...p, [k]: e.target.value }));
  const setVal = <K extends keyof Fields>(k: K) => (v: Fields[K]) => setF((p) => ({ ...p, [k]: v }));
  const blur = (k: keyof Fields) => () => setTouched((t) => ({ ...t, [k]: true }));
  const show = (k: keyof Fields) => touched[k] && errors[k];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, interest: true, message: true, consent: true });
    const first = (Object.keys(errors) as (keyof Fields)[])[0];
    if (first) {
      shake();
      document.getElementById(`v-${first}`)?.focus();
      return;
    }
    setStatus("loading");
    setTimeout(() => setStatus("sent"), 1100); // simulated network delay
    setTimeout(() => setStatus("done"), 1700);
  };

  const reset = () => { setF(empty); setTouched({}); setStatus("idle"); };

  // Celebrate once the success panel is on screen
  useEffect(() => {
    if (status === "done") window.setTimeout(() => confettiBurst(centerOf(doneRef.current)), 250);
  }, [status]);

  const err = (k: keyof Fields) => (
    <AnimatePresence>
      {show(k) && (
        <motion.p id={`v-${k}-err`} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-1.5 text-[13px] font-semibold text-[#b42318] dark:text-[#ff9b8f]">
          {errors[k]}
        </motion.p>
      )}
    </AnimatePresence>
  );
  const aria = (k: keyof Fields) => ({
    "aria-invalid": !!show(k),
    "aria-describedby": show(k) ? `v-${k}-err` : undefined,
  });

  return (
    <section id="volunteer" className="relative overflow-hidden bg-night py-16 sm:py-24 lg:py-32">
      <Photo id={photos.volunteerBg} alt="" className="!absolute inset-0 h-full w-full" imgClassName="grayscale" sizes="100vw" />
      <div aria-hidden="true" className="absolute inset-0 bg-night/55" />
      <div aria-hidden="true" className="scrim-v absolute inset-0" />

      <div className="wrap relative">
        <Reveal className="mx-auto grid max-w-[1040px] overflow-hidden rounded-[30px] shadow-[0_40px_90px_-40px_rgb(2_20_15/.85)] lg:grid-cols-2" amount={0.15}>
          <div className="relative overflow-hidden bg-forest p-7 text-white sm:p-10 lg:p-12">
            <div aria-hidden="true" className="absolute -bottom-16 -right-16 h-48 w-48 rounded-tl-full bg-deep" />
            <SectionLabel tone="dark">Join our community of volunteers</SectionLabel>
            <AnimatedHeading text={"Be a Part of\nthe *Change*."} className="h-section relative mt-5" emClass="text-sun" />
            <p className="relative mt-5 max-w-[26rem] text-[16px] leading-[1.7] text-white/75">
              Whether it&rsquo;s teaching, organising events or helping on the ground, your time and skills can
              change someone&rsquo;s story. Sign up and become a real-life hero.
            </p>
            <ul className="relative mt-6 space-y-2 text-[14.5px] text-white/80">
              {["Flexible, local and remote roles", "Training before you start", "A team that has your back"].map((t) => (
                <li key={t} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-sun" aria-hidden="true" />{t}</li>
              ))}
            </ul>
            <MagneticButton onClick={() => nameRef.current?.focus()} className="relative mt-8">
              Become a Volunteer <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </div>

          <div className="relative bg-card p-7 sm:p-10 lg:p-12">
            <AnimatePresence mode="wait">
              {status === "done" ? (
                <motion.div ref={doneRef} key="done" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex h-full flex-col items-start justify-center" role="status">
                  <SuccessCheck size={68} />
                  <h3 className="mt-5 font-serif text-[30px] leading-tight text-heading">Thank you, {f.name.split(" ")[0]}.</h3>
                  <p className="mt-3 text-ink/70">Your details passed validation for <strong>{f.interest}</strong>.</p>
                  <p className="mt-4 flex gap-2 rounded-2xl bg-sun/20 p-4 text-[14px] leading-relaxed text-ink/80">
                    <Info className="mt-0.5 h-4 w-4 flex-none" aria-hidden="true" />
                    Simulated submission: this demo has no backend, so nothing was sent or stored.
                  </p>
                  <button type="button" onClick={reset} className="mt-6 min-h-[44px] font-bold text-heading underline decoration-sun decoration-2 underline-offset-4">
                    Submit another response
                  </button>
                </motion.div>
              ) : (
                <motion.form ref={formRef} key="form" onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4" aria-label="Volunteer registration">
                  <h3 className="font-serif text-[26px] text-heading">Volunteer sign-up</h3>
                  <div>
                    <label htmlFor="v-name" className="mb-1.5 block text-[13.5px] font-bold">Full name</label>
                    <ClearableInput ref={nameRef} id="v-name" autoComplete="name" placeholder="Your full name" value={f.name} onValueChange={setVal("name")} onBlur={blur("name")} {...aria("name")} />
                    {err("name")}
                  </div>
                  <div>
                    <label htmlFor="v-email" className="mb-1.5 block text-[13.5px] font-bold">Email address</label>
                    <ClearableInput id="v-email" type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" value={f.email} onValueChange={setVal("email")} onBlur={blur("email")} {...aria("email")} />
                    {err("email")}
                  </div>
                  <div>
                    <label htmlFor="v-interest" className="mb-1.5 block text-[13.5px] font-bold">Area of interest</label>
                    <MorphSelect id="v-interest" value={f.interest} onChange={(v) => setF((p) => ({ ...p, interest: v }))} options={volunteerInterests} placeholder="Select an area" invalid={!!show("interest")} describedBy={show("interest") ? "v-interest-err" : undefined} onBlur={blur("interest")} />
                    {err("interest")}
                  </div>
                  <div>
                    <label htmlFor="v-message" className="mb-1.5 flex justify-between text-[13.5px] font-bold">
                      Message <span className="font-medium text-ink/45">Optional · {f.message.length}/600</span>
                    </label>
                    <textarea id="v-message" rows={3} className="field resize-none" placeholder="Tell us a little about yourself" value={f.message} onChange={set("message")} onBlur={blur("message")} {...aria("message")} />
                    {err("message")}
                  </div>
                  <div>
                    <Checkbox id="v-consent" checked={f.consent} onChange={(v) => { setVal("consent")(v); setTouched((t) => ({ ...t, consent: true })); }} invalid={!!show("consent")} describedBy={show("consent") ? "v-consent-err" : undefined}>
                      I&rsquo;m happy for the team to contact me about volunteering.
                    </Checkbox>
                    {err("consent")}
                  </div>
                  <MagneticButton type="submit" variant="forest" disabled={status !== "idle"} className="w-full">
                    <IconSwap id={status} className="text-[16px]">
                      {status === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : status === "sent" ? <Check className="h-4 w-4 text-sun" strokeWidth={3} /> : <ArrowRight className="h-4 w-4" />}
                    </IconSwap>
                    {status === "loading" ? "Sending…" : status === "sent" ? "Received" : "Sign me up"}
                  </MagneticButton>
                  <p className="text-center text-[12.5px] font-medium text-ink/45">Demo form — no data leaves your browser.</p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
