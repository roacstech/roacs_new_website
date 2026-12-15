"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/lib/i18n";
import { UI_TRANSLATIONS } from "@/lib/translations/ui";

const AOS_EASE = [0.25, 0.46, 0.45, 0.94] as const;

export function HomeCTACurtain() {
  const shouldReduceMotion = useReducedMotion();
  const { locale, isRTL } = useLanguage();
  const t = UI_TRANSLATIONS[locale].homeCta;

  return (
    <section
      aria-label={t.heading}
      style={{
        position: "relative",
        backgroundColor: "#0B234E",
        backgroundImage:
          "linear-gradient(rgba(11, 35, 78, 0.78), rgba(8, 26, 62, 0.86)), url('/images/about/about-hero-bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        color: "#FFFFFF",
        paddingTop: "clamp(4.5rem, 8vw, 6.5rem)",
        paddingBottom: "clamp(5.5rem, 9vw, 7.5rem)",
        paddingLeft: "1.5rem",
        paddingRight: "1.5rem",
        textAlign: "center",
        overflow: "hidden",
      }}
    >
      <style>{`
        .home-cta-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background-color: #FFFFFF;
          color: #101D35;
          padding: 0.9rem 2.25rem;
          border-radius: 0;
          border: 1px solid #FFFFFF;
          font-size: 0.92rem;
          font-weight: 600;
          text-decoration: none;
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.25);
          transition: background-color 0.28s cubic-bezier(0.22, 1, 0.36, 1),
            border-color 0.28s cubic-bezier(0.22, 1, 0.36, 1),
            color 0.28s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 0.28s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .home-cta-btn:hover {
          background-color: #A81010;
          border-color: #A81010;
          color: #FFFFFF;
          transform: translateY(-2px);
          box-shadow: 0 16px 36px rgba(168, 16, 16, 0.38);
        }
      `}</style>

      <motion.div
        initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -100px 0px" }}
        transition={{ duration: 0.9, ease: AOS_EASE }}
        style={{
          maxWidth: "880px",
          margin: "0 auto",
          position: "relative",
          zIndex: 2,
        }}
      >
        <h2
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(1.85rem, 3.6vw, 2.85rem)",
            fontWeight: 700,
            lineHeight: isRTL ? 1.32 : 1.2,
            letterSpacing: isRTL ? "0" : "-0.02em",
            color: "#FFFFFF",
            margin: "0 0 1rem",
          }}
        >
          {t.heading}
        </h2>

        <p
          style={{
            fontSize: "clamp(0.95rem, 1.2vw, 1.08rem)",
            lineHeight: 1.65,
            color: "rgba(255, 255, 255, 0.86)",
            margin: "0 auto 2.25rem",
            maxWidth: "680px",
          }}
        >
          {t.subtitle}
        </p>

        <Link href="/contact" className="home-cta-btn">
          {t.button}
        </Link>
      </motion.div>
    </section>
  );
}
