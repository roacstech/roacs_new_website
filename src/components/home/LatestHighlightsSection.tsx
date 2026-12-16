"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { UI_TRANSLATIONS } from "@/lib/translations/ui";

const EASE = [0.22, 1, 0.36, 1] as const;

const RIGHT_HREFS = [
  "/insights",
  "/services",
  "/case-studies",
  "/material-management",
];

export function LatestHighlightsSection() {
  const shouldReduceMotion = useReducedMotion();
  const { locale } = useLanguage();
  const t = UI_TRANSLATIONS[locale].latestHighlights;
  const RIGHT_HIGHLIGHTS = t.rightItems.map((item, idx) => ({
    ...item,
    href: RIGHT_HREFS[idx] ?? "/insights",
  }));

  return (
    <section
      aria-label={t.heading}
      style={{
        position: "relative",
        zIndex: 2,
        backgroundColor: "#F6F5F1",
        padding: "clamp(3.5rem, 6vw, 5.5rem) 0",
        color: "#0A0A0A",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "1360px",
          margin: "0 auto",
          padding: "0 clamp(1.25rem, 4vw, 3rem)",
        }}
      >
        <motion.h2
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -80px 0px" }}
          transition={{ duration: 0.55, ease: EASE }}
          style={{
            fontFamily: '"Space Grotesk", var(--font-heading), sans-serif',
            fontSize: "clamp(2rem, 3.6vw, 3rem)",
            fontWeight: 400,
            letterSpacing: "-0.02em",
            color: "#0A0A0A",
            margin: "0 0 clamp(1.75rem, 3vw, 2.5rem) 0",
          }}
        >
          {t.heading}
        </motion.h2>

        <div className="highlights-bento-grid">
          {/* Left Column: 2 Stacked Media Cards */}
          <div className="highlights-left-col">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -60px 0px" }}
              transition={{ duration: 0.7, delay: 0.12, ease: EASE }}
              style={{ display: "flex", flex: 1 }}
            >
              <div className="highlight-card">
                <div className="highlight-media-wrap">
                  <Image
                    src="/images/highlights/highlight-tech-v2.png"
                    alt="AI-powered enterprise architecture"
                    fill
                    sizes="(max-width: 960px) 100vw, 26vw"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div className="highlight-card-body">
                  <span className="highlight-tag">{t.techTag}</span>
                  <h3 className="highlight-card-title">
                    {t.techTitle}
                  </h3>
                  <span className="highlight-card-meta">{t.spotlight}</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -60px 0px" }}
              transition={{ duration: 0.7, delay: 0.28, ease: EASE }}
              style={{ display: "flex", flex: 1 }}
            >
              <div className="highlight-card">
                <div className="highlight-media-wrap">
                  <Image
                    src="/images/highlights/highlight-team-v2.png"
                    alt="Roacs engineering leadership"
                    fill
                    sizes="(max-width: 960px) 100vw, 26vw"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div className="highlight-card-body">
                  <span className="highlight-tag">{t.teamTag}</span>
                  <h3 className="highlight-card-title">
                    {t.teamTitle}
                  </h3>
                  <span className="highlight-card-meta">{t.teamMeta}</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Center Column: Tall Featured Card */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -60px 0px" }}
            transition={{ duration: 0.75, delay: 0.42, ease: EASE }}
            style={{ display: "flex" }}
          >
            <Link href="/services" className="highlight-center-card" style={{ width: "100%" }}>
              <div className="highlight-center-media">
                <Image
                  src="/images/highlights/highlight-center.png"
                  alt="Roacs Core enterprise transformation"
                  fill
                  sizes="(max-width: 960px) 100vw, 44vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="highlight-center-body">
                <span className="highlight-tag">{t.corporateTag}</span>
                <h3 className="highlight-center-title">
                  {t.corporateTitle}
                </h3>
                <p className="highlight-center-desc">
                  {t.corporateDesc}
                </p>
              </div>
            </Link>
          </motion.div>

          {/* Right Column: 4 Stacked News/Insight Cards */}
          <div className="highlights-right-col">
            {RIGHT_HIGHLIGHTS.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -40px 0px" }}
                transition={{ duration: 0.65, delay: 0.54 + idx * 0.14, ease: EASE }}
                style={{ display: "flex", flex: 1 }}
              >
                <Link href={item.href} className="highlight-news-card" style={{ width: "100%" }}>
                  <span className="highlight-news-source">{item.source}</span>
                  <h3 className="highlight-news-title">{item.title}</h3>
                  <span className="highlight-news-link">
                    <span>{t.learnMore}</span>
                    <ArrowUpRight size={15} strokeWidth={2} />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .highlights-bento-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1.85fr) minmax(0, 1fr);
          gap: 1.25rem;
          align-items: stretch;
        }

        .highlights-left-col {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .highlight-card {
          display: flex;
          flex-direction: column;
          flex: 1;
          background: rgba(255, 255, 255, 0.72);
          border: 1px solid rgba(15, 23, 42, 0.06);
          border-radius: 0;
          overflow: hidden;
          text-decoration: none;
          color: inherit;
          transition: transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
        }

        .highlight-card:hover {
          transform: translateY(-3px);
          background: #ffffff;
          box-shadow: 0 12px 28px rgba(15, 23, 42, 0.08);
        }

        .highlight-media-wrap {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          background: #0f172a;
          overflow: hidden;
        }

        .highlight-play-badge {
          position: absolute;
          right: 12px;
          bottom: 12px;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.92);
          color: #0f172a;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        }

        .highlight-card-body {
          padding: 1.15rem 1.25rem 1.25rem;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .highlight-tag {
          font-size: 0.78rem;
          font-weight: 500;
          color: #2563eb;
          margin-bottom: 0.45rem;
        }

        .highlight-card-title {
          font-family: "Space Grotesk", var(--font-heading), sans-serif;
          font-size: 1rem;
          font-weight: 500;
          line-height: 1.4;
          color: #0f172a;
          margin: 0 0 1rem 0;
        }

        .highlight-card-meta {
          margin-top: auto;
          font-size: 0.78rem;
          color: #475569;
        }

        .highlight-center-card {
          display: flex;
          flex-direction: column;
          background: linear-gradient(180deg, #f8fafc 0%, #f1f0f6 100%);
          border: 1px solid rgba(15, 23, 42, 0.06);
          border-radius: 0;
          overflow: hidden;
          text-decoration: none;
          color: inherit;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .highlight-center-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 16px 36px rgba(15, 23, 42, 0.09);
        }

        .highlight-center-media {
          position: relative;
          width: 100%;
          flex: 1;
          min-height: 290px;
          overflow: hidden;
        }

        .highlight-center-body {
          padding: 1.5rem 1.75rem 1.85rem;
        }

        .highlight-center-title {
          font-family: "Space Grotesk", var(--font-heading), sans-serif;
          font-size: clamp(1.25rem, 1.85vw, 1.6rem);
          font-weight: 500;
          line-height: 1.32;
          letter-spacing: -0.015em;
          color: #0f172a;
          margin: 0 0 0.85rem 0;
        }

        .highlight-center-desc {
          font-size: 0.94rem;
          line-height: 1.6;
          color: #334155;
          margin: 0;
        }

        .highlights-right-col {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .highlight-news-card {
          display: flex;
          flex-direction: column;
          flex: 1;
          justify-content: space-between;
          padding: 1.15rem 1.25rem;
          background: rgba(255, 255, 255, 0.72);
          border: 1px solid rgba(15, 23, 42, 0.06);
          border-radius: 0;
          text-decoration: none;
          color: inherit;
          transition: transform 0.25s ease, background 0.25s ease, box-shadow 0.25s ease;
        }

        .highlight-news-card:hover {
          transform: translateY(-2px);
          background: #ffffff;
          box-shadow: 0 10px 24px rgba(15, 23, 42, 0.07);
        }

        .highlight-news-source {
          font-size: 0.75rem;
          color: #64748b;
          margin-bottom: 0.45rem;
        }

        .highlight-news-title {
          font-family: "Space Grotesk", var(--font-heading), sans-serif;
          font-size: 0.96rem;
          font-weight: 500;
          line-height: 1.4;
          color: #0f172a;
          margin: 0 0 0.9rem 0;
        }

        .highlight-news-link {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.84rem;
          font-weight: 500;
          color: #2563eb;
        }

        :global(html[dir="rtl"]) .highlight-news-link :global(svg) {
          transform: scaleX(-1);
        }

        @media (max-width: 1024px) {
          .highlights-bento-grid {
            grid-template-columns: 1fr;
          }

          .highlights-left-col {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .highlights-right-col {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 640px) {
          .highlights-left-col,
          .highlights-right-col {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
