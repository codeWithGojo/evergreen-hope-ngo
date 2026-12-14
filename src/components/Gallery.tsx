"use client";

import { useLowMotion } from "@/lib/perf";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { Expand, MapPin } from "lucide-react";
import { useMemo, useState } from "react";
import { gallery, galleryCategories } from "@/data/site";
import { useUI } from "@/lib/ui";
import { AnimatedHeading } from "./ui/AnimatedHeading";
import { Photo } from "./ui/Photo";
import { Reveal } from "./ui/Reveal";
import { SampleNote, SectionLabel } from "./ui/SectionLabel";

type Cat = (typeof galleryCategories)[number];

/** "Our work in pictures": filterable masonry gallery that opens a swipeable viewer. */
export function Gallery() {
  const { open } = useUI();
  const reduce = useLowMotion();
  const [cat, setCat] = useState<Cat>("All");
  const items = useMemo(() => (cat === "All" ? gallery : gallery.filter((g) => g.category === cat)), [cat]);

  return (
    <section id="gallery" className="bg-ivory py-20 sm:py-28 lg:py-32">
      <div className="wrap">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal><SectionLabel>See our work</SectionLabel></Reveal>
            <AnimatedHeading text={"Our Work,\nin *Pictures*."} className="h-section mt-5 text-heading" />
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-[32rem] text-[16.5px] leading-[1.7] text-ink/70">
                Wells, harvests, classrooms and the people behind them. Tap any photo to step through the projects.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <LayoutGroup id="gallery-filter">
              <div role="tablist" aria-label="Filter projects" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0">
                {galleryCategories.map((c) => {
                  const on = c === cat;
                  const count = c === "All" ? gallery.length : gallery.filter((g) => g.category === c).length;
                  return (
                    <button
                      key={c}
                      role="tab"
                      type="button"
                      aria-selected={on}
                      onClick={() => setCat(c)}
                      className={`relative min-h-[44px] flex-none rounded-full px-4 text-[14px] font-bold transition-colors ${on ? "text-white" : "text-ink/70 ring-1 ring-ink/15 hover:text-heading"}`}
                    >
                      {on && <motion.span layoutId="gallery-pill" className="absolute inset-0 -z-0 rounded-full bg-forest" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                      <span className="relative">{c} <span className={`ml-0.5 text-[12px] font-medium ${on ? "text-sun" : "text-ink/40"}`}>{count}</span></span>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>
          </Reveal>
        </div>

        <motion.ul layout={!reduce} className="mt-10 columns-2 gap-3 sm:gap-4 lg:columns-3 [&>li]:mb-3 sm:[&>li]:mb-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {items.map((g, n) => (
              <motion.li
                key={g.id}
                layout={!reduce}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="break-inside-avoid"
              >
                <button
                  type="button"
                  onClick={() => open({ kind: "gallery", items, index: n })}
                  className="group relative block w-full overflow-hidden rounded-[20px] text-left"
                  aria-label={`Open photo: ${g.title}`}
                >
                  <Photo
                    id={g.id}
                    alt={g.alt}
                    className={`w-full transition-transform duration-[1.2s] ease-soft group-hover:scale-[1.06] ${g.tall ? "aspect-[3/4]" : "aspect-[4/3]"}`}
                    sizes="(max-width: 1024px) 48vw, 400px"
                  />
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/10 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="absolute right-3 top-3 grid h-9 w-9 scale-75 place-items-center rounded-full bg-sun text-onsun opacity-0 transition duration-500 ease-soft group-hover:scale-100 group-hover:opacity-100">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="absolute inset-x-0 bottom-0 p-3 text-white sm:p-4">
                    <span className="text-[11.5px] font-bold text-sun">{g.category}</span>
                    <span className="mt-0.5 block font-serif text-[16px] leading-tight sm:text-[19px]">{g.title}</span>
                    <span className="mt-1 hidden items-center gap-1 text-[12px] font-medium text-white/70 sm:flex"><MapPin className="h-3.5 w-3.5" aria-hidden="true" />{g.place}</span>
                  </span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
        <div className="mt-6"><SampleNote>Photo captions and locations are sample content — swap in your own project photos.</SampleNote></div>
      </div>
    </section>
  );
}
