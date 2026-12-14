"use client";

import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { IconSwap } from "./ui/IconSwap";
import { credit, footerLinks, org, socials } from "@/data/site";
import { useUI } from "@/lib/ui";
import { SocialIcon } from "./ui/Icon";
import { Logo } from "./ui/Logo";
import { NewsletterForm } from "./NewsletterForm";

export function Footer() {
  const { open } = useUI();
  const year = new Date().getFullYear();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(org.email); setCopied(true); window.setTimeout(() => setCopied(false), 1800); } catch {}
  };
  return (
    <footer id="contact" className="relative overflow-hidden bg-deep pt-16 text-white sm:pt-20">
      <div aria-hidden="true" className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full border border-white/[.07]" />
      <div className="wrap relative">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr_0.7fr_1.2fr] lg:gap-10">
          <div>
            <Logo />
            <p className="mt-5 max-w-[22rem] text-[15px] leading-[1.7] text-white/65">{org.short}</p>
            <div className="mt-6 flex gap-2">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${org.name} on ${s.label}`}
                  className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-white/15 transition duration-300 hover:-translate-y-0.5 hover:bg-sun hover:text-onsun hover:ring-sun">
                  <SocialIcon name={s.icon} />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <nav key={title} aria-label={title}>
              <h2 className="text-[13px] font-bold text-sun">{title}</h2>
              <ul className="mt-4 space-y-1">
                {links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="inline-flex min-h-[40px] items-center text-[15px] text-white/70 transition hover:translate-x-1 hover:text-white">{l.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h2 className="text-[13px] font-bold text-sun">Contact</h2>
            <ul className="mt-4 space-y-3 text-[15px] text-white/70">
              <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 flex-none text-sun" aria-hidden="true" />{org.address}</li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 flex-none text-sun" aria-hidden="true" />
                <a href={`mailto:${org.email}`} className="min-w-0 break-all hover:text-white">{org.email}</a>
                <button type="button" onClick={copy} aria-label={copied ? "Email copied" : "Copy email address"} className="-mt-2.5 grid h-10 w-10 flex-none place-items-center rounded-full text-white/60 transition hover:bg-white/10 hover:text-sun">
                  <IconSwap id={copied ? "y" : "n"} className="text-[16px]">
                    {copied ? <Check className="h-4 w-4 text-sun" strokeWidth={3} /> : <Copy className="h-4 w-4" />}
                  </IconSwap>
                </button>
                <span className="sr-only" aria-live="polite">{copied ? "Email address copied" : ""}</span>
              </li>
              <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 flex-none text-sun" aria-hidden="true" /><a href={`tel:${org.phone.replace(/\s/g, "")}`} className="hover:text-white">{org.phone}</a></li>
            </ul>
            <p className="mt-6 text-[14px] text-white/60">Get field updates in your inbox:</p>
            <div className="mt-3"><NewsletterForm dark compact /></div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-white/10 py-7 pb-[max(28px,env(safe-area-inset-bottom))] text-[13px] font-medium text-white/50 md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-x-8">
          <p>© {year} {org.legalName}. All rights reserved.</p>
          <div className="flex gap-5">
            <button type="button" onClick={() => open({ kind: "legal", title: "Privacy Policy" })} className="btn-nowrap min-h-[40px] hover:text-white">Privacy Policy</button>
            <button type="button" onClick={() => open({ kind: "legal", title: "Terms of Use" })} className="btn-nowrap min-h-[40px] hover:text-white">Terms of Use</button>
          </div>
          <a href={credit.url} target="_blank" rel="noopener" className="group inline-flex items-center gap-2 text-white/55 transition hover:text-white">
            <span className="h-px w-6 bg-sun/60 transition-all duration-500 group-hover:w-10" aria-hidden="true" />
            {credit.text}
            <ArrowUpRight className="h-3.5 w-3.5 text-sun transition-transform group-hover:rotate-45" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
