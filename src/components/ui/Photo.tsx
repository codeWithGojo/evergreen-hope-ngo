"use client";

import { useEffect, useRef, useState } from "react";
import { img } from "@/data/site";

/**
 * Responsive, lazy photo.
 * While loading it shows a shimmering skeleton; once decoded the image reveals
 * (fade + gentle settle from 1.04 scale). If the image can't load, an on-brand
 * fallback panel replaces it.
 */
export function Photo({
  id, alt, className = "", sizes = "(max-width: 768px) 90vw, 33vw", priority = false, imgClassName = "",
}: { id: string; alt: string; className?: string; sizes?: string; priority?: boolean; imgClassName?: string }) {
  const [state, setState] = useState<"loading" | "loaded" | "failed">("loading");
  const ref = useRef<HTMLImageElement>(null);

  // Catch images that finished (or failed) before React hydrated
  useEffect(() => {
    const el = ref.current;
    if (el?.complete) setState(el.naturalWidth > 0 ? "loaded" : "failed");
  }, []);

  return (
    <div
      className={`relative overflow-hidden ${state === "loading" ? "skeleton" : ""} ${state === "failed" ? "img-fallback" : ""} ${className}`}
      aria-busy={state === "loading"}
    >
      {state !== "failed" && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={ref}
          src={img(id, 900)}
          srcSet={`${img(id, 480)} 480w, ${img(id, 800)} 800w, ${img(id, 1200)} 1200w`}
          sizes={sizes}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          onLoad={() => setState("loaded")}
          onError={() => setState("failed")}
          className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-soft ${
            state === "loaded" ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
          } ${imgClassName}`}
        />
      )}
      {state === "failed" && <span className="sr-only">{alt}</span>}
    </div>
  );
}
