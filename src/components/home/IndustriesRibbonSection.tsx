"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { RotatingWords } from "./RotatingWords";

interface RibbonIndustryItem {
  id: string;
  number: number;
  name: string;
  description: string;
  icon: "ai" | "home" | "truck" | "safety" | "health" | "fintech" | "saas";
}

const RIBBON_INDUSTRIES: RibbonIndustryItem[] = [
  {
    id: "ai-systems",
    number: 1,
    name: "AI & Intelligent Systems",
    description:
      "Domain LLM copilots, RAG knowledge pipelines, and real-time computer vision automation.",
    icon: "ai",
  },
  {
    id: "smart-housing",
    number: 2,
    name: "Prefab & Smart Housing",
    description:
      "Architectural spec configurators and modular inquiry pipelines for modern construction leaders.",
    icon: "home",
  },
  {
    id: "trade-logistics",
    number: 3,
    name: "Global Trade & Logistics",
    description:
      "Container shipment tracking, warehouse inventory indexing, and real-time supply chain visibility.",
    icon: "truck",
  },
  {
    id: "industrial-safety",
    number: 4,
    name: "Industrial Safety & Ops",
    description:
      "Compliance dashboards, OSHA audit workflows, and preventative maintenance tracking portals.",
    icon: "safety",
  },
  {
    id: "healthcare-wellness",
    number: 5,
    name: "Healthcare & Clinical Tech",
    description:
      "Secure patient portals, biomechanical posture analytics, and HIPAA-conscious clinical data flows.",
    icon: "health",
  },
  {
    id: "fintech-enterprise",
    number: 6,
    name: "FinTech & Enterprise Finance",
    description:
      "High-integrity billing engines, automated reconciliation ledgers, and audit-ready financial tools.",
    icon: "fintech",
  },
  {
    id: "enterprise-saas",
    number: 7,
    name: "Enterprise SaaS & B2B",
    description:
      "Multi-tenant cloud platforms, role-governed admin consoles, and bespoke workflow automation.",
    icon: "saas",
  },
];

function renderIndustryIcon(kind: RibbonIndustryItem["icon"]) {
  const svgProps = {
    width: 44,
    height: 44,
    viewBox: "0 0 48 48",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": true as const,
  };

  switch (kind) {
    case "ai":
      return (
        <svg {...svgProps}>
          <rect
            x="14"
            y="14"
            width="20"
            height="20"
            rx="4"
            fill="currentColor"
            fillOpacity="0.14"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          <rect x="20" y="20" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M19 8V14M29 8V14M19 34V40M29 34V40M8 19H14M8 29H14M34 19H40M34 29H40"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "home":
      // Architectural Smart Housing: Modular house + smart signal + blueprint grid
      return (
        <svg {...svgProps}>
          <path
            d="M6 22L24 8L42 22"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11 19V39H37V19"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="19"
            y="27"
            width="10"
            height="12"
            rx="1"
            fill="currentColor"
            fillOpacity="0.14"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <rect
            x="15"
            y="19"
            width="6"
            height="5"
            rx="0.8"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <rect
            x="27"
            y="19"
            width="6"
            height="5"
            rx="0.8"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M34 10C36.5 10 38.5 12 38.5 14.5M34 6.5C38.5 6.5 42 10 42 14.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M7 42H41"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "truck":
      // Global Trade & Logistics: Freight truck + container + route globe arc
      return (
        <svg {...svgProps}>
          <rect
            x="5"
            y="16"
            width="23"
            height="17"
            rx="2"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="2.1"
          />
          <path
            d="M10 21H23M10 25H19"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M28 21H36.5L42 27V33H28V21Z"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            d="M32 24H37.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle
            cx="13.5"
            cy="35.5"
            r="3.5"
            fill="#09101E"
            stroke="currentColor"
            strokeWidth="2.1"
          />
          <circle
            cx="35.5"
            cy="35.5"
            r="3.5"
            fill="#09101E"
            stroke="currentColor"
            strokeWidth="2.1"
          />
          <path
            d="M12 12C17 7.5 27 7.5 33 12"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeDasharray="2.5 2.5"
          />
          <circle cx="34" cy="12" r="2" fill="currentColor" />
        </svg>
      );
    case "safety":
      // Industrial Safety & Ops: Shield + gear cog + inspection checkmark
      return (
        <svg {...svgProps}>
          <path
            d="M24 6L39 11.5V23.5C39 32.8 32.4 39.8 24 42.5C15.6 39.8 9 32.8 9 23.5V11.5L24 6Z"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <circle
            cx="24"
            cy="23"
            r="6.5"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M24 14V16.5M24 29.5V32M15 23H17.5M30.5 23H33M17.6 16.6L19.4 18.4M28.6 27.6L30.4 29.4M30.4 16.6L28.6 18.4M19.4 27.6L17.6 29.4"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M21.2 23.2L23.2 25.2L27 21"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "health":
      // Healthcare & Clinical Tech: Clinical monitor + ECG pulse + medical cross
      return (
        <svg {...svgProps}>
          <rect
            x="6"
            y="10"
            width="36"
            height="25"
            rx="3"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="2.1"
          />
          <path
            d="M11 24H16.5L19.5 16.5L23.5 30.5L26.5 21.5L29 24H37"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18 40H30M24 35V40"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M33 14.5H37M35 12.5V16.5"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );
    case "fintech":
      // FinTech & Enterprise Finance: Ledger pillars + upward growth chart
      return (
        <svg {...svgProps}>
          <path
            d="M7 16L24 7L41 16H7Z"
            fill="currentColor"
            fillOpacity="0.14"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            d="M12 20V33M18 20V33M30 20V33M36 20V33"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M22 30L25 27L28 29L33 23"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="6"
            y="36"
            width="36"
            height="4"
            rx="1.2"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="24" cy="12" r="1.6" fill="currentColor" />
        </svg>
      );
    case "saas":
      // Enterprise SaaS & B2B: Cloud platform + dashboard + connected network nodes
      return (
        <svg {...svgProps}>
          <rect
            x="10"
            y="8"
            width="28"
            height="19"
            rx="2.5"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="2.1"
          />
          <path
            d="M10 14H38"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <circle cx="14" cy="11" r="1" fill="currentColor" />
          <circle cx="17.5" cy="11" r="1" fill="currentColor" />
          <path
            d="M15 20H24M15 23.5H21M29 19V23.5M33 17.5V23.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M24 27V33M24 33L13 38M24 33L35 38"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="11" cy="39" r="3" stroke="currentColor" strokeWidth="1.9" />
          <circle cx="24" cy="39" r="3" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.9" />
          <circle cx="37" cy="39" r="3" stroke="currentColor" strokeWidth="1.9" />
        </svg>
      );
  }
}

const AOS_EASE = [0.25, 0.46, 0.45, 0.94] as const;
const TRANSFORM_WORDS = [
  "Transforms",
  "Grows",
  "Scales",
  "Empowers",
  "Accelerates",
];

export function IndustriesRibbonSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 900);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Extra-smooth damped spring so column parallax glides gently without jumping
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.5,
  });

  // Left & Right columns move slightly faster upward; Center column moves slower
  const outerColumnY = useTransform(smoothProgress, [0, 1], [36, -42]);
  const centerColumnY = useTransform(smoothProgress, [0, 1], [-16, 20]);

  const renderItem = (item: RibbonIndustryItem, idx: number) => {
    const isHighlighted = hoveredId === item.id;
    return (
      <motion.div
        key={item.id}
        initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 48 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -80px 0px" }}
        transition={{ duration: 1.25, delay: idx * 0.08, ease: AOS_EASE }}
        style={{ willChange: "transform, opacity", backfaceVisibility: "hidden" }}
      >
        <Link
          href="/industries"
          onMouseEnter={() => setHoveredId(item.id)}
          onMouseLeave={() => setHoveredId(null)}
          onFocus={() => setHoveredId(item.id)}
          onBlur={() => setHoveredId(null)}
          style={{
            position: "relative",
            display: "flex",
            alignItems: "stretch",
            gap: "1.65rem",
            padding: "0.75rem 0.5rem",
            textDecoration: "none",
            transform: isHighlighted ? "translateY(-2px)" : "translateY(0)",
            transition: "transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {/* Outlined Watermark Index Behind Item */}
          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              right: "0.25rem",
              bottom: "-0.55rem",
              fontFamily: "var(--font-heading), sans-serif",
              fontSize: "clamp(4.25rem, 6vw, 5.5rem)",
              fontWeight: 700,
              lineHeight: 0.82,
              letterSpacing: "-0.04em",
              color: "transparent",
              WebkitTextStroke: "1.25px rgba(255, 255, 255, 0.14)",
              pointerEvents: "none",
              userSelect: "none",
              zIndex: 0,
            }}
          >
            {String(item.number).padStart(2, "0")}
          </span>

          {/* Left Icon */}
          <div
            aria-hidden="true"
            style={{
              position: "relative",
              zIndex: 1,
              flexShrink: 0,
              display: "flex",
              alignItems: "flex-start",
              paddingTop: "0.15rem",
              color: isHighlighted ? "#FFFFFF" : "#EE1719",
              transition: "color 0.25s ease",
            }}
          >
            {renderIndustryIcon(item.icon)}
          </div>

          {/* Vertical Divider Line */}
          <div
            aria-hidden="true"
            style={{
              position: "relative",
              zIndex: 1,
              width: "1px",
              flexShrink: 0,
              backgroundColor: isHighlighted
                ? "rgba(238, 23, 25, 0.75)"
                : "rgba(255, 255, 255, 0.22)",
              transition: "background-color 0.25s ease",
            }}
          />

          {/* Right Title + Description */}
          <div style={{ position: "relative", zIndex: 1, flex: "1 1 auto", minWidth: 0 }}>
            <h3
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(1.08rem, 1.3vw, 1.24rem)",
                fontWeight: 600,
                lineHeight: 1.38,
                letterSpacing: "0.015em",
                margin: "0 0 0.75rem",
                color: isHighlighted ? "#EE1719" : "#FFFFFF",
                textShadow: "0 1px 10px rgba(0, 0, 0, 0.45)",
                transition: "color 0.25s ease",
              }}
            >
              {item.name}
            </h3>

            <p
              style={{
                fontSize: "0.94rem",
                lineHeight: 1.75,
                letterSpacing: "0.012em",
                margin: 0,
                color: "rgba(255, 255, 255, 0.8)",
                textShadow: "0 1px 8px rgba(0, 0, 0, 0.45)",
              }}
            >
              {item.description}
            </p>
          </div>
        </Link>
      </motion.div>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="industries-ribbon"
      aria-label="Industries We Work With"
      style={{
        position: "relative",
        backgroundColor: isDesktop ? "transparent" : "#09101E",
        color: "#FFFFFF",
        padding: "clamp(4rem, 7vw, 6.25rem) clamp(1.25rem, 3.5vw, 3rem) clamp(2rem, 3.5vw, 3rem)",
        overflowX: "clip",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "1240px",
          margin: "0 auto",
        }}
      >
        {/* Centered Eyebrow + Headline */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -80px 0px" }}
          transition={{ duration: 1.25, ease: AOS_EASE }}
          style={{
            textAlign: "center",
            marginBottom: "clamp(3.25rem, 5.5vw, 4.75rem)",
            willChange: "transform, opacity",
            backfaceVisibility: "hidden",
          }}
        >
          <span
            style={{
              display: "block",
              fontFamily: '"Playfair Display", Georgia, serif',
              fontStyle: "italic",
              fontWeight: 400,
              fontSize: "1.15rem",
              color: "rgba(255, 255, 255, 0.78)",
              marginBottom: "0.9rem",
            }}
          >
            Industries We Work With
          </span>

          <h2
            style={{
              fontFamily: '"Bebas Neue", var(--font-heading), sans-serif',
              fontSize: "clamp(1.45rem, 2.7vw, 2.55rem)",
              fontWeight: 400,
              lineHeight: 1.08,
              letterSpacing: "0.025em",
              textTransform: "uppercase",
              whiteSpace: isDesktop ? "nowrap" : "normal",
              color: "#FFFFFF",
              textShadow: "0 2px 18px rgba(0, 0, 0, 0.55)",
              margin: "0 0 1.45rem",
            }}
          >
            Technology That{" "}
            <RotatingWords
              words={TRANSFORM_WORDS}
              variant="text-loop"
              color="#EE1719"
            />{" "}
            Businesses
          </h2>

          <p
            style={{
              fontSize: isDesktop ? "clamp(0.88rem, 1.05vw, 1rem)" : "0.95rem",
              lineHeight: 1.65,
              color: "rgba(255, 255, 255, 0.86)",
              maxWidth: isDesktop ? "none" : "700px",
              whiteSpace: isDesktop ? "nowrap" : "normal",
              margin: "0 auto",
              textShadow: "0 1px 12px rgba(0, 0, 0, 0.5)",
            }}
          >
            We deliver scalable, AI-powered digital solutions that streamline
            operations and accelerate growth across diverse industries.
          </p>
        </motion.div>

        {/* 3-Column Icon + Vertical Divider Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isDesktop ? "repeat(3, minmax(0, 1fr))" : "1fr",
            columnGap: "clamp(2.75rem, 5vw, 4.75rem)",
            rowGap: "clamp(3.25rem, 5.5vw, 4.75rem)",
            alignItems: "start",
            padding: "1rem 0",
          }}
        >
          {RIBBON_INDUSTRIES.map((item, idx) => renderItem(item, idx))}
        </div>
      </div>
    </section>
  );
}
