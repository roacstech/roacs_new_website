"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import {
  Cpu,
  Boxes,
  HeartPulse,
  Factory,
  Layers,
  Truck,
  Building2,
  CalendarCheck,
  Wrench,
  Landmark,
  Radio,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { INDUSTRIES_PAGE_TRANSLATIONS } from "@/lib/translations/industriesPage";

interface OrbitTile {
  id: string;
  label: string;
  sector: string;
  bg: string;
  fg: string;
  border?: string;
  renderMark: (color: string) => React.ReactNode;
}

const ORBIT_TILES: OrbitTile[] = [
  {
    id: "ai-core",
    label: "AI Systems",
    sector: "LLM & Computer Vision",
    bg: "#090B10",
    fg: "#FFFFFF",
    border: "1px solid rgba(255, 255, 255, 0.14)",
    renderMark: (color) => <Cpu size={34} strokeWidth={1.9} color={color} />,
  },
  {
    id: "material-mgmt",
    label: "Material Mgmt",
    sector: "Supply Chain Control",
    bg: "#A81010",
    fg: "#FFFFFF",
    renderMark: (color) => <Boxes size={34} strokeWidth={1.9} color={color} />,
  },
  {
    id: "healthcare",
    label: "Healthcare",
    sector: "Clinical & Privacy-First Systems",
    bg: "#FFFFFF",
    fg: "#101D35",
    renderMark: (color) => <HeartPulse size={34} strokeWidth={2} color={color} />,
  },
  {
    id: "manufacturing",
    label: "Manufacturing",
    sector: "Industrial IoT & ERP",
    bg: "#1D4ED8",
    fg: "#FFFFFF",
    renderMark: (color) => <Factory size={34} strokeWidth={1.9} color={color} />,
  },
  {
    id: "saas-cloud",
    label: "Cloud SaaS",
    sector: "Multi-Tenant Platforms",
    bg: "linear-gradient(135deg, #F97316 0%, #A81010 52%, #A81010 100%)",
    fg: "#FFFFFF",
    renderMark: (color) => <Layers size={34} strokeWidth={1.9} color={color} />,
  },
  {
    id: "logistics",
    label: "Logistics",
    sector: "Global Freight & Fleet",
    bg: "#F8FAFC",
    fg: "#0F172A",
    renderMark: (color) => <Truck size={34} strokeWidth={2} color={color} />,
  },
  {
    id: "smart-housing",
    label: "Smart Housing",
    sector: "Prefab & Architecture",
    bg: "#0B0E14",
    fg: "#FFFFFF",
    border: "1px solid rgba(255, 255, 255, 0.14)",
    renderMark: (color) => <Building2 size={34} strokeWidth={1.9} color={color} />,
  },
  {
    id: "leave-mgmt",
    label: "LMS",
    sector: "Leave Management Suite",
    bg: "#2563EB",
    fg: "#FFFFFF",
    renderMark: (color) => <CalendarCheck size={34} strokeWidth={1.9} color={color} />,
  },
  {
    id: "asset-mgmt",
    label: "Asset Mgmt",
    sector: "RFID & Predictive PM",
    bg: "#073B3A",
    fg: "#34D399",
    border: "1px solid rgba(52, 211, 153, 0.25)",
    renderMark: (color) => <Wrench size={32} strokeWidth={2} color={color} />,
  },
  {
    id: "fintech",
    label: "FinTech",
    sector: "Billing & Compliance",
    bg: "#A81010",
    fg: "#FFFFFF",
    renderMark: (color) => <Landmark size={33} strokeWidth={1.9} color={color} />,
  },
  {
    id: "media",
    label: "Media",
    sector: "Low-Latency Streaming",
    bg: "#111827",
    fg: "#F8FAFC",
    border: "1px solid rgba(255, 255, 255, 0.14)",
    renderMark: (color) => <Radio size={34} strokeWidth={1.9} color={color} />,
  },
  {
    id: "security",
    label: "Security",
    sector: "Zero-Trust Infrastructure",
    bg: "#FFFFFF",
    fg: "#101D35",
    renderMark: (color) => <ShieldCheck size={34} strokeWidth={2} color={color} />,
  },
];

interface Dimensions {
  radiusX: number;
  radiusY: number;
  cardSize: number;
}

export function IndustriesOrbitShowcase() {
  const shouldReduceMotion = useReducedMotion();
  const { locale, isRTL } = useLanguage();
  const t = INDUSTRIES_PAGE_TRANSLATIONS[locale].orbit;
  const [angleDeg, setAngleDeg] = useState(0);
  const [hoveredTile, setHoveredTile] = useState<OrbitTile | null>(null);
  const [dims, setDims] = useState<Dimensions>({
    radiusX: 435,
    radiusY: 225,
    cardSize: 132,
  });

  const isPausedRef = useRef(false);

  useEffect(() => {
    isPausedRef.current = hoveredTile !== null;
  }, [hoveredTile]);

  useEffect(() => {
    const updateDims = () => {
      const w = window.innerWidth;
      if (w >= 1024) {
        setDims({ radiusX: 435, radiusY: 225, cardSize: 132 });
      } else if (w >= 640) {
        setDims({ radiusX: 290, radiusY: 170, cardSize: 98 });
      } else {
        setDims({ radiusX: 168, radiusY: 142, cardSize: 74 });
      }
    };
    updateDims();
    window.addEventListener("resize", updateDims);
    return () => window.removeEventListener("resize", updateDims);
  }, []);

  useEffect(() => {
    if (shouldReduceMotion) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      // Rotate gently at ~5 deg/sec (slows softly when inspecting a tile)
      const speed = isPausedRef.current ? 1.5 : 5;
      setAngleDeg((prev) => (prev + speed * dt) % 360);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [shouldReduceMotion]);

  const scrollToGrid = () => {
    const el = document.getElementById("industries-grid");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      aria-label={t.ariaLabel}
      style={{
        position: "relative",
        backgroundColor: "#141519",
        color: "#FFFFFF",
        overflow: "hidden",
        minHeight: "calc(100svh - 70px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        paddingTop: "clamp(1rem, 2vw, 1.75rem)",
        paddingBottom: "clamp(1.25rem, 2.5vw, 2rem)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
      }}
    >
      {/* Subtle Radial Obsidian Glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 50%, rgba(168, 16, 16, 0.08) 0%, rgba(20, 21, 25, 0) 58%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "1360px",
          margin: "0 auto",
          padding: "0 1.25rem",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Stage Container */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: `${dims.radiusY * 2 + Math.round(dims.cardSize * 0.96)}px`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            perspective: "1200px",
          }}
        >
          {/* Tilted Rotating 3D Ring */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: "rotate(-5deg)",
              transformStyle: "preserve-3d",
            }}
          >
            {ORBIT_TILES.map((tile, idx) => {
              const step = 360 / ORBIT_TILES.length;
              const deg = angleDeg + idx * step;
              const rad = (deg * Math.PI) / 180;

              const x = Math.sin(rad) * dims.radiusX;
              const y = Math.cos(rad) * dims.radiusY;
              const depth = (Math.cos(rad) + 1) / 2; // 0 (back/top) -> 1 (front/bottom)

              const scale = 0.72 + depth * 0.36;
              const rotY = -Math.sin(rad) * 58;
              const rotX = -10 - (1 - depth) * 14;
              const zIndex = Math.round(10 + depth * 30);
              const opacity = 0.58 + depth * 0.42;
              const isHovered = hoveredTile?.id === tile.id;

              const localizedTile = t.tiles[tile.id];
              const tileLabel = localizedTile?.label ?? tile.label;
              const tileSector = localizedTile?.sector ?? tile.sector;

              return (
                <button
                  key={tile.id}
                  type="button"
                  onClick={scrollToGrid}
                  onMouseEnter={() => setHoveredTile(tile)}
                  onMouseLeave={() => setHoveredTile(null)}
                  onFocus={() => setHoveredTile(tile)}
                  onBlur={() => setHoveredTile(null)}
                  aria-label={`${tileLabel} — ${tileSector}`}
                  style={{
                    position: "absolute",
                    width: `${dims.cardSize}px`,
                    height: `${dims.cardSize}px`,
                    borderRadius: dims.cardSize > 90 ? "22px" : "14px",
                    background: tile.bg,
                    color: tile.fg,
                    border: tile.border ?? "1px solid rgba(255, 255, 255, 0.08)",
                    boxShadow: isHovered
                      ? "0 22px 45px rgba(0, 0, 0, 0.65), 0 0 0 2px #A81010"
                      : "0 18px 36px rgba(0, 0, 0, 0.48)",
                    transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${isHovered ? (scale * 1.1).toFixed(3) : scale.toFixed(3)
                      }) rotateY(${rotY.toFixed(1)}deg) rotateX(${rotX.toFixed(1)}deg)`,
                    opacity: isHovered ? 1 : Number(opacity.toFixed(3)),
                    zIndex: isHovered ? 50 : zIndex,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: dims.cardSize > 90 ? "0.35rem" : "0.15rem",
                    cursor: "pointer",
                    padding: "0.45rem",
                    transition: "box-shadow 0.2s ease",
                  }}
                >
                  <div
                    style={{
                      transform:
                        dims.cardSize < 80
                          ? "scale(0.75)"
                          : dims.cardSize < 105
                          ? "scale(0.92)"
                          : "scale(1.16)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {tile.renderMark(tile.fg)}
                  </div>
                  {dims.cardSize >= 80 && (
                    <span
                      style={{
                        fontSize: dims.cardSize > 110 ? "0.76rem" : "0.62rem",
                        fontWeight: 700,
                        letterSpacing: "0.02em",
                        color: tile.fg,
                        opacity: 0.92,
                        whiteSpace: "nowrap",
                        marginTop: dims.cardSize > 110 ? "0.15rem" : 0,
                      }}
                    >
                      {tileLabel}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Center Stationary Copy Inside the Ring */}
          <div
            style={{
              position: "relative",
              zIndex: 25,
              maxWidth: dims.cardSize < 85 ? "240px" : "470px",
              textAlign: "center",
              pointerEvents: "none",
              padding: "0 0.75rem",
            }}
          >
            <h2
              style={{
                fontFamily: "var(--font-heading), sans-serif",
                fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
                fontWeight: 700,
                color: "#FFFFFF",
                lineHeight: 1.18,
                letterSpacing: isRTL ? "0" : "-0.02em",
                margin: "0 0 0.85rem 0",
                textShadow: "0 4px 24px rgba(0, 0, 0, 0.75)",
              }}
            >
              {t.heading}
            </h2>
            <p
              style={{
                fontSize: "clamp(0.8rem, 1.05vw, 0.94rem)",
                color: "rgba(255, 255, 255, 0.68)",
                lineHeight: 1.55,
                margin: 0,
              }}
            >
              {hoveredTile
                ? `${t.tiles[hoveredTile.id]?.label ?? hoveredTile.label} — ${t.tiles[hoveredTile.id]?.sector ?? hoveredTile.sector}`
                : t.defaultSubtitle}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
