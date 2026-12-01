"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight } from "lucide-react";

interface EditorialServiceItem {
  id: string;
  number: string;
  navLabel: string;
  eyebrow?: string;
  headlineTop: string;
  headlineItalic: string;
  description: string;
  tags: string[];
  href: string;
  ctaLabel: string;
  statLabel: string;
  statValue?: string;
  statCaption?: string;
  deliverables?: string[];
  statFooter: string;
  bgImage: string;
}

const EDITORIAL_SERVICES: EditorialServiceItem[] = [
  {
    id: "strategy",
    number: "01",
    navLabel: "IT STRATEGY",
    eyebrow: "STRATEGY & CONSULTATION",
    headlineTop: "Technology Strategy,",
    headlineItalic: "built for certainty.",
    description:
      "From architecture audits and product discovery to MVP roadmaps, we help leadership teams make confident technical decisions before writing a single line of code.",
    tags: ["TECH AUDIT", "PRODUCT DISCOVERY", "MVP ARCHITECTURE"],
    href: "/services/it-consultancy",
    ctaLabel: "EXPLORE CONSULTANCY",
    statLabel: "WHAT WE DELIVER",
    deliverables: [
      "Technology Consulting",
      "Product Discovery & Strategy",
      "Digital Transformation",
      "Startup & MVP Architecture",
      "Security & Compliance Advisory",
    ],
    statFooter: "SENIOR ARCHITECT LED",
    bgImage: "/images/services/it-strategy-consultancy.jpg",
  },
  {
    id: "design",
    number: "02",
    navLabel: "UI/UX DESIGN",
    eyebrow: "UI/UX & PRODUCT DESIGN",
    headlineTop: "Enterprise depth,",
    headlineItalic: "effortless clarity.",
    description:
      "Research-driven wireframes, ergonomic enterprise portals, and reusable Figma design systems engineered cleanly for production.",
    tags: ["UX AUDITS", "DESIGN SYSTEMS", "PORTAL UX"],
    href: "/services/ui-ux-design",
    ctaLabel: "EXPLORE UI/UX DESIGN",
    statLabel: "WHAT WE DELIVER",
    deliverables: [
      "UI/UX Strategy & Audits",
      "Prototyping & Wireframing",
      "Enterprise Portal & Dashboard UX",
      "Design Systems & Token Kits",
      "Mobile App Design",
    ],
    statFooter: "FIGMA TO PRODUCTION",
    bgImage: "/images/services/ui-ux-design.jpg",
  },
  {
    id: "engineering",
    number: "03",
    navLabel: "WEB & MOBILE",
    eyebrow: "WEB & APP ENGINEERING",
    headlineTop: "Full-stack systems,",
    headlineItalic: "built to scale.",
    description:
      "Scalable web applications, cross-platform mobile products, bespoke ERPs, and multi-tenant SaaS engineered for daily enterprise operations.",
    tags: ["NEXT.JS & REACT", "MOBILE APPS", "CUSTOM ERP"],
    href: "/services/web-development",
    ctaLabel: "EXPLORE ENGINEERING",
    statLabel: "WHAT WE DELIVER",
    deliverables: [
      "Web Application Development",
      "Custom Software & SaaS",
      "Mobile App Development",
      "API & System Integration",
      "Material Management ERP",
    ],
    statFooter: "FULL-STACK DELIVERY",
    bgImage: "/images/services/web-app-development.jpg",
  },
  {
    id: "cloud",
    number: "04",
    navLabel: "CLOUD & DEVOPS",
    eyebrow: "CLOUD & DEVOPS",
    headlineTop: "Elastic uptime,",
    headlineItalic: "zero bottlenecks.",
    description:
      "Multi-region AWS, Google Cloud, and Kubernetes infrastructure with zero-downtime CI/CD automation and continuous 24/7 telemetry.",
    tags: ["KUBERNETES", "TERRAFORM IAC", "ZERO-DOWNTIME CI/CD"],
    href: "/services/cloud-devops",
    ctaLabel: "EXPLORE CLOUD & DEVOPS",
    statLabel: "WHAT WE DELIVER",
    deliverables: [
      "Cloud Architecture & Migration",
      "Zero-Downtime CI/CD",
      "Kubernetes & Containers",
      "24/7 SRE & Observability",
      "Cloud Security & FinOps",
    ],
    statFooter: "99.9% UPTIME SLA",
    bgImage: "/images/services/cloud-devops.jpg",
  },
  {
    id: "ai",
    number: "05",
    navLabel: "AI & AUTOMATION",
    eyebrow: "AI & EMERGING TECH",
    headlineTop: "Intelligent systems,",
    headlineItalic: "built for impact.",
    description:
      "Private domain RAG assistants, automated OCR document extraction, and sub-50ms computer vision integrated into live operations.",
    tags: ["DOMAIN RAG", "DOCUMENT OCR", "COMPUTER VISION"],
    href: "/services/ai-solutions",
    ctaLabel: "EXPLORE AI SOLUTIONS",
    statLabel: "WHAT WE DELIVER",
    deliverables: [
      "Domain LLM & RAG Systems",
      "OCR & Document Extraction",
      "Computer Vision & Analytics",
      "Intelligent Process Automation",
    ],
    statFooter: "PRIVATE ENTERPRISE AI",
    bgImage: "/images/services/ai-solutions.jpg",
  },
];

const HEADER_HEIGHT = 70;
const ARC_STEP_DEG = 20;
const TOTAL_ITEMS = EDITORIAL_SERVICES.length;

export function ServicesEditorialDial() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const [isDesktop, setIsDesktop] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  // Continuous scroll-driven spring progress [0..1] for GPU dial rotation & progress bar
  const rawProgress = useMotionValue(0);
  const smoothProgress = useSpring(rawProgress, {
    stiffness: 220,
    damping: 30,
    mass: 0.25,
    restDelta: 0.0005,
  });

  // Rotate dial smoothly from 0deg (index 0 centered) to -(N-1)*20deg (index 4 centered)
  const dialRotateDeg = useTransform(
    smoothProgress,
    [0, 1],
    [0, -(TOTAL_ITEMS - 1) * ARC_STEP_DEG]
  );
  const dialRotateCss = useTransform(dialRotateDeg, (deg) => `${deg}deg`);
  const progressBarScaleX = useTransform(smoothProgress, [0, 1], [0.08, 1]);

  useEffect(() => {
    const checkViewport = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    checkViewport();
    window.addEventListener("resize", checkViewport);
    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  useEffect(() => {
    if (!isDesktop) return;

    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const stageH = Math.max(480, window.innerHeight - HEADER_HEIGHT);
      const travel = Math.max(1, el.offsetHeight - stageH);
      const traveled = HEADER_HEIGHT - rect.top;
      const clamped = Math.max(0, Math.min(1, traveled / travel));
      rawProgress.set(clamped);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isDesktop, rawProgress]);

  // Sync active chapter index smoothly from spring progress
  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (!isDesktop) return;
    const mapped = Math.round(latest * (TOTAL_ITEMS - 1));
    const bounded = Math.max(0, Math.min(TOTAL_ITEMS - 1, mapped));
    setActiveIndex((prev) => (prev === bounded ? prev : bounded));
  });

  const handleSelectChapter = useCallback(
    (idx: number) => {
      setActiveIndex(idx);

      if (!isDesktop) {
        rawProgress.set(idx / (TOTAL_ITEMS - 1));
        return;
      }

      const el = sectionRef.current;
      if (!el) return;
      const docTop = el.getBoundingClientRect().top + window.scrollY;
      const stageH = Math.max(480, window.innerHeight - HEADER_HEIGHT);
      const travel = Math.max(1, el.offsetHeight - stageH);
      const targetProgress = idx / (TOTAL_ITEMS - 1);

      window.scrollTo({
        top: Math.max(0, docTop - HEADER_HEIGHT + targetProgress * travel),
        behavior: "smooth",
      });
    },
    [isDesktop, rawProgress]
  );

  const activeService = EDITORIAL_SERVICES[activeIndex];

  return (
    <section
      id="services-editorial-dial"
      aria-label="Capabilities Overview"
      className="edial-outer"
    >
      {/* Separate Top Section Heading — Scrolls Away so Sticky Stage Shows Only the Service */}
      <div className="edial-section-header">
        <h2 className="edial-section-title">
          <motion.span
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 16, filter: "blur(8px)" }
            }
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: "inline-block", color: "#FFFFFF" }}
          >
            OUR
          </motion.span>{" "}
          <motion.span
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 16, filter: "blur(8px)" }
            }
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: "inline-block", color: "rgba(255, 255, 255, 0.34)" }}
          >
            SERVICES
          </motion.span>
        </h2>
      </div>

      <div ref={sectionRef} className={`edial-track ${isDesktop ? "is-desktop" : ""}`}>
      <div className="edial-sticky-stage">
        {/* Right-Aligned Dark Blended Image Backdrop */}
        <div className="edial-backdrop-wrap" aria-hidden="true">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeService.id}
              initial={shouldReduceMotion ? { opacity: 0.35 } : { opacity: 0, scale: 1.04 }}
              animate={{ opacity: 0.42, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="edial-backdrop-motion"
            >
              <Image
                src={activeService.bgImage}
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 65vw"
                style={{ objectFit: "cover", objectPosition: "center" }}
              />
            </motion.div>
          </AnimatePresence>
          <div className="edial-backdrop-vignette" />
        </div>

        {/* Main Content Grid: Left Rotary Arc Dial + Right Editorial Spotlight */}
        <div className="edial-container">
          {/* Desktop Left Rotary Arc Dial (Clickable + Scroll-Synchronized) */}
          {isDesktop ? (
            <div className="edial-left-column">
              {/* Static outer arc ring & active indicator dot */}
              <div className="edial-arc-ring" aria-hidden="true" />
              <div className="edial-arc-dot" aria-hidden="true" />

              {/* Rotating numbered dial along the arc */}
              <motion.div
                className="edial-dial-wheel"
                style={
                  shouldReduceMotion
                    ? {
                        transform: `rotate(${-activeIndex * ARC_STEP_DEG}deg)`,
                      }
                    : {
                        rotate: dialRotateCss,
                        willChange: "transform",
                      }
                }
              >
                {EDITORIAL_SERVICES.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  const angleDeg = idx * ARC_STEP_DEG;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectChapter(idx)}
                      aria-label={`Jump to ${item.number} ${item.navLabel.replace("\n", " ")}`}
                      aria-current={isActive ? "step" : undefined}
                      className={`edial-dial-btn ${isActive ? "active" : ""}`}
                      style={{
                        transform: `rotate(${angleDeg}deg) translateX(406px) translate(-50%, -50%)`,
                      }}
                    >
                      <span className="edial-dial-num">{item.number}</span>
                    </button>
                  );
                })}
              </motion.div>

              {/* Active Service Label beside the equator dot */}
              <div className="edial-active-label-slot">
                <AnimatePresence mode="wait">
                  <motion.button
                    key={activeService.id}
                    type="button"
                    onClick={() => handleSelectChapter(activeIndex)}
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="edial-active-label-btn"
                  >
                    {activeService.navLabel}
                  </motion.button>
                </AnimatePresence>
              </div>
            </div>
          ) : (
            /* Mobile & Tablet Clickable Numbered Pills */
            <div className="edial-mobile-tabs" role="tablist" aria-label="Service chapters">
              {EDITORIAL_SERVICES.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectChapter(idx)}
                    className={`edial-mobile-tab ${isActive ? "active" : ""}`}
                  >
                    <span className="edial-mobile-tab-num">{item.number}</span>
                    <span className="edial-mobile-tab-name">
                      {item.navLabel.replace("\n", " ")}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Center-Right Chapter Editorial Content & Stat Box */}
          <div className="edial-stage-content">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="edial-stage-grid"
              >
                {/* Main Copy Column */}
                <div className="edial-copy-col">
                  {activeService.eyebrow && (
                    <div className="edial-eyebrow">{activeService.eyebrow}</div>
                  )}

                  <h3 className="edial-headline">
                    <span className="edial-headline-top">{activeService.headlineTop}</span>
                    <span className="edial-headline-italic">{activeService.headlineItalic}</span>
                  </h3>

                  <p className="edial-desc">{activeService.description}</p>

                  <div className="edial-tags-row">
                    {activeService.tags.map((tag) => (
                      <span key={tag} className="edial-tag">
                        <span className="edial-tag-dot" aria-hidden="true" />
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>

                  <Link href={activeService.href} className="edial-view-cta">
                    <span>{activeService.ctaLabel}</span>
                    <span className="edial-cta-line" aria-hidden="true" />
                    <ArrowRight size={14} className="edial-cta-arrow" />
                  </Link>
                </div>

                {/* Right Floating Deliverables / Stat Card */}
                <div className="edial-stat-card">
                  <div className="edial-stat-label">{activeService.statLabel}</div>

                  {activeService.deliverables ? (
                    <ul className="edial-deliverables-list">
                      {activeService.deliverables.map((item) => (
                        <li key={item} className="edial-deliverable-item">
                          <span className="edial-deliverable-dot" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <>
                      <div className="edial-stat-value">{activeService.statValue}</div>
                      <p className="edial-stat-caption">{activeService.statCaption}</p>
                    </>
                  )}

                  <div className="edial-stat-footer">
                    <span className="edial-stat-dot" aria-hidden="true" />
                    <span>{activeService.statFooter}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Scroll Indicator & Progress Bar */}
        <div className="edial-bottom-bar">
          <span className="edial-scroll-cue">
            {isDesktop ? "SCROLL OR SELECT · 01 — 05" : `${activeService.number} / 05`}
          </span>
          <div className="edial-progress-track" aria-hidden="true">
            <motion.div
              className="edial-progress-fill"
              style={
                isDesktop && !shouldReduceMotion
                  ? { scaleX: progressBarScaleX }
                  : { scaleX: (activeIndex + 1) / TOTAL_ITEMS }
              }
            />
          </div>
          <div className="edial-quick-dots">
            {EDITORIAL_SERVICES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectChapter(idx)}
                aria-label={`Select ${item.number}`}
                className={`edial-quick-dot ${idx === activeIndex ? "active" : ""}`}
              />
            ))}
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
