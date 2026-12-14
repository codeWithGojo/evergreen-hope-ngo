import {
  BookOpen, Check, Droplet, HandHeart, Home, MapPin, School, ShieldCheck, Sprout, Users, Wheat,
  type LucideProps,
} from "lucide-react";

const map = {
  map: MapPin, home: Home, book: BookOpen, check: Check, shield: ShieldCheck, users: Users,
  sprout: Sprout, droplet: Droplet, wheat: Wheat, school: School, heart: HandHeart,
} as const;

export type IconName = keyof typeof map;

export function Icon({ name, ...p }: { name: string } & LucideProps) {
  const C = map[name as IconName] ?? HandHeart;
  return <C aria-hidden="true" strokeWidth={1.75} {...p} />;
}

/** Brand marks drawn inline (no external icon dependency). */
export function SocialIcon({ name, className = "h-[18px] w-[18px]" }: { name: string; className?: string }) {
  const paths: Record<string, string> = {
    facebook: "M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v9h4v-9h3l.5-4h-3.5V8.8c0-.5.3-.8.5-.8z",
    instagram: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm5.2-1.6a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z",
    x: "M4 4h4.6l4 5.6L17.5 4H20l-6.2 7.2L20.5 20h-4.6l-4.3-6-5.2 6H4l6.4-7.4z",
    linkedin: "M5 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM3.3 9h3.4v11H3.3zM9.5 9h3.2v1.6c.5-.9 1.7-1.9 3.5-1.9 3.4 0 4 2.2 4 5.1V20h-3.4v-5.4c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V20H9.5z",
  };
  const isStroke = name === "instagram";
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor" fillRule={isStroke ? "evenodd" : undefined}>
      <path d={paths[name]} />
    </svg>
  );
}
