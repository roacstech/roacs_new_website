"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { SERVICES_PAGE_TRANSLATIONS } from "@/lib/translations/servicesPage";

const AOS_EASE = [0.25, 0.46, 0.45, 0.94] as const;

export function ServicesCurtainShowcase() {
  const shouldReduceMotion = useReducedMotion();
  const { locale, isRTL } = useLanguage();
  const t = SERVICES_PAGE_TRANSLATIONS[locale].hero;

  return (
    <>
      {/* Dark Navy Hero with Fixed Background Image */}
      <section
        style={{
          position: "relative",
          backgroundColor: "#14202E",
          backgroundImage:
            "linear-gradient(rgba(18, 30, 44, 0.82), rgba(18, 30, 44, 0.88)), url('/images/services/it-strategy-consultancy.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
          color: "#FFFFFF",
          padding: "clamp(4.5rem, 8vw, 7rem) clamp(1.5rem, 5vw, 4.5rem)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
            alignItems: "center",
            gap: "clamp(2.5rem, 5vw, 4.5rem)",
          }}
        >
          {/* Start Copy Column */}
          <motion.div
            initial={
              shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: isRTL ? 240 : -240 }
            }
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: AOS_EASE }}
          >
            <h1
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(2.75rem, 5vw, 4.25rem)",
                fontWeight: 700,
                lineHeight: isRTL ? 1.2 : 1.05,
                letterSpacing: isRTL ? "0" : "-0.025em",
                margin: "0 0 1.25rem",
                color: "#FFFFFF",
              }}
            >
              {t.heading}
              <span style={{ color: "#A81010" }}>.</span>
            </h1>

            <div
              style={{
                fontSize: "0.85rem",
                fontWeight: 700,
                letterSpacing: isRTL ? "0" : "0.1em",
                textTransform: isRTL ? "none" : "uppercase",
                color: "#A81010",
                marginBottom: "1.25rem",
              }}
            >
              {t.eyebrow}
            </div>

            <p
              style={{
                fontSize: "1.02rem",
                lineHeight: 1.72,
                color: "rgba(255, 255, 255, 0.82)",
                margin: "0 0 1.25rem",
                maxWidth: "540px",
              }}
            >
              {t.p1}
            </p>

            <p
              style={{
                fontSize: "1.02rem",
                lineHeight: 1.72,
                color: "rgba(255, 255, 255, 0.82)",
                margin: "0 0 2.25rem",
                maxWidth: "540px",
              }}
            >
              {t.p2}
            </p>

            <Link
              href="/contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "1rem",
                textDecoration: "none",
                color: "#FFFFFF",
                fontSize: isRTL ? "0.95rem" : "0.875rem",
                fontWeight: 700,
                letterSpacing: isRTL ? "0" : "0.08em",
                textTransform: isRTL ? "none" : "uppercase",
              }}
            >
              <span>{t.cta}</span>
              <span
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "9999px",
                  backgroundColor: "#A81010",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#FFFFFF",
                }}
              >
                <ArrowRight
                  size={18}
                  style={{ transform: isRTL ? "scaleX(-1)" : undefined }}
                />
              </span>
            </Link>
          </motion.div>

          {/* End Offset Image Card */}
          <motion.div
            initial={
              shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: isRTL ? -240 : 240 }
            }
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: AOS_EASE }}
            style={{
              position: "relative",
              padding: isRTL ? "1.5rem 1.5rem 0 0" : "1.5rem 0 0 1.5rem",
            }}
          >
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                top: 0,
                insetInlineEnd: 0,
                width: "88%",
                height: "88%",
                backgroundColor: "rgba(255, 255, 255, 0.08)",
                borderRadius: 0,
              }}
            />
            <div
              style={{
                position: "relative",
                width: "100%",
                aspectRatio: "16 / 10",
                borderRadius: 0,
                overflow: "hidden",
                boxShadow: "0 24px 60px rgba(0, 0, 0, 0.45)",
              }}
            >
              <Image
                src="/images/services/custom-software.avif"
                alt="Roacs Corporation engineering team collaborating"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "cover" }}
                priority
              />
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
