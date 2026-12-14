"use client";

import { ArrowRight, CalendarDays, Info, MapPin, PlugZap, Users } from "lucide-react";
import { scrollToId, useUI, type ModalState } from "@/lib/ui";
import { Photo } from "./ui/Photo";
import { MagneticButton } from "./ui/MagneticButton";
import { org } from "@/data/site";
import { GalleryViewer } from "./GalleryViewer";

export function ModalBody({ state }: { state: Exclude<ModalState, null> }) {
  const { close, setInterest } = useUI();

  if (state.kind === "donate") {
    return (
      <div className="px-6 pb-2 pt-8 sm:px-8">
        <span className="eyebrow bg-sun/25 text-ink"><PlugZap className="h-3.5 w-3.5" /> Demo checkout</span>
        <h2 className="mt-4 font-serif text-[32px] leading-[1.05] text-heading">Thank you for choosing to give.</h2>
        <div className="mt-6 rounded-2xl bg-card p-5 ring-1 ring-ink/10">
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-sm font-semibold text-ink/60">Selected gift</span>
            <span className="font-serif text-[40px] leading-none text-heading">${state.amount.toLocaleString()}</span>
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-ink/10 pt-3 text-sm">
            <span className="text-ink/60">Frequency</span>
            <span className="font-bold">{state.frequency === "monthly" ? "Monthly" : "One-time"}</span>
          </div>
        </div>
        <div className="mt-4 flex gap-3 rounded-2xl bg-sage/70 p-4 text-[14.5px] leading-relaxed text-heading">
          <Info className="mt-0.5 h-5 w-5 flex-none" />
          <p>
            <strong>Payment integration is not connected.</strong> This is a design demonstration: no payment
            details are collected, no transaction has taken place and no money has moved. Connect a provider
            such as Paystack, Flutterwave or Stripe to accept real donations.
          </p>
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <MagneticButton variant="forest" onClick={close} className="flex-1">Got it</MagneticButton>
          <MagneticButton variant="outline" className="flex-1" onClick={() => { close(); setTimeout(() => scrollToId("volunteer"), 250); }}>
            Volunteer instead
          </MagneticButton>
        </div>
      </div>
    );
  }

  if (state.kind === "gallery") return <GalleryViewer items={state.items} start={state.index} />;

  if (state.kind === "legal") {
    return (
      <div className="px-6 pb-2 pt-10 sm:px-8">
        <h2 className="font-serif text-[30px] text-heading">{state.title}</h2>
        <p className="mt-4 leading-relaxed text-ink/75">
          This is a placeholder for {org.legalName}&rsquo;s {state.title.toLowerCase()}. Add your organisation&rsquo;s
          reviewed legal text here before launch. This demo site does not collect, store or send personal data.
        </p>
        <MagneticButton variant="forest" onClick={close} className="mt-6 w-full">Close</MagneticButton>
      </div>
    );
  }

  const item = state.item;
  const isCampaign = state.kind === "campaign";
  return (
    <div>
      <Photo id={item.image} alt={item.alt} className="aspect-[16/10] w-full sm:rounded-t-[28px]" sizes="560px" />
      <div className="px-6 pb-2 pt-6 sm:px-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="eyebrow bg-sage text-heading">{item.category}</span>
          {item.sample && <span className="eyebrow bg-sun/25 text-ink/70">Sample content</span>}
        </div>
        <h2 className="mt-3 font-serif text-[30px] leading-[1.08] text-heading">{item.title}</h2>

        {isCampaign && (
          <div className="mt-4 grid grid-cols-3 gap-2 text-[13px] font-medium">
            {[
              { I: CalendarDays, v: state.item.date },
              { I: MapPin, v: state.item.location },
              { I: Users, v: `${state.item.volunteers} volunteers` },
            ].map(({ I, v }) => (
              <div key={v} className="flex flex-col gap-1 rounded-xl bg-card p-3 ring-1 ring-ink/10">
                <I className="h-4 w-4 text-heading" aria-hidden="true" />
                <span className="font-semibold leading-tight">{v}</span>
              </div>
            ))}
          </div>
        )}

        <div className="mt-4 space-y-3 leading-relaxed text-ink/75">
          {item.body.map((p) => <p key={p}>{p}</p>)}
        </div>

        {item.meta && (
          <dl className="mt-5 grid grid-cols-2 gap-3">
            {item.meta.map((m) => (
              <div key={m.label} className="rounded-xl bg-sage/60 p-3">
                <dt className="text-xs font-semibold text-heading/70">{m.label}</dt>
                <dd className="font-bold text-heading">{m.value}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          {isCampaign ? (
            <>
              <MagneticButton
                variant="forest" className="flex-1"
                onClick={() => { setInterest(state.item.interest); close(); setTimeout(() => scrollToId("volunteer"), 250); }}
              >
                Register interest <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton variant="outline" className="flex-1" onClick={() => { close(); setTimeout(() => scrollToId("donate"), 250); }}>
                Support with a gift
              </MagneticButton>
            </>
          ) : (
            <MagneticButton variant="forest" className="flex-1" onClick={() => { close(); setTimeout(() => scrollToId("donate"), 250); }}>
              Support this work <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          )}
        </div>
      </div>
    </div>
  );
}
