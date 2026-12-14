"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { team, type TeamMember } from "@/data/site";
import { useLowMotion } from "@/lib/perf";
import { MagneticButton } from "./ui/MagneticButton";
import { Reveal } from "./ui/Reveal";
import { SampleNote, SectionLabel } from "./ui/SectionLabel";
import { TextReveal } from "./ui/TextReveal";

// Avatar fills: shades of the one brand hue, plus the sun accent
const tones = [
  "bg-forest text-sun",
  "bg-[#0A7A5C] text-white",
  "bg-sun text-onsun",
  "bg-[#063A2C] text-mint",
];

function Avatar({ m, size = 56, className = "" }: { m: TeamMember; size?: number; className?: string }) {
  return (
    <span
      className={`grid flex-none place-items-center rounded-full font-serif font-semibold ring-[3px] ring-cream ${tones[m.tone]} ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
    >
      {m.initials}
    </span>
  );
}

/** Overlapping avatars. Fade in together as one group; hover (or tap) spreads them apart with names. */
function AvatarGroup() {
  const low = useLowMotion();
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState<number | null>(null);
  // Size the group so the spread state always fits the screen (6 circles incl. "+40")
  const [size, setSize] = useState(56);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const set = () => setSize(mq.matches ? 46 : 56);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);
  const gap = size === 46 ? 4 : 8;
  const lastPointer = useRef<string>("");
  const overlap = -Math.round(size * 0.3);
  return (
    <div className="mt-9">
      <motion.button
        type="button"
        aria-expanded={open}
        aria-label={open ? "Collapse team avatars" : "Show the whole team"}
        onPointerDown={(e) => { lastPointer.current = e.pointerType; }}
        // Mouse users get hover; touch and keyboard users toggle with a tap / Enter
        onClick={() => { if (lastPointer.current !== "mouse") setOpen((o) => !o); lastPointer.current = ""; }}
        onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
        onPointerLeave={(e) => { if (e.pointerType === "mouse") { setOpen(false); setHover(null); } }}
        className="group flex items-center rounded-full py-2 pr-2"
        initial={low ? false : { opacity: 0, x: -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        {team.map((m, i) => (
          <motion.span
            key={m.name}
            className="relative block"
            style={{ zIndex: hover === i ? 20 : team.length - i }}
            animate={{ marginLeft: i === 0 ? 0 : open ? gap : overlap }}
            transition={{ type: "spring", stiffness: 380, damping: 26, delay: open ? i * 0.03 : (team.length - i) * 0.02 }}
            onPointerEnter={() => setHover(i)}
            onPointerLeave={() => setHover(null)}
          >
            {/* only the visual lifts; the hover area stays put so the pointer never "falls off" */}
            <motion.span className="block" animate={{ y: hover === i && open ? -6 : 0 }} transition={{ type: "spring", stiffness: 420, damping: 24 }}>
              <Avatar m={m} size={size} />
            </motion.span>
            <AnimatePresence>
              {open && hover === i && (
                <motion.span
                  initial={{ opacity: 0, y: 6, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.95 }}
                  className="btn-nowrap pointer-events-none absolute -top-11 left-1/2 -translate-x-1/2 rounded-lg bg-night px-2.5 py-1.5 text-[12.5px] font-bold text-white shadow-float"
                >
                  {m.name.split(" ")[0]} · {m.role.split(" ")[0]}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.span>
        ))}
        <motion.span
          animate={{ marginLeft: open ? gap : overlap }}
          style={{ width: size, height: size }}
          className="relative z-0 grid flex-none place-items-center rounded-full bg-sage text-[13px] font-bold text-heading ring-[3px] ring-cream"
        >
          +40
        </motion.span>
      </motion.button>
      <p className="mt-1 text-[13.5px] font-medium text-ink/65">
        <Users className="mr-2 inline h-4 w-4 align-[-3px] text-heading" aria-hidden="true" />
        Staff and volunteers on the ground. <span className="hidden sm:inline">Hover to meet them.</span><span className="sm:hidden">Tap to meet them.</span>
      </p>
    </div>
  );
}

/** Stack of profile cards. Hover fans the stack; clicking or tapping brings the next card to the front. */
function CardStack() {
  const low = useLowMotion();
  const [order, setOrder] = useState(team.slice(0, 4).map((_, i) => i));
  const [fan, setFan] = useState(false);
  const next = () => setOrder((o) => [...o.slice(1), o[0]]);

  return (
    <div
      className="relative mx-auto h-[340px] w-full max-w-[340px] sm:h-[360px]"
      onPointerEnter={(e) => e.pointerType === "mouse" && setFan(true)}
      onPointerLeave={() => setFan(false)}
    >
      {order.map((idx, pos) => {
        const m = team[idx];
        const depth = order.length - 1 - pos;
        const fanned = { rotate: (pos - 1.5) * 9, x: (pos - 1.5) * 46, y: Math.abs(pos - 1.5) * 10 };
        const stacked = { rotate: pos === 0 ? 0 : (pos % 2 ? 4 : -4) * pos * 0.6, x: 0, y: pos * 12 };
        const t = fan && !low ? fanned : stacked;
        return (
          <motion.button
            key={m.name}
            type="button"
            onClick={next}
            aria-label={pos === 0 ? `${m.name}, ${m.role}. Show next team member` : undefined}
            tabIndex={pos === 0 ? 0 : -1}
            aria-hidden={pos !== 0}
            className="absolute inset-x-0 top-0 mx-auto flex h-[300px] w-[88%] flex-col rounded-[26px] bg-card p-6 text-left shadow-lift ring-1 ring-ink/5"
            style={{ zIndex: 10 + depth }}
            animate={{ ...t, scale: 1 - pos * 0.04, opacity: pos > 3 ? 0 : 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            whileTap={{ scale: 0.97 }}
          >
            <Avatar m={m} size={64} />
            <span className="mt-5 block font-serif text-[24px] leading-tight text-heading">{m.name}</span>
            <span className="mt-1 block text-[13.5px] font-bold text-ink/60">{m.role}</span>
            <span className="mt-3 block text-[14.5px] font-medium leading-relaxed text-ink/70">{m.bio}</span>
            {pos === 0 && (
              <span className="btn-nowrap mt-auto inline-flex items-center gap-1.5 text-[13px] font-bold text-heading">
                Next <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            )}
          </motion.button>
        );
      })}
    </div>
  );
}

export function Team() {
  return (
    <section id="team" className="overflow-hidden bg-cream py-20 sm:py-28 lg:py-32">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <Reveal><SectionLabel>Meet the team</SectionLabel></Reveal>
          <TextReveal text="The *people* behind the work." className="h-section mt-5 text-heading" />
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-[32rem] text-[16.5px] leading-[1.7] text-ink/70">
              A small core team, a large circle of volunteers, and community leaders who{" "}
              <span className="mark font-semibold text-ink">make the real decisions</span>.
            </p>
          </Reveal>
          <AvatarGroup />
          <Reveal delay={0.15} className="mt-8">
            <MagneticButton href="#volunteer" variant="forest">
              Join the team <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </Reveal>
          <div className="mt-6"><SampleNote>Names, roles and bios are placeholders.</SampleNote></div>
        </div>
        <Reveal delay={0.1}>
          <CardStack />
        </Reveal>
      </div>
    </section>
  );
}
