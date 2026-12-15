"use client";

import React, { useEffect, useRef, useState } from "react";

const reduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return setSeen(true);
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && (setSeen(true), io.disconnect()),
      { threshold, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, seen };
}

/* Fade + rise once, also toggles .is-in for CSS-driven children (e.g. drawn lines) */
export function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, seen } = useInView<HTMLDivElement>(0.12);
  return (
    <div ref={ref} className={`x-reveal ${seen ? "is-in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function Counter({ to, decimals = 0, suffix = "" }: { to: number; decimals?: number; suffix?: string }) {
  const { ref, seen } = useInView<HTMLSpanElement>(0.5);
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!seen) return;
    if (reduced()) return setV(to);
    let raf = 0;
    const t0 = performance.now();
    const tick = (n: number) => {
      const t = Math.min((n - t0) / 1500, 1);
      setV(to * (1 - Math.pow(1 - t, 4)));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to]);
  return <span ref={ref}>{v.toFixed(decimals)}{suffix}</span>;
}

/* Image that drifts slightly against scroll direction */
export function Parallax({ src, alt = "", className = "" }: { src: string; alt?: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    let raf = 0;
    const update = () => {
      const r = el.getBoundingClientRect();
      const d = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      el.style.setProperty("--py", `${(-d * 40).toFixed(1)}px`);
      raf = 0;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <div ref={ref} className={`x-par ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} />
    </div>
  );
}

/* Sticky section bar with scroll-spy and reading progress */
export function SubNav({ sections, title }: { sections: { id: string; label: string }[]; title: string }) {
  const [active, setActive] = useState("");
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onScroll = () => {
      const d = document.documentElement;
      const max = d.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => { const el = document.getElementById(s.id); if (el) io.observe(el); });
    return () => { removeEventListener("scroll", onScroll); io.disconnect(); };
  }, [sections]);
  return (
    <div className="x-subnav">
      <div className="x-wrap x-subnav-in">
        <strong>{title}</strong>
        <nav aria-label="Page sections">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className={active === s.id ? "act" : ""}>{s.label}</a>
          ))}
        </nav>
      </div>
      <div ref={bar} className="x-subnav-bar" aria-hidden="true" />
    </div>
  );
}

/* Scroll-driven delivery explorer: sticky phase rail + detailed phase cards */
export type Phase = { title: string; text: string; points: string[]; outputs: string[]; duration: string; team: string[] };

export function DeliveryScroll({ steps }: { steps: Phase[] }) {
  const [active, setActive] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLElement>(null);
  const cards = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: "-42% 0px -48% 0px" }
    );
    cards.current.forEach((el) => el && io.observe(el));
    let raf = 0;
    const update = () => {
      const el = wrap.current;
      if (el && fill.current) {
        const r = el.getBoundingClientRect();
        const p = Math.min(Math.max((innerHeight * 0.5 - r.top) / r.height, 0), 1);
        fill.current.style.transform = `scaleY(${p.toFixed(3)})`;
      }
      raf = 0;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => { io.disconnect(); removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);

  const jump = (i: number) =>
    cards.current[i]?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "center" });

  return (
    <div ref={wrap} className="x-ds">
      <aside className="x-ds-side" aria-label="Delivery phases">
        <div className="x-ds-rail">
          <i className="x-ds-track" />
          <i className="x-ds-fill" ref={fill as React.RefObject<HTMLElement>} />
          <ol>
            {steps.map((s, i) => (
              <li key={s.title} className={i === active ? "act" : i < active ? "done" : ""}>
                <button onClick={() => jump(i)}>
                  <span className="node" />
                  <small>{String(i + 1).padStart(2, "0")}</small>
                  <b>{s.title}</b>
                  <em>{s.duration}</em>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className="x-ds-num" key={active} aria-hidden="true">{String(active + 1).padStart(2, "0")}</div>
      </aside>

      <div className="x-ds-main">
        {steps.map((s, i) => (
          <article
            key={s.title}
            data-i={i}
            ref={(el) => { cards.current[i] = el; }}
            className={`x-ds-card ${i === active ? "act" : ""}`}
          >
            <header>
              <span>Phase {i + 1} of {steps.length}</span>
              <span>{s.duration}</span>
            </header>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <div className="x-ds-cols">
              <div>
                <h4>What we do</h4>
                <ul className="pts">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
              <div>
                <h4>What you receive</h4>
                <ul className="out">{s.outputs.map((o) => <li key={o}>{o}</li>)}</ul>
              </div>
            </div>
            <footer>
              <span>Led by</span>
              {s.team.map((t) => <em key={t}>{t}</em>)}
            </footer>
          </article>
        ))}
      </div>
    </div>
  );
}

export function DeliveryStepper({ steps }: { steps: Phase[] }) {
  const [active, setActive] = useState(0);
  const current = steps[active] || steps[0];

  return (
    <div className="x-stepper">
      <div className="x-stepper-tabs" role="tablist" aria-label="Delivery phases">
        {steps.map((s, i) => (
          <button
            key={`${s.title}-${i}`}
            type="button"
            role="tab"
            aria-selected={i === active}
            className={`x-stepper-tab ${i === active ? "is-active" : ""}`}
            onClick={() => setActive(i)}
          >
            <span className="x-stepper-num">0{i + 1}</span>
            <span className="x-stepper-title">{s.title}</span>
            <span className="x-stepper-dur">{s.duration}</span>
          </button>
        ))}
      </div>

      <div className="x-stepper-stage" key={`${current.title}-${active}`} role="tabpanel">
        <div className="x-stepper-head">
          <div>
            <span className="x-stepper-badge">Phase 0{active + 1} · {current.duration}</span>
            <h3>{current.title}</h3>
            <p>{current.text}</p>
          </div>
          <div className="x-stepper-team">
            <span>Led by</span>
            <div className="x-stepper-chips">
              {current.team.map((t) => <em key={t}>{t}</em>)}
            </div>
          </div>
        </div>

        <div className="x-stepper-cols">
          <div className="x-stepper-col">
            <h4>What we do</h4>
            <ul>{current.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
          <div className="x-stepper-col">
            <h4>What you receive</h4>
            <ul>{current.outputs.map((o) => <li key={o}>{o}</li>)}</ul>
          </div>
        </div>
      </div>
    </div>
  );
}