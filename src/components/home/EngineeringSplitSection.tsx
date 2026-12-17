"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { UI_TRANSLATIONS } from "@/lib/translations/ui";

export function EngineeringSplitSection() {
  const trackRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { locale } = useLanguage();
  const t = UI_TRANSLATIONS[locale].engineeringSplit;

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  // Phase 1 (0 -> 0.55): Full-width image smoothly shrinks to 48% on the left
  const imageWidth = useTransform(smoothProgress, [0.05, 0.55], ["100%", "48%"]);
  // Phase 2 (0.52 -> 0.85): Text fades in cleanly on the right AFTER image settles
  const textOpacity = useTransform(smoothProgress, [0.52, 0.85], [0, 1]);
  const textY = useTransform(smoothProgress, [0.52, 0.85], [24, 0]);

  return (
    <section
      ref={trackRef}
      aria-label="Our Engineering"
      className="eng-split-track"
      style={{
        position: "relative",
        zIndex: 4,
        backgroundColor: "#05070B",
        color: "#FFFFFF",
        height: shouldReduceMotion ? "auto" : "185vh",
      }}
    >
      <div
        className="eng-split-sticky"
        style={{
          position: shouldReduceMotion ? "relative" : "sticky",
          top: 0,
          height: shouldReduceMotion ? "auto" : "100vh",
          minHeight: "560px",
          display: "flex",
          alignItems: "center",
          padding: 0,
          overflow: "hidden",
        }}
      >
        <div
          className="eng-split-wrap"
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            padding: "0 clamp(1.25rem, 4vw, 3.5rem)",
          }}
        >
          {/* Left: Scroll-shrinking Image */}
          <motion.div
            className="eng-split-media"
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              bottom: 0,
              overflow: "hidden",
              width: shouldReduceMotion ? "48%" : imageWidth,
            }}
          >
            <div style={{ position: "relative", width: "100%", height: "100%" }}>
              <Image
                src="/images/home/engineering-split.png"
                alt="Roacs Corporation engineering team collaborating"
                fill
                sizes="(max-width: 960px) 100vw, 55vw"
                style={{ objectFit: "cover", objectPosition: "center" }}
              />
            </div>
          </motion.div>

          {/* Right: Editorial Content (fades in after image settles on left) */}
          <motion.div
            className="eng-split-content"
            style={{
              position: "relative",
              zIndex: 2,
              width: "46%",
              marginLeft: "auto",
              paddingLeft: "clamp(1.5rem, 3vw, 3rem)",
              opacity: shouldReduceMotion ? 1 : textOpacity,
              y: shouldReduceMotion ? 0 : textY,
            }}
          >
            <span className="eng-split-eyebrow">{t.eyebrow}</span>
            <h2 className="eng-split-heading">
              {t.heading}
            </h2>
            <p className="eng-split-copy">
              {t.copy}
            </p>
            <Link
              href="/case-studies"
              className="eng-split-cta"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.85rem",
              }}
            >
              <span className="eng-split-cta-label" style={{ lineHeight: 1 }}>
                {t.cta}
              </span>
              <span
                className="eng-split-cta-arrow"
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  lineHeight: 1,
                }}
              >
                <ArrowRight size={17} strokeWidth={2} />
              </span>
            </Link>
          </motion.div>
        </div>
      </div>

      <style jsx global>{`
        .eng-split-eyebrow {
          display: block;
          font-family: var(--font-bona-nova), Georgia, serif;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.72);
          margin-bottom: 1.25rem;
        }

        .eng-split-heading {
          font-family: var(--font-bona-nova), Georgia, serif;
          font-size: clamp(2rem, 3.5vw, 3.15rem);
          font-weight: 600;
          line-height: 1.12;
          letter-spacing: -0.025em;
          color: #ffffff;
          margin: 0 0 1.5rem 0;
        }

        .eng-split-copy {
          font-family: "Lora", Georgia, serif;
          font-size: clamp(1rem, 1.2vw, 1.12rem);
          line-height: 1.65;
          color: rgba(226, 232, 240, 0.88);
          margin: 0 0 2rem 0;
          max-width: 460px;
        }

        .eng-split-cta {
          display: inline-flex;
          align-items: center;
          gap: 0.65rem;
          font-family: var(--font-bona-nova), Georgia, serif;
          font-size: 1rem;
          font-weight: 600;
          color: #ffffff;
          text-decoration: none;
          padding-bottom: 4px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.3);
          transition: border-color 0.25s ease;
        }

        .eng-split-cta:hover {
          border-color: #ffffff;
        }

        .eng-split-cta-arrow {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .eng-split-cta:hover .eng-split-cta-arrow {
          transform: translateX(5px);
        }

        :global(html[dir="rtl"]) .eng-split-cta-arrow {
          transform: scaleX(-1);
        }

        :global(html[dir="rtl"]) .eng-split-cta:hover .eng-split-cta-arrow {
          transform: scaleX(-1) translateX(5px);
        }

        :global(html[dir="rtl"]) .eng-split-eyebrow {
          letter-spacing: 0;
          text-transform: none;
        }

        :global(html[dir="rtl"]) .eng-split-heading {
          letter-spacing: 0;
          line-height: 1.25;
        }

        @media (max-width: 960px) {
          .eng-split-track {
            height: auto !important;
          }

          .eng-split-sticky {
            position: relative !important;
            height: auto !important;
            min-height: 0 !important;
          }

          .eng-split-wrap {
            flex-direction: column !important;
            align-items: stretch !important;
            height: auto !important;
            padding: 2.5rem 1.25rem !important;
            gap: 2rem;
          }

          .eng-split-media {
            position: relative !important;
            width: 100% !important;
            height: 300px !important;
          }

          .eng-split-content {
            width: 100% !important;
            margin-left: 0 !important;
            padding-left: 0 !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
}
