"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { insightsData } from "@/data/insights";

const EASE = [0.22, 1, 0.36, 1] as const;

export function HomeInsightsSection() {
  const shouldReduceMotion = useReducedMotion();
  const featured = insightsData[0];
  const secondary = insightsData.slice(1, 3);

  if (!featured) return null;

  return (
    <section
      id="latest-insights"
      aria-labelledby="home-insights-title"
      style={{
        backgroundColor: "#F4F6FA",
        color: "#0B1424",
        padding: "clamp(4rem, 7vw, 6.5rem) clamp(1.25rem, 4vw, 3.5rem)",
        position: "relative",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "1240px",
          margin: "0 auto",
        }}
      >
        {/* Editorial Section Header */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "1.5rem",
            marginBottom: "clamp(2.25rem, 4vw, 3.25rem)",
          }}
        >
          <div style={{ maxWidth: "660px" }}>
            <motion.p
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -80px 0px" }}
              transition={{ duration: 0.65, ease: EASE }}
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#ED1918",
                margin: "0 0 0.75rem",
              }}
            >
              Trends &amp; Insights
            </motion.p>
            <motion.h2
              id="home-insights-title"
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -80px 0px" }}
              transition={{ duration: 0.75, delay: 0.06, ease: EASE }}
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(1.85rem, 3.6vw, 2.85rem)",
                fontWeight: 700,
                lineHeight: 1.12,
                letterSpacing: "-0.025em",
                color: "#0B1424",
                margin: 0,
              }}
            >
              Discover ideas that drive{" "}
              <span style={{ color: "#64748B" }}>transformation</span>
            </motion.h2>
          </div>

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -80px 0px" }}
            transition={{ duration: 0.65, delay: 0.12, ease: EASE }}
          >
            <Link
              href="/insights"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.55rem",
                padding: "0.65rem 1.25rem",
                borderRadius: "9999px",
                backgroundColor: "#FFFFFF",
                border: "1px solid rgba(11, 20, 36, 0.12)",
                color: "#0B1424",
                fontSize: "0.875rem",
                fontWeight: 600,
                textDecoration: "none",
                transition: "border-color 0.25s ease, transform 0.25s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#0B1424";
                e.currentTarget.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(11, 20, 36, 0.12)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <span>All Insights</span>
              <ArrowRight size={15} />
            </Link>
          </motion.div>
        </div>

        {/* Asymmetric 1 + 2 Editorial Grid */}
        <div
          className="home-insights-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
            gap: "clamp(1.25rem, 2.5vw, 1.75rem)",
          }}
        >
          {/* Featured Wide Article */}
          <motion.article
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -80px 0px" }}
            transition={{ duration: 0.75, ease: EASE }}
            style={{
              gridColumn: "1 / -1",
              backgroundColor: "#FFFFFF",
              borderRadius: "20px",
              border: "1px solid rgba(11, 20, 36, 0.08)",
              overflow: "hidden",
              boxShadow: "0 12px 32px rgba(15, 23, 42, 0.04)",
            }}
          >
            <Link
              href={`/insights/${featured.slug}`}
              className="group"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
                textDecoration: "none",
                color: "inherit",
                alignItems: "stretch",
              }}
            >
              <div
                style={{
                  position: "relative",
                  minHeight: "clamp(240px, 28vw, 360px)",
                  backgroundColor: "#E2E8F0",
                  overflow: "hidden",
                }}
              >
                {featured.image && (
                  <Image
                    src={featured.image}
                    alt={featured.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 55vw"
                    style={{
                      objectFit: "cover",
                      transition: "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                    className="group-hover:scale-105"
                  />
                )}
              </div>

              <div
                style={{
                  padding: "clamp(1.75rem, 3.5vw, 3rem)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <p
                  style={{
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    color: "#64748B",
                    margin: "0 0 0.9rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    flexWrap: "wrap",
                  }}
                >
                  <span style={{ color: "#ED1918" }}>{featured.category}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{featured.readTime}</span>
                </p>

                <h3
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "clamp(1.35rem, 2.3vw, 1.85rem)",
                    fontWeight: 700,
                    lineHeight: 1.22,
                    letterSpacing: "-0.02em",
                    color: "#0B1424",
                    margin: "0 0 1rem",
                  }}
                >
                  {featured.title}
                </h3>

                <p
                  style={{
                    fontSize: "0.975rem",
                    lineHeight: 1.65,
                    color: "#475569",
                    margin: "0 0 1.6rem",
                  }}
                >
                  {featured.excerpt}
                </p>

                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.45rem",
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    color: "#0B1424",
                  }}
                >
                  <span>Read the article</span>
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </div>
            </Link>
          </motion.article>

          {/* Two Secondary Editorial Cards */}
          {secondary.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -80px 0px" }}
              transition={{ duration: 0.75, delay: (idx + 1) * 0.08, ease: EASE }}
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "20px",
                border: "1px solid rgba(11, 20, 36, 0.08)",
                overflow: "hidden",
                boxShadow: "0 10px 28px rgba(15, 23, 42, 0.035)",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Link
                href={`/insights/${item.slug}`}
                className="group"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  flex: 1,
                  textDecoration: "none",
                  color: "inherit",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    aspectRatio: "16 / 9",
                    backgroundColor: "#E2E8F0",
                    overflow: "hidden",
                  }}
                >
                  {item.image && (
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 45vw"
                      style={{
                        objectFit: "cover",
                        transition: "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                      className="group-hover:scale-105"
                    />
                  )}
                </div>

                <div
                  style={{
                    padding: "clamp(1.35rem, 2.5vw, 2rem)",
                    display: "flex",
                    flexDirection: "column",
                    flex: 1,
                  }}
                >
                  <p
                    style={{
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      color: "#64748B",
                      margin: "0 0 0.7rem",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.45rem",
                    }}
                  >
                    <span style={{ color: "#ED1918" }}>{item.category}</span>
                    <span aria-hidden="true">&middot;</span>
                    <span>{item.readTime}</span>
                  </p>

                  <h3
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "clamp(1.15rem, 1.6vw, 1.35rem)",
                      fontWeight: 700,
                      lineHeight: 1.3,
                      letterSpacing: "-0.015em",
                      color: "#0B1424",
                      margin: "0 0 0.75rem",
                    }}
                  >
                    {item.title}
                  </h3>

                  <p
                    style={{
                      fontSize: "0.92rem",
                      lineHeight: 1.6,
                      color: "#475569",
                      margin: "0 0 1.35rem",
                      flex: 1,
                    }}
                  >
                    {item.excerpt}
                  </p>

                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.45rem",
                      fontSize: "0.875rem",
                      fontWeight: 600,
                      color: "#0B1424",
                    }}
                  >
                    <span>Read more</span>
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
