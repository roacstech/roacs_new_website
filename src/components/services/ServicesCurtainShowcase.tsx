"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Globe,
  Smartphone,
  BrainCircuit,
  Cloud,
  Palette,
  Compass,
  Boxes,
} from "lucide-react";

const SERVICE_CARDS = [
  {
    title: "Custom Software Development",
    description:
      "Tailored enterprise platforms, ERP integrations, and scalable backend architectures engineered for long-term reliability.",
    href: "/services/custom-software-development",
    icon: Code2,
  },
  {
    title: "Web Application Development",
    description:
      "High-performance SaaS portals, Next.js web apps, and responsive customer-facing platforms built for speed and conversion.",
    href: "/services/web-development",
    icon: Globe,
  },
  {
    title: "Mobile App Development",
    description:
      "Native and cross-platform iOS & Android applications with seamless offline sync, biometric security, and fluid UX.",
    href: "/services/mobile-development",
    icon: Smartphone,
  },
  {
    title: "AI & Intelligent Automation",
    description:
      "Domain-specific LLM & RAG systems, computer vision, and automated workflows that turn operational data into action.",
    href: "/services/ai-solutions",
    icon: BrainCircuit,
  },
  {
    title: "Cloud & DevOps Engineering",
    description:
      "Zero-downtime CI/CD pipelines, Kubernetes orchestration, and multi-cloud infrastructure hardened for enterprise scale.",
    href: "/services/cloud-devops",
    icon: Cloud,
  },
  {
    title: "UI/UX & Product Design",
    description:
      "Research-driven product strategy, interactive prototypes, and unified design systems that elevate user engagement.",
    href: "/services/ui-ux-design",
    icon: Palette,
  },
  {
    title: "Strategic IT Consultancy",
    description:
      "Architecture audits, digital transformation roadmaps, and fractional CTO guidance aligned with your business goals.",
    href: "/services/it-consultancy",
    icon: Compass,
  },
  {
    title: "Material Management ERP",
    description:
      "End-to-end industrial inventory, procurement, and warehouse tracking built for manufacturing and supply chain teams.",
    href: "/material-management",
    icon: Boxes,
  },
];

const AOS_EASE = [0.25, 0.46, 0.45, 0.94] as const;

export function ServicesCurtainShowcase() {
  const shouldReduceMotion = useReducedMotion();
  return (
    <>
      {/* 1. Dark Navy Hero with Fixed Background Image (Curtain Reveal on Scroll) */}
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
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            alignItems: "center",
            gap: "clamp(2.5rem, 5vw, 4.5rem)",
          }}
        >
          {/* Left Copy Column */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -360 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: AOS_EASE }}
          >
            <h1
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(2.75rem, 5vw, 4.25rem)",
                fontWeight: 700,
                lineHeight: 1.05,
                letterSpacing: "-0.025em",
                margin: "0 0 1.25rem",
                color: "#FFFFFF",
              }}
            >
              Our Services<span style={{ color: "#ED1918" }}>.</span>
            </h1>

            <div
              style={{
                fontSize: "0.85rem",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#ED1918",
                marginBottom: "1.25rem",
              }}
            >
              WHAT WE OFFER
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
              Roacs Corporation is a global digital engineering partner specializing in
              scalable SaaS platforms, intelligent automation, and enterprise cloud
              architectures. Our engineering teams work alongside yours to turn complex
              operational challenges into reliable software.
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
              From initial product strategy and UI/UX design to full-stack development,
              AI integration, and 24/7 DevOps support, we deliver measurable outcomes
              across industries worldwide.
            </p>

            <Link
              href="/contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "1rem",
                textDecoration: "none",
                color: "#FFFFFF",
                fontSize: "0.875rem",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              <span>CONTACT US TODAY</span>
              <span
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "9999px",
                  backgroundColor: "#ED1918",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#FFFFFF",
                }}
              >
                <ArrowRight size={18} />
              </span>
            </Link>
          </motion.div>

          {/* Right Offset Image Card */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 360 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: AOS_EASE }}
            style={{ position: "relative", padding: "1.5rem 0 0 1.5rem" }}
          >
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                width: "88%",
                height: "88%",
                backgroundColor: "rgba(255, 255, 255, 0.08)",
                borderRadius: "2px",
              }}
            />
            <div
              style={{
                position: "relative",
                width: "100%",
                aspectRatio: "16 / 10",
                borderRadius: "2px",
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

      {/* 2. White Curtain Section: Alternating Editorial + Elevated Service Cards */}
      <section
        style={{
          position: "relative",
          backgroundColor: "#FFFFFF",
          color: "#18181B",
          padding: "clamp(4.5rem, 8vw, 7rem) clamp(1.5rem, 5vw, 4.5rem)",
          overflowX: "clip",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: "clamp(2rem, 4vw, 3.5rem)",
          }}
        >
          {/* Row 1: Left Copy + Photo | Right 4 Cards on Slate Backing */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              alignItems: "start",
              gap: "clamp(2.5rem, 5vw, 4.5rem)",
            }}
          >
            {/* Left Column: Heading, Copy, CTA + Photo (sticky to eliminate empty space) */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -360 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -120px 0px" }}
              transition={{ duration: 0.9, ease: AOS_EASE }}
              style={{ position: "sticky", top: "100px", display: "flex", flexDirection: "column", gap: "2rem" }}
            >
              <div>
                <h2
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "clamp(2.25rem, 4vw, 3.35rem)",
                    fontWeight: 700,
                    lineHeight: 1.1,
                    letterSpacing: "-0.025em",
                    color: "#162231",
                    margin: "0 0 1.25rem",
                  }}
                >
                  Engineering built for enterprise scale<span style={{ color: "#ED1918" }}>.</span>
                </h2>
                <p
                  style={{
                    fontSize: "1.02rem",
                    lineHeight: 1.72,
                    color: "#52525B",
                    margin: "0 0 2rem",
                    maxWidth: "460px",
                  }}
                >
                  From resilient SaaS platforms to AI-powered automation, we partner with
                  ambitious organizations to modernize legacy systems and ship high-impact
                  digital products.
                </p>
                <Link
                  href="/contact"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "1rem",
                    textDecoration: "none",
                    color: "#162231",
                    fontSize: "0.85rem",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                  }}
                >
                  <span>START A CONVERSATION</span>
                  <span
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "9999px",
                      backgroundColor: "#ED1918",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#FFFFFF",
                    }}
                  >
                    <ArrowRight size={18} />
                  </span>
                </Link>
              </div>

              <div
                style={{
                  position: "relative",
                  marginLeft: "calc(-1 * clamp(1.5rem, 5vw, 4.5rem))",
                  width: "calc(100% + clamp(1.5rem, 5vw, 4.5rem))",
                  aspectRatio: "4 / 3",
                  borderRadius: "0px",
                  overflow: "hidden",
                  boxShadow: "0 16px 40px rgba(15, 23, 42, 0.1)",
                }}
              >
                <Image
                  src="/images/services/custom-software.avif"
                  alt="Roacs engineering team collaborating"
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
            </motion.div>

            {/* Right Column: 4 Elevated Cards with Slate Backing */}
            <div style={{ position: "relative", padding: "2rem 1.25rem 2rem 0" }}>
              <motion.div
                aria-hidden="true"
                initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 360 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "0px 0px -120px 0px" }}
                transition={{ duration: 0.9, delay: 0.25, ease: AOS_EASE }}
                style={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  bottom: 0,
                  left: "6rem",
                  backgroundColor: "#EEF1F6",
                  borderRadius: "2px",
                }}
              />
              <div
                style={{
                  position: "relative",
                  zIndex: 1,
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.5rem",
                }}
              >
                {SERVICE_CARDS.slice(0, 4).map((card, idx) => {
                  const Icon = card.icon;
                  const iconBg = ["#DCE7F7", "#EEF4D4", "#F7E2F4", "#FBF0C9"][idx % 4];
                  return (
                    <motion.div
                      key={card.title}
                      initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 360 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "0px 0px -120px 0px" }}
                      transition={{ duration: 0.9, delay: idx * 0.12, ease: AOS_EASE }}
                      style={{
                        padding: "2rem",
                        backgroundColor: "#FFFFFF",
                        borderRadius: "2px",
                        boxShadow: "0 14px 36px rgba(15, 23, 42, 0.08)",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
                        <div
                          style={{
                            width: "52px",
                            height: "52px",
                            borderRadius: "9999px",
                            backgroundColor: iconBg,
                            color: "#162231",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                          }}
                        >
                          <Icon size={24} />
                        </div>
                        <h3
                          style={{
                            margin: 0,
                            fontSize: "1.2rem",
                            fontWeight: 700,
                            color: "#162231",
                          }}
                        >
                          {card.title}
                        </h3>
                      </div>
                      <p
                        style={{
                          margin: "0 0 1.15rem",
                          fontSize: "0.95rem",
                          lineHeight: 1.65,
                          color: "#52525B",
                        }}
                      >
                        {card.description}
                      </p>
                      <Link
                        href={card.href}
                        style={{
                          display: "inline-block",
                          fontSize: "0.9rem",
                          fontWeight: 600,
                          color: "#162231",
                          textDecoration: "underline",
                          textDecorationColor: "#ED1918",
                          textDecorationThickness: "2px",
                          textUnderlineOffset: "4px",
                        }}
                      >
                        Learn More
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Row 2: Flipped — Left 4 Cards on Slate Backing | Right Photo */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              alignItems: "start",
              gap: "clamp(2.5rem, 5vw, 4.5rem)",
            }}
          >
            {/* Left Column: 4 Elevated Cards with Slate Backing */}
            <div style={{ position: "relative", padding: "2rem 0 2rem 1.25rem" }}>
              <motion.div
                aria-hidden="true"
                initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -360 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "0px 0px -120px 0px" }}
                transition={{ duration: 0.9, delay: 0.25, ease: AOS_EASE }}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  bottom: 0,
                  right: "6rem",
                  backgroundColor: "#EEF1F6",
                  borderRadius: "2px",
                }}
              />
              <div
                style={{
                  position: "relative",
                  zIndex: 1,
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.5rem",
                }}
              >
                {SERVICE_CARDS.slice(4, 8).map((card, idx) => {
                  const Icon = card.icon;
                  const iconBg = ["#D8EFF7", "#DCE7F7", "#EEF4D4", "#F7E2F4"][idx % 4];
                  return (
                    <motion.div
                      key={card.title}
                      initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -360 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "0px 0px -120px 0px" }}
                      transition={{ duration: 0.9, delay: idx * 0.12, ease: AOS_EASE }}
                      style={{
                        padding: "2rem",
                        backgroundColor: "#FFFFFF",
                        borderRadius: "2px",
                        boxShadow: "0 14px 36px rgba(15, 23, 42, 0.08)",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
                        <div
                          style={{
                            width: "52px",
                            height: "52px",
                            borderRadius: "9999px",
                            backgroundColor: iconBg,
                            color: "#162231",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                          }}
                        >
                          <Icon size={24} />
                        </div>
                        <h3
                          style={{
                            margin: 0,
                            fontSize: "1.2rem",
                            fontWeight: 700,
                            color: "#162231",
                          }}
                        >
                          {card.title}
                        </h3>
                      </div>
                      <p
                        style={{
                          margin: "0 0 1.15rem",
                          fontSize: "0.95rem",
                          lineHeight: 1.65,
                          color: "#52525B",
                        }}
                      >
                        {card.description}
                      </p>
                      <Link
                        href={card.href}
                        style={{
                          display: "inline-block",
                          fontSize: "0.9rem",
                          fontWeight: 600,
                          color: "#162231",
                          textDecoration: "underline",
                          textDecorationColor: "#ED1918",
                          textDecorationThickness: "2px",
                          textUnderlineOffset: "4px",
                        }}
                      >
                        Learn More
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Editorial Photo (sticky at top) */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 360 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -120px 0px" }}
              transition={{ duration: 0.9, ease: AOS_EASE }}
              style={{
                position: "sticky",
                top: "100px",
                width: "100%",
                aspectRatio: "4 / 3",
                borderRadius: "2px",
                overflow: "hidden",
                boxShadow: "0 16px 40px rgba(15, 23, 42, 0.1)",
              }}
            >
              <Image
                src="/images/services/it-strategy-consultancy.jpg"
                alt="Roacs strategy and engineering consultation"
                fill
                sizes="(max-width: 768px) 100vw, 45vw"
                style={{ objectFit: "cover" }}
              />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
