"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { UI_TRANSLATIONS } from "@/lib/translations/ui";

const AOS_EASE = [0.25, 0.46, 0.45, 0.94] as const;

export function ModernizeBusinessBanner() {
  const shouldReduceMotion = useReducedMotion();
  const { locale, isRTL } = useLanguage();
  const t = UI_TRANSLATIONS[locale].modernizeBanner;

  return (
    <section
      id="modernize-business"
      aria-label={t.ariaLabel}
      className="modernize-section"
    >
      {/* Full Single AI Scene Background (AOS-style 900ms Fade + slide) */}
      <div className="modernize-bg-wrap" aria-hidden="true">
        <motion.div
          className="modernize-bg-motion"
          initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: isRTL ? 100 : -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "0px 0px -120px 0px" }}
          transition={{ duration: 0.9, ease: AOS_EASE }}
          style={{ willChange: "transform, opacity", backfaceVisibility: "hidden" }}
        >
          <Image
            src="/images/home/ai.png"
            alt="AI and digital transformation abstract visual"
            fill
            sizes="100vw"
            className="modernize-bg-img"
            priority
          />
        </motion.div>
        <div className="modernize-bg-scrim" />
        <div className="modernize-aura-glow" />
      </div>

      {/* Foreground Content (AOS-style 900ms Fade + slide) */}
      <div className="modernize-container">
        <motion.div
          className="modernize-copy-col"
          initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: isRTL ? -100 : 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "0px 0px -120px 0px" }}
          transition={{ duration: 0.9, delay: 0.35, ease: AOS_EASE }}
          style={{ willChange: "transform, opacity", backfaceVisibility: "hidden" }}
        >
          {/* Dashed Eyebrow Badge */}
          <div className="modernize-eyebrow-pill">
            <Sparkles size={15} className="modernize-eyebrow-icon" aria-hidden="true" />
            <span>{t.eyebrow}</span>
          </div>

          <h2 className="modernize-heading">
            <span className="modernize-heading-line-wrap">
              <span className="modernize-heading-line">
                <span style={{ fontWeight: 300 }}>{t.line1LightStart}</span>{" "}
                <strong style={{ fontWeight: 800 }}>{t.line1Bold}</strong>{" "}
                <span style={{ fontWeight: 300 }}>{t.line1LightEnd}</span>
              </span>
            </span>
            <span className="modernize-heading-line-wrap">
              <span className="modernize-heading-line">
                <strong style={{ fontWeight: 800 }}>{t.line2Bold}</strong>{" "}
                <span style={{ fontWeight: 300 }}>{t.line2Light}</span>
              </span>
            </span>
          </h2>

          <p className="modernize-desc">{t.description}</p>

          <div>
            <style>{`
              .modernize-arc-btn {
                display: inline-flex;
                align-items: center;
                text-decoration: none;
                color: #0E1A2E;
                cursor: pointer;
              }
              .modernize-arc-circle {
                position: relative;
                width: 56px;
                height: 56px;
                display: flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
              }
              .modernize-arc-svg {
                position: absolute;
                inset: 0;
                width: 100%;
                height: 100%;
                transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
              }
              .modernize-arc-arrow {
                position: relative;
                z-index: 1;
                transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
              }
              .modernize-arc-label {
                margin-left: -6px;
                font-size: 0.95rem;
                font-weight: 600;
                letter-spacing: 0.14em;
                text-transform: uppercase;
                color: #0E1A2E;
              }
              .modernize-arc-btn:hover .modernize-arc-arrow {
                transform: translateX(6px);
              }
              html[dir="rtl"] .modernize-arc-svg {
                transform: scaleX(-1);
              }
              html[dir="rtl"] .modernize-arc-arrow {
                transform: scaleX(-1);
              }
              html[dir="rtl"] .modernize-arc-label {
                margin-left: 0;
                margin-right: -6px;
                letter-spacing: 0;
                text-transform: none;
                font-size: 1rem;
              }
              html[dir="rtl"] .modernize-arc-btn:hover .modernize-arc-arrow {
                transform: scaleX(-1) translateX(6px);
              }
            `}</style>
            <Link href="/contact" className="modernize-arc-btn">
              <span className="modernize-arc-circle" aria-hidden="true">
                <svg
                  className="modernize-arc-svg"
                  viewBox="0 0 56 56"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M44.5 13.5A23 23 0 1 0 44.5 42.5"
                    stroke="#0E1A2E"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
                <svg
                  className="modernize-arc-arrow"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M5 12H19M19 12L13 6M19 12L13 18"
                    stroke="#0E1A2E"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="modernize-arc-label">{t.cta}</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
