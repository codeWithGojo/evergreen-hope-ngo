"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { ClearableInput } from "./ui/ClearableInput";
import { IconSwap } from "./ui/IconSwap";
import { SuccessCheck } from "./ui/SuccessCheck";
import { useShake } from "./ui/useShake";
import { centerOf, confettiBurst } from "./ui/confetti";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Newsletter signup with validation, shake-on-error and an honestly-labelled simulated response. */
export function NewsletterForm({ dark = false, compact = false }: { dark?: boolean; compact?: boolean }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "loading" | "sent" | "done">("idle");
  const [msg, setMsg] = useState("");
  const [formRef, shake] = useShake<HTMLFormElement>();
  const doneRef = useRef<HTMLDivElement>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) { setState("error"); setMsg("Please enter your email address."); shake(); return; }
    if (!emailRe.test(email.trim())) { setState("error"); setMsg("That email doesn't look right — please check it."); shake(); return; }
    setState("loading");
    setTimeout(() => setState("sent"), 900);
    setTimeout(() => setState("done"), 1400);
  };

  useEffect(() => {
    if (state === "done" && !compact) window.setTimeout(() => confettiBurst(centerOf(doneRef.current)), 200);
  }, [state, compact]);

  if (state === "done")
    return (
      <motion.div
        ref={doneRef}
        role="status"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className={`flex items-start gap-3 rounded-2xl p-4 text-[14px] font-medium leading-relaxed ${dark ? "bg-white/10 text-white/85" : "bg-card text-ink/80"}`}
      >
        <SuccessCheck size={36} className="flex-none" />
        <span>
          <strong>Simulated response.</strong> Your email passed validation, but this demo isn&rsquo;t connected to a mailing
          service, so you have not been subscribed.{" "}
          <button type="button" onClick={() => { setState("idle"); setEmail(""); }} className="font-bold underline underline-offset-2">
            Try again
          </button>
        </span>
      </motion.div>
    );

  const busy = state === "loading" || state === "sent";

  return (
    <form ref={formRef} onSubmit={submit} noValidate aria-label="Newsletter signup">
      <label htmlFor={id} className="sr-only">Email address</label>
      <div className={`flex gap-2 ${compact ? "" : "flex-col xs:flex-row"}`}>
        <ClearableInput
          id={id}
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="Enter your email"
          value={email}
          onValueChange={(v) => { setEmail(v); if (state === "error") setState("idle"); }}
          aria-invalid={state === "error"}
          aria-describedby={state === "error" ? `${id}-err` : undefined}
          className="min-w-0 flex-1"
          inputClassName={`${dark ? "!border-white/15 !bg-white/10 !text-white placeholder:!text-white/50" : ""} ${compact ? "!py-3" : ""}`}
        />
        <motion.button
          type="submit"
          disabled={busy}
          whileTap={{ scale: 0.95 }}
          aria-label={compact ? "Subscribe" : undefined}
          className={`btn-nowrap inline-flex min-h-[48px] flex-none items-center justify-center gap-2 rounded-full bg-sun font-bold text-onsun shadow-sun transition-colors hover:bg-[#ffd43b] disabled:opacity-80 ${compact ? "w-12" : "px-6"}`}
        >
          {!compact && (state === "sent" ? "Done" : state === "loading" ? "Sending" : "Subscribe")}
          <IconSwap id={state === "loading" ? "l" : state === "sent" ? "s" : "a"} className="text-[16px]">
            {state === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : state === "sent" ? <Check className="h-4 w-4" strokeWidth={3} /> : <ArrowRight className="h-4 w-4" />}
          </IconSwap>
        </motion.button>
      </div>
      <AnimatePresence>
        {state === "error" && (
          <motion.p id={`${id}-err`} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className={`mt-2 text-[13px] font-semibold ${dark ? "text-[#ffb4a8]" : "text-[#b42318] dark:text-[#ff9b8f]"}`}>
            {msg}
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}
