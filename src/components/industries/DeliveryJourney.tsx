"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, FileText, Plus } from "lucide-react";
import type { Phase } from "./IndustryEffects";

const pad = (n: number) => String(n).padStart(2, "0");

type Props = { steps: Phase[]; ctaHref?: string; ctaLabel?: string };

export default function DeliveryJourney({ steps, ctaHref = "/contact", ctaLabel = "Start a conversation" }: Props) {
  const last = steps.length - 1;
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const heads = useRef<(HTMLButtonElement | null)[]>([]);

  /* One orchestrated moment: the strip builds in once, when it scrolls into view */
  useEffect(() => {
    const el = root.current;
    if (!el || typeof IntersectionObserver === "undefined") return setSeen(true);
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && (setSeen(true), io.disconnect()),
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* Soft light that follows the cursor inside a phase */
  const spot = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const onKey = (e: React.KeyboardEvent) => {
    const i = heads.current.indexOf(e.target as HTMLButtonElement);
    if (i < 0) return;
    const map: Record<string, number> = {
      ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: last,
    };
    if (!(e.key in map)) return;
    e.preventDefault();
    const n = Math.max(0, Math.min(last, map[e.key]));
    setActive(n);
    heads.current[n]?.focus();
  };

  return (
    <div ref={root} className={`dj ${seen ? "is-in" : ""}`} onKeyDown={onKey}>
      {steps.map((s, i) => {
        const open = i === active;
        const done = i < active;
        return (
          <article
            key={s.title}
            className={`dj-col ${open ? "is-open" : ""} ${done ? "is-done" : ""}`}
            style={{ ["--i" as string]: i }}
            onClick={() => !open && setActive(i)}
            onMouseMove={spot}
          >
            <button
              ref={(el) => { heads.current[i] = el; }}
              id={`dj-h-${i}`}
              type="button"
              className="dj-head"
              aria-expanded={open}
              aria-controls={`dj-b-${i}`}
              onClick={() => setActive(i)}
            >
              <span className="dj-n">{done ? <Check size={14} strokeWidth={2.5} /> : pad(i + 1)}</span>
              <span className="dj-t">{s.title}</span>
              <span className="dj-d">{s.duration}</span>
            </button>

            <div className="dj-wrap">
              <div className="dj-body" id={`dj-b-${i}`} role="region" aria-labelledby={`dj-h-${i}`} aria-hidden={!open}>
                <div className="dj-in">
                  <p className="dj-text">{s.text}</p>

                  <ul className="dj-pts">
                    {s.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>

                  <div className="dj-k">You receive</div>
                  <ul className="dj-docs">
                    {s.outputs.map((o, j) => (
                      <li key={o} className="dj-doc" style={{ ["--i" as string]: j }}>
                        <FileText size={18} strokeWidth={1.6} />
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="dj-foot">
                    <p className="dj-led"><span>Led by</span> {s.team.join(", ")}</p>
                    {i < last ? (
                      <button type="button" className="dj-next" onClick={() => setActive(i + 1)}>
                        Next: {steps[i + 1].title} <ArrowRight size={15} />
                      </button>
                    ) : (
                      <Link href={ctaHref} className="dj-next">
                        {ctaLabel} <ArrowRight size={15} />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <span className="dj-hint" aria-hidden="true">
              <Plus size={14} /> {s.outputs.length} outputs
            </span>
          </article>
        );
      })}
    </div>
  );
}