"use client";

import React, { useRef, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FlipHeadline } from "./FlipHeadline";

const AOS_EASE = [0.25, 0.46, 0.45, 0.94] as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion && videoRef.current) {
      videoRef.current.pause();
    }
  }, [shouldReduceMotion]);

  // Sticky Curtain: Hero video and text stay pinned while the 2nd section rises over them
  return (
    <section
      ref={sectionRef}
      className="hero-section"
      style={{
        position: "sticky",
        top: 0,
        zIndex: 0,
        backgroundColor: "#0B1424",
        color: "#FFFFFF",
        height: "100svh",
        minHeight: "560px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        paddingTop: "calc(70px + clamp(2rem, 4vh, 3.5rem))",
        paddingBottom: "clamp(2.5rem, 5vh, 4rem)",
        overflow: "hidden",
      }}
    >
      {/* Full-Bleed Background Video (Stationary Behind Text & Incoming Banner) */}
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
          preload="auto"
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
          <source src="/video/hero.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Roacs Deep Navy Corporate Scrim for Crisp Centered Headline Legibility */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at center, rgba(11, 20, 36, 0.64) 0%, rgba(16, 29, 53, 0.8) 100%)",
        }}
      />

      {/* Subtle Bottom Navy Vignette (Top stays open so transparent navbar shows full video) */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none",
          background:
            "linear-gradient(180deg, rgba(11, 20, 36, 0) 0%, rgba(11, 20, 36, 0) 62%, rgba(11, 20, 36, 0.82) 100%)",
        }}
      />

      {/* Subtle Architectural Box Grid Texture */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.045) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.045) 1px, transparent 1px)
          `,
          backgroundSize: "52px 52px",
          pointerEvents: "none",
        }}
      />

      {/* Main Centered Corporate Editorial Content (Pinned Sticky Behind Incoming Curtain) */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          maxWidth: "1360px",
          margin: "0 auto",
          padding: "0 clamp(1.25rem, 3vw, 2.75rem)",
        }}
      >
        <div style={{ maxWidth: "1100px", margin: "0 auto", textAlign: "left" }}>
          <h1
            className="hero-heading"
            suppressHydrationWarning
            style={{
              position: "relative",
              fontFamily: '"Plus Jakarta Sans", var(--font-heading), sans-serif',
              marginBottom: "2rem",
              color: "#FFFFFF",
            }}
          >
            {/* Top-left label interrupting the top border */}
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                gap: "1rem",
                marginBottom: 0,
                position: "relative",
                zIndex: 2,
              }}
            >
              <motion.span
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1, ease: AOS_EASE }}
                style={{
                  fontSize: "clamp(1.25rem, 2.5vw, 2.2rem)",
                  fontWeight: 700,
                  lineHeight: 1,
                  letterSpacing: "-0.02em",
                  color: "#FFFFFF",
                  paddingRight: "0.25rem",
                  position: "relative",
                  top: "0.35em",
                }}
              >
                We Build
              </motion.span>
              <motion.span
                aria-hidden="true"
                initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.3, delay: 0.55, ease: AOS_EASE }}
                style={{
                  flex: 1,
                  height: "2px",
                  backgroundColor: "rgba(255, 255, 255, 0.88)",
                  transformOrigin: "left",
                }}
              />
            </div>

            {/* Main display text with clean right border */}
            <div
              style={{
                position: "relative",
                padding: "clamp(1.25rem, 2.6vw, 2.2rem) clamp(1.25rem, 2.5vw, 2.25rem) clamp(1.25rem, 2.6vw, 2.2rem) 0",
              }}
            >
              <motion.span
                aria-hidden="true"
                initial={shouldReduceMotion ? { scaleY: 1 } : { scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 0.28, delay: 0.85, ease: AOS_EASE }}
                style={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  bottom: 0,
                  width: "2px",
                  backgroundColor: "rgba(255, 255, 255, 0.88)",
                  transformOrigin: "top",
                }}
              />
              <motion.span
                initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -120 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.75, delay: 1.45, ease: AOS_EASE }}
                style={{
                  display: "block",
                  fontSize: "clamp(2.4rem, 6.2vw, 5.4rem)",
                  fontWeight: 300,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  lineHeight: 1.1,
                  color: "#FFFFFF",
                  wordBreak: "break-word",
                }}
              >
                Scalable Software
              </motion.span>
            </div>

            {/* Bottom-left label interrupting the bottom border */}
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "1rem",
                marginTop: 0,
                position: "relative",
                zIndex: 2,
              }}
            >
              <motion.span
                className="hero-headline-subwrap"
                suppressHydrationWarning
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.95, ease: AOS_EASE }}
                style={{
                  fontSize: "clamp(1.25rem, 2.6vw, 2.35rem)",
                  fontWeight: 700,
                  lineHeight: 1.1,
                  letterSpacing: "-0.02em",
                  color: "#FFFFFF",
                  paddingRight: "0.25rem",
                  position: "relative",
                  top: "-0.45em",
                }}
              >
                that drives <FlipHeadline />
              </motion.span>
              <motion.span
                aria-hidden="true"
                initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.3, delay: 1.12, ease: AOS_EASE }}
                style={{
                  flex: 1,
                  height: "2px",
                  backgroundColor: "rgba(255, 255, 255, 0.88)",
                  transformOrigin: "right",
                }}
              />
            </div>
          </h1>

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 2.4, ease: AOS_EASE }}
          >
            <p
              className="hero-subtitle"
              style={{
                fontFamily: '"Lora", Georgia, serif',
                fontWeight: 400,
                fontSize: "clamp(1.02rem, 1.45vw, 1.22rem)",
                lineHeight: 1.7,
                letterSpacing: "0.005em",
                color: "rgba(226, 232, 240, 0.92)",
                maxWidth: "780px",
              }}
            >
              At Roacs Corporation, we design and engineer resilient SaaS platforms, intelligent automation systems, and enterprise cloud architectures that help organizations scale with confidence.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
