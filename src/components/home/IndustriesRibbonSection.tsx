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
import {
  Home,
  Truck,
  ShieldAlert,
  Activity,
  Landmark,
  Layers,
  ArrowRight,
} from "lucide-react";

interface RibbonIndustryItem {
  id: string;
  number: number;
  name: string;
  description: string;
  icon: "home" | "truck" | "safety" | "health" | "fintech" | "saas";
}

const RIBBON_INDUSTRIES: RibbonIndustryItem[] = [
  {
    id: "smart-housing",
    number: 1,
    name: "Prefab & Smart Housing",
    description:
      "Architectural spec configurators and modular inquiry pipelines for modern construction leaders.",
    icon: "home",
  },
  {
    id: "trade-logistics",
    number: 2,
    name: "Global Trade & Logistics",
    description:
      "Container shipment tracking, warehouse inventory indexing, and real-time supply chain visibility.",
    icon: "truck",
  },
  {
    id: "industrial-safety",
    number: 3,
    name: "Industrial Safety & Ops",
    description:
      "Compliance dashboards, OSHA audit workflows, and preventative maintenance tracking portals.",
    icon: "safety",
  },
  {
    id: "healthcare-wellness",
    number: 4,
    name: "Healthcare & Clinical Tech",
    description:
      "Secure patient portals, biomechanical posture analytics, and HIPAA-conscious clinical data flows.",
    icon: "health",
  },
  {
    id: "fintech-enterprise",
    number: 5,
    name: "FinTech & Enterprise Finance",
    description:
      "High-integrity billing engines, automated reconciliation ledgers, and audit-ready financial tools.",
    icon: "fintech",
  },
  {
    id: "enterprise-saas",
    number: 6,
    name: "Enterprise SaaS & B2B",
    description:
      "Multi-tenant cloud platforms, role-governed admin consoles, and bespoke workflow automation.",
    icon: "saas",
  },
];

function renderIndustryIcon(kind: RibbonIndustryItem["icon"]) {
  switch (kind) {
    case "home":
      return <Home size={36} strokeWidth={1.6} />;
    case "truck":
      return <Truck size={36} strokeWidth={1.6} />;
    case "safety":
      return <ShieldAlert size={36} strokeWidth={1.6} />;
    case "health":
      return <Activity size={36} strokeWidth={1.7} />;
    case "fintech":
      return <Landmark size={36} strokeWidth={1.6} />;
    case "saas":
      return <Layers size={36} strokeWidth={1.6} />;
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
        padding: "clamp(4rem, 7vw, 6.25rem) clamp(1.25rem, 3.5vw, 3rem)",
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

        {/* Bottom Centered Dark Pill CTA */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: "clamp(2.5rem, 4.5vw, 3.5rem)",
          }}
        >
          <Link
            href="/industries"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.9rem",
              backgroundColor: "rgba(255, 255, 255, 0.12)",
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
              border: "1px solid rgba(255, 255, 255, 0.25)",
              color: "#FFFFFF",
              padding: "0.45rem 0.45rem 0.45rem 1.45rem",
              borderRadius: "9999px",
              fontSize: "0.925rem",
              fontWeight: 600,
              textDecoration: "none",
              transition: "transform 0.25s ease, background-color 0.25s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.backgroundColor = "#EE1719";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.12)";
            }}
          >
            <span>Explore Industries</span>
            <span
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                backgroundColor: "#FFFFFF",
                color: "#111827",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ArrowRight size={16} strokeWidth={2.2} />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
