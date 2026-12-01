"use client";

import React, { useRef, useEffect } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/common/Reveal";
import { ArrowRight } from "lucide-react";
import { FlipHeadline } from "./FlipHeadline";

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion && videoRef.current) {
      videoRef.current.pause();
    }
  }, [shouldReduceMotion]);

  // Parallax scroll across the hero height (no empty sticky gap):
  // - Text moves upward faster first as you begin scrolling.
  // - Video shifts downward slightly relative to the section so it holds longer, then scrolls away cleanly as the next section enters.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, -75]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.48, 0.9], [1, 1, 0]);
  const videoY = useTransform(scrollYProgress, [0, 1], [0, 90]);

  return (
    <section
      ref={sectionRef}
      className="hero-section"
      style={{
        position: "relative",
        backgroundColor: "#0B1424",
        color: "#FFFFFF",
        minHeight: "100svh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        paddingTop: "calc(70px + clamp(2rem, 4vh, 3.5rem))",
        paddingBottom: "clamp(2.5rem, 5vh, 4rem)",
        overflow: "hidden",
        borderBottom: "1px solid rgba(16, 29, 53, 0.25)",
      }}
    >
      {/* Full-Bleed Background Video (Counter-Parallax so text moves first, then video scrolls) */}
      <motion.div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: "-12% 0 -12% 0",
          zIndex: 0,
          pointerEvents: "none",
          y: shouldReduceMotion ? 0 : videoY,
          willChange: "transform",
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
          }}
        >
          <source src="/video/hero.mp4" type="video/mp4" />
        </video>
      </motion.div>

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

      {/* Main Centered Corporate Editorial Content (Scrolls First) */}
      <motion.div
        style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          maxWidth: "1360px",
          margin: "0 auto",
          padding: "0 clamp(1.25rem, 3vw, 2.75rem)",
          y: shouldReduceMotion ? 0 : textY,
          opacity: shouldReduceMotion ? 1 : textOpacity,
          willChange: "transform, opacity",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto", textAlign: "center" }}>
          <Reveal delay={0.1}>
            <h1
              className="hero-heading"
              suppressHydrationWarning
              style={{
                fontSize: "clamp(1.9rem, 3.85vw, 3.38rem)",
                fontWeight: 800,
                letterSpacing: "0.005em",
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
          </Reveal>

          <Reveal delay={0.2}>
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
          </Reveal>

          <Reveal delay={0.3}>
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
                  backgroundColor: "rgba(16, 29, 53, 0.55)",
                  color: "#FFFFFF",
                  border: "1px solid rgba(255, 255, 255, 0.28)",
                  padding: "0.82rem 1.65rem",
                  borderRadius: "9999px",
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  letterSpacing: "0.01em",
                  backdropFilter: "blur(10px)",
                  WebkitBackdropFilter: "blur(10px)",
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
          </Reveal>
        </div>
      </motion.div>
    </section>
  );
}
