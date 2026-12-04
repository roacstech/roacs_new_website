"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Container } from "@/components/common/Container";

export function MaterialHero() {
  return (
    <section className="material-hero-section">
      {/* Full-Bleed Industrial Steel Fabrication Factory Background */}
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
        <Image
          src="/images/material/factory-hero-wide.jpg"
          alt="Industrial Steel Fabrication and Material Management Facility"
          fill
          priority
          quality={100}
          sizes="100vw"
          style={{
            objectFit: "cover",
            objectPosition: "center center",
          }}
        />
        {/* Balanced dark industrial scrim for high typography contrast while keeping crane & sparks vivid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at center, rgba(10, 15, 24, 0.72) 0%, rgba(10, 15, 24, 0.56) 58%, rgba(10, 15, 24, 0.44) 100%)",
          }}
        />
      </div>

      {/* Centered Hero Content */}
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
            REVOLUTIONIZE ENTERPRISE
            <br />
            MATERIAL MANAGEMENT
          </h1>

          <p
            style={{
              fontSize: "clamp(1rem, 1.3vw, 1.125rem)",
              color: "rgba(241, 245, 249, 0.92)",
              lineHeight: 1.6,
              maxWidth: "660px",
              margin: "0 auto 2.15rem",
              fontWeight: 400,
              textShadow: "0 2px 10px rgba(0, 0, 0, 0.35)",
            }}
          >
            Optimize global supply chains, track industrial assets, and scale manufacturing operations with the ultimate industrial IoT and material logistics platform.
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
              Schedule Platform Demo
            </Link>

            <Link href="#capabilities" className="material-hero-secondary-btn">
              Learn More
            </Link>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
