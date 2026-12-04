"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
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
      <div className="insights-editorial-container">
        <div className="insights-editorial-header">
          <motion.h2
            id="home-insights-title"
            initial={
              shouldReduceMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 24 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -80px 0px" }}
            transition={{ duration: 0.75, ease: EASE }}
            className="insights-editorial-heading"
          >
            Latest Insights{" "}
            <span style={{ color: "#64748B" }}>&amp; Perspectives</span>
          </motion.h2>

          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 16 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -80px 0px" }}
            transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
          >
            <Link href="/insights" className="edial-v2-cta">
              <span>All Insights</span>
              <ArrowUpRight size={15} className="edial-v2-cta-icon" />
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
                transition={{ duration: 0.7, delay: idx * 0.08, ease: EASE }}
                className="insights-editorial-card"
              >
                <Link
                  href={`/insights/${item.slug}`}
                  className="insights-editorial-link"
                >
                  {/* Rounded Thumbnail */}
                  <div className="insights-editorial-media">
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
                  </div>

                  {/* Editorial Hairline Divider */}
                  <div className="insights-editorial-divider" aria-hidden="true">
                    <span className="insights-editorial-divider-accent" />
                  </div>

                  {/* Date + Title Split */}
                  <div className="insights-editorial-meta-row">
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
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
