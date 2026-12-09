"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { productsData } from "@/data/products";

interface TileTheme {
  bg: string;
  frameTilt: string;
  frameBg: string;
}

const TILE_THEMES: Record<string, TileTheme> = {
  "ai-knowledge-copilot": {
    bg: "#5BC0C5",
    frameTilt: "rotate(-7deg)",
    frameBg: "#0F172A",
  },
  "vision-predictive-ai": {
    bg: "#F3AC00",
    frameTilt: "rotate(5deg)",
    frameBg: "#0B111E",
  },
  accupose: {
    bg: "#FA8072",
    frameTilt: "rotate(-6deg)",
    frameBg: "#1E1B18",
  },
  "material-management": {
    bg: "#0097C4",
    frameTilt: "rotate(6deg)",
    frameBg: "#0F172A",
  },
  lms: {
    bg: "#8CC265",
    frameTilt: "rotate(-5deg)",
    frameBg: "#111827",
  },
  "asset-management": {
    bg: "#6C699A",
    frameTilt: "rotate(6deg)",
    frameBg: "#0F172A",
  },
};

export function ProductsCatalogView() {
  return (
    <div>
      {/* Seamless Edge-to-Edge Color-Block Mosaic Grid */}
      <div className="products-mosaic-grid">
        {productsData.map((product, idx) => {
          const theme = TILE_THEMES[product.slug] ?? {
            bg: "#0097C4",
            frameTilt: "rotate(-5deg)",
            frameBg: "#0F172A",
          };

          return (
            <motion.div
              key={product.slug}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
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
                {/* Right-Anchored Tilted Studio Product Display */}
                <div
                  className="product-mosaic-frame"
                  style={{
                    position: "absolute",
                    right: "-16px",
                    bottom: "-14px",
                    width: "60%",
                    height: "78%",
                    backgroundColor: theme.frameBg,
                    borderRadius: "10px",
                    padding: "6px",
                    boxShadow: "0 20px 38px rgba(10, 15, 28, 0.34)",
                    transform: theme.frameTilt,
                    transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease",
                    overflow: "hidden",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.heroImage}
                    alt={product.name}
                    style={{
                      display: "block",
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      borderRadius: "6px",
                    }}
                  />
                </div>

                {/* Soft Left Protection Wash so Crisp White Typography Pops */}
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: `linear-gradient(90deg, ${theme.bg} 0%, ${theme.bg} 34%, rgba(0, 0, 0, 0) 68%)`,
                    pointerEvents: "none",
                  }}
                />

                {/* Bottom-Left Crisp Bold White Platform Title */}
                <div
                  style={{
                    position: "relative",
                    zIndex: 2,
                    maxWidth: "50%",
                  }}
                >
                  <h3
                    style={{
                      fontFamily: "var(--font-heading), sans-serif",
                      fontSize: "clamp(1.18rem, 1.55vw, 1.44rem)",
                      fontWeight: 700,
                      color: "#FFFFFF",
                      lineHeight: 1.2,
                      letterSpacing: "-0.015em",
                      margin: 0,
                      textShadow: "0 2px 10px rgba(0, 0, 0, 0.14)",
                    }}
                  >
                    {product.shortName}
                  </h3>

                  <span
                    className="product-mosaic-cta"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.35rem",
                      marginTop: "0.5rem",
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      color: "rgba(255, 255, 255, 0.92)",
                      opacity: 0,
                      transform: "translateY(4px)",
                      transition: "opacity 0.25s ease, transform 0.25s ease",
                    }}
                  >
                    <span>Explore</span>
                    <ArrowRight size={13} />
                  </span>
                </div>
              </Link>
            </motion.div>
          );
        })}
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
        .product-mosaic-tile:hover .product-mosaic-cta {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>
    </div>
  );
}
