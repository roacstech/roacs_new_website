"use client";

import { useRef, type PointerEvent } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

/* Minimal closing CTA: one line, one button. The button leans gently toward the pointer. */
export function InsightsCta() {
  const btnRef = useRef<HTMLAnchorElement>(null);

  const onMove = (e: PointerEvent<HTMLElement>) => {
    const btn = btnRef.current;
    if (!btn || e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = btn.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    const dist = Math.hypot(dx, dy);
    const reach = 260;
    if (dist > reach) return reset();
    const pull = (1 - dist / reach) * 0.35;
    btn.style.transform = `translate(${dx * pull}px, ${dy * pull}px)`;
  };

  const reset = () => {
    if (btnRef.current) btnRef.current.style.transform = "";
  };

  return (
    <section className="in-cta" onPointerMove={onMove} onPointerLeave={reset} aria-labelledby="in-cta-title">
      <div className="in-cta-inner">
        <h2 id="in-cta-title" className="in-cta-title">
          Facing a challenge these articles don&apos;t cover?
        </h2>
        <Link ref={btnRef} href="/contact" className="in-cta-btn">
          <span>Let&apos;s talk</span>
          <ArrowUpRight size={22} aria-hidden />
        </Link>
      </div>
    </section>
  );
}

export default InsightsCta;