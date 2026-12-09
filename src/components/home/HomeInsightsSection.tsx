"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { insightsData } from "@/data/insights";

const EASE = [0.22, 1, 0.36, 1] as const;

function parsePublishedDate(dateStr: string): { day: string; month: string } {
  const parts = dateStr.trim().split(/\s+/);
  const day = parts[0] || "01";
  const month = (parts[1] || "Jan").replace(",", "");
  return { day, month };
}

export function HomeInsightsSection() {
  const shouldReduceMotion = useReducedMotion();
  const items = insightsData.slice(0, 3);

  if (items.length === 0) return null;

  return (
    <section
      id="latest-insights"
      aria-labelledby="home-insights-title"
      className="insights-editorial-section"
    >
      <style>{`
        .insights-cs-header-grid {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          flex-wrap: wrap;
          gap: 1rem;
          padding-top: 1.5rem;
          border-top: 1px solid rgba(16, 29, 53, 0.18);
          margin-bottom: clamp(2.25rem, 4.5vw, 3.5rem);
        }
      `}</style>
      <div className="insights-editorial-container">
        <div className="insights-cs-header-grid">
          <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
            <span
              style={{
                fontFamily: '"Playfair Display", Georgia, serif',
                fontStyle: "italic",
                fontWeight: 400,
                fontSize: "1.15rem",
                lineHeight: 1.4,
                color: "#525252",
              }}
            >
              Insights
            </span>

            <motion.h2
              id="home-insights-title"
              initial={
                shouldReduceMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 24 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -80px 0px" }}
              transition={{ duration: 0.9, ease: EASE }}
              style={{
                fontFamily: '"Bebas Neue", var(--font-heading), sans-serif',
                fontSize: "clamp(1.65rem, 2.75vw, 2.45rem)",
                fontWeight: 400,
                lineHeight: 1.15,
                letterSpacing: "0.015em",
                textTransform: "uppercase",
                color: "#101D35",
                margin: 0,
                textAlign: "left",
              }}
            >
              Latest Insights &amp; Perspectives
            </motion.h2>
          </div>

          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 16 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -80px 0px" }}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
            style={{ display: "flex", justifyContent: "flex-end" }}
          >
            <Link
              href="/insights"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.45rem",
                fontSize: "0.9rem",
                fontWeight: 500,
                color: "#101D35",
                textDecoration: "none",
                borderBottom: "1px solid #101D35",
                paddingBottom: "3px",
              }}
            >
              <span>All insights</span>
              <ArrowRight size={15} />
            </Link>
          </motion.div>
        </div>

        <div className="insights-editorial-grid">
          {items.map((item, idx) => {
            const { day, month } = parsePublishedDate(item.publishedDate);

            return (
              <motion.article
                key={item.id}
                initial={
                  shouldReduceMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 28 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -80px 0px" }}
                transition={{ duration: 0.9, delay: idx * 0.08, ease: EASE }}
                className="insights-editorial-card"
              >
                <Link
                  href={`/insights/${item.slug}`}
                  className="insights-editorial-link"
                >
                  {/* Rounded Thumbnail */}
                  <motion.div
                    initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "0px 0px -120px 0px" }}
                    transition={{ duration: 0.9, delay: idx * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="insights-editorial-media"
                  >
                    {item.image && (
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        quality={95}
                        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 640px"
                        className="insights-editorial-img"
                      />
                    )}
                    <span className="insights-editorial-badge" aria-hidden="true">
                      <ArrowUpRight size={15} />
                    </span>
                  </motion.div>

                  {/* Editorial Hairline Divider */}
                  <div className="insights-editorial-divider" aria-hidden="true">
                    <span className="insights-editorial-divider-accent" />
                  </div>

                  {/* Date + Title Split */}
                  <motion.div
                    initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "0px 0px -120px 0px" }}
                    transition={{ duration: 0.9, delay: idx * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="insights-editorial-meta-row"
                  >
                    <div className="insights-editorial-date">
                      <span className="insights-editorial-day">{day}</span>
                      <span className="insights-editorial-month">{month}</span>
                    </div>

                    <div className="insights-editorial-content">
                      <h3 className="insights-editorial-title">{item.title}</h3>
                      <span className="insights-editorial-sub">
                        {item.category} &middot; {item.readTime}
                      </span>
                    </div>
                  </motion.div>
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
