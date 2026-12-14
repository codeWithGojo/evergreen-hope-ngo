import { ArrowUpRight } from "lucide-react";

/**
 * "Learn more" affordance. Hover (on the closest `.group`): underline draws in,
 * the circle fills with sun-yellow and the arrow slides out and back in.
 */
export function LearnMore({ label = "Learn more", tone = "light" }: { label?: string; tone?: "light" | "dark" }) {
  const text = tone === "dark" ? "text-sun" : "text-heading";
  const ring = tone === "dark" ? "ring-sun/40" : "ring-heading/25";
  return (
    <span className={`btn-nowrap inline-flex min-h-[44px] items-center gap-2.5 text-[14px] font-bold ${text}`}>
      <span className="relative">
        {label}
        <span aria-hidden="true" className="absolute -bottom-0.5 left-0 h-[1.5px] w-full origin-right scale-x-0 bg-current transition-transform duration-500 ease-soft group-hover:origin-left group-hover:scale-x-100" />
      </span>
      <span aria-hidden="true" className={`relative grid h-9 w-9 place-items-center overflow-hidden rounded-full ring-1 ${ring} transition-colors duration-300 group-hover:bg-sun group-hover:ring-sun`}>
        <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-soft group-hover:-translate-y-6 group-hover:translate-x-6 group-hover:text-onsun" />
        <ArrowUpRight className="absolute h-4 w-4 -translate-x-6 translate-y-6 text-onsun transition-transform duration-500 ease-soft group-hover:translate-x-0 group-hover:translate-y-0" />
      </span>
    </span>
  );
}
