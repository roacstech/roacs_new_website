"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { productsData, type ProductItem } from "@/data/products";
import { ProductIcon } from "./ProductIcon";

const CATEGORY_FILTERS = [
  "All Platforms",
  "Supply Chain & Logistics",
  "Workforce & Academic Learning",
  "Fixed Assets & Maintenance",
  "People Operations & Payroll",
  "Sales & Customer Intelligence",
  "Finance & Operations Core",
];

export function ProductsCatalogView() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All Platforms");

  const filteredProducts: ProductItem[] =
    selectedCategory === "All Platforms"
      ? productsData
      : productsData.filter((p) => p.category === selectedCategory);

  return (
    <div>
      {/* Filter Pills */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "0.6rem",
          justifyContent: "center",
          marginBottom: "3rem",
        }}
      >
        {CATEGORY_FILTERS.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: "0.55rem 1.15rem",
                borderRadius: "9999px",
                fontSize: "0.85rem",
                fontWeight: 600,
                cursor: "pointer",
                border: isActive
                  ? "1px solid #9E1232"
                  : "1px solid rgba(16, 29, 53, 0.14)",
                backgroundColor: isActive ? "#9E1232" : "#FFFFFF",
                color: isActive ? "#FFFFFF" : "#1E293B",
                boxShadow: isActive
                  ? "0 8px 20px -6px rgba(158, 18, 50, 0.45)"
                  : "0 2px 6px rgba(15, 23, 42, 0.04)",
                transition: "all 0.2s ease",
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 360px), 1fr))",
          gap: "2rem",
        }}
      >
        {filteredProducts.map((product, idx) => (
          <motion.article
            key={product.slug}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: "16px",
              overflow: "hidden",
              border: "1px solid rgba(16, 29, 53, 0.08)",
              boxShadow: "0 12px 32px -12px rgba(16, 29, 53, 0.09)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* Card Visual Header */}
            <div
              style={{
                position: "relative",
                height: "215px",
                width: "100%",
                backgroundColor: "#0F172A",
                overflow: "hidden",
              }}
            >
              <Image
                src={product.heroImage}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, 420px"
                style={{ objectFit: "cover", objectPosition: "center" }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(180deg, rgba(10, 15, 24, 0.15) 0%, rgba(10, 15, 24, 0.72) 100%)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: "1rem",
                  left: "1rem",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.45rem",
                  padding: "0.35rem 0.75rem",
                  borderRadius: "9999px",
                  backgroundColor: "rgba(15, 23, 42, 0.78)",
                  backdropFilter: "blur(8px)",
                  border: "1px solid rgba(255, 255, 255, 0.18)",
                  color: "#FFFFFF",
                  fontSize: "0.74rem",
                  fontWeight: 600,
                }}
              >
                <ProductIcon name={product.icon} size={14} color="#ED1918" />
                <span>{product.category}</span>
              </div>
              <div
                style={{
                  position: "absolute",
                  bottom: "1rem",
                  left: "1.25rem",
                  right: "1.25rem",
                  color: "#FFFFFF",
                  fontWeight: 700,
                  fontSize: "1.28rem",
                  lineHeight: 1.25,
                  textShadow: "0 2px 10px rgba(0, 0, 0, 0.45)",
                }}
              >
                {product.name}
              </div>
            </div>

            {/* Card Body */}
            <div
              style={{
                padding: "1.5rem",
                display: "flex",
                flexDirection: "column",
                flex: 1,
                justifyContent: "space-between",
                gap: "1.25rem",
              }}
            >
              <div>
                <p
                  style={{
                    fontSize: "0.94rem",
                    color: "#475569",
                    lineHeight: 1.6,
                    margin: "0 0 1.15rem 0",
                  }}
                >
                  {product.shortDescription}
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
                  {product.modules.slice(0, 3).map((mod) => (
                    <div
                      key={mod.id}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        fontSize: "0.84rem",
                        color: "#1E293B",
                        fontWeight: 500,
                      }}
                    >
                      <CheckCircle2 size={15} style={{ color: "#9E1232", flexShrink: 0 }} />
                      <span>{mod.title}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer Metrics & Link */}
              <div
                style={{
                  paddingTop: "1rem",
                  borderTop: "1px solid rgba(15, 23, 42, 0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "1rem",
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: "1.12rem",
                      fontWeight: 800,
                      color: "#101D35",
                      lineHeight: 1.1,
                    }}
                  >
                    {product.metrics[0]?.value}
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "#64748B", marginTop: "0.15rem" }}>
                    {product.metrics[0]?.label}
                  </div>
                </div>

                <Link
                  href={product.href}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.45rem",
                    padding: "0.6rem 1.05rem",
                    borderRadius: "8px",
                    backgroundColor: "#101D35",
                    color: "#FFFFFF",
                    fontSize: "0.86rem",
                    fontWeight: 600,
                    textDecoration: "none",
                    transition: "background-color 0.2s ease",
                  }}
                >
                  <span>Explore Platform</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
