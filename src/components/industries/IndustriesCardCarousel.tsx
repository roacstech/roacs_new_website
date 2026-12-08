"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { industriesData } from "@/data/industries";

function getCircularOffset(index: number, activeIndex: number, total: number): number {
  let diff = index - activeIndex;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

export function IndustriesCardCarousel() {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isControlsHovered, setIsControlsHovered] = useState(false);
  const [cardStep, setCardStep] = useState(370);
  const [cardWidth, setCardWidth] = useState(390);
  const [isMobile, setIsMobile] = useState(false);

  const total = industriesData.length;
  const isPaused = hoveredIndex !== null || isControlsHovered;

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
    if (shouldReduceMotion || isPaused) return;

    // Auto-advance so cards move visibly from left to right
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev - 1 + total) % total);
    }, 2400);

    return () => window.clearInterval(timer);
  }, [shouldReduceMotion, isPaused, total]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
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
      {/* Subtle Organic Ambient Arcs Matching Editorial Card Stage */}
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

      {/* Elevated Center-Focused Card Stage */}
      <div
        style={{
          position: "relative",
          zIndex: 5,
          width: "100%",
          height: isMobile ? "540px" : "555px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {industriesData.map((ind, index) => {
          const offset = getCircularOffset(index, activeIndex, total);
          const absOffset = Math.abs(offset);
          const isCenter = offset === 0;
          const isHovered = hoveredIndex === index;
          const isAnyHovered = hoveredIndex !== null;
          const isFront = isHovered || (!isAnyHovered && isCenter);
          const isVisible = isMobile ? absOffset <= 1 : absOffset <= 2;

          const baseScale = isCenter ? 1.03 : absOffset === 1 ? 0.87 : 0.77;
          const scale = isHovered ? 1.08 : baseScale;
          const y = isHovered ? -14 : isCenter && !isAnyHovered ? -6 : 0;
          const opacity = !isVisible
            ? 0
            : isFront
            ? 1
            : absOffset === 1
            ? 0.92
            : 0.76;
          const x = offset * cardStep;
          const zIndex = isHovered ? 60 : isCenter ? 30 : 20 - absOffset * 5;

          return (
            <motion.article
              key={ind.id}
              initial={false}
              animate={{
                x,
                y,
                scale,
                opacity,
              }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 220, damping: 26, mass: 0.95 }
              }
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() =>
                setHoveredIndex((prev) => (prev === index ? null : prev))
              }
              onClick={() => {
                if (!isCenter) setActiveIndex(index);
              }}
              style={{
                position: "absolute",
                width: `${cardWidth}px`,
                borderRadius: "20px",
                backgroundColor: isFront ? "#FFFFFF" : "#F5F0FF",
                padding: "1.15rem",
                boxShadow: isFront
                  ? "0 34px 72px -12px rgba(12, 4, 28, 0.58), 0 0 0 2px rgba(255, 255, 255, 0.96)"
                  : "0 16px 35px -10px rgba(15, 6, 32, 0.3)",
                zIndex,
                cursor: isCenter ? "default" : "pointer",
                pointerEvents: isVisible ? "auto" : "none",
                userSelect: "none",
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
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
                      backgroundColor: isFront ? "#9E1232" : "#101D35",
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
            </motion.article>
          );
        })}
      </div>

      {/* Navigation Arrows & Dot Indicators */}
      <div
        onMouseEnter={() => setIsControlsHovered(true)}
        onMouseLeave={() => setIsControlsHovered(false)}
        style={{
          position: "relative",
          zIndex: 10,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "1rem",
          marginTop: "1.75rem",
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
            const active = idx === activeIndex;
            return (
              <button
                key={ind.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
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
