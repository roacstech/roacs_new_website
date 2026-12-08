"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { industriesData } from "@/data/industries";

function getWrappedOffset(index: number, shift: number, total: number): number {
  let diff = ((index + shift) % total + total) % total;
  if (diff >= total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

export function IndustriesCardCarousel() {
  const shouldReduceMotion = useReducedMotion();
  const total = industriesData.length;

  const [shift, setShift] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [hoverWeights, setHoverWeights] = useState<number[]>(() =>
    industriesData.map(() => 0)
  );
  const [cardStep, setCardStep] = useState(375);
  const [cardWidth, setCardWidth] = useState(390);
  const [isMobile, setIsMobile] = useState(false);

  const shiftRef = useRef(0);
  const targetShiftRef = useRef<number | null>(null);
  const hoveredIndexRef = useRef<number | null>(null);
  const hoverWeightsRef = useRef<number[]>(industriesData.map(() => 0));

  useEffect(() => {
    hoveredIndexRef.current = hoveredIndex;
  }, [hoveredIndex]);

  useEffect(() => {
    const updateLayout = () => {
      const w = window.innerWidth;
      if (w >= 1200) {
        setCardWidth(390);
        setCardStep(375);
        setIsMobile(false);
      } else if (w >= 768) {
        setCardWidth(350);
        setCardStep(325);
        setIsMobile(false);
      } else {
        setCardWidth(Math.min(Math.round(w * 0.86), 340));
        setCardStep(Math.min(Math.round(w * 0.9), 350));
        setIsMobile(true);
      }
    };
    updateLayout();
    window.addEventListener("resize", updateLayout);
    return () => window.removeEventListener("resize", updateLayout);
  }, []);

  useEffect(() => {
    if (shouldReduceMotion) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      // 1) Smoothly glide toward an explicit click/arrow target OR loop continuously left -> right
      if (targetShiftRef.current !== null) {
        const diff = targetShiftRef.current - shiftRef.current;
        if (Math.abs(diff) < 0.005) {
          shiftRef.current = ((targetShiftRef.current % total) + total) % total;
          targetShiftRef.current = null;
        } else {
          shiftRef.current += diff * Math.min(1, dt * 8);
        }
      } else if (hoveredIndexRef.current === null) {
        // Increasing shift increases offset -> cards flow gently LEFT to RIGHT in an endless loop
        shiftRef.current = (shiftRef.current + dt * 0.11) % total;
      }

      // 2) Smoothly animate each card's hover-to-front weight (0 -> 1)
      let weightsChanged = false;
      const nextWeights = hoverWeightsRef.current.map((w, idx) => {
        const goal = hoveredIndexRef.current === idx ? 1 : 0;
        const delta = goal - w;
        if (Math.abs(delta) < 0.004) {
          if (w !== goal) weightsChanged = true;
          return goal;
        }
        weightsChanged = true;
        return w + delta * Math.min(1, dt * 11);
      });

      if (weightsChanged) {
        hoverWeightsRef.current = nextWeights;
        setHoverWeights(nextWeights);
      }

      setShift(shiftRef.current);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [shouldReduceMotion, total]);

  const snapToIndex = (index: number) => {
    const desired = ((-index % total) + total) % total;
    const current = ((shiftRef.current % total) + total) % total;
    let delta = desired - current;
    if (delta > total / 2) delta -= total;
    if (delta < -total / 2) delta += total;
    targetShiftRef.current = shiftRef.current + delta;
    if (shouldReduceMotion) {
      shiftRef.current = desired;
      setShift(desired);
    }
  };

  const activeCenteredIndex =
    Math.round(((-shift % total) + total) % total) % total;

  const handlePrev = () => {
    // Move cards left -> right by bringing the previous left card to center
    targetShiftRef.current = shiftRef.current + 1;
    if (shouldReduceMotion) {
      shiftRef.current = (shiftRef.current + 1) % total;
      setShift(shiftRef.current);
    }
  };

  const handleNext = () => {
    targetShiftRef.current = shiftRef.current - 1;
    if (shouldReduceMotion) {
      shiftRef.current = (shiftRef.current - 1 + total) % total;
      setShift(shiftRef.current);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    }
  };

  return (
    <section
      id="industries-grid"
      aria-label="Industry Solutions Carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      style={{
        position: "relative",
        overflow: "hidden",
        background:
          "linear-gradient(125deg, #3B0F70 0%, #6A1B7A 35%, #A31642 72%, #E11D48 100%)",
        paddingTop: "clamp(4rem, 7vw, 5.5rem)",
        paddingBottom: "clamp(4.25rem, 7vw, 5.5rem)",
        outline: "none",
      }}
    >
      {/* Subtle Organic Ambient Arcs */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "-18%",
          right: "-10%",
          width: "65%",
          height: "130%",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0) 68%)",
          pointerEvents: "none",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "-35%",
          left: "-12%",
          width: "60%",
          height: "110%",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(16, 29, 53, 0.28) 0%, rgba(16, 29, 53, 0) 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Centered White Section Title */}
      <div
        style={{
          position: "relative",
          zIndex: 5,
          textAlign: "center",
          padding: "0 1.25rem",
          maxWidth: "720px",
          margin: "0 auto clamp(2.5rem, 4.5vw, 3.5rem)",
        }}
      >
        <span
          style={{
            display: "inline-block",
            fontSize: "0.78rem",
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "rgba(255, 255, 255, 0.78)",
            marginBottom: "0.65rem",
          }}
        >
          Sector Solutions
        </span>
        <h2
          style={{
            fontFamily: "var(--font-heading), sans-serif",
            fontSize: "clamp(2rem, 3.8vw, 3rem)",
            fontWeight: 800,
            color: "#FFFFFF",
            letterSpacing: "-0.02em",
            lineHeight: 1.15,
            margin: "0 0 0.75rem 0",
          }}
        >
          Domain-Specific Capabilities
        </h2>
        <p
          style={{
            fontSize: "clamp(0.95rem, 1.2vw, 1.05rem)",
            color: "rgba(255, 255, 255, 0.84)",
            lineHeight: 1.55,
            margin: 0,
          }}
        >
          Explore tailored architectures engineered for regulatory precision and high-growth operational scale.
        </p>
      </div>

      {/* Left-to-Right Looping Center-Elevated Card Stage */}
      <div
        style={{
          position: "relative",
          zIndex: 5,
          width: "100%",
          height: isMobile ? "550px" : "570px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {industriesData.map((ind, index) => {
          const offset = getWrappedOffset(index, shift, total);
          const dist = Math.abs(offset);
          const hoverBoost = hoverWeights[index] ?? 0;

          // Smooth bell curve peaking at center (offset = 0) so each passing card rises out forward
          const centerFocus = Math.max(0, 1 - dist / 1.35);
          const baseScale = 0.78 + centerFocus * 0.24;
          const baseY = -centerFocus * 12;

          // Hovering any card smoothly pops it right to the front above neighbors
          const scale = baseScale + hoverBoost * (1.07 - baseScale);
          const translateY = baseY + hoverBoost * (-20 - baseY);
          const x = offset * cardStep;

          // Seamless edge fade so cards entering far left and exiting far right loop invisibly
          const maxVisibleDist = isMobile ? 1.35 : 2.65;
          let opacity = 1;
          if (dist > 1.7) {
            opacity = Math.max(0, 1 - (dist - 1.7) / (maxVisibleDist - 1.7));
          }
          if (isMobile && dist > 1.1) {
            opacity = Math.max(0, 1 - (dist - 1.1) / 0.35);
          }
          if (hoverBoost > 0.05) {
            opacity = Math.min(1, opacity + hoverBoost);
          }

          const isCenterOrHovered = dist < 0.45 || hoverBoost > 0.3;
          const zIndex =
            hoverBoost > 0.15
              ? 80 + Math.round(hoverBoost * 20)
              : Math.round(45 - dist * 12);

          return (
            <article
              key={ind.id}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() =>
                setHoveredIndex((prev) => (prev === index ? null : prev))
              }
              onClick={() => snapToIndex(index)}
              style={{
                position: "absolute",
                width: `${cardWidth}px`,
                borderRadius: "20px",
                backgroundColor: isCenterOrHovered ? "#FFFFFF" : "#F8F5FF",
                padding: "1.15rem",
                boxShadow:
                  hoverBoost > 0.2
                    ? "0 16px 36px -10px rgba(15, 6, 32, 0.28), 0 0 0 1px rgba(255, 255, 255, 0.9)"
                    : centerFocus > 0.5
                    ? "0 14px 30px -10px rgba(15, 6, 32, 0.22), 0 0 0 1px rgba(255, 255, 255, 0.85)"
                    : "0 8px 18px -8px rgba(15, 6, 32, 0.14)",
                transform: `translate3d(${x.toFixed(1)}px, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`,
                opacity: Number(opacity.toFixed(3)),
                zIndex,
                cursor: "pointer",
                pointerEvents: opacity > 0.12 ? "auto" : "none",
                userSelect: "none",
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
                willChange: "transform, opacity",
                transition: "box-shadow 0.2s ease, background-color 0.2s ease",
              }}
            >
              {/* Top Rounded Visual Frame */}
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: isMobile ? "170px" : "195px",
                  borderRadius: "14px",
                  overflow: "hidden",
                  backgroundColor: "#1E1B4B",
                }}
              >
                <Image
                  src={ind.coverImage}
                  alt={ind.name}
                  fill
                  sizes="400px"
                  style={{ objectFit: "cover", objectPosition: "center" }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, rgba(16, 29, 53, 0.08) 0%, rgba(16, 29, 53, 0.52) 100%)",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    top: "0.75rem",
                    left: "0.75rem",
                    padding: "0.3rem 0.7rem",
                    borderRadius: "9999px",
                    backgroundColor: "rgba(16, 29, 53, 0.78)",
                    backdropFilter: "blur(6px)",
                    color: "#FFFFFF",
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    letterSpacing: "0.04em",
                  }}
                >
                  0{index + 1} / 0{total}
                </span>
              </div>

              {/* Card Text & Capabilities Body */}
              <div
                style={{
                  padding: "0.15rem 0.25rem 0.35rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.65rem",
                }}
              >
                <h3
                  style={{
                    fontSize: "1.22rem",
                    fontWeight: 800,
                    color: "#101D35",
                    margin: 0,
                    lineHeight: 1.25,
                    letterSpacing: "-0.015em",
                  }}
                >
                  {ind.name}
                </h3>

                <p
                  style={{
                    fontSize: "0.875rem",
                    color: "#475569",
                    lineHeight: 1.55,
                    margin: 0,
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {ind.shortDescription}
                </p>

                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: "0.2rem 0 0",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.35rem",
                  }}
                >
                  {ind.focusAreas.map((area) => (
                    <li
                      key={area}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.45rem",
                        fontSize: "0.82rem",
                        fontWeight: 600,
                        color: "#1E293B",
                      }}
                    >
                      <CheckCircle2 size={14} style={{ color: "#9E1232", flexShrink: 0 }} />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>

                <div style={{ marginTop: "0.45rem" }}>
                  <Link
                    href="/contact"
                    onClick={(e) => e.stopPropagation()}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.45rem",
                      padding: "0.58rem 1rem",
                      borderRadius: "8px",
                      backgroundColor: isCenterOrHovered ? "#9E1232" : "#101D35",
                      color: "#FFFFFF",
                      fontSize: "0.83rem",
                      fontWeight: 600,
                      textDecoration: "none",
                      transition: "background-color 0.2s ease",
                    }}
                  >
                    <span>Discuss Sector Requirements</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Navigation Arrows & Dot Indicators */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "1rem",
          marginTop: "1.5rem",
        }}
      >
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous industry"
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "9999px",
            border: "1px solid rgba(255, 255, 255, 0.35)",
            backgroundColor: "rgba(255, 255, 255, 0.14)",
            backdropFilter: "blur(8px)",
            color: "#FFFFFF",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          <ChevronLeft size={18} />
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: "0.45rem" }}>
          {industriesData.map((ind, idx) => {
            const active = idx === activeCenteredIndex;
            return (
              <button
                key={ind.id}
                type="button"
                onClick={() => snapToIndex(idx)}
                aria-label={`Show ${ind.name}`}
                style={{
                  width: active ? "24px" : "8px",
                  height: "8px",
                  borderRadius: "9999px",
                  border: "none",
                  backgroundColor: active ? "#FFFFFF" : "rgba(255, 255, 255, 0.38)",
                  cursor: "pointer",
                  padding: 0,
                  transition: "all 0.25s ease",
                }}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next industry"
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "9999px",
            border: "1px solid rgba(255, 255, 255, 0.35)",
            backgroundColor: "rgba(255, 255, 255, 0.14)",
            backdropFilter: "blur(8px)",
            color: "#FFFFFF",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </section>
  );
}
