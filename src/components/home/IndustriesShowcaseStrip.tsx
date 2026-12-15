"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { INDUSTRIES_PAGE_TRANSLATIONS } from "@/lib/translations/industriesPage";

const PANEL_META = [
  { id: "travel", number: "01", image: "/images/industries/ind-travel-v2.jpg" },
  { id: "healthcare", number: "02", image: "/images/industries/ind-healthcare-v2.jpg" },
  { id: "manufacturing", number: "03", image: "/images/industries/ind-manufacturing-v2.jpg" },
  { id: "ai", number: "04", image: "/images/industries/ind-ai-v2.jpg" },
  { id: "saas", number: "05", image: "/images/industries/ind-saas-v2.jpg" },
];

const AUTO_ADVANCE_MS = 2800;
const CURTAIN_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function IndustriesShowcaseStrip() {
  const shouldReduceMotion = useReducedMotion();
  const { locale, isRTL } = useLanguage();
  const t = INDUSTRIES_PAGE_TRANSLATIONS[locale].hero;
  const PANELS = PANEL_META.map((meta, idx) => ({
    ...meta,
    ...t.panels[idx],
  }));
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PANELS.length);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [isPaused, activeIndex]);

  const activePanel = PANELS[activeIndex];

  return (
    <section
      id="industries-ribbon"
      aria-label={t.ariaLabel}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      style={{
        position: "relative",
        width: "100%",
        minHeight: "clamp(540px, 76vh, 720px)",
        backgroundColor: "#0B1220",
        color: "#FFFFFF",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "clamp(3.5rem, 6vw, 5.5rem) clamp(1.5rem, 5vw, 4rem) clamp(2rem, 4vw, 3rem)",
      }}
    >
      {/* Background Image with Smooth Curtain Reveal */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
        }}
      >
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={activePanel.id}
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { clipPath: "inset(0 100% 0 0)", scale: 1.05 }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { clipPath: "inset(0 0% 0 0)", scale: 1 }
            }
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0.99, transition: { duration: 0.9 } }
            }
            transition={{ duration: 0.9, ease: CURTAIN_EASE }}
            style={{
              position: "absolute",
              inset: 0,
              willChange: "clip-path, transform",
            }}
          >
            <Image
              src={activePanel.image}
              alt={activePanel.title}
              fill
              priority={activeIndex === 0}
              sizes="100vw"
              style={{
                objectFit: "cover",
                objectPosition: "center",
              }}
            />
          </motion.div>
        </AnimatePresence>

        {/* Dark Editorial Gradient Overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(11, 18, 32, 0.78) 0%, rgba(11, 18, 32, 0.45) 48%, rgba(11, 18, 32, 0.88) 100%)",
            zIndex: 1,
          }}
        />
      </div>

      {/* Top Editorial Header */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          maxWidth: "1440px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "0.85rem",
        }}
      >
        <span
          style={{
            fontFamily: '"Playfair Display", Georgia, serif',
            fontStyle: isRTL ? "normal" : "italic",
            fontWeight: 400,
            fontSize: "1.15rem",
            lineHeight: 1.4,
            color: "rgba(255, 255, 255, 0.82)",
          }}
        >
          {t.eyebrow}
        </span>

        <h2
          style={{
            fontFamily: '"Bebas Neue", var(--font-heading), sans-serif',
            fontSize: "clamp(1.65rem, 3.2vw, 3rem)",
            fontWeight: 400,
            lineHeight: isRTL ? 1.25 : 1.12,
            letterSpacing: isRTL ? "0" : "0.02em",
            textTransform: isRTL ? "none" : "uppercase",
            color: "#FFFFFF",
            margin: 0,
            whiteSpace: isRTL ? "normal" : "nowrap",
          }}
        >
          {t.headingPrefix}{" "}
          <span
            style={{
              display: "inline-block",
              position: "relative",
              color: "#A81010",
            }}
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={activePanel.id}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: CURTAIN_EASE }}
                style={{ display: "inline-block" }}
              >
                {activePanel.headingWord}
              </motion.span>
            </AnimatePresence>
          </span>{" "}
          {t.headingSuffix}
        </h2>
      </div>

      {/* Bottom Interactive 5-Column Industry Tabs */}
      <div
        className="ind-tabs-grid"
        style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          maxWidth: "1440px",
          margin: "3rem auto 0",
          display: "grid",
          gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
          gap: "1.25rem",
          alignItems: "end",
        }}
      >
        <style>{`
          @media (max-width: 1024px) {
            .ind-tabs-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            }
          }
          @media (max-width: 600px) {
            .ind-tabs-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>

        {PANELS.map((panel, index) => {
          const isActive = index === activeIndex;

          return (
            <div
              key={panel.id}
              onClick={() => setActiveIndex(index)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveIndex(index);
                }
              }}
              role="button"
              tabIndex={0}
              aria-pressed={isActive}
              style={{
                cursor: "pointer",
                outline: "none",
                position: "relative",
              }}
            >
              {isActive ? (
                <motion.div
                  key={`active-${panel.id}`}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.38, ease: CURTAIN_EASE }}
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(16, 29, 53, 0.74) 0%, rgba(16, 29, 53, 0.54) 100%)",
                    backdropFilter: "blur(20px) saturate(160%)",
                    WebkitBackdropFilter: "blur(20px) saturate(160%)",
                    border: "1px solid rgba(255, 255, 255, 0.22)",
                    borderRadius: 0,
                    color: "#FFFFFF",
                    padding: "1.5rem 1.35rem",
                    minHeight: "195px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "1.25rem",
                    boxShadow: "0 20px 44px rgba(0, 0, 0, 0.4)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "0.5rem",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: '"Bebas Neue", var(--font-heading), sans-serif',
                        fontSize: isRTL ? "1.15rem" : "1.35rem",
                        letterSpacing: isRTL ? "0" : "0.04em",
                        textTransform: isRTL ? "none" : "uppercase",
                        lineHeight: 1.2,
                      }}
                    >
                      {panel.title}
                    </span>
                    <span
                      dir="ltr"
                      style={{
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        color: "#F8D24A",
                      }}
                    >
                      {panel.number}
                    </span>
                  </div>

                  <div>
                    <p
                      style={{
                        margin: "0 0 0.85rem",
                        fontSize: "0.86rem",
                        lineHeight: 1.5,
                        color: "rgba(255, 255, 255, 0.94)",
                      }}
                    >
                      {panel.description}
                    </p>
                    <Link
                      href="/industries"
                      onClick={(e) => e.stopPropagation()}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.35rem",
                        fontSize: "0.78rem",
                        fontWeight: 600,
                        letterSpacing: isRTL ? "0" : "0.04em",
                        textTransform: isRTL ? "none" : "uppercase",
                        color: "#F8D24A",
                        textDecoration: "none",
                        borderBottom: "1px solid rgba(248, 210, 74, 0.65)",
                        paddingBottom: "2px",
                      }}
                    >
                      <span>{t.exploreLabel}</span>
                      <ArrowRight
                        size={13}
                        style={{ transform: isRTL ? "scaleX(-1)" : undefined }}
                      />
                    </Link>
                  </div>
                </motion.div>
              ) : (
                <div
                  style={{
                    borderTop: "1px solid rgba(255, 255, 255, 0.38)",
                    paddingTop: "0.85rem",
                    paddingBottom: "0.5rem",
                    minHeight: "64px",
                    transition: "border-color 0.25s ease, opacity 0.25s ease",
                  }}
                >
                  <span
                    style={{
                      fontFamily: '"Bebas Neue", var(--font-heading), sans-serif',
                      fontSize: isRTL ? "1.02rem" : "1.15rem",
                      letterSpacing: isRTL ? "0" : "0.04em",
                      textTransform: isRTL ? "none" : "uppercase",
                      color: "rgba(255, 255, 255, 0.86)",
                      lineHeight: 1.2,
                      display: "block",
                    }}
                  >
                    {panel.title}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
