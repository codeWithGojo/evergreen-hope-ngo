"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { useId, useState } from "react";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Newsletter signup with validation and an honestly-labelled simulated response. */
export function NewsletterForm({ dark = false, compact = false }: { dark?: boolean; compact?: boolean }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "loading" | "done">("idle");
  const [msg, setMsg] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) { setState("error"); setMsg("Please enter your email address."); return; }
    if (!emailRe.test(email.trim())) { setState("error"); setMsg("That email doesn't look right — please check it."); return; }
    setState("loading");
    setTimeout(() => setState("done"), 1100);
  };

  if (state === "done")
    return (
      <motion.div role="status" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`flex gap-3 rounded-2xl p-4 text-[14px] leading-relaxed ${dark ? "bg-white/10 text-white/85" : "bg-card text-ink/80"}`}>
        <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-sun text-onsun"><Check className="h-4 w-4" strokeWidth={3} /></span>
        <span>
          <strong>Simulated response.</strong> Your email passed validation, but this demo isn&rsquo;t connected to a mailing
          service, so you have not been subscribed.{" "}
          <button type="button" onClick={() => { setState("idle"); setEmail(""); }} className="font-bold underline underline-offset-2">Try again</button>
        </span>
      </motion.div>
    );

  return (
    <form onSubmit={submit} noValidate aria-label="Newsletter signup">
      <label htmlFor={id} className="sr-only">Email address</label>
      <div className={`flex gap-2 ${compact ? "" : "flex-col xs:flex-row"}`}>
        <input
          id={id}
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => { setEmail(e.target.value); if (state === "error") setState("idle"); }}
          aria-invalid={state === "error"}
          aria-describedby={state === "error" ? `${id}-err` : undefined}
          className={`field flex-1 ${dark ? "!border-white/15 !bg-white/10 !text-white placeholder:!text-white/45" : ""} ${compact ? "!py-3" : ""}`}
        />
        <button
          type="submit"
          disabled={state === "loading"}
          aria-label={compact ? "Subscribe" : undefined}
          className={`inline-flex min-h-[48px] flex-none items-center justify-center gap-2 rounded-full bg-sun font-bold text-onsun transition hover:bg-[#ffd43b] active:scale-95 disabled:opacity-70 ${compact ? "w-12" : "px-6"}`}
        >
          {state === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : compact ? <ArrowRight className="h-4 w-4" /> : <>Subscribe <ArrowRight className="h-4 w-4" /></>}
        </button>
      </div>
      <AnimatePresence>
        {state === "error" && (
          <motion.p id={`${id}-err`} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className={`mt-2 text-[13px] font-semibold ${dark ? "text-[#ffb4a8]" : "text-[#b42318]"}`}>
            {msg}
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}
