"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { projectsData } from "@/data/projects";
import type { DbCaseStudy } from "@/lib/content/caseStudies";
import { useLanguage } from "@/lib/i18n";
import { UI_TRANSLATIONS } from "@/lib/translations/ui";

const AOS_EASE = [0.25, 0.46, 0.45, 0.94] as const;

const CLEAN_IMAGES = [
  "/images/case-studies/cs-housing.jpg",
  "/images/case-studies/cs-enterprise.jpg",
  "/images/case-studies/cs-logistics.jpg",
  "/images/case-studies/cs-safety.jpg",
];

interface CaseStudiesSectionProps {
  studies?: DbCaseStudy[];
}

export function CaseStudiesSection({ studies }: CaseStudiesSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const { locale, isRTL } = useLanguage();
  const t = UI_TRANSLATIONS[locale].caseStudies;

  const mapStudyAt = (idx: number) => {
    const dbStudy = studies && studies[idx];
    if (dbStudy) {
      const dbLoc = dbStudy.translations?.[locale];
      const staticIdx = projectsData.findIndex((p) => p.slug === dbStudy.slug);
      const staticHome = staticIdx >= 0 ? t.items[staticIdx] : undefined;
      return {
        slug: dbStudy.slug,
        image: dbStudy.image || CLEAN_IMAGES[idx % CLEAN_IMAGES.length],
        category:
          dbLoc?.category ??
          (locale === "en" && dbStudy.translations
            ? dbStudy.category
            : staticHome?.category ?? dbStudy.category),
        title:
          dbLoc?.title ??
          (locale === "en" && dbStudy.translations
            ? dbStudy.title
            : staticHome?.title ?? dbStudy.title),
        description:
          dbLoc?.description ??
          (locale === "en" && dbStudy.translations
            ? dbStudy.description
            : staticHome?.description ?? dbStudy.description),
      };
    }

    const staticSlug = projectsData[idx]?.slug ?? "";
    const staticItem = t.items[idx];
    if (!staticSlug || !staticItem) return null;
    return {
      ...staticItem,
      slug: staticSlug,
      image: CLEAN_IMAGES[idx % CLEAN_IMAGES.length],
    };
  };

  const featuredItem = mapStudyAt(0);
  const featuredSlug = featuredItem?.slug ?? "";
  const secondaryItems = [1, 2, 3]
    .map(mapStudyAt)
    .filter((item): item is NonNullable<typeof item> => Boolean(item && item.slug));

  if (!featuredSlug || !featuredItem) return null;

  return (
    <section
      aria-label={t.eyebrow}
      style={{
        backgroundColor: "#F6F5F1",
        padding: "clamp(4.5rem, 8vw, 7rem) clamp(1.5rem, 5vw, 4rem)",
        overflowX: "clip",
      }}
    >
      <style>{`
        .cs-header-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
          align-items: center;
        }
        .cs-featured-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(1.75rem, 3.5vw, 3.5rem);
          align-items: center;
        }
        .cs-secondary-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(1.5rem, 2.5vw, 2.25rem);
        }
        @media (min-width: 768px) {
          .cs-header-grid {
            grid-template-columns: 1fr auto 1fr;
          }
          .cs-secondary-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        @media (min-width: 1024px) {
          .cs-featured-grid {
            grid-template-columns: 1.25fr 1fr;
          }
        }
        .cs-card-img {
          transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .cs-card-link:hover .cs-card-img {
          transform: scale(1.04);
        }
        .cs-arrow-icon {
          transition: transform 0.25s ease;
          flex-shrink: 0;
        }
        .cs-all-link:hover .cs-arrow-icon,
        .cs-card-link:hover .cs-inline-arrow {
          transform: translateX(4px);
        }
        html[dir="rtl"] .cs-arrow-icon,
        html[dir="rtl"] .cs-inline-arrow {
          transform: scaleX(-1);
        }
        html[dir="rtl"] .cs-all-link:hover .cs-arrow-icon,
        html[dir="rtl"] .cs-card-link:hover .cs-inline-arrow {
          transform: scaleX(-1) translateX(4px);
        }
        html[dir="rtl"] .cs-heading {
          letter-spacing: 0;
          text-transform: none;
        }
        html[dir="rtl"] .cs-eyebrow {
          font-style: normal;
        }
        html[dir="rtl"] .cs-meta-label {
          letter-spacing: 0;
          text-transform: none;
        }
      `}</style>

      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Top Header Row */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -60px 0px" }}
          transition={{ duration: 0.9, ease: AOS_EASE }}
          className="cs-header-grid"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            flexWrap: "wrap",
            gap: "1rem",
            paddingTop: "1.5rem",
            borderTop: "1px solid rgba(16, 29, 53, 0.18)",
            marginBottom: "clamp(2.25rem, 4.5vw, 3.5rem)",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
            <span
              className="cs-eyebrow"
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

            <h2
              className="cs-heading"
              style={{
                fontFamily: 'var(--font-bona-nova), Georgia, serif',
                fontSize: "clamp(1.65rem, 2.75vw, 2.45rem)",
                fontWeight: 400,
                lineHeight: 1.15,
                letterSpacing: "0.015em",
                textTransform: "uppercase",
                color: "#101D35",
                margin: 0,
              }}
            >
              {t.heading}
            </h2>
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <Link
              href="/case-studies"
              className="cs-all-link"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.45rem",
                fontSize: "0.9rem",
                fontWeight: 500,
                color: "#101D35",
                textDecoration: "none",
              }}
            >
              <span>{t.allCaseStudies}</span>
              <ArrowRight size={15} className="cs-arrow-icon" />
            </Link>
          </div>
        </motion.div>

        {/* Featured Case Study Row */}
        <div
          style={{
            paddingBottom: "clamp(2.5rem, 4.5vw, 3.75rem)",
            borderBottom: "1px solid rgba(16, 29, 53, 0.12)",
            marginBottom: "clamp(2.5rem, 4.5vw, 3.5rem)",
          }}
        >
          <div className="cs-featured-grid">
            {/* Image */}
            <motion.div
              initial={
                shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: isRTL ? 100 : -100 }
              }
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -120px 0px" }}
              transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <Link
                href={`/case-studies/${featuredSlug}`}
                className="cs-card-link"
                style={{
                  position: "relative",
                  display: "block",
                  width: "100%",
                  aspectRatio: "16 / 10",
                  borderRadius: 0,
                  overflow: "hidden",
                  backgroundColor: "#E7E5DF",
                  textDecoration: "none",
                }}
              >
                <Image
                  src={featuredItem.image}
                  alt={featuredItem.title}
                  fill
                  sizes="(max-width: 1023px) 100vw, 60vw"
                  className="cs-card-img"
                  style={{ objectFit: "cover" }}
                />
              </Link>
            </motion.div>

            {/* Editorial Metric & Summary */}
            <motion.div
              initial={
                shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: isRTL ? -100 : 100 }
              }
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -120px 0px" }}
              transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-bona-nova), Georgia, serif',
                  fontSize: "clamp(2.4rem, 3.8vw, 3.5rem)",
                  fontWeight: 400,
                  lineHeight: 1.05,
                  color: "#101D35",
                  marginBottom: "0.45rem",
                  textAlign: isRTL ? "right" : "left",
                }}
              >
                {t.metricValue}
              </div>
              <div
                className="cs-meta-label"
                style={{
                  fontSize: "0.72rem",
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "#64748B",
                  paddingBottom: "1.25rem",
                  marginBottom: "1.25rem",
                  borderBottom: "1px solid rgba(16, 29, 53, 0.12)",
                }}
              >
                {t.metricLabel}
              </div>

              <div
                className="cs-meta-label"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontSize: "0.72rem",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#64748B",
                  marginBottom: "0.75rem",
                }}
              >
                <span>{featuredItem.category}</span>
                <span>{t.impactLabel}</span>
              </div>

              <h3
                style={{
                  fontFamily: 'var(--font-bona-nova), Georgia, serif',
                  fontSize: "clamp(1.75rem, 2.6vw, 2.35rem)",
                  fontWeight: 400,
                  lineHeight: 1.2,
                  color: "#101D35",
                  margin: "0 0 0.85rem",
                }}
              >
                <Link
                  href={`/case-studies/${featuredSlug}`}
                  className="cs-card-link"
                  style={{ textDecoration: "none", color: "inherit", display: "inline" }}
                >
                  <span>{featuredItem.title}</span>
                  <ArrowRight
                    size={20}
                    strokeWidth={1.6}
                    className="cs-arrow-icon cs-inline-arrow"
                    style={{
                      display: "inline-block",
                      verticalAlign: "middle",
                      marginInlineStart: "0.45rem",
                    }}
                  />
                </Link>
              </h3>

              <p
                style={{
                  fontSize: "0.95rem",
                  lineHeight: 1.65,
                  color: "#475569",
                  margin: 0,
                }}
              >
                {featuredItem.description}
              </p>
            </motion.div>
          </div>
        </div>

        {/* Bottom 3-Column Case Studies Grid */}
        <div className="cs-secondary-grid">
          {secondaryItems.map((project, idx) => (
            <motion.article
              key={project.slug}
              initial={
                shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -60px 0px" }}
              transition={{
                duration: 0.9,
                delay: idx * 0.08,
                ease: AOS_EASE,
              }}
            >
              <Link
                href={`/case-studies/${project.slug}`}
                className="cs-card-link"
                style={{
                  position: "relative",
                  display: "block",
                  width: "100%",
                  aspectRatio: "16 / 10",
                  borderRadius: 0,
                  overflow: "hidden",
                  backgroundColor: "#E7E5DF",
                  marginBottom: "1.1rem",
                  textDecoration: "none",
                }}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 767px) 100vw, 33vw"
                  className="cs-card-img"
                  style={{ objectFit: "cover" }}
                />
              </Link>

              <div
                className="cs-meta-label"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontSize: "0.72rem",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#64748B",
                  paddingBottom: "0.75rem",
                  marginBottom: "0.75rem",
                  borderBottom: "1px solid rgba(16, 29, 53, 0.12)",
                }}
              >
                <span>{project.category}</span>
                <span>{t.impactLabel}</span>
              </div>

              <h3
                style={{
                  fontFamily: 'var(--font-bona-nova), Georgia, serif',
                  fontSize: "clamp(1.35rem, 1.8vw, 1.6rem)",
                  fontWeight: 400,
                  lineHeight: 1.25,
                  color: "#101D35",
                  margin: "0 0 0.55rem",
                }}
              >
                <Link
                  href={`/case-studies/${project.slug}`}
                  className="cs-card-link"
                  style={{ textDecoration: "none", color: "inherit", display: "inline" }}
                >
                  {project.title}
                </Link>
              </h3>

              <p
                style={{
                  fontSize: "0.9rem",
                  lineHeight: 1.58,
                  color: "#475569",
                  margin: 0,
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                }}
              >
                {project.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
