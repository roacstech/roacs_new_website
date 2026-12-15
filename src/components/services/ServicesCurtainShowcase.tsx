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
    </>
  );
}
