"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/common/Container";
import { Mail, Globe, Layers } from "lucide-react";

export function IndustriesEditorialHero() {
  return (
    <section
      aria-label="Industries Overview"
      style={{
        backgroundColor: "#FFFFFF",
        color: "#0F172A",
        position: "relative",
      }}
    >
      {/* Top Wide Skyline Photographic Banner */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "clamp(240px, 32vw, 355px)",
          backgroundColor: "#0B162C",
          overflow: "hidden",
        }}
      >
        <Image
          src="/images/industries/industries-hero-skyline.jpg"
          alt="Global enterprise skyline and illuminated infrastructure"
          fill
          priority
          quality={95}
          sizes="100vw"
          style={{
            objectFit: "cover",
            objectPosition: "center 65%",
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(10, 18, 36, 0.25) 0%, rgba(10, 18, 36, 0.12) 60%, rgba(10, 18, 36, 0.35) 100%)",
          }}
        />
      </div>

      {/* White Editorial Content Band + Overlapping Translucent Navy Card */}
      <div
        style={{
          position: "relative",
          backgroundColor: "#FFFFFF",
          paddingBottom: "clamp(3.25rem, 6vw, 4.75rem)",
        }}
      >
        <Container wide>
          {/* Overlapping Translucent Brand Box */}
          <div
            style={{
              position: "relative",
              zIndex: 4,
              marginTop: "clamp(-135px, -16vw, -185px)",
              marginBottom: "clamp(2.25rem, 4vw, 3.25rem)",
              width: "min(100%, 440px)",
              minHeight: "clamp(155px, 19vw, 205px)",
              padding: "clamp(2rem, 3.5vw, 2.75rem) clamp(1.75rem, 3vw, 2.5rem)",
              background:
                "linear-gradient(135deg, rgba(11, 61, 126, 0.88) 0%, rgba(16, 29, 53, 0.9) 100%)",
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
              borderRadius: "3px",
              border: "1px solid rgba(255, 255, 255, 0.16)",
              boxShadow: "0 20px 44px -10px rgba(10, 22, 48, 0.28)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: "36px",
                height: "3px",
                backgroundColor: "#ED1918",
                marginBottom: "0.95rem",
              }}
            />
            <h1
              style={{
                fontFamily: "var(--font-heading), sans-serif",
                fontSize: "clamp(1.85rem, 2.8vw, 2.4rem)",
                fontWeight: 500,
                color: "#FFFFFF",
                letterSpacing: "-0.015em",
                lineHeight: 1.15,
                margin: 0,
              }}
            >
              Industries
            </h1>
          </div>

          {/* Left Outlined Action Icons + Main Editorial Statement */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(48px, 160px) minmax(0, 740px)",
              gap: "clamp(1.25rem, 3vw, 2.5rem)",
              alignItems: "start",
            }}
            className="industries-editorial-grid"
          >
            {/* Compact Circular Action Icons matching Reference */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.7rem",
                paddingTop: "0.2rem",
              }}
            >
              <a
                href="#industries-grid"
                aria-label="Explore Sector Capabilities"
                title="Explore Sector Capabilities"
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "9999px",
                  border: "1px solid #94A3B8",
                  color: "#334155",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textDecoration: "none",
                  transition: "border-color 0.2s ease, color 0.2s ease",
                }}
              >
                <Layers size={15} strokeWidth={1.8} />
              </a>
              <Link
                href="/projects"
                aria-label="View Industry Case Studies"
                title="View Industry Case Studies"
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "9999px",
                  border: "1px solid #94A3B8",
                  color: "#334155",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textDecoration: "none",
                  transition: "border-color 0.2s ease, color 0.2s ease",
                }}
              >
                <Globe size={15} strokeWidth={1.8} />
              </Link>
              <Link
                href="/contact"
                aria-label="Contact Roacs"
                title="Contact Roacs"
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "9999px",
                  border: "1px solid #94A3B8",
                  color: "#334155",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textDecoration: "none",
                  transition: "border-color 0.2s ease, color 0.2s ease",
                }}
              >
                <Mail size={15} strokeWidth={1.8} />
              </Link>
            </div>

            {/* Editorial Copy Column */}
            <div>
              <p
                style={{
                  fontSize: "clamp(1.22rem, 2.05vw, 1.56rem)",
                  fontWeight: 400,
                  color: "#1E293B",
                  lineHeight: 1.45,
                  letterSpacing: "-0.01em",
                  margin: "0 0 1.25rem 0",
                }}
              >
                Every industry is different. Engineering software around the unique operational challenges each sector faces is critical to lasting business growth.
              </p>
              <p
                style={{
                  fontSize: "0.975rem",
                  fontWeight: 400,
                  color: "#475569",
                  lineHeight: 1.72,
                  margin: 0,
                }}
              >
                You could work with general vendors who build generic software for average workflows — or partner with an engineering team that understands your domain inside and out. Roacs Corporation combines hands-on expertise across AI, cloud SaaS, supply chains, manufacturing, and healthcare to deliver systems tailored to how your enterprise actually scales.
              </p>
            </div>
          </div>
        </Container>
      </div>

      <style>{`
        @media (max-width: 639px) {
          .industries-editorial-grid {
            grid-template-columns: 1fr !important;
          }
          .industries-editorial-grid > div:first-child {
            flex-direction: row !important;
          }
        }
      `}</style>
    </section>
  );
}
