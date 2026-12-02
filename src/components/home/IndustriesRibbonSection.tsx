"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Home,
  Truck,
  ShieldAlert,
  Activity,
  Landmark,
  Radio,
  Layers,
} from "lucide-react";

interface RibbonIndustryItem {
  id: string;
  number: number;
  name: string;
  description: string;
  variant: "navy" | "accent";
  icon: "home" | "truck" | "safety" | "health" | "fintech" | "media" | "saas";
}

const RIBBON_INDUSTRIES: RibbonIndustryItem[] = [
  {
    id: "smart-housing",
    number: 1,
    name: "Prefab & Smart Housing",
    description:
      "Architectural spec configurators and modular inquiry pipelines for modern construction leaders.",
    variant: "navy",
    icon: "home",
  },
  {
    id: "trade-logistics",
    number: 2,
    name: "Global Trade & Logistics",
    description:
      "Container shipment tracking, warehouse inventory indexing, and real-time supply chain visibility.",
    variant: "accent",
    icon: "truck",
  },
  {
    id: "industrial-safety",
    number: 3,
    name: "Industrial Safety & Ops",
    description:
      "Compliance dashboards, OSHA audit workflows, and preventative maintenance tracking portals.",
    variant: "navy",
    icon: "safety",
  },
  {
    id: "healthcare-wellness",
    number: 4,
    name: "Healthcare & Clinical Tech",
    description:
      "Secure patient portals, biomechanical posture analytics, and HIPAA-conscious clinical data flows.",
    variant: "accent",
    icon: "health",
  },
  {
    id: "fintech-enterprise",
    number: 5,
    name: "FinTech & Enterprise Finance",
    description:
      "High-integrity billing engines, automated reconciliation ledgers, and audit-ready financial tools.",
    variant: "navy",
    icon: "fintech",
  },
  {
    id: "media-streaming",
    number: 6,
    name: "Digital Media & Streaming",
    description:
      "Low-latency audio and video distribution pipelines with multi-channel audience engagement.",
    variant: "accent",
    icon: "media",
  },
  {
    id: "enterprise-saas",
    number: 7,
    name: "Enterprise SaaS & B2B",
    description:
      "Multi-tenant cloud platforms, role-governed admin consoles, and bespoke workflow automation.",
    variant: "navy",
    icon: "saas",
  },
];

function renderIndustryIcon(kind: RibbonIndustryItem["icon"]) {
  switch (kind) {
    case "home":
      return <Home size={26} strokeWidth={1.75} />;
    case "truck":
      return <Truck size={26} strokeWidth={1.75} />;
    case "safety":
      return <ShieldAlert size={26} strokeWidth={1.75} />;
    case "health":
      return <Activity size={27} strokeWidth={1.85} />;
    case "fintech":
      return <Landmark size={26} strokeWidth={1.75} />;
    case "media":
      return <Radio size={26} strokeWidth={1.75} />;
    case "saas":
      return <Layers size={26} strokeWidth={1.75} />;
  }
}

// Symmetric 3D concave fan geometry matching the 7-panel perspective ribbon
const PANEL_TILT_DEG = [22, 15, 8, 0, -8, -15, -22];
const PANEL_HEIGHT_PX = [438, 408, 382, 396, 382, 408, 438];

export function IndustriesRibbonSection() {
  const [activeIndex, setActiveIndex] = useState<number>(3);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="industries-ribbon"
      aria-label="Industries We Work With"
      className="ind-ribbon-section"
    >
      <div className="ind-ribbon-inner">
        {/* Centered Heading */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -120px 0px" }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="ind-ribbon-header"
        >
          <h2 className="ind-ribbon-title">
            <span style={{ color: "#0B1424" }}>INDUSTRIES </span>
            <span style={{ color: "#94A3B8" }}>WE WORK WITH</span>
          </h2>
        </motion.div>

        {/* Desktop 3D Perspective Ribbon Fan */}
        <div className="ind-ribbon-stage">
          {RIBBON_INDUSTRIES.map((item, idx) => {
            const isActive = idx === activeIndex;
            const tilt = PANEL_TILT_DEG[idx];
            const height = PANEL_HEIGHT_PX[idx];

            return (
              <motion.div
                key={item.id}
                initial={
                  shouldReduceMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 40 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -120px 0px" }}
                transition={{
                  duration: 0.9,
                  delay: idx * 0.06,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                className={`ind-ribbon-slot ${isActive ? "is-active" : ""}`}
                style={{
                  zIndex: isActive ? 12 : 7 - Math.abs(idx - 3),
                }}
              >
                <Link
                  href="/industries"
                  className={`ind-ribbon-panel is-${item.variant} ${isActive ? "is-active" : ""}`}
                  style={{
                    height: `${height}px`,
                    transform: isActive
                      ? "rotateY(0deg) scale(1.03)"
                      : `rotateY(${tilt}deg)`,
                  }}
                >
                  {/* Numbered Circular Top Badge */}
                  <span
                    className={`ind-ribbon-num-badge is-${item.variant}`}
                    aria-hidden="true"
                  >
                    {item.number}
                  </span>

                  {/* White Icon Circle */}
                  <span className="ind-ribbon-icon-circle" aria-hidden="true">
                    {renderIndustryIcon(item.icon)}
                  </span>

                  {/* Title & Description */}
                  <h3 className="ind-ribbon-card-title">{item.name}</h3>
                  <p className="ind-ribbon-card-desc">{item.description}</p>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile / Tablet Clean Grid Fallback */}
        <div className="ind-ribbon-mobile-grid">
          {RIBBON_INDUSTRIES.map((item) => (
            <Link
              key={item.id}
              href="/industries"
              className={`ind-ribbon-mobile-card is-${item.variant}`}
            >
              <span
                className={`ind-ribbon-num-badge is-${item.variant}`}
                aria-hidden="true"
              >
                {item.number}
              </span>
              <span className="ind-ribbon-icon-circle" aria-hidden="true">
                {renderIndustryIcon(item.icon)}
              </span>
              <h3 className="ind-ribbon-card-title">{item.name}</h3>
              <p className="ind-ribbon-card-desc">{item.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
