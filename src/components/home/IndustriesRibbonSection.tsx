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
      return <Home size={32} strokeWidth={1.75} />;
    case "truck":
      return <Truck size={32} strokeWidth={1.75} />;
    case "safety":
      return <ShieldAlert size={32} strokeWidth={1.75} />;
    case "health":
      return <Activity size={32} strokeWidth={1.85} />;
    case "fintech":
      return <Landmark size={32} strokeWidth={1.75} />;
    case "saas":
      return <Layers size={32} strokeWidth={1.75} />;
  }
}

const EASE = [0.22, 1, 0.36, 1] as const;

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

  const leftCol = [RIBBON_INDUSTRIES[0], RIBBON_INDUSTRIES[3]];
  const centerCol = [RIBBON_INDUSTRIES[1], RIBBON_INDUSTRIES[4]];
  const rightCol = [RIBBON_INDUSTRIES[2], RIBBON_INDUSTRIES[5]];

  const renderCard = (item: RibbonIndustryItem) => {
    const isHighlighted = hoveredId === item.id;
    return (
      <Link
        key={item.id}
        href="/industries"
        onMouseEnter={() => setHoveredId(item.id)}
        onMouseLeave={() => setHoveredId(null)}
        onFocus={() => setHoveredId(item.id)}
        onBlur={() => setHoveredId(null)}
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          padding: "clamp(1.65rem, 2.8vw, 2.25rem)",
          backgroundColor: isHighlighted ? "rgba(237, 25, 24, 0.9)" : "rgba(9, 16, 30, 0.42)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          border: isHighlighted
            ? "1px solid rgba(255, 255, 255, 0.28)"
            : "1px solid rgba(255, 255, 255, 0.16)",
          color: "#FFFFFF",
          borderTopLeftRadius: "24px",
          borderBottomLeftRadius: "24px",
          borderBottomRightRadius: "24px",
          borderTopRightRadius: isHighlighted ? "88px" : "24px",
          boxShadow: "0 18px 40px rgba(0, 0, 0, 0.28)",
          textDecoration: "none",
          transition:
            "background-color 0.32s cubic-bezier(0.22, 1, 0.36, 1), color 0.32s ease, border-radius 0.38s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.32s ease, transform 0.32s cubic-bezier(0.22, 1, 0.36, 1)",
          transform: isHighlighted ? "translateY(-4px)" : "translateY(0)",
        }}
      >
        <div
          aria-hidden="true"
          style={{
            marginBottom: "1.5rem",
            color: "#FFFFFF",
            transition: "color 0.32s ease",
          }}
        >
          {renderIndustryIcon(item.icon)}
        </div>

        <h3
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(1.15rem, 1.45vw, 1.35rem)",
            fontWeight: 700,
            lineHeight: 1.25,
            letterSpacing: "-0.015em",
            margin: "0 0 0.85rem",
            color: "#FFFFFF",
            transition: "color 0.32s ease",
          }}
        >
          {item.name}
        </h3>

        <p
          style={{
            fontSize: "0.94rem",
            lineHeight: 1.62,
            margin: 0,
            color: isHighlighted ? "rgba(255, 255, 255, 0.94)" : "rgba(255, 255, 255, 0.82)",
            transition: "color 0.32s ease",
          }}
        >
          {item.description}
        </p>
      </Link>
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
        {/* Centered Pill Badge + Headline */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -80px 0px" }}
          transition={{ duration: 0.75, ease: EASE }}
          style={{
            textAlign: "center",
            marginBottom: "clamp(2.5rem, 4.5vw, 3.75rem)",
          }}
        >
          <span
            style={{
              display: "inline-block",
              padding: "0.45rem 1.15rem",
              borderRadius: "9999px",
              backgroundColor: "rgba(255, 255, 255, 0.08)",
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
              border: "1px solid rgba(255, 255, 255, 0.22)",
              fontSize: "0.72rem",
              fontWeight: 600,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "rgba(255, 255, 255, 0.9)",
              marginBottom: "1.25rem",
            }}
          >
            Industries We Work With
          </span>

          <h2
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(1.85rem, 3.6vw, 2.85rem)",
              fontWeight: 700,
              lineHeight: 1.14,
              letterSpacing: "-0.025em",
              color: "#FFFFFF",
              textShadow: "0 2px 18px rgba(0, 0, 0, 0.55)",
              margin: 0,
            }}
          >
            One <span style={{ color: "#ED1918" }}>Technology Partner</span> for
            <br />
            Every <span style={{ color: "#ED1918" }}>Industry Need.</span>
          </h2>
        </motion.div>

        {/* 3-Column Parallax Masonry Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isDesktop ? "repeat(3, minmax(0, 1fr))" : "1fr",
            gap: "1.5rem",
            alignItems: "start",
            padding: "1rem 0",
          }}
        >
          {/* Left Column (Faster Upward Parallax) */}
          <motion.div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1.5rem",
              y: isDesktop && !shouldReduceMotion ? outerColumnY : 0,
              willChange: "transform",
            }}
          >
            {leftCol.map(renderCard)}
          </motion.div>

          {/* Center Column (Slower Parallax + Staggered Offset) */}
          <motion.div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1.5rem",
              marginTop: isDesktop ? "2.75rem" : 0,
              y: isDesktop && !shouldReduceMotion ? centerColumnY : 0,
              willChange: "transform",
            }}
          >
            {centerCol.map(renderCard)}
          </motion.div>

          {/* Right Column (Faster Upward Parallax) */}
          <motion.div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1.5rem",
              y: isDesktop && !shouldReduceMotion ? outerColumnY : 0,
              willChange: "transform",
            }}
          >
            {rightCol.map(renderCard)}
          </motion.div>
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
              e.currentTarget.style.backgroundColor = "#ED1918";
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
