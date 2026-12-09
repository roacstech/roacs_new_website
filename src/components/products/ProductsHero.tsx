"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Container } from "@/components/common/Container";

export function ProductsHero() {
  return (
    <section className="material-hero-section">
      {/* Full-Bleed Architectural Enterprise Operations Background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
          overflow: "hidden",
        }}
        aria-hidden="true"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/products/products-hero-wide.jpg"
          alt="Enterprise Technology and Industrial Operations Command Center"
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center center",
          }}
        />
        {/* Balanced dark industrial scrim matching MaterialHero for high typography contrast */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at center, rgba(10, 15, 24, 0.72) 0%, rgba(10, 15, 24, 0.56) 58%, rgba(10, 15, 24, 0.44) 100%)",
          }}
        />
      </div>

      {/* Centered Hero Content matching MaterialHero */}
      <Container wide style={{ position: "relative", zIndex: 2 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          style={{
            maxWidth: "880px",
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          <h1
            className="material-hero-title"
            style={{
              fontFamily: "var(--font-heading), sans-serif",
              fontSize: "clamp(2.1rem, 4.6vw, 3.65rem)",
              fontWeight: 800,
              color: "#FFFFFF",
              lineHeight: 1.12,
              letterSpacing: "-0.015em",
              textTransform: "uppercase",
              margin: "0 auto 1.25rem",
              textShadow: "0 4px 24px rgba(0, 0, 0, 0.48)",
            }}
          >
            MODULAR ENTERPRISE
            <br />
            PLATFORMS BUILT FOR SCALE
          </h1>

          <p
            style={{
              fontSize: "clamp(1rem, 1.3vw, 1.125rem)",
              color: "rgba(241, 245, 249, 0.92)",
              lineHeight: 1.6,
              maxWidth: "680px",
              margin: "0 auto 2.15rem",
              fontWeight: 400,
              textShadow: "0 2px 10px rgba(0, 0, 0, 0.35)",
            }}
          >
            Deploy standalone or integrated software products spanning Material Management, Leave Management (LMS), Asset Management, Accupose, and Enterprise AI.
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "center",
              gap: "1rem",
            }}
          >
            <Link href="/contact" className="material-hero-primary-btn">
              Schedule Suite Demo
            </Link>

            <Link href="#product-suite" className="material-hero-secondary-btn">
              Browse Platforms
            </Link>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
