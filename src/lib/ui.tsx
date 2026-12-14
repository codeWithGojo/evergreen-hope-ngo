"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { Detail, Campaign, GalleryItem } from "@/data/site";
import { Modal } from "@/components/Modal";
import { ModalBody } from "@/components/ModalBody";

export type ModalState =
  | { kind: "donate"; amount: number; frequency: "once" | "monthly" }
  | { kind: "detail"; item: Detail }
  | { kind: "campaign"; item: Campaign }
  | { kind: "legal"; title: string }
  | { kind: "gallery"; items: GalleryItem[]; index: number }
  | null;

type UI = {
  open: (m: Exclude<ModalState, null>) => void;
  close: () => void;
  interest: string;
  setInterest: (s: string) => void;
  menuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
};

const Ctx = createContext<UI | null>(null);

export function UIProvider({ children }: { children: ReactNode }) {
  const [modal, setModal] = useState<ModalState>(null);
  const [interest, setInterest] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const open = useCallback((m: Exclude<ModalState, null>) => setModal(m), []);
  const close = useCallback(() => setModal(null), []);
  const value = useMemo(
    () => ({ open, close, interest, setInterest, menuOpen, setMenuOpen }),
    [open, close, interest, menuOpen]
  );

  const label =
    modal?.kind === "donate" ? "Donation summary"
    : modal?.kind === "legal" ? modal.title
    : modal?.kind === "gallery" ? "Project photo viewer"
    : modal ? modal.item.title : "";

  return (
    <Ctx.Provider value={value}>
      {children}
      <Modal open={!!modal} onClose={close} label={label} wide={modal?.kind === "gallery"}>
        {modal && <ModalBody state={modal} />}
      </Modal>
    </Ctx.Provider>
  );
}

export function useUI() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useUI must be used inside UIProvider");
  return c;
}

/** Smoothly scrolls to an in-page anchor, respecting reduced motion. */
export function scrollToId(id: string) {
  const el = document.getElementById(id.replace("#", ""));
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}
