"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { productsData } from "@/data/products";
import { useLanguage } from "@/lib/i18n";
import { PRODUCTS_TRANSLATIONS } from "@/lib/translations/productsPage";

interface TileTheme {
  bg: string;
  tiltDeg: number;
  frameBg: string;
}

const TILE_THEMES: Record<string, TileTheme> = {
  "knowledge-ai": {
    bg: "#2B7A8B",
    tiltDeg: -6,
    frameBg: "#0F172A",
  },
  "ppe-detection": {
    bg: "#C97A00",
    tiltDeg: 5,
    frameBg: "#0B111E",
  },
  accupose: {
    bg: "#D4584C",
    tiltDeg: -6,
    frameBg: "#1E1B18",
  },
  "material-management": {
    bg: "#0277A8",
    tiltDeg: 6,
    frameBg: "#0F172A",
  },
  lms: {
    bg: "#4D8B55",
    tiltDeg: -5,
    frameBg: "#111827",
  },
  "asset-management": {
    bg: "#58558A",
    tiltDeg: 6,
    frameBg: "#0F172A",
  },
  "doc-ocr-ai": {
    bg: "#A3493B",
    tiltDeg: -5,
    frameBg: "#161210",
  },
  "ai-agents": {
    bg: "#254E70",
    tiltDeg: 5,
    frameBg: "#0B1220",
  },
  "predictive-bi": {
    bg: "#6D4473",
    tiltDeg: -6,
    frameBg: "#140F18",
  },
};

export function ProductsCatalogView() {
  const { locale, isRTL } = useLanguage();
  const pt = PRODUCTS_TRANSLATIONS[locale] || PRODUCTS_TRANSLATIONS.en;

  return (
    <div>
      {/* Seamless Edge-to-Edge Color-Block Mosaic Grid */}
      <div className="products-mosaic-grid">
        {productsData.map((product, idx) => {
          const theme = TILE_THEMES[product.slug] ?? {
            bg: "#0277A8",
            tiltDeg: -5,
            frameBg: "#0F172A",
          };
          const lp = pt.products[product.slug];
          const displayName = lp?.shortName ?? product.shortName;
          const displayAlt = lp?.name ?? product.name;
          const displayCategory = lp?.category ?? product.category;
          const effectiveTilt = isRTL ? -theme.tiltDeg : theme.tiltDeg;
          const gradientDir = isRTL ? "270deg" : "90deg";

          return (
            <motion.div
              key={product.slug}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              style={{ position: "relative" }}
            >
              <Link
                href={product.href}
                className="product-mosaic-tile"
                style={{
                  position: "relative",
                  display: "flex",
                  alignItems: "flex-end",
                  height: "clamp(235px, 21vw, 275px)",
                  backgroundColor: theme.bg,
                  overflow: "hidden",
                  textDecoration: "none",
                  padding: "clamp(1.35rem, 2.2vw, 1.85rem)",
                }}
              >
                {/* Anchored Tilted Studio Product Display */}
                <div
                  className="product-mosaic-frame"
                  style={{
                    position: "absolute",
                    ...(isRTL ? { left: "-16px" } : { right: "-16px" }),
                    bottom: "-14px",
                    width: "58%",
                    height: "78%",
                    backgroundColor: theme.frameBg,
                    borderRadius: "10px",
                    padding: "6px",
                    boxShadow: "0 20px 38px rgba(10, 15, 28, 0.34)",
                    transform: `rotate(${effectiveTilt}deg)`,
                    transition:
                      "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease",
                    overflow: "hidden",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.heroImage}
                    alt={displayAlt}
                    style={{
                      display: "block",
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      borderRadius: "6px",
                    }}
                  />
                </div>

                {/* Soft Protection Wash so Crisp White Typography Pops */}
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: `linear-gradient(${gradientDir}, ${theme.bg} 0%, ${theme.bg} 38%, rgba(0, 0, 0, 0) 74%)`,
                    pointerEvents: "none",
                  }}
                />

                {/* Bottom-Start Crisp Bold White Platform Title */}
                <div
                  style={{
                    position: "relative",
                    zIndex: 2,
                    maxWidth: "54%",
                  }}
                >
                  <span
                    style={{
                      display: "block",
                      fontSize: "0.68rem",
                      fontWeight: 600,
                      letterSpacing: isRTL ? "0" : "0.06em",
                      textTransform: "uppercase",
                      color: "rgba(255, 255, 255, 0.84)",
                      marginBottom: "0.35rem",
                      lineHeight: 1.3,
                    }}
                  >
                    {displayCategory}
                  </span>

                  <h3
                    style={{
                      fontFamily: "var(--font-heading), sans-serif",
                      fontSize: "clamp(1.12rem, 1.48vw, 1.38rem)",
                      fontWeight: 700,
                      color: "#FFFFFF",
                      lineHeight: isRTL ? 1.32 : 1.2,
                      letterSpacing: isRTL ? "0" : "-0.015em",
                      margin: 0,
                      textShadow: "0 2px 10px rgba(0, 0, 0, 0.16)",
                    }}
                  >
                    {displayName}
                  </h3>

                  <span
                    className="product-mosaic-cta"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.35rem",
                      marginTop: "0.55rem",
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      color: "rgba(255, 255, 255, 0.94)",
                      opacity: 0.85,
                      transform: "translateY(2px)",
                      transition: "opacity 0.25s ease, transform 0.25s ease",
                    }}
                  >
                    <span>{pt.catalog.exploreLabel}</span>
                    <ArrowRight
                      size={13}
                      style={isRTL ? { transform: "scaleX(-1)" } : undefined}
                    />
                  </span>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* Specialized Industry Suites */}
      <div
        style={{
          marginTop: "2.25rem",
          padding: "1.5rem clamp(1.25rem, 2.5vw, 2rem)",
          backgroundColor: "#FFFFFF",
          border: "1px solid rgba(15, 23, 42, 0.08)",
        }}
      >
        <div
          style={{
            fontSize: "0.72rem",
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "#A81010",
            marginBottom: "0.85rem",
          }}
        >
          Industry-Specific Platforms
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "1rem",
          }}
        >
          {[
            {
              title: "Towing Management Software",
              desc: "Dispatch, driver mobile app, impound lot & motor-club billing.",
              href: "/products/towing-management-software",
            },
            {
              title: "Towing Dispatch Software",
              desc: "Live fleet GPS map, smart job assignment & ETA updates.",
              href: "/products/towing-management-software/dispatch",
            },
            {
              title: "Impound Management Software",
              desc: "Vehicle intake, storage clocks, notices & lien workflows.",
              href: "/products/towing-management-software/impound-management",
            },
            {
              title: "EHS AI Software",
              desc: "Incident reporting, audits, CAPA, permits & AI PPE monitoring.",
              href: "/products/ehs-ai-software",
            },
          ].map((suite) => (
            <Link
              key={suite.href}
              href={suite.href}
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "0.4rem",
                padding: "1rem",
                backgroundColor: "#FAF9F6",
                border: "1px solid rgba(15, 23, 42, 0.08)",
                textDecoration: "none",
                color: "#091E42",
              }}
            >
              <div>
                <div style={{ fontSize: "0.98rem", fontWeight: 700, marginBottom: "0.25rem" }}>
                  {suite.title}
                </div>
                <div style={{ fontSize: "0.82rem", color: "#475569", lineHeight: 1.5 }}>
                  {suite.desc}
                </div>
              </div>
              <span style={{ fontSize: "0.78rem", fontWeight: 600, color: "#A81010", marginTop: "0.25rem" }}>
                Explore →
              </span>
            </Link>
          ))}
        </div>
      </div>

      <style>{`
        .products-mosaic-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 0;
          width: 100%;
          box-shadow: 0 18px 45px rgba(15, 23, 42, 0.08);
        }
        @media (min-width: 640px) {
          .products-mosaic-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 1024px) {
          .products-mosaic-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        .product-mosaic-tile:hover .product-mosaic-frame {
          transform: rotate(0deg) scale(1.04) translate(-6px, -6px);
          box-shadow: 0 26px 48px rgba(10, 15, 28, 0.42);
        }
        html[dir="rtl"] .product-mosaic-tile:hover .product-mosaic-frame {
          transform: rotate(0deg) scale(1.04) translate(6px, -6px);
        }
        .product-mosaic-tile:hover .product-mosaic-cta {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>
    </div>
  );
}
