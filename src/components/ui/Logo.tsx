import { org } from "@/data/site";

export function Logo({ light = true }: { light?: boolean }) {
  return (
    <a href="#home" className="group flex min-h-[44px] items-center gap-2.5" aria-label={`${org.name} — back to top`}>
      <span className="relative grid h-9 w-9 place-items-center rounded-[11px] bg-sun transition-transform duration-500 ease-soft group-hover:rotate-[-8deg]">
        <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden="true">
          <path d="M16 27c-5-3.4-8.5-7.4-8.5-12A5 5 0 0 1 16 11.4 5 5 0 0 1 24.5 15c0 4.6-3.5 8.6-8.5 12z" fill="#064E3B" />
          <path d="M16 12v15" stroke="#F5C518" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </span>
      <span className={`font-serif text-[21px] font-semibold leading-none tracking-[-0.01em] ${light ? "text-white" : "text-heading"}`}>
        Evergreen<span className="italic text-sun"> Hope</span>
      </span>
    </a>
  );
}
