"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, MoreHorizontal } from "lucide-react";

interface ModuleSpec {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  hudTitle: string;
  primaryGauge: { label: string; value: number; color: string };
  miniGauges: { value: number; color: string }[];
  barHeightsA: number[];
  barHeightsB: number[];
  legend: { label: string; sub: string; color: string }[];
}

const ENTERPRISE_MODULES: ModuleSpec[] = [
  {
    id: "multi-warehouse-stock",
    title: "Real-Time Multi-Warehouse Stock",
    description:
      "Unified visibility across regional distribution centers, production floors, and staging hubs with bin-level precision.",
    image: "/images/material/module-1.jpg",
    imageAlt: "High-bay warehouse aisle with electric forklifts and pallet racks",
    hudTitle: "Bin-Level Inventory Metrics",
    primaryGauge: { label: "Fill Rate", value: 92, color: "#9E1232" },
    miniGauges: [
      { value: 86, color: "#7C3AED" },
      { value: 79, color: "#F59E0B" },
      { value: 96, color: "#10B981" },
    ],
    barHeightsA: [42, 68, 54, 82, 61, 90, 72],
    barHeightsB: [58, 46, 74, 62, 86, 68, 92],
    legend: [
      { label: "Aisle 4B · 92%", sub: "Staging Active", color: "#7C3AED" },
      { label: "Occupancy", sub: "Bay 08 Ready", color: "#10B981" },
      { label: "Transit Stock", sub: "14 Inbound", color: "#F59E0B" },
    ],
  },
  {
    id: "approval-hierarchies",
    title: "Automated Approval Hierarchies",
    description:
      "Dynamic rule-based purchase order routing with multi-tiered authority approvals and instant digital sign-offs.",
    image: "/images/material/module-2.jpg",
    imageAlt: "Enterprise procurement operations center overlooking staging floor",
    hudTitle: "PO Approval Routing Queue",
    primaryGauge: { label: "SLA Compliance", value: 98, color: "#9E1232" },
    miniGauges: [
      { value: 94, color: "#0284C7" },
      { value: 88, color: "#10B981" },
      { value: 91, color: "#7C3AED" },
    ],
    barHeightsA: [62, 74, 88, 70, 92, 84, 95],
    barHeightsB: [48, 65, 58, 80, 74, 88, 90],
    legend: [
      { label: "Tier-1 Auto · 94%", sub: "Under $15k", color: "#10B981" },
      { label: "Director Queue", sub: "3 Pending", color: "#0284C7" },
      { label: "Avg Sign-Off", sub: "14 mins", color: "#7C3AED" },
    ],
  },
  {
    id: "vendor-scorecards",
    title: "Vendor Lead-Time & Scorecards",
    description:
      "Automated tracking of supplier delivery fulfillment, pricing volatility, quality rejection rates, and compliance.",
    image: "/images/material/module-3.jpg",
    imageAlt: "Modern industrial receiving and supplier freight loading dock",
    hudTitle: "Supplier SLA Scorecards",
    primaryGauge: { label: "On-Time", value: 95, color: "#9E1232" },
    miniGauges: [
      { value: 97, color: "#10B981" },
      { value: 84, color: "#0284C7" },
      { value: 91, color: "#F59E0B" },
    ],
    barHeightsA: [78, 84, 72, 90, 86, 94, 88],
    barHeightsB: [65, 78, 82, 74, 90, 84, 96],
    legend: [
      { label: "Tier-1 Vendors", sub: "97.4% OTIF", color: "#10B981" },
      { label: "QC Pass Rate", sub: "99.2% Clean", color: "#0284C7" },
      { label: "Lead Variance", sub: "-1.2 days", color: "#F59E0B" },
    ],
  },
  {
    id: "barcode-rfid-logistics",
    title: "Barcode & RFID Gate Logistics",
    description:
      "Rapid goods receipt and dispatch verification through mobile handheld scanners, reducing intake errors by 98%.",
    image: "/images/material/module-4.jpg",
    imageAlt: "Automated warehouse RFID portal arch and conveyor rollers",
    hudTitle: "Gate RFID & Scan Throughput",
    primaryGauge: { label: "Accuracy", value: 99, color: "#9E1232" },
    miniGauges: [
      { value: 98, color: "#0284C7" },
      { value: 93, color: "#10B981" },
      { value: 89, color: "#7C3AED" },
    ],
    barHeightsA: [55, 78, 90, 82, 95, 88, 96],
    barHeightsB: [60, 72, 85, 79, 91, 86, 94],
    legend: [
      { label: "Portal A · Live", sub: "1,420 scans/hr", color: "#0284C7" },
      { label: "Intake Match", sub: "99.8% Verified", color: "#10B981" },
      { label: "Dispatch Dock", sub: "Zero Backlog", color: "#7C3AED" },
    ],
  },
  {
    id: "audit-compliance",
    title: "Audit & Compliance Readiness",
    description:
      "Immutable transactional event logs, lot traceability, and automated discrepancy reporting for financial auditing.",
    image: "/images/material/module-5.jpg",
    imageAlt: "Clean enterprise material traceability and quality vault",
    hudTitle: "Immutable Audit & Lot Ledger",
    primaryGauge: { label: "Verified", value: 100, color: "#9E1232" },
    miniGauges: [
      { value: 99, color: "#10B981" },
      { value: 95, color: "#7C3AED" },
      { value: 97, color: "#0284C7" },
    ],
    barHeightsA: [84, 88, 92, 90, 96, 94, 98],
    barHeightsB: [80, 85, 88, 92, 91, 95, 97],
    legend: [
      { label: "Lot Traceability", sub: "100% Indexed", color: "#10B981" },
      { label: "Ledger Integrity", sub: "SHA-Verified", color: "#7C3AED" },
      { label: "Discrepancies", sub: "0 Open Flags", color: "#0284C7" },
    ],
  },
  {
    id: "smart-reorder",
    title: "Smart Reorder Thresholds",
    description:
      "Predictive minimum stock calculations that trigger automated purchase requisitions before stock-outs occur.",
    image: "/images/material/module-6.jpg",
    imageAlt: "Automated AS/RS high-density storage warehouse corridor",
    hudTitle: "Predictive Reorder Engine",
    primaryGauge: { label: "Stock Health", value: 94, color: "#9E1232" },
    miniGauges: [
      { value: 92, color: "#10B981" },
      { value: 85, color: "#F59E0B" },
      { value: 96, color: "#0284C7" },
    ],
    barHeightsA: [48, 62, 75, 84, 79, 91, 88],
    barHeightsB: [52, 68, 71, 86, 82, 89, 95],
    legend: [
      { label: "Auto-PR Rules", sub: "28 Active Triggers", color: "#10B981" },
      { label: "Safety Buffer", sub: "14-Day Horizon", color: "#0284C7" },
      { label: "Stock-Out Risk", sub: "< 0.3% Low", color: "#F59E0B" },
    ],
  },
];

function RingGauge({ value, color, size = 34 }: { value: number; color: string; size?: number }) {
  const r = (size - 6) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (value / 100) * circ;

  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="rgba(15, 23, 42, 0.08)"
          strokeWidth={3.5}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={3.5}
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <span
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: size > 36 ? "0.62rem" : "0.52rem",
          fontWeight: 700,
          color: "#1E242E",
        }}
      >
        {value}%
      </span>
    </div>
  );
}

export function EnterpriseModulesShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = ENTERPRISE_MODULES[activeIndex];

  return (
    <div className="material-modules-wrapper">
      {/* Centered Section Header */}
      <div className="material-modules-header">
        <h2 className="material-modules-title">Enterprise Modules</h2>
        <p className="material-modules-subtitle">
          Engineered to solve the most demanding supply chain bottlenecks.
        </p>
      </div>

      {/* 2-Column Accordion + Visual Showcase */}
      <div className="material-modules-layout">
        {/* Left Interactive Accordion */}
        <div className="material-accordion-list" role="tablist" aria-label="Enterprise Modules">
          {ENTERPRISE_MODULES.map((mod, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={mod.id}
                className={`material-accordion-item ${isActive ? "is-active" : ""}`}
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className="material-accordion-trigger"
                >
                  <span className="material-accordion-title">{mod.title}</span>
                  {isActive ? (
                    <ChevronUp size={18} strokeWidth={2.2} className="material-accordion-chevron" />
                  ) : (
                    <ChevronDown size={18} strokeWidth={2} className="material-accordion-chevron" />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      style={{ overflow: "hidden" }}
                    >
                      <p className="material-accordion-body">{mod.description}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Right Showcase Visual with Frosted-Glass Live HUD Card */}
        <div className="material-showcase-frame">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              style={{ position: "absolute", inset: 0 }}
            >
              <Image
                src={active.image}
                alt={active.imageAlt}
                fill
                quality={100}
                sizes="(max-width: 1024px) 100vw, 640px"
                style={{ objectFit: "cover", objectPosition: "center center" }}
              />
              {/* Gentle ambient shadow behind the floating glass HUD */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "radial-gradient(circle at center, rgba(15, 23, 42, 0.16) 0%, rgba(15, 23, 42, 0.04) 70%)",
                }}
              />
            </motion.div>
          </AnimatePresence>

          {/* Crisp Frosted-Glass Overlay Card matching reference */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`hud-${active.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="material-glass-hud"
            >
              <div className="material-glass-hud-header">
                <span className="material-glass-hud-title">{active.hudTitle}</span>
                <MoreHorizontal size={15} color="#64748B" />
              </div>

              <div className="material-glass-hud-grid">
                {/* Left 2x2 Mini Chart Cards */}
                <div className="material-glass-hud-charts">
                  {/* Chart 1: Vertical Bars */}
                  <div className="material-hud-mini-card">
                    <div className="material-hud-mini-label">Hub Volume</div>
                    <div className="material-hud-bars">
                      {active.barHeightsA.map((h, i) => (
                        <span
                          key={i}
                          style={{
                            height: `${h}%`,
                            backgroundColor: i % 2 === 0 ? "#8B5CF6" : "#9E1232",
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Chart 2: Area Trend + Primary Donut */}
                  <div className="material-hud-mini-card">
                    <div className="material-hud-mini-label">{active.primaryGauge.label}</div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.4rem", marginTop: "0.2rem" }}>
                      <svg width="62" height="30" viewBox="0 0 62 30" fill="none">
                        <path
                          d="M2 24 C12 20, 18 12, 28 15 C38 18, 46 6, 60 4 L60 28 L2 28 Z"
                          fill="rgba(14, 165, 233, 0.16)"
                        />
                        <path
                          d="M2 24 C12 20, 18 12, 28 15 C38 18, 46 6, 60 4"
                          stroke="#0284C7"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                        />
                      </svg>
                      <RingGauge value={active.primaryGauge.value} color={active.primaryGauge.color} size={38} />
                    </div>
                  </div>

                  {/* Chart 3: Multi-Bar */}
                  <div className="material-hud-mini-card">
                    <div className="material-hud-mini-label">Dispatch Flow</div>
                    <div className="material-hud-bars">
                      {active.barHeightsB.map((h, i) => (
                        <span
                          key={i}
                          style={{
                            height: `${h}%`,
                            backgroundColor: i % 3 === 0 ? "#F59E0B" : "#0284C7",
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Chart 4: Three Mini Radial Gauges */}
                  <div className="material-hud-mini-card">
                    <div className="material-hud-mini-label">Facility Status</div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.25rem", marginTop: "0.25rem" }}>
                      {active.miniGauges.map((g, i) => (
                        <RingGauge key={i} value={g.value} color={g.color} size={30} />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Compact Status Legend */}
                <div className="material-glass-hud-legend">
                  {active.legend.map((item, i) => (
                    <div key={i} className="material-hud-legend-row">
                      <span
                        className="material-hud-legend-dot"
                        style={{ backgroundColor: item.color }}
                      />
                      <div>
                        <div className="material-hud-legend-title">{item.label}</div>
                        <div className="material-hud-legend-sub">{item.sub}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
