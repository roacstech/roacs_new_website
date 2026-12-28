"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { UI_TRANSLATIONS } from "@/lib/translations/ui";

const TRANSITION_EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { locale } = useLanguage();
  const HERO_STATEMENTS = UI_TRANSLATIONS[locale].hero.statements;
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isPaused, setIsPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion && videoRef.current) {
      videoRef.current.pause();
      setIsPaused(true);
    }
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_STATEMENTS.length);
    }, 3600);
    return () => clearInterval(interval);
  }, [shouldReduceMotion]);

  const toggleVideo = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPaused(false);
    } else {
      videoRef.current.pause();
      setIsPaused(true);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="hero-section"
      style={{
        position: "sticky",
        top: 0,
        zIndex: 0,
        backgroundColor: "#05070B",
        color: "#FFFFFF",
        height: "100svh",
        minHeight: "560px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        paddingTop: "70px",
        overflow: "hidden",
      }}
    >
      {/* Full-Bleed Background Video */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
        }}
      >
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/hero-mesh-gradient.jpg"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            transform: "translateZ(0)",
            backfaceVisibility: "hidden",
          }}
        >
          <source src="/video/home-hero.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Subtle Dark Scrim for Clean Centered Headline Legibility */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at center, rgba(6, 12, 24, 0.45) 0%, rgba(6, 12, 24, 0.78) 100%)",
        }}
      />

      {/* Centered Infosys-Style Rotating Headline */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          maxWidth: "1360px",
          margin: "-8vh auto 0",
          padding: "0 clamp(1.25rem, 4vw, 3rem)",
          textAlign: "center",
        }}
      >
        <div
          style={{
            minHeight: "clamp(4rem, 9vw, 7.5rem)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <AnimatePresence mode="wait">
            <motion.h1
              key={HERO_STATEMENTS[activeIndex]}
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, filter: "blur(8px)", scale: 0.96 }
              }
              transition={{ duration: 0.4, ease: TRANSITION_EASE }}
              style={{
                fontFamily: 'var(--font-bona-nova), Georgia, serif',
                fontSize: "clamp(2.4rem, 5.6vw, 5.4rem)",
                fontWeight: 400,
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                color: "#FFFFFF",
                textShadow: "0 2px 24px rgba(0, 0, 0, 0.45)",
                margin: 0,
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "0.28em",
              }}
            >
              {HERO_STATEMENTS[activeIndex].split(" ").map((word, idx) => (
                <motion.span
                  key={`${activeIndex}-${idx}-${word}`}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1, scale: 1, filter: "blur(0px)" }
                      : { opacity: 0, scale: 1.35, filter: "blur(12px)" }
                  }
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.14,
                    ease: TRANSITION_EASE,
                  }}
                  style={{ display: "inline-block" }}
                >
                  {word}
                </motion.span>
              ))}
            </motion.h1>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom-Left Video Pause/Play Control */}
      <button
        type="button"
        onClick={toggleVideo}
        aria-label={isPaused ? "Play background video" : "Pause background video"}
        style={{
          position: "absolute",
          left: "clamp(1.25rem, 4vw, 3.5rem)",
          bottom: "clamp(1.5rem, 4vh, 2.5rem)",
          zIndex: 3,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: "34px",
          height: "34px",
          background: "rgba(255, 255, 255, 0.1)",
          border: "1px solid rgba(255, 255, 255, 0.2)",
          color: "#FFFFFF",
          cursor: "pointer",
        }}
      >
        {isPaused ? (
          <Play size={14} fill="currentColor" />
        ) : (
          <Pause size={14} fill="currentColor" />
        )}
      </button>
    </section>
  );
}
