"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";

const AOS_EASE = [0.25, 0.46, 0.45, 0.94] as const;

export function ModernizeBusinessBanner() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="modernize-business"
      aria-label="Future-Proof Your Business With AI-Infused Digital Solution"
      className="modernize-section"
    >
      {/* Full Single AI Scene Background (AOS-style 900ms Fade + Center -> Right 100px) */}
      <div className="modernize-bg-wrap" aria-hidden="true">
        <motion.div
          className="modernize-bg-motion"
          initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "0px 0px -120px 0px" }}
          transition={{ duration: 0.9, ease: AOS_EASE }}
          style={{ willChange: "transform, opacity", backfaceVisibility: "hidden" }}
        >
          <Image
            src="/images/home/ai.png"
            alt=""
            fill
            sizes="100vw"
            className="modernize-bg-img"
            priority
          />
        </motion.div>
        <div className="modernize-bg-scrim" />
        <div className="modernize-aura-glow" />
      </div>

      {/* Foreground Content (AOS-style 900ms Fade + Center -> Left 100px) */}
      <div className="modernize-container">
        <motion.div
          className="modernize-copy-col"
          initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "0px 0px -120px 0px" }}
          transition={{ duration: 0.9, ease: AOS_EASE }}
          style={{ willChange: "transform, opacity", backfaceVisibility: "hidden" }}
        >
          {/* Dashed Eyebrow Badge */}
          <div className="modernize-eyebrow-pill">
            <Sparkles size={15} className="modernize-eyebrow-icon" aria-hidden="true" />
            <span>Ready To Modernize Your Business?</span>
          </div>

          <h2 className="modernize-heading">
            <span className="modernize-heading-line-wrap">
              <span className="modernize-heading-line">
                Future-Proof Your Business With AI-
              </span>
            </span>
            <span className="modernize-heading-line-wrap">
              <span className="modernize-heading-line">
                Infused Digital Solution
              </span>
            </span>
          </h2>

          <p className="modernize-desc">
            We can help you in embracing the latest technologies to digitize your
            business and expand globally, driving growth and innovation at every
            step of your journey.
          </p>

          <div>
            <Link href="/contact" className="modernize-cta-btn">
              <span className="modernize-cta-text-wrap">
                <span className="modernize-cta-text">Partner With Us</span>
                <span
                  className="modernize-cta-text modernize-cta-text-clone"
                  aria-hidden="true"
                >
                  Partner With Us
                </span>
              </span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
