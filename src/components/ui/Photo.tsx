"use client";

import { useEffect, useRef, useState } from "react";
import { img } from "@/data/site";

/** Responsive, lazy photo with an on-brand fallback if the image cannot load. */
export function Photo({
  id, alt, className = "", sizes = "(max-width: 768px) 90vw, 33vw", priority = false, imgClassName = "",
}: { id: string; alt: string; className?: string; sizes?: string; priority?: boolean; imgClassName?: string }) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  // Catch images that failed before React hydrated (onError would have been missed)
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, []);
  return (
    <div className={`relative overflow-hidden bg-forest/20 ${failed ? "img-fallback" : ""} ${className}`}>
      {!failed && (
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
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}
        />
      )}
      {failed && <span className="sr-only">{alt}</span>}
    </div>
  );
}
