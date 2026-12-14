/**
 * Lightweight confetti burst (no library). Draws ~90 brand-coloured pieces on a
 * temporary canvas for ~1.6 s and then removes itself. Skipped entirely when the
 * visitor prefers reduced motion or the site is in lite (low frame-rate) mode.
 */
const COLORS = ["#F5C518", "#FFD84D", "#064C39", "#0A7A5C", "#D7EAE5", "#FFFFFF"];

export function confettiBurst(origin?: { x: number; y: number }) {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (document.documentElement.classList.contains("lite")) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const c = document.createElement("canvas");
  c.setAttribute("aria-hidden", "true");
  Object.assign(c.style, { position: "fixed", inset: "0", width: "100%", height: "100%", pointerEvents: "none", zIndex: "120" });
  c.width = window.innerWidth * dpr;
  c.height = window.innerHeight * dpr;
  document.body.appendChild(c);
  const ctx = c.getContext("2d");
  if (!ctx) { c.remove(); return; }
  ctx.scale(dpr, dpr);

  const ox = origin?.x ?? window.innerWidth / 2;
  const oy = origin?.y ?? window.innerHeight / 2;
  const n = window.innerWidth < 640 ? 70 : 100;
  const parts = Array.from({ length: n }, () => {
    const a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.15;
    const v = 7 + Math.random() * 9;
    return {
      x: ox, y: oy, vx: Math.cos(a) * v, vy: Math.sin(a) * v,
      w: 5 + Math.random() * 6, h: 8 + Math.random() * 8,
      r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.35,
      color: COLORS[(Math.random() * COLORS.length) | 0], round: Math.random() < 0.3,
    };
  });

  const start = performance.now();
  const DURATION = 1600;
  const frame = (t: number) => {
    const p = (t - start) / DURATION;
    ctx.clearRect(0, 0, c.width, c.height);
    for (const q of parts) {
      q.vy += 0.32; q.vx *= 0.985; q.vy *= 0.985;
      q.x += q.vx; q.y += q.vy; q.r += q.vr;
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - Math.max(0, p - 0.6) / 0.4);
      ctx.translate(q.x, q.y); ctx.rotate(q.r);
      ctx.fillStyle = q.color;
      if (q.round) { ctx.beginPath(); ctx.arc(0, 0, q.w / 2, 0, Math.PI * 2); ctx.fill(); }
      else ctx.fillRect(-q.w / 2, -q.h / 2, q.w, q.h * Math.abs(Math.cos(q.r * 2)) + 2);
      ctx.restore();
    }
    if (p < 1) requestAnimationFrame(frame);
    else c.remove();
  };
  requestAnimationFrame(frame);
}

/** Centre of an element, for aiming a burst. */
export function centerOf(el: Element | null) {
  if (!el) return undefined;
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}
