export function SectionLabel({ children, tone = "light" }: { children: React.ReactNode; tone?: "light" | "dark" | "sun" }) {
  const t = {
    light: "bg-sage text-heading",
    dark: "bg-white/10 text-mint ring-1 ring-white/15",
    sun: "bg-sun/20 text-ink",
  }[tone];
  return (
    <span className={`eyebrow ${t}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${tone === "dark" ? "bg-sun" : "bg-forest"}`} />
      {children}
    </span>
  );
}

export function SampleNote({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`text-[12.5px] font-medium ${dark ? "text-white/55" : "text-ink/50"}`}>
      <span className={`mr-1.5 inline-block rounded px-1.5 py-0.5 text-[11px] font-bold ${dark ? "bg-white/10 text-sun" : "bg-sun/25 text-ink/70"}`}>Demo data</span>
      {children}
    </p>
  );
}
