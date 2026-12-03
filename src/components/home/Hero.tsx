"use client";

import React, { useRef, useEffect } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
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
                fontFamily: '"Bebas Neue", var(--font-heading), sans-serif',
                fontSize: "clamp(1.9rem, 3.85vw, 3.38rem)",
                fontWeight: 400,
                letterSpacing: "0.015em",
                wordSpacing: "0.03em",
                lineHeight: 1.2,
                marginBottom: "1.4rem",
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
                fontSize: "clamp(0.98rem, 1.35vw, 1.09rem)",
                lineHeight: 1.7,
                letterSpacing: "0.008em",
                color: "rgba(226, 232, 240, 0.92)",
                marginBottom: "2.25rem",
                maxWidth: "780px",
                marginLeft: "auto",
                marginRight: "auto",
              }}
            >
              At Roacs Corporation, we design and engineer resilient SaaS platforms, intelligent automation systems, and enterprise cloud architectures that help organizations scale with confidence.
            </p>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.28, ease: AOS_EASE }}
          >
            <div
              className="hero-buttons-wrapper"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "1.25rem",
                flexWrap: "wrap",
              }}
            >
              <Link
                href="/contact"
                className="hero-btn-primary"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.85rem",
                  backgroundColor: "#ED1918",
                  color: "#FFFFFF",
                  padding: "0.58rem 0.65rem 0.58rem 1.55rem",
                  borderRadius: "9999px",
                  fontSize: "0.95rem",
                  fontWeight: 700,
                  letterSpacing: "0.01em",
                  boxShadow: "0 10px 28px rgba(237, 25, 24, 0.35)",
                  transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.backgroundColor = "#C81414";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.backgroundColor = "#ED1918";
                }}
              >
                <span>Start a Conversation</span>
                <div
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    backgroundColor: "#FFFFFF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#ED1918",
                    boxShadow: "0 2px 6px rgba(0, 0, 0, 0.14)",
                  }}
                >
                  <ArrowRight size={15} />
                </div>
              </Link>

              <Link
                href="/services"
                className="hero-btn-secondary"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.5rem",
                  backgroundColor: "rgba(16, 29, 53, 0.72)",
                  color: "#FFFFFF",
                  border: "1px solid rgba(255, 255, 255, 0.28)",
                  padding: "0.82rem 1.65rem",
                  borderRadius: "9999px",
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  letterSpacing: "0.01em",
                  transition: "all 0.2s ease",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.backgroundColor = "rgba(16, 29, 53, 0.85)";
                  e.currentTarget.style.borderColor = "#2EC4B6";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.backgroundColor = "rgba(16, 29, 53, 0.55)";
                  e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.28)";
                }}
              >
                <span>Explore What We Do</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
