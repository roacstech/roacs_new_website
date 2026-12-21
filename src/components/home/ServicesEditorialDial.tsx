"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { SERVICES_PAGE_TRANSLATIONS } from "@/lib/translations/servicesPage";

const SERVICE_META = [
  { id: "strategy", number: "01", href: "/services/IT-consultancy" },
  { id: "design", number: "02", href: "/services/ui-ux-design" },
  { id: "engineering", number: "03", href: "/services/web-development" },
  { id: "cloud", number: "04", href: "/services/cloud-devops" },
  { id: "ai", number: "05", href: "/services/ai-solutions" },
];

const CURTAIN_REVEAL_IMAGE = "/images/about/integrity.jpg";
const AOS_EASE = [0.25, 0.46, 0.45, 0.94] as const;

export function ServicesEditorialDial({
  afterReveal,
}: {
  afterReveal?: React.ReactNode;
}) {
  const shouldReduceMotion = useReducedMotion();
  const { locale, isRTL } = useLanguage();
  const t = SERVICES_PAGE_TRANSLATIONS[locale].editorial;
  const EDITORIAL_SERVICES = t.items.map((item, idx) => ({
    ...item,
    ...SERVICE_META[idx],
  }));
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkViewport = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    checkViewport();
    window.addEventListener("resize", checkViewport);
    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  return (
    <section
      id="services-editorial-dial"
      aria-label={t.ariaLabel}
      className="edial-outer"
    >
      <div className={`edial-track ${isDesktop ? "is-desktop" : ""}`}>
        {/* Sticky Full-Screen Image Layer (only when afterReveal is provided) */}
        {afterReveal && isDesktop && !shouldReduceMotion && (
          <div className="edial-reveal-sticky" aria-hidden="true">
            <div className="edial-reveal-motion">
              <Image
                src={CURTAIN_REVEAL_IMAGE}
                alt="Roacs engineering integrity and architecture showcase"
                fill
                sizes="100vw"
                style={{ objectFit: "cover", objectPosition: "center" }}
              />
            </div>
            <div className="edial-reveal-sweep" />
            <div className="edial-reveal-vignette" />
          </div>
        )}

        {/* Services Editorial Section (Warm Off-White, Sticky Left + Scrolling Right) */}
        <div className="edial-services-block edial-v2-section">
          <div className="edial-v2-container">
            <div className="edial-v2-grid">
              {/* Left Sticky Intro Column */}
              <div className="edial-v2-left">
                <motion.div
                  className="edial-v2-left-sticky"
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1, x: 0 }
                      : { opacity: 0, x: 100 }
                  }
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "0px 0px -120px 0px" }}
                  transition={{ duration: 0.9, ease: AOS_EASE }}
                  style={{
                    willChange: "transform, opacity",
                    backfaceVisibility: "hidden",
                  }}
                >
                  <span className="edial-v2-eyebrow">{t.eyebrow}</span>
                  <h2 className="edial-v2-heading" style={isRTL ? { letterSpacing: 0, textTransform: "none" } : undefined}>{t.heading}</h2>
                  <p className="edial-v2-lead">{t.lead}</p>
                </motion.div>
              </div>

              {/* Right Scrolling Services List */}
              <div className="edial-v2-right">
                {EDITORIAL_SERVICES.map((service) => (
                  <motion.article
                    key={service.id}
                    className="edial-v2-item"
                    initial={
                      shouldReduceMotion
                        ? { opacity: 1, x: 0 }
                        : { opacity: 0, x: -100 }
                    }
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "0px 0px -120px 0px" }}
                    transition={{
                      duration: 0.9,
                      ease: AOS_EASE,
                    }}
                    style={{
                      willChange: "transform, opacity",
                      backfaceVisibility: "hidden",
                    }}
                  >
                    <div className="edial-v2-num" dir="ltr" aria-hidden="true">
                      {service.number}
                    </div>

                    <div className="edial-v2-body">
                      <h3 className="edial-v2-title" style={isRTL ? { letterSpacing: 0, textTransform: "none" } : undefined}>{service.title}</h3>
                      <p className="edial-v2-desc">{service.description}</p>

                      <div className="edial-v2-pills">
                        {service.pills.map((pill) => (
                          <span key={pill} className="edial-v2-pill">
                            {pill}
                          </span>
                        ))}
                      </div>

                      <Link href={service.href} className="edial-v2-cta">
                        <span>{service.ctaLabel}</span>
                        <ArrowUpRight
                          size={16}
                          strokeWidth={2.2}
                          className="edial-v2-cta-icon"
                          aria-hidden="true"
                          style={isRTL ? { transform: "scaleX(-1)" } : undefined}
                        />
                      </Link>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </div>

        {afterReveal && (
          <div style={{ position: "relative", zIndex: 2 }}>{afterReveal}</div>
        )}
      </div>
    </section>
  );
}
