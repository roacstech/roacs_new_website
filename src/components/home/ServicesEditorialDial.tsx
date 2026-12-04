"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface EditorialServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  pills: string[];
  href: string;
  ctaLabel: string;
}

const EDITORIAL_SERVICES: EditorialServiceItem[] = [
  {
    id: "strategy",
    number: "01",
    title: "IT STRATEGY & CONSULTANCY",
    description:
      "From architecture audits and product discovery to MVP roadmaps, we help leadership teams make confident technical decisions before writing a single line of code.",
    pills: [
      "Technology Consulting",
      "Product Discovery & Strategy",
      "MVP Architecture",
    ],
    href: "/services/it-consultancy",
    ctaLabel: "Explore Consultancy",
  },
  {
    id: "design",
    number: "02",
    title: "UI/UX & PRODUCT DESIGN",
    description:
      "Research-driven wireframes, ergonomic enterprise portals, and reusable Figma design systems engineered cleanly for production.",
    pills: [
      "UI/UX Strategy & Audits",
      "Enterprise Portal UX",
      "Design Systems",
    ],
    href: "/services/ui-ux-design",
    ctaLabel: "Explore UI/UX Design",
  },
  {
    id: "engineering",
    number: "03",
    title: "WEB & MOBILE ENGINEERING",
    description:
      "Scalable web applications, cross-platform mobile products, bespoke ERPs, and multi-tenant SaaS engineered for daily enterprise operations.",
    pills: [
      "Web Applications",
      "Mobile App Development",
      "Custom Software & ERP",
    ],
    href: "/services/web-development",
    ctaLabel: "Explore Engineering",
  },
  {
    id: "cloud",
    number: "04",
    title: "CLOUD & DEVOPS",
    description:
      "Multi-region AWS, Google Cloud, and Kubernetes infrastructure with zero-downtime CI/CD automation and continuous 24/7 telemetry.",
    pills: [
      "Cloud Architecture",
      "Kubernetes & Containers",
      "Zero-Downtime CI/CD",
    ],
    href: "/services/cloud-devops",
    ctaLabel: "Explore Cloud & DevOps",
  },
  {
    id: "ai",
    number: "05",
    title: "AI & EMERGING TECH",
    description:
      "Private domain RAG assistants, automated OCR document extraction, and sub-50ms computer vision integrated into live operations.",
    pills: [
      "Domain LLM & RAG",
      "OCR & Document Extraction",
      "Computer Vision",
    ],
    href: "/services/ai-solutions",
    ctaLabel: "Explore AI Solutions",
  },
];

const CURTAIN_REVEAL_IMAGE = "/images/about/integrity.jpg";
const AOS_EASE = [0.25, 0.46, 0.45, 0.94] as const;

export function ServicesEditorialDial({
  afterReveal,
}: {
  afterReveal?: React.ReactNode;
}) {
  const shouldReduceMotion = useReducedMotion();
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
      aria-label="Capabilities Overview"
      className="edial-outer"
    >
      <div className={`edial-track ${isDesktop ? "is-desktop" : ""}`}>
        {/* Sticky Full-Screen Image Layer (stays pinned behind last service exit & Industries) */}
        {isDesktop && !shouldReduceMotion && (
          <div className="edial-reveal-sticky" aria-hidden="true">
            <div className="edial-reveal-motion">
              <Image
                src={CURTAIN_REVEAL_IMAGE}
                alt=""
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
                  <span className="edial-v2-eyebrow">What we do</span>
                  <h2 className="edial-v2-heading">WHAT WE DO BEST</h2>
                  <p className="edial-v2-lead">
                    Five focused practice areas: technology strategy, product
                    design, full-stack engineering, cloud DevOps, and enterprise
                    AI. You get the right team for every stage of your digital
                    journey.
                  </p>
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
                    <div className="edial-v2-num" aria-hidden="true">
                      {service.number}
                    </div>

                    <div className="edial-v2-body">
                      <h3 className="edial-v2-title">{service.title}</h3>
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
