"use client";

import React, { useEffect, useRef, useState, type ReactNode } from "react";
import { Rocket, Code2, SearchCheck, CloudUpload, Check, Plus } from "lucide-react";

const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Thin brand-coloured bar that fills as the page scrolls */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      if (ref.current) ref.current.style.transform = `scaleX(${Math.min(1, p)})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div className="sd-progress" ref={ref} aria-hidden="true" />;
}

/** Adds the "in" class once the element scrolls into view */
export function Reveal({
  children,
  delay = 0,
  className = "",
  variant = "up",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  variant?: "up" | "left" | "fade";
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced()) return el.classList.add("in");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`sd-reveal sd-${variant} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/** Number that counts up when visible */
export function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLElement>(null);
  const [n, setN] = useState(reduced() ? to : 0);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return setN(to), undefined;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / 1300);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <strong ref={ref}>{n}</strong>;
}

/** Card with a soft light that follows the cursor */
export function Spotlight({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`sd-spot ${className}`}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
    >
      {children}
    </div>
  );
}

/** Image that drifts slightly against the scroll */
export function Parallax({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reduced()) return;
    const onScroll = () => {
      const el = ref.current;
      if (el) el.style.transform = `translateY(${Math.min(60, window.scrollY * 0.08)}px) scale(1.08)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div ref={ref} className="sd-parallax">
      {children}
    </div>
  );
}

/** Sticky section tabs that highlight the section being read */
export function SectionTabs({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-35% 0px -60% 0px" }
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);
  return (
    <nav className="sd-tabs-inner" aria-label="On this page">
      {items.map((i) => (
        <a key={i.id} href={`#${i.id}`} className={active === i.id ? "on" : ""}>
          {i.label}
        </a>
      ))}
    </nav>
  );
}

/** 3D tilt with a moving glare, for hero imagery */
export function Tilt({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || reduced()) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transition = "transform .08s linear";
    el.style.transform = `perspective(1100px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg)`;
    el.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
  };
  const leave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transition = "transform .8s cubic-bezier(.2,.7,.2,1)";
    el.style.transform = "perspective(1100px) rotateX(0) rotateY(0)";
  };
  return (
    <div ref={ref} className="sd-tilt" onMouseMove={move} onMouseLeave={leave}>
      {children}
      <span className="sd-glare" aria-hidden="true" />
    </div>
  );
}

/** Button wrapper that is gently pulled toward the cursor */
export function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  return (
    <span
      ref={ref}
      className="sd-mag"
      onMouseMove={(e) => {
        const el = ref.current;
        if (!el || reduced()) return;
        const r = el.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${x * 0.22}px, ${y * 0.3}px)`;
      }}
      onMouseLeave={() => {
        if (ref.current) ref.current.style.transform = "translate(0,0)";
      }}
    >
      {children}
    </span>
  );
}

const ICONS = { rocket: Rocket, code: Code2, test: SearchCheck, deploy: CloudUpload };

export type Stage = {
  title: string;
  sub: string;
  desc: string;
  icon: keyof typeof ICONS;
  does: string[];
  output: string;
};

/** Interactive delivery lifecycle: auto-advances, click to jump, hover to pause */
export function ProcessExplorer({ stages }: { stages: Stage[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const cur = stages[i];
  const Icon = ICONS[cur.icon];
  return (
    <div
      className={`sd-ex ${paused ? "paused" : ""}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="sd-ex-list" role="tablist" aria-label="Delivery stages">
        {stages.map((s, idx) => {
          const I = ICONS[s.icon];
          const on = idx === i;
          return (
            <button
              key={s.title}
              role="tab"
              aria-selected={on}
              className={`sd-ex-tab ${on ? "on" : ""} ${idx < i ? "done" : ""}`}
              onClick={() => setI(idx)}
            >
              <span className="sd-ex-ic">{idx < i ? <Check size={18} strokeWidth={3} /> : <I size={18} />}</span>
              <span className="sd-ex-txt">
                <b>{s.title}</b>
                <small>{s.sub}</small>
              </span>
              {on && (
                <i
                  key={`${i}-bar`}
                  className="sd-ex-bar"
                  onAnimationEnd={() => setI((v) => (v + 1) % stages.length)}
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="sd-ex-panel" role="tabpanel" key={i}>
        <span className="sd-ex-mark" aria-hidden="true">
          {i + 1}
        </span>
        <div className="sd-ex-head">
          <span className="sd-ex-big">
            <Icon size={26} strokeWidth={1.8} />
          </span>
          <div>
            <h3>{cur.title}</h3>
            <p className="sd-ex-sub">{cur.sub}</p>
          </div>
        </div>
        <p className="sd-ex-desc">{cur.desc}</p>
        <ul>
          {cur.does.map((d, k) => (
            <li key={d} style={{ animationDelay: `${0.12 + k * 0.08}s` }}>
              <Check size={16} strokeWidth={3} />
              {d}
            </li>
          ))}
        </ul>
        <div className="sd-ex-out">
          <span>You get</span>
          {cur.output}
        </div>
      </div>
    </div>
  );
}

/** Accessible accordion with animated height */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="sd-faq">
      {items.map((it, idx) => {
        const on = open === idx;
        return (
          <div key={idx} className={`sd-faq-item ${on ? "on" : ""}`}>
            <h3>
              <button
                aria-expanded={on}
                aria-controls={`faq-${idx}`}
                onClick={() => setOpen(on ? null : idx)}
              >
                <span>{it.q}</span>
                <span className="sd-faq-plus">
                  <Plus size={18} />
                </span>
              </button>
            </h3>
            <div id={`faq-${idx}`} className="sd-faq-body" role="region">
              <div>
                <p>{it.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}