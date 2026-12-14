"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

/**
 * Dropdown that morphs: the closed field grows into the option panel (shared layout),
 * and closes back into the field. Full keyboard support (↑ ↓ Home End Enter Esc, type-ahead).
 */
export function MorphSelect({
  id, value, onChange, options, placeholder = "Select…", invalid = false, describedBy, onBlur,
}: {
  id: string; value: string; onChange: (v: string) => void; options: string[]; placeholder?: string;
  invalid?: boolean; describedBy?: string; onBlur?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const listId = useId();
  const layout = useId();

  useEffect(() => {
    if (!open) return;
    setActive(Math.max(0, options.indexOf(value)));
    const onDoc = (e: PointerEvent) => { if (!wrap.current?.contains(e.target as Node)) close(false); };
    document.addEventListener("pointerdown", onDoc);
    return () => document.removeEventListener("pointerdown", onDoc);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const close = (refocus = true) => { setOpen(false); onBlur?.(); if (refocus) btn.current?.focus(); };
  const pick = (i: number) => { onChange(options[i]); close(); };

  const onKey = (e: React.KeyboardEvent) => {
    if (!open && ["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) { e.preventDefault(); setOpen(true); return; }
    if (!open) return;
    if (e.key === "Escape") { e.preventDefault(); close(); }
    else if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(options.length - 1, a + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
    else if (e.key === "Home") { e.preventDefault(); setActive(0); }
    else if (e.key === "End") { e.preventDefault(); setActive(options.length - 1); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(active); }
    else if (e.key === "Tab") close(false);
    else if (e.key.length === 1) {
      const i = options.findIndex((o) => o.toLowerCase().startsWith(e.key.toLowerCase()));
      if (i >= 0) setActive(i);
    }
  };

  return (
    <div ref={wrap} className="relative" onKeyDown={onKey}>
      <motion.div layoutId={layout} className="rounded-xl" style={{ borderRadius: 12 }}>
        <button
          ref={btn}
          id={id}
          type="button"
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listId}
          aria-activedescendant={open ? `${listId}-${active}` : undefined}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          onClick={() => setOpen((o) => !o)}
          className="field flex items-center justify-between gap-3 text-left"
        >
          <span className={`truncate ${value ? "" : "text-ink/45"}`}>{value || placeholder}</span>
          <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ type: "spring", stiffness: 400, damping: 28 }}>
            <ChevronDown className="h-[18px] w-[18px] text-heading" aria-hidden="true" />
          </motion.span>
        </button>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={listId}
            role="listbox"
            aria-labelledby={id}
            initial={{ opacity: 0, y: -6, scaleY: 0.6, clipPath: "inset(0 0 100% 0 round 14px)" }}
            animate={{ opacity: 1, y: 0, scaleY: 1, clipPath: "inset(0 0 0% 0 round 14px)" }}
            exit={{ opacity: 0, y: -6, scaleY: 0.7, clipPath: "inset(0 0 100% 0 round 14px)" }}
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
            style={{ originY: 0 }}
            className="absolute inset-x-0 top-[calc(100%+6px)] z-30 overflow-hidden rounded-[14px] bg-card p-1.5 shadow-lift ring-1 ring-ink/10"
          >
            {options.map((o, i) => {
              const sel = o === value;
              return (
                <li
                  key={o}
                  id={`${listId}-${i}`}
                  role="option"
                  aria-selected={sel}
                  onPointerEnter={() => setActive(i)}
                  onClick={() => pick(i)}
                  className={`relative flex min-h-[44px] cursor-pointer items-center justify-between gap-3 rounded-[10px] px-3 text-[15px] font-medium transition-colors ${i === active ? "text-heading" : "text-ink/80"}`}
                >
                  {i === active && <motion.span layoutId={`${layout}-hl`} className="absolute inset-0 -z-0 rounded-[10px] bg-sage" transition={{ type: "spring", stiffness: 500, damping: 38 }} />}
                  <span className="relative">{o}</span>
                  {sel && <Check className="relative h-4 w-4 text-heading" aria-hidden="true" />}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
