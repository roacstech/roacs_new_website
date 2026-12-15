"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import * as THREE from "three";
import gsap from "gsap";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Boxes,
  CheckCircle2,
  Clock,
  Cpu,
  Database,
  Globe,
  Layers,
  Lock,
  Server,
  ShieldCheck,
  Truck,
  Workflow,
  Zap,
} from "lucide-react";
import { ProductsCtaThree } from "@/components/products/ProductsCtaThree";
import { Button } from "@/components/common/Button";
import "@/app/products/[slug]/product-detail.css";

const MODULES = [
  {
    id: "multi-warehouse",
    title: "Real-Time Multi-Warehouse Stock",
    icon: Boxes,
    description:
      "Unified visibility across regional distribution centers, production floors, and staging hubs with bin-level precision.",
    highlights: [
      "Live bin, aisle, and pallet-level stock ledger",
      "Cross-facility transfer orders & reservations",
      "Real-time low-stock & expiry alerts",
    ],
  },
  {
    id: "approval-hierarchies",
    title: "Automated Approval Hierarchies",
    icon: Workflow,
    description:
      "Dynamic rule-based purchase order routing with multi-tiered authority approvals and digital sign-offs.",
    highlights: [
      "Configurable spend-threshold escalation rules",
      "Mobile & email one-click executive sign-off",
      "Full PO-to-GRN three-way matching",
    ],
  },
  {
    id: "vendor-scorecards",
    title: "Vendor Lead-Time & Scorecards",
    icon: BarChart3,
    description:
      "Automated tracking of supplier delivery fulfillment, pricing volatility, quality rejection rates, and compliance.",
    highlights: [
      "Automated OTIF (On-Time In-Full) scoring",
      "Historical unit-price variance analytics",
      "Supplier SLA & compliance document vault",
    ],
  },
  {
    id: "rfid-gate",
    title: "Barcode & RFID Gate Logistics",
    icon: Truck,
    description:
      "Rapid goods receipt and dispatch verification through mobile handheld scanners, reducing intake errors by 98%.",
    highlights: [
      "Zebra & Honeywell handheld scanner ready",
      "Automated dock-door RFID portal triggers",
      "Instant discrepancy photo & exception logs",
    ],
  },
  {
    id: "audit-compliance",
    title: "Audit & Compliance Readiness",
    icon: ShieldCheck,
    description:
      "Immutable transactional event logs, lot traceability, and automated discrepancy reporting for financial auditing.",
    highlights: [
      "End-to-end batch & serial lot genealogy",
      "Tamper-evident user action audit trail",
      "Automated ERP & general ledger reconciliation",
    ],
  },
  {
    id: "smart-reorder",
    title: "Smart Reorder Thresholds",
    icon: Clock,
    description:
      "Predictive minimum stock calculations that trigger automated purchase requisitions before stock-outs occur.",
    highlights: [
      "Seasonal demand & lead-time forecasting",
      "Auto-generated RFQ drafts to preferred vendors",
      "Safety-stock buffer optimization",
    ],
  },
];

const DEPLOY_MODES = [
  { id: "vpc", label: "Private Cloud VPC", latency: "12ms", sla: "99.98%", sync: "Real-Time WebSockets" },
  { id: "hybrid", label: "Multi-Plant Hybrid", latency: "16ms", sla: "99.99%", sync: "Edge-to-Cloud Sync" },
  { id: "onprem", label: "On-Premise ERP", latency: "5ms", sla: "99.99%", sync: "Local LAN / Air-Gapped" },
] as const;

export function MaterialManagementClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const heroCanvasRef = useRef<HTMLCanvasElement>(null);
  const [activeModIdx, setActiveModIdx] = useState(0);
  const [deployMode, setDeployMode] = useState<"vpc" | "hybrid" | "onprem">("vpc");
  const [skuCount, setSkuCount] = useState(12000);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });

  const activeModule = MODULES[activeModIdx] || MODULES[0];
  const currentDeploy = DEPLOY_MODES.find((d) => d.id === deployMode) || DEPLOY_MODES[0];

  const roiStats = useMemo(() => {
    const hoursSaved = Math.round(skuCount * 0.14);
    const annualGain = Math.round(skuCount * 18.5);
    return {
      hoursSaved: hoursSaved.toLocaleString("en-US"),
      annualGain: `$${annualGain.toLocaleString("en-US")}`,
    };
  }, [skuCount]);

  /* Three.js 3D Architectural Particle Field */
  useEffect(() => {
    const canvas = heroCanvasRef.current;
    const heroEl = canvas?.parentElement;
    if (!canvas || !heroEl) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    const w = heroEl.clientWidth || window.innerWidth;
    const h = heroEl.clientHeight || 560;
    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
    camera.position.set(0, 0, 14);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setClearColor(0x000000, 0);
    } catch {
      return;
    }
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const count = 280;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const cNavy = new THREE.Color("#0F172A");
    const cRed = new THREE.Color("#ED1918");

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      const c = i % 6 === 0 ? cRed : cNavy;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const mat = new THREE.PointsMaterial({ size: 0.08, vertexColors: true, transparent: true, opacity: 0.35 });
    const pts = new THREE.Points(geo, mat);
    scene.add(pts);

    let mx = 0;
    let my = 0;
    const onMove = (e: MouseEvent) => {
      const r = heroEl.getBoundingClientRect();
      mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      my = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    const onResize = () => {
      const nw = heroEl.clientWidth;
      const nh = heroEl.clientHeight;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const animate = () => {
      if (!reducedMotion) {
        pts.rotation.y += 0.0009;
        pts.rotation.x += (my * 0.06 - pts.rotation.x) * 0.03;
        pts.rotation.y += (mx * 0.06 - pts.rotation.y) * 0.01;
      }
      renderer.render(scene, camera);
      if (!reducedMotion) rafId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", onResize);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
    };
  }, []);

  /* GSAP Entrance Choreography */
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(".pd-crumb", { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 })
        .fromTo(".pd-badge", { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, "-=0.2")
        .fromTo(".pd-title-line", { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, stagger: 0.1 }, "-=0.2")
        .fromTo(".pd-sub", { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, "-=0.35")
        .fromTo(".pd-actions", { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45 }, "-=0.3")
        .fromTo(".pd-hero-media", { scale: 0.97, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.65 }, "-=0.45");
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleMediaMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 6, ry: x * 6 });
  };

  return (
    <div ref={rootRef} className="pd-page">
      <motion.div className="pd-progress-bar" style={{ scaleX }} aria-hidden="true" />

      {/* 1. Light Editorial Split Hero */}
      <section className="pd-hero">
        <div className="pd-dot-bg" aria-hidden="true" />
        <canvas ref={heroCanvasRef} className="pd-hero-canvas" aria-hidden="true" />
        <div className="pd-wrap">
          <div className="pd-hero-grid">
            <div className="pd-hero-left">
              <nav className="pd-crumb" aria-label="Breadcrumb">
                <Link href="/products">
                  <ArrowLeft size={14} />
                  <span>Products</span>
                </Link>
                <span aria-hidden>/</span>
                <span className="pd-crumb-cur">Material Management</span>
              </nav>

              <div className="pd-badge">
                <Boxes size={15} color="#ED1918" />
                <span>ENTERPRISE INVENTORY &amp; SUPPLY ERP</span>
              </div>

              <h1 className="pd-h1">
                <span className="pd-mask">
                  <span className="pd-title-line">Material Management</span>
                </span>
                <span className="pd-mask">
                  <span className="pd-title-line pd-h1-sub">Supply Chain Control Tower</span>
                </span>
              </h1>

              <p className="pd-sub">
                Unified multi-warehouse stock telemetry, RFID gate verification, automated
                procurement hierarchies, and predictive reorder intelligence.
              </p>

              <div className="pd-actions">
                <Link href="/contact" className="pd-btn-primary">
                  <span>Request Live Demo</span>
                  <ArrowRight size={16} />
                </Link>
                <a href="#modules" className="pd-btn-secondary">
                  <span>Explore 6 Core Modules</span>
                </a>
              </div>
            </div>

            <div
              className="pd-hero-media"
              onMouseMove={handleMediaMove}
              onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
            >
              <motion.div
                className="pd-media-card"
                animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
                transition={{ type: "spring", stiffness: 220, damping: 24 }}
              >
                <div className="pd-media-img-wrap">
                  <Image
                    src="/images/material/factory-hero-bg.jpg"
                    alt="Roacs Material Management Supply Chain Control Tower"
                    fill
                    priority
                    sizes="(max-width: 960px) 100vw, 50vw"
                    style={{ objectFit: "cover" }}
                  />
                  <div className="pd-media-scrim" />
                </div>

                <div className="pd-exec-glance">
                  <div className="pd-exec-val">98%</div>
                  <div className="pd-exec-lbl">Intake Error Reduction</div>
                  <div className="pd-exec-sub">Automated Barcode &amp; RFID gate verification</div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Sticky Editorial Sub-Nav */}
      <div className="pd-subnav">
        <div className="pd-wrap pd-subnav-in">
          <strong>Material Management</strong>
          <nav aria-label="Product sections">
            <a href="#overview">Overview</a>
            <a href="#simulator">Supply Lab</a>
            <a href="#modules">6 Core Modules</a>
            <a href="#deploy">Enterprise Consultation</a>
          </nav>
        </div>
      </div>

      {/* 3. Executive Overview & KPI Ledger */}
      <section id="overview" className="pd-sec">
        <div className="pd-wrap">
          <motion.div
            className="pd-overview-grid"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div>
              <div className="pd-label">SUPPLY CHAIN EXCELLENCE</div>
              <h2 className="pd-h2">Engineered to solve the most demanding supply chain bottlenecks.</h2>
              <p className="pd-body">
                Built modularly so your operations can deploy real-time stock control immediately
                and scale into RFID gate automation, vendor scorecards, and predictive procurement
                as transaction volume grows.
              </p>
            </div>

            <div className="pd-kpi-ledger">
              {[
                { val: "-98%", name: "Intake Error Rate", detail: "Handheld barcode & RFID dock verification" },
                { val: "99.9%", name: "Stock Ledger Accuracy", detail: "Immutable lot-level audit traceability" },
                { val: "3.4x", name: "Faster PO Approvals", detail: "Automated multi-tier authority routing" },
              ].map((m, idx) => (
                <motion.div
                  key={m.name}
                  className="pd-kpi-row"
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                >
                  <div className="pd-kpi-val">{m.val}</div>
                  <div>
                    <div className="pd-kpi-name">{m.name}</div>
                    <div className="pd-kpi-detail">{m.detail}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. Interactive Warehouse & ROI Simulator */}
      <section id="simulator" className="pd-sec pd-lab-sec">
        <div className="pd-wrap">
          <div className="pd-lab-head">
            <div>
              <div className="pd-label">SUPPLY CHAIN LAB</div>
              <h2 className="pd-h2">Simulate Warehouse Sync &amp; ROI</h2>
            </div>

            <div className="pd-mode-switch" role="tablist" aria-label="Deployment mode">
              {DEPLOY_MODES.map((m) => {
                const isSelected = deployMode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`pd-mode-btn ${isSelected ? "is-active" : ""}`}
                    onClick={() => setDeployMode(m.id)}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="mm-mode-pill"
                        className="pd-mode-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      />
                    )}
                    <span className="pd-mode-text">{m.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pd-lab-grid">
            <div className="pd-topo-card">
              <div className="pd-topo-nodes">
                <div className="pd-topo-node">
                  <Truck size={18} color="#ED1918" />
                  <b>RFID &amp; Scanners</b>
                  <span>Dock Gate Capture</span>
                </div>
                <div className="pd-topo-wire"><i /></div>
                <div className="pd-topo-node is-core">
                  <Boxes size={18} color="#FFFFFF" />
                  <b>Control Tower</b>
                  <span>{currentDeploy.label}</span>
                </div>
                <div className="pd-topo-wire"><i /></div>
                <div className="pd-topo-node">
                  <Lock size={18} color="#1E3A8A" />
                  <b>PO &amp; Audit</b>
                  <span>3-Way Match</span>
                </div>
                <div className="pd-topo-wire"><i /></div>
                <div className="pd-topo-node">
                  <Globe size={18} color="#0F172A" />
                  <b>SAP / Tally ERP</b>
                  <span>{currentDeploy.latency} Sync</span>
                </div>
              </div>

              <div className="pd-topo-specs">
                <div>
                  <Zap size={15} color="#ED1918" />
                  <span>Sync Latency: <strong>{currentDeploy.latency}</strong></span>
                </div>
                <div>
                  <Server size={15} color="#1E3A8A" />
                  <span>Uptime SLA: <strong>{currentDeploy.sla}</strong></span>
                </div>
                <div>
                  <Database size={15} color="#0F172A" />
                  <span>Transport: <strong>{currentDeploy.sync}</strong></span>
                </div>
              </div>
            </div>

            <div className="pd-roi-card">
              <div className="pd-roi-top">
                <span className="pd-roi-tag">INVENTORY ROI ESTIMATOR</span>
                <strong>{skuCount.toLocaleString("en-US")} Active SKUs Managed</strong>
              </div>

              <input
                type="range"
                min={1000}
                max={50000}
                step={1000}
                value={skuCount}
                onChange={(e) => setSkuCount(Number(e.target.value))}
                aria-label="Simulated active SKUs"
                className="pd-roi-slider"
              />

              <div className="pd-roi-results">
                <div>
                  <span>Est. Monthly Hours Saved</span>
                  <b>{roiStats.hoursSaved} hrs</b>
                </div>
                <div>
                  <span>Est. Annual Savings</span>
                  <b className="is-red">{roiStats.annualGain}</b>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Interactive 6-Module Explorer */}
      <section id="modules" className="pd-sec pd-sec-alt">
        <div className="pd-wrap">
          <div className="pd-sec-head">
            <div className="pd-label">ENTERPRISE MODULES</div>
            <h2 className="pd-h2">Six Specialized Supply Chain Engines</h2>
          </div>

          <div className="pd-inspector">
            <div className="pd-mod-tabs" role="tablist" aria-label="Material management modules">
              {MODULES.map((mod, idx) => {
                const isActive = idx === activeModIdx;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`pd-mod-tab ${isActive ? "is-active" : ""}`}
                    onClick={() => setActiveModIdx(idx)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="mm-mod-bar"
                        className="pd-mod-bar"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="pd-mod-num">0{idx + 1}</span>
                    <span className="pd-mod-title">{mod.title}</span>
                  </button>
                );
              })}
            </div>

            <div className="pd-mod-stage">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeModule.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="pd-mod-card"
                >
                  <div className="pd-mod-card-top">
                    <span className="pd-mod-chip">
                      <Layers size={14} />
                      MODULE 0{activeModIdx + 1}
                    </span>
                    <span className="pd-mod-ready">
                      <Cpu size={15} color="#ED1918" />
                      Enterprise Ready
                    </span>
                  </div>

                  <h3>{activeModule.title}</h3>
                  <p>{activeModule.description}</p>

                  <div className="pd-mod-highlights">
                    <h4>Key Capabilities</h4>
                    <ul>
                      {activeModule.highlights.map((hl) => (
                        <li key={hl}>
                          <CheckCircle2 size={16} color="#ED1918" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Three.js Aurora CTA */}
      <section id="deploy" className="pd-sec" style={{ paddingTop: "1rem" }}>
        <div className="pd-wrap">
          <ProductsCtaThree>
            <h2
              style={{
                fontSize: "clamp(1.5rem, 3.8vw, 2.15rem)",
                fontWeight: 800,
                color: "#FFFFFF",
                marginBottom: "1rem",
                lineHeight: 1.2,
              }}
            >
              Ready to modernize your material &amp; inventory operations?
            </h2>
            <p
              style={{
                fontSize: "clamp(0.95rem, 2vw, 1.05rem)",
                color: "#E2E8F0",
                maxWidth: "680px",
                margin: "0 auto 2rem auto",
                lineHeight: 1.6,
              }}
            >
              Schedule a personalized technical demonstration with Roacs solution architects to
              explore deployment options for your enterprise.
            </p>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <Button href="/contact" variant="primary" size="md" icon={<ArrowRight size={18} />}>
                Request Enterprise Consultation
              </Button>
            </div>
          </ProductsCtaThree>
        </div>
      </section>
    </div>
  );
}
