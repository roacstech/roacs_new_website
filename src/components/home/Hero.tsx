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
        <div style={{ maxWidth: "1200px", margin: "0 auto", textAlign: "center" }}>
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.08, ease: AOS_EASE }}
          >
            <h1
              className="hero-heading"
              suppressHydrationWarning
              style={{
                fontFamily: '"Plus Jakarta Sans", var(--font-heading), sans-serif',
                fontSize: "clamp(2.1rem, 4.3vw, 3.85rem)",
                fontWeight: 800,
                textTransform: "uppercase",
                letterSpacing: "-0.025em",
                lineHeight: 1.1,
                marginBottom: "1.6rem",
                color: "#FFFFFF",
                wordBreak: "break-word",
              }}
            >
              We Build Scalable Software
              <br className="hero-heading-br" />
              <span className="hero-headline-subwrap" suppressHydrationWarning>
                That Drives <FlipHeadline />
              </span>
            </h1>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.18, ease: AOS_EASE }}
          >
            <p
              className="hero-subtitle"
              style={{
                fontFamily: '"Lora", Georgia, serif',
                fontWeight: 400,
                fontSize: "clamp(1.05rem, 1.5vw, 1.26rem)",
                lineHeight: 1.7,
                letterSpacing: "0.005em",
                color: "rgba(226, 232, 240, 0.92)",
                maxWidth: "820px",
                marginLeft: "auto",
                marginRight: "auto",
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
