"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

const AOS_EASE = [0.25, 0.46, 0.45, 0.94] as const;

export function HomeCTACurtain() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Innovate, Scale, and Succeed"
      style={{
        position: "relative",
        backgroundColor: "#0B234E",
        backgroundImage:
          "linear-gradient(rgba(11, 35, 78, 0.78), rgba(8, 26, 62, 0.86)), url('/images/about/about-hero-bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        color: "#FFFFFF",
        paddingTop: "clamp(4.5rem, 8vw, 6.5rem)",
        paddingBottom: "clamp(5.5rem, 9vw, 7.5rem)",
        paddingLeft: "1.5rem",
        paddingRight: "1.5rem",
        textAlign: "center",
        overflow: "hidden",
      }}
    >
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -100px 0px" }}
        transition={{ duration: 0.9, ease: AOS_EASE }}
        style={{
          maxWidth: "880px",
          margin: "0 auto",
          position: "relative",
          zIndex: 2,
        }}
      >
        <h2
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(1.85rem, 3.6vw, 2.85rem)",
            fontWeight: 700,
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
            color: "#FFFFFF",
            margin: "0 0 1rem",
          }}
        >
          Innovate, Scale, and Succeed With Our IT Expertise
        </h2>

        <p
          style={{
            fontSize: "clamp(0.95rem, 1.2vw, 1.08rem)",
            lineHeight: 1.65,
            color: "rgba(255, 255, 255, 0.86)",
            margin: "0 auto 2.25rem",
            maxWidth: "680px",
          }}
        >
          From custom software development to digital transformation, we provide
          solutions tailored to your business needs.
        </p>

        <Link
          href="/contact"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#FFFFFF",
            color: "#101D35",
            padding: "0.9rem 2.25rem",
            borderRadius: "2px",
            fontSize: "0.92rem",
            fontWeight: 600,
            textDecoration: "none",
            boxShadow: "0 12px 30px rgba(0, 0, 0, 0.25)",
          }}
        >
          Let&apos;s Connect
        </Link>
      </motion.div>

      {/* Curved Bottom Arch */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        style={{
          position: "absolute",
          bottom: -1,
          left: 0,
          width: "100%",
          height: "clamp(36px, 5vw, 68px)",
          display: "block",
          zIndex: 1,
        }}
      >
        <path
          d="M0,70 Q720,-10 1440,70 L1440,80 L0,80 Z"
          fill="#FFFFFF"
        />
      </svg>
    </section>
  );
}
