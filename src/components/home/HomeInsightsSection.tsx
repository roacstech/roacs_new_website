"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { insightsData } from "@/data/insights";
import type { DbInsightItem } from "@/lib/content/insights";
import { useLanguage } from "@/lib/i18n";
import { UI_TRANSLATIONS } from "@/lib/translations/ui";

const EASE = [0.22, 1, 0.36, 1] as const;

interface HomeInsightsSectionProps {
  items?: DbInsightItem[];
}

export function HomeInsightsSection({ items = insightsData }: HomeInsightsSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const { locale, isRTL } = useLanguage();
  const t = UI_TRANSLATIONS[locale].homeInsights;
  const rawItems = items.slice(0, 3);

  if (rawItems.length < 3) return null;

  const localizeHomeItem = (item: DbInsightItem, idx: number) => {
    const dbLoc = item.translations?.[locale];
    const staticIdx = insightsData.findIndex((s) => s.slug === item.slug);
    const staticHome = staticIdx >= 0 ? t.items[staticIdx] : undefined;
    return {
      ...item,
      ...(staticHome ?? {}),
      ...(locale === "en" && item.translations
        ? { title: item.title, category: item.category }
        : {}),
      ...(dbLoc ? { title: dbLoc.title, category: dbLoc.category } : {}),
      key: `${item.slug}-${idx}`,
    };
  };

  const featured = localizeHomeItem(rawItems[0], 0);
  const second = localizeHomeItem(rawItems[1], 1);
  const third = localizeHomeItem(rawItems[2], 2);

  return (
    <section
      id="latest-insights"
      aria-labelledby="home-insights-title"
      className="insights-editorial-section"
      style={{ overflowX: "clip" }}
    >
      <div className="insights-editorial-container">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            flexWrap: "wrap",
            gap: "1rem",
            paddingTop: "1.5rem",
            borderTop: "1px solid rgba(16, 29, 53, 0.18)",
            marginBottom: "clamp(1.5rem, 2.5vw, 2rem)",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem" }}>
            <span
              className="cap-section-eyebrow"
              style={{
                fontFamily: 'var(--font-bona-nova), Georgia, serif',
                fontStyle: "italic",
                fontWeight: 400,
                fontSize: "1.15rem",
                lineHeight: 1.4,
                color: "#525252",
              }}
            >
              {t.eyebrow}
            </span>

            <motion.h2
              id="home-insights-title"
              initial={
                shouldReduceMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 20 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -80px 0px" }}
              transition={{ duration: 0.9, ease: EASE }}
              style={{
                fontFamily: 'var(--font-bona-nova), Georgia, serif',
                fontSize: "clamp(2rem, 3.6vw, 3rem)",
                fontWeight: 400,
                lineHeight: 1.15,
                letterSpacing: isRTL ? "0" : "-0.02em",
                color: "#101D35",
                margin: 0,
              }}
            >
              {t.heading}
            </motion.h2>
          </div>
        </div>

        {/* Capgemini-Style Tight Overlapping Cards: Image from Left, Card from Right (900ms) */}
        <div className="cap-insights-stack">
          {/* Row 1: Wide Image from Left -> Floating White Card from Right */}
          <Link
            href={`/insights/${featured.slug}`}
            className="cap-hero-row"
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <motion.div
              className="cap-hero-image"
              initial={
                shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: isRTL ? 70 : -70 }
              }
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -60px 0px" }}
              transition={{ duration: 0.9, ease: EASE }}
            >
              <Image
                src={featured.image || "/images/highlights/highlight-center.png"}
                alt={featured.title}
                fill
                sizes="(max-width: 960px) 100vw, 76vw"
                style={{ objectFit: "cover", transition: "transform 0.6s ease" }}
              />
            </motion.div>

            <motion.div
              className="cap-floating-card cap-floating-card--right"
              initial={
                shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: isRTL ? -70 : 70 }
              }
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -60px 0px" }}
              transition={{ duration: 0.9, delay: 0.75, ease: EASE }}
            >
              <div>
                <span className="cap-card-eyebrow">— {featured.category}</span>
                <h3 className="cap-card-title">{featured.title}</h3>
              </div>
              <span className="cap-card-link">
                <span>{t.readArticle}</span>
                <ArrowRight size={15} strokeWidth={1.75} className="cap-arrow-icon" />
              </span>
            </motion.div>
          </Link>

          {/* Row 2: Blue Card Left + Image from Left / Overlapping Card from Right */}
          <div className="cap-bottom-grid">
            <motion.div
              initial={
                shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: isRTL ? 60 : -60 }
              }
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -60px 0px" }}
              transition={{ duration: 0.9, ease: EASE }}
              style={{ display: "flex" }}
            >
              <Link
                href={`/insights/${second.slug}`}
                className="cap-blue-card"
                style={{ textDecoration: "none", color: "#ffffff" }}
              >
                <div>
                  <span className="cap-card-eyebrow cap-card-eyebrow--light">
                    — {second.category}
                  </span>
                  <h3 className="cap-card-title cap-card-title--light">
                    {second.title}
                  </h3>
                </div>
                <div className="cap-blue-footer">
                  <span className="cap-blue-brand">Roacs</span>
                  <span className="cap-card-link cap-card-link--light">
                    <span>{t.readPerspective}</span>
                    <ArrowRight size={15} strokeWidth={1.75} className="cap-arrow-icon" />
                  </span>
                </div>
              </Link>
            </motion.div>

            <Link
              href={`/insights/${third.slug}`}
              className="cap-overlap-right"
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <motion.div
                className="cap-floating-card cap-floating-card--left"
                initial={
                  shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: isRTL ? -70 : 70 }
                }
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "0px 0px -60px 0px" }}
                transition={{ duration: 0.9, delay: 0.75, ease: EASE }}
              >
                <div>
                  <span className="cap-card-eyebrow">— {third.category}</span>
                  <h3 className="cap-card-title">{third.title}</h3>
                </div>
                <span className="cap-card-link">
                  <span>{t.exploreInsight}</span>
                  <ArrowRight size={15} strokeWidth={1.75} className="cap-arrow-icon" />
                </span>
              </motion.div>

              <motion.div
                className="cap-overlap-image"
                initial={
                  shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: isRTL ? 60 : -60 }
                }
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "0px 0px -60px 0px" }}
                transition={{ duration: 0.9, ease: EASE }}
              >
                <Image
                  src={third.image || "/images/highlights/highlight-tech.png"}
                  alt={third.title}
                  fill
                  sizes="(max-width: 960px) 100vw, 48vw"
                  style={{ objectFit: "cover", transition: "transform 0.6s ease" }}
                />
              </motion.div>
            </Link>
          </div>
        </div>

        {/* Bottom Pill CTA */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -40px 0px" }}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
          style={{ marginTop: "clamp(1.5rem, 2.5vw, 2.25rem)" }}
        >
          <Link
            href="/insights"
            className="cap-more-pill"
            style={{ textDecoration: "none" }}
          >
            <span>{t.moreInsights}</span>
            <ArrowRight size={16} strokeWidth={1.75} className="cap-arrow-icon" />
          </Link>
        </motion.div>
      </div>

      <style jsx global>{`
        .cap-insights-stack {
          display: flex;
          flex-direction: column;
          gap: clamp(1.75rem, 3vw, 2.5rem);
        }

        .cap-hero-row {
          position: relative;
          display: flex;
          align-items: center;
          min-height: clamp(320px, 38vw, 420px);
        }

        .cap-hero-image {
          position: relative;
          width: 76%;
          height: clamp(320px, 38vw, 420px);
          overflow: hidden;
          background: #0b1424;
        }

        .cap-hero-row:hover .cap-hero-image img,
        .cap-overlap-right:hover .cap-overlap-image img {
          transform: scale(1.03);
        }

        .cap-floating-card {
          position: relative;
          z-index: 2;
          background: #ffffff;
          padding: clamp(1.75rem, 2.5vw, 2.25rem);
          box-shadow: 0 20px 50px rgba(15, 23, 42, 0.08);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 1.5rem;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .cap-floating-card--right {
          width: 38%;
          margin-inline-start: -14%;
        }

        .cap-hero-row:hover .cap-floating-card--right,
        .cap-overlap-right:hover .cap-floating-card--left {
          transform: translateY(-4px);
          box-shadow: 0 24px 56px rgba(15, 23, 42, 0.12);
        }

        .cap-bottom-grid {
          display: grid;
          grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.85fr);
          gap: clamp(1.5rem, 3vw, 2.5rem);
          align-items: stretch;
        }

        .cap-blue-card {
          width: 100%;
          background: #005fa8;
          color: #ffffff;
          padding: clamp(1.75rem, 2.5vw, 2.25rem);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 1.75rem;
          min-height: clamp(270px, 28vw, 330px);
          transition: transform 0.3s ease, background-color 0.3s ease;
        }

        .cap-blue-card:hover {
          background: #005091;
        }

        .cap-blue-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
        }

        .cap-blue-brand {
          font-family: var(--font-bona-nova), Georgia, serif;
          font-size: 1.3rem;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: #ffffff;
        }

        .cap-overlap-right {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: flex-end;
          width: 100%;
          min-height: clamp(270px, 28vw, 330px);
        }

        .cap-floating-card--left {
          width: 44%;
          margin-inline-end: -12%;
        }

        .cap-overlap-image {
          position: relative;
          width: 68%;
          height: 100%;
          min-height: clamp(270px, 28vw, 330px);
          overflow: hidden;
          background: #0b1424;
        }

        .cap-card-eyebrow {
          display: block;
          font-family: var(--font-bona-nova), Georgia, serif;
          font-size: 0.85rem;
          font-weight: 400;
          color: #475569;
          margin-bottom: 0.85rem;
        }

        .cap-card-eyebrow--light {
          color: rgba(255, 255, 255, 0.82);
        }

        .cap-card-title {
          font-family: var(--font-bona-nova), Georgia, serif;
          font-size: clamp(1.2rem, 1.75vw, 1.48rem);
          font-weight: 400;
          line-height: 1.35;
          letter-spacing: -0.015em;
          color: #0f172a;
          margin: 0;
        }

        .cap-card-title--light {
          color: #ffffff;
        }

        .cap-card-link {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          font-family: var(--font-bona-nova), Georgia, serif;
          font-size: 0.85rem;
          font-weight: 500;
          color: #005fa8;
        }

        .cap-card-link--light {
          color: rgba(255, 255, 255, 0.92);
        }

        .cap-more-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.85rem 1.75rem;
          border-radius: 9999px;
          border: 1px solid #0f172a;
          font-family: var(--font-bona-nova), Georgia, serif;
          font-size: 0.95rem;
          font-weight: 400;
          color: #0f172a;
          transition: background-color 0.25s ease, color 0.25s ease;
        }

        .cap-more-pill:hover {
          background-color: #0f172a;
          color: #ffffff;
        }

        .cap-arrow-icon {
          transition: transform 0.25s ease;
          flex-shrink: 0;
        }

        html[dir="rtl"] .cap-arrow-icon {
          transform: scaleX(-1);
        }

        html[dir="rtl"] .cap-section-eyebrow {
          font-style: normal;
        }

        @media (max-width: 960px) {
          .cap-hero-row,
          .cap-overlap-right {
            flex-direction: column !important;
            align-items: center !important;
            min-height: auto !important;
          }

          .cap-hero-image,
          .cap-overlap-image {
            width: 100% !important;
            height: 220px !important;
            min-height: 220px !important;
          }

          .cap-floating-card--right,
          .cap-floating-card--left {
            width: calc(100% - 1.5rem) !important;
            max-width: 100% !important;
            margin: -2rem auto 0 !important;
            margin-inline-start: auto !important;
            margin-inline-end: auto !important;
            padding: 1.5rem 1.25rem !important;
          }

          .cap-overlap-right {
            flex-direction: column-reverse !important;
          }

          .cap-bottom-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
