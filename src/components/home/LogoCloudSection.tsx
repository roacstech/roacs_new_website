"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

interface ClientLogo {
  name: string;
  src: string;
  height: number;
  maxWidth: number;
}

const CLIENT_LOGOS: ClientLogo[] = [
  {
    name: "BEC Global",
    src: "/images/logo/BEC.jpg",
    height: 44,
    maxWidth: 72,
  },
  {
    name: "BetterAge",
    src: "/images/logo/betterage.svg",
    height: 28,
    maxWidth: 132,
  },
  {
    name: "Central Towing",
    src: "/images/logo/central_towing_true_transparent.png",
    height: 38,
    maxWidth: 130,
  },
  {
    name: "Jadeed",
    src: "/images/logo/jadeed.webp",
    height: 44,
    maxWidth: 72,
  },
  {
    name: "Splendid",
    src: "/images/logo/splendid.svg",
    height: 30,
    maxWidth: 132,
  },
  {
    name: "Tetas",
    src: "/images/logo/Tetas.svg",
    height: 34,
    maxWidth: 118,
  },
  {
    name: "YAZI Travels",
    src: "/images/logo/YAZI.webp",
    height: 28,
    maxWidth: 132,
  },
  {
    name: "Cazanoo",
    src: "/images/brands/cazanoo-transparent.png",
    height: 36,
    maxWidth: 134,
  },
  {
    name: "A&B Impex",
    src: "/images/brands/aandb-navy.png",
    height: 38,
    maxWidth: 96,
  },
  {
    name: "Ambit Triangle",
    src: "/images/brands/ambit-transparent.png",
    height: 36,
    maxWidth: 134,
  },
  {
    name: "Abir Ayurveda",
    src: "/images/brands/abir-transparent.png",
    height: 44,
    maxWidth: 72,
  },
  {
    name: "Accupose",
    src: "/images/logo/accupose-logo.png",
    height: 34,
    maxWidth: 138,
  },
  {
    name: "FinEdge",
    src: "/images/logo/finedge-logo.png",
    height: 34,
    maxWidth: 136,
  },
  {
    name: "OmniRetail",
    src: "/images/logo/omniretail-logo.png",
    height: 32,
    maxWidth: 144,
  },
  {
    name: "NexaFlow",
    src: "/images/logo/nexaflow-logo.png",
    height: 26,
    maxWidth: 148,
  },
];

// 3 rotating 10-slot sets (2 rows x 5 columns) across 15 logos: zero duplicates per grid, every slot swaps each cycle
const LOGO_SETS: number[][] = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  [10, 11, 12, 13, 14, 0, 1, 2, 3, 4],
  [5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
];

export function LogoCloudSection() {
  const [setIndex, setSetIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;

    const timer = setInterval(() => {
      setSetIndex((prev) => (prev + 1) % LOGO_SETS.length);
    }, 3600);

    return () => clearInterval(timer);
  }, [shouldReduceMotion]);

  const activeIndices = LOGO_SETS[setIndex];

  return (
    <section
      aria-label="Trusted Clients"
      style={{
        backgroundColor: "#FFFFFF",
        paddingTop: "clamp(2.5rem, 4.5vw, 3.75rem)",
        paddingBottom: "clamp(2.75rem, 4.5vw, 4rem)",
        borderBottom: "1px solid #EEF2F6",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "1120px",
          margin: "0 auto",
          padding: "0 clamp(1.5rem, 4vw, 3rem)",
        }}
      >
        {/* Centered Single-Line Two-Tone Heading with Smooth Staggered Blur-Up Reveal */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "clamp(1.75rem, 3.5vw, 2.5rem)",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(1.6rem, 3.6vw, 2.85rem)",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              textTransform: "uppercase",
              margin: 0,
            }}
          >
            <motion.span
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 18, filter: "blur(8px)" }
              }
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              style={{ display: "inline-block", color: "#0B1424" }}
            >
              TRUSTED BY
            </motion.span>{" "}
            <motion.span
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 18, filter: "blur(8px)" }
              }
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              style={{ display: "inline-block", color: "#CBD5E1" }}
            >
              GROWING BRANDS
            </motion.span>
          </h2>
        </div>

        {/* Centered 2-Row Blur-Crossfade Logo Slots */}
        <div className="logo-cloud-grid">
          {activeIndices.map((logoIdx, slotIdx) => {
            const logo = CLIENT_LOGOS[logoIdx];
            const rowIdx = Math.floor(slotIdx / 5);
            const colIdx = slotIdx % 5;
            const staggerDelay = rowIdx * 0.14 + colIdx * 0.085;

            return (
              <div key={slotIdx} className="logo-cloud-slot">
                <AnimatePresence initial={false} mode="sync">
                  <motion.div
                    key={`${setIndex}-${logo.name}`}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 1 }
                        : { opacity: 0, filter: "blur(10px)", scale: 0.92, y: 10 }
                    }
                    animate={{
                      opacity: 1,
                      filter: "blur(0px)",
                      scale: 1,
                      y: 0,
                      transition: {
                        duration: 0.65,
                        delay: staggerDelay,
                        ease: [0.22, 1, 0.36, 1],
                      },
                    }}
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : {
                            opacity: 0,
                            filter: "blur(10px)",
                            scale: 0.92,
                            y: -10,
                            transition: {
                              duration: 0.55,
                              delay: staggerDelay,
                              ease: [0.22, 1, 0.36, 1],
                            },
                          }
                    }
                    className="logo-cloud-slot-inner"
                  >
                    <img
                      src={logo.src}
                      alt={logo.name}
                      loading="lazy"
                      style={{
                        height: `${logo.height}px`,
                        maxWidth: `${logo.maxWidth}px`,
                        width: "auto",
                        objectFit: "contain",
                        mixBlendMode: "multiply",
                        display: "block",
                      }}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
