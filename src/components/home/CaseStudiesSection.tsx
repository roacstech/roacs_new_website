"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { projectsData } from "@/data/projects";
import { useLanguage } from "@/lib/i18n";
import { UI_TRANSLATIONS } from "@/lib/translations/ui";

const AOS_EASE = [0.25, 0.46, 0.45, 0.94] as const;

const CLEAN_IMAGES = [
  "/images/case-studies/cs-housing.jpg",
  "/images/case-studies/cs-enterprise.jpg",
  "/images/case-studies/cs-logistics.jpg",
  "/images/case-studies/cs-safety.jpg",
];

export function CaseStudiesSection() {
  const shouldReduceMotion = useReducedMotion();
  const { locale } = useLanguage();
  const t = UI_TRANSLATIONS[locale].caseStudies;
  const featured = projectsData[0];
  const secondary = projectsData.slice(1, 4);

  if (!featured) return null;

  return (
    <section
      aria-label="Case Studies"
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
      `}</style>

      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Top 3-Column Header Row */}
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
              style={{
                fontFamily: '"Playfair Display", Georgia, serif',
                fontStyle: "italic",
                fontWeight: 400,
                fontSize: "1.15rem",
                lineHeight: 1.4,
                color: "#525252",
              }}
            >
              Case studies
            </span>

            <h2
              style={{
                fontFamily: '"Bebas Neue", var(--font-heading), sans-serif',
                fontSize: "clamp(1.65rem, 2.75vw, 2.45rem)",
                fontWeight: 400,
                lineHeight: 1.15,
                letterSpacing: "0.015em",
                textTransform: "uppercase",
                color: "#101D35",
                margin: 0,
                textAlign: "left",
              }}
            >
              {t.heading}
            </h2>
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <Link
              href="/projects"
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
              <span>All case studies</span>
              <ArrowRight size={15} />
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
          <Link
            href={`/projects/${featured.slug}`}
            className="cs-card-link"
            style={{ textDecoration: "none", color: "inherit", display: "block" }}
          >
            <div className="cs-featured-grid">
              {/* Left Image */}
              <motion.div
                initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "0px 0px -120px 0px" }}
                transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
                style={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: "16 / 10",
                  borderRadius: "8px",
                  overflow: "hidden",
                  backgroundColor: "#E7E5DF",
                }}
              >
                <Image
                  src={CLEAN_IMAGES[0]}
                  alt={featured.title}
                  fill
                  sizes="(max-width: 1023px) 100vw, 60vw"
                  className="cs-card-img"
                  style={{ objectFit: "cover" }}
                />
              </motion.div>

              {/* Right Editorial Metric & Summary */}
              <motion.div
                initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "0px 0px -120px 0px" }}
                transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <div
                  style={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontSize: "clamp(3.25rem, 5.2vw, 4.75rem)",
                    fontWeight: 400,
                    lineHeight: 1,
                    color: "#101D35",
                    marginBottom: "0.45rem",
                  }}
                >
                  +44%
                </div>
                <div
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
                  CONVERSION LIFT · {featured.client.toUpperCase()}
                </div>

                <div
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
                  <span>{featured.category}</span>
                  <span>IMPACT</span>
                </div>

                <h3
                  style={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontSize: "clamp(1.75rem, 2.6vw, 2.35rem)",
                    fontWeight: 400,
                    lineHeight: 1.18,
                    color: "#101D35",
                    margin: "0 0 0.85rem",
                  }}
                >
                  {featured.title} →
                </h3>

                <p
                  style={{
                    fontSize: "0.95rem",
                    lineHeight: 1.65,
                    color: "#475569",
                    margin: 0,
                  }}
                >
                  {featured.description}
                </p>
              </motion.div>
            </div>
          </Link>
        </div>

        {/* Bottom 3-Column Case Studies Grid */}
        <div className="cs-secondary-grid">
          {secondary.map((project, idx) => (
            <motion.article
              key={project.id}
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
                href={`/projects/${project.slug}`}
                className="cs-card-link"
                style={{ textDecoration: "none", color: "inherit", display: "block" }}
              >
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    aspectRatio: "16 / 10",
                    borderRadius: "8px",
                    overflow: "hidden",
                    backgroundColor: "#E7E5DF",
                    marginBottom: "1.1rem",
                  }}
                >
                  <Image
                    src={CLEAN_IMAGES[(idx + 1) % CLEAN_IMAGES.length]}
                    alt={project.title}
                    fill
                    sizes="(max-width: 767px) 100vw, 33vw"
                    className="cs-card-img"
                    style={{ objectFit: "cover" }}
                  />
                </div>

                <div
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
                  <span>IMPACT</span>
                </div>

                <h3
                  style={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontSize: "clamp(1.35rem, 1.8vw, 1.6rem)",
                    fontWeight: 400,
                    lineHeight: 1.22,
                    color: "#101D35",
                    margin: "0 0 0.55rem",
                  }}
                >
                  {project.title}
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
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
