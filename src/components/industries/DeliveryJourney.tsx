"use client";

import React, { useEffect, useRef, useState } from "react";
import { FileText, Search, Layout, Sliders, Rocket } from "lucide-react";
import type { Phase } from "./IndustryEffects";

const pad = (n: number) => String(n).padStart(2, "0");

type Props = { steps: Phase[]; ctaHref?: string; ctaLabel?: string };

const CARD_THEMES = [
  {
    bg: "#B8DFBF",
    fg: "#0B1020",
    muted: "rgba(11, 16, 32, 0.78)",
    border: "rgba(11, 16, 32, 0.14)",
    pillBg: "rgba(11, 16, 32, 0.08)",
    icon: Search,
  },
  {
    bg: "#E8531E",
    fg: "#FFFFFF",
    muted: "rgba(255, 255, 255, 0.9)",
    border: "rgba(255, 255, 255, 0.24)",
    pillBg: "rgba(255, 255, 255, 0.16)",
    icon: Layout,
  },
  {
    bg: "#2537C4",
    fg: "#FFFFFF",
    muted: "rgba(255, 255, 255, 0.9)",
    border: "rgba(255, 255, 255, 0.24)",
    pillBg: "rgba(255, 255, 255, 0.16)",
    icon: Sliders,
  },
  {
    bg: "#C4B8F7",
    fg: "#0B1020",
    muted: "rgba(11, 16, 32, 0.78)",
    border: "rgba(11, 16, 32, 0.14)",
    pillBg: "rgba(11, 16, 32, 0.08)",
    icon: Rocket,
  },
];

function PhaseArtwork({ index, color }: { index: number; color: string }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 220 96" fill="none" className="dj-art" aria-hidden="true">
        <rect x="14" y="22" width="84" height="58" rx="10" stroke={color} strokeWidth="1.8" opacity="0.35" />
        <line x1="26" y1="38" x2="78" y2="38" stroke={color} strokeWidth="2.2" strokeLinecap="round" opacity="0.55" />
        <line x1="26" y1="50" x2="64" y2="50" stroke={color} strokeWidth="2" strokeLinecap="round" opacity="0.35" />
        <line x1="26" y1="62" x2="72" y2="62" stroke={color} strokeWidth="2" strokeLinecap="round" opacity="0.35" />
        <circle cx="152" cy="44" r="22" stroke={color} strokeWidth="2.5" opacity="0.85" />
        <circle cx="152" cy="44" r="14" stroke={color} strokeWidth="1.4" opacity="0.35" />
        <line x1="168" y1="60" x2="188" y2="80" stroke={color} strokeWidth="4" strokeLinecap="round" opacity="0.85" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 220 96" fill="none" className="dj-art" aria-hidden="true">
        <rect x="16" y="18" width="54" height="64" rx="8" stroke={color} strokeWidth="1.8" opacity="0.7" />
        <line x1="24" y1="30" x2="62" y2="30" stroke={color} strokeWidth="1.8" opacity="0.5" />
        <rect x="24" y="38" width="38" height="20" rx="4" stroke={color} strokeWidth="1.5" opacity="0.45" />
        <rect x="86" y="24" width="116" height="58" rx="8" stroke={color} strokeWidth="1.8" opacity="0.85" />
        <line x1="86" y1="40" x2="202" y2="40" stroke={color} strokeWidth="1.5" opacity="0.45" />
        <rect x="98" y="48" width="44" height="24" rx="4" stroke={color} strokeWidth="1.5" opacity="0.6" />
        <rect x="150" y="48" width="40" height="24" rx="4" fill={color} opacity="0.22" />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg viewBox="0 0 220 96" fill="none" className="dj-art" aria-hidden="true">
        <line x1="22" y1="28" x2="198" y2="28" stroke={color} strokeWidth="2.5" strokeLinecap="round" opacity="0.3" />
        <line x1="22" y1="28" x2="112" y2="28" stroke={color} strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
        <circle cx="112" cy="28" r="6" fill={color} />
        <line x1="22" y1="52" x2="198" y2="52" stroke={color} strokeWidth="2.5" strokeLinecap="round" opacity="0.3" />
        <line x1="22" y1="52" x2="156" y2="52" stroke={color} strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
        <circle cx="156" cy="52" r="6" fill={color} />
        <rect x="28" y="68" width="74" height="18" rx="5" stroke={color} strokeWidth="1.6" opacity="0.65" />
        <rect x="114" y="68" width="74" height="18" rx="5" fill={color} opacity="0.25" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 220 96" fill="none" className="dj-art" aria-hidden="true">
      <rect x="22" y="54" width="24" height="28" rx="4" fill={color} opacity="0.25" />
      <rect x="56" y="40" width="24" height="42" rx="4" fill={color} opacity="0.45" />
      <rect x="90" y="26" width="24" height="56" rx="4" fill={color} opacity="0.65" />
      <rect x="124" y="14" width="24" height="68" rx="4" fill={color} opacity="0.85" />
      <path d="M166 64 L182 22 L198 64 Z" stroke={color} strokeWidth="2" opacity="0.8" />
      <circle cx="182" cy="44" r="5" fill={color} opacity="0.8" />
    </svg>
  );
}

export default function DeliveryJourney({ steps }: Props) {
  const [seen, setSeen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || typeof IntersectionObserver === "undefined") return setSeen(true);
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && (setSeen(true), io.disconnect()),
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={root} className={`dj-stagger-wrap ${seen ? "is-in" : ""}`}>
      {/* Wavy connecting background line */}
      <svg
        className="dj-wave-bg"
        viewBox="0 0 1200 420"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="dj-wave-path"
          d="M -20 350 C 120 350, 180 90, 320 110 C 460 130, 500 320, 640 280 C 780 240, 820 70, 960 95 C 1090 120, 1140 270, 1230 190"
          stroke="#CBD5E1"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="6 6"
        />
        <path
          className="dj-wave-solid"
          d="M -20 350 C 120 350, 180 90, 320 110 C 460 130, 500 320, 640 280 C 780 240, 820 70, 960 95 C 1090 120, 1140 270, 1230 190"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      <div className="dj-stagger">
        {steps.map((s, i) => {
          const theme = CARD_THEMES[i % CARD_THEMES.length];
          const Icon = theme.icon;
          const isLower = i % 2 === 1;

          return (
            <article
              key={s.title}
              className={`dj-card ${isLower ? "is-lower" : "is-upper"}`}
              style={
                {
                  "--i": i,
                  "--card-bg": theme.bg,
                  "--card-fg": theme.fg,
                  "--card-muted": theme.muted,
                  "--card-border": theme.border,
                  "--card-pill": theme.pillBg,
                } as React.CSSProperties
              }
            >
              <div className="dj-card-top">
                <span className="dj-card-badge">
                  {pad(i + 1)} · {s.duration}
                </span>
                <span className="dj-card-ico">
                  <Icon size={16} strokeWidth={2} />
                </span>
              </div>

              <h3 className="dj-card-title">{s.title}</h3>
              <p className="dj-card-text">{s.text}</p>

              <ul className="dj-card-pts">
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>

              <div className="dj-card-outputs">
                <span className="dj-card-label">You receive</span>
                <div className="dj-card-docs">
                  {s.outputs.map((o) => (
                    <span key={o} className="dj-card-doc">
                      <FileText size={13} strokeWidth={2} />
                      {o}
                    </span>
                  ))}
                </div>
              </div>

              <div className="dj-card-led">
                <span>Led by</span> {s.team.join(", ")}
              </div>

              <PhaseArtwork index={i % 4} color={theme.fg} />
            </article>
          );
        })}
      </div>
    </div>
  );
}
