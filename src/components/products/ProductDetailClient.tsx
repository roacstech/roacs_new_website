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
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Database,
  Globe,
  Layers,
  Lock,
  Server,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import type { ProductItem } from "@/data/products";
import type { ProductFaqItem } from "@/data/productFaqs";
import { ProductIcon } from "@/components/products/ProductIcon";
import { ProductsCtaThree } from "@/components/products/ProductsCtaThree";
import { ProductContactPopup } from "@/components/products/ProductContactPopup";
import { Button } from "@/components/common/Button";
import { useLanguage } from "@/lib/i18n";
import { PRODUCTS_TRANSLATIONS } from "@/lib/translations/productsPage";
import "@/app/products/[slug]/product-detail.css";

interface ProductDetailClientProps {
  product: ProductItem;
  otherProducts: ProductItem[];
  faqs?: ProductFaqItem[];
}

export function ProductDetailClient({
  product,
  otherProducts,
  faqs = [],
}: ProductDetailClientProps) {
  const { locale, isRTL } = useLanguage();
  const pt = PRODUCTS_TRANSLATIONS[locale] || PRODUCTS_TRANSLATIONS.en;
  const ui = pt.detailUi;
  const slugAlias: Record<string, string> = {
    "posture-ai": "accupose",
    "ppe-detection-software": "ppe-detection",
  };
  const lp =
    pt.products[product.slug] ?? pt.products[slugAlias[product.slug] ?? ""];

  const displayProduct = {
    ...product,
    name: lp?.name ?? product.name,
    shortName: lp?.shortName ?? product.shortName,
    category: lp?.category ?? product.category,
    tagline: lp?.tagline ?? product.tagline,
    shortDescription: lp?.shortDescription ?? product.shortDescription,
    overview: lp?.overview ?? product.overview,
    badge: lp?.badge ?? product.badge,
    heroHeadline: lp?.heroHeadline ?? product.heroHeadline,
    heroSubtitle: lp?.heroSubtitle ?? product.heroSubtitle,
    metrics: lp?.metrics ?? product.metrics,
    modules: lp?.modules ?? product.modules,
    keyBenefits: lp?.keyBenefits ?? product.keyBenefits,
    integrations: lp?.integrations ?? product.integrations,
    idealFor: lp?.idealFor ?? product.idealFor,
  };

  const rootRef = useRef<HTMLDivElement>(null);
  const heroCanvasRef = useRef<HTMLCanvasElement>(null);
  const [activeModIdx, setActiveModIdx] = useState(0);
  const [deployMode, setDeployMode] = useState<"vpc" | "hybrid" | "onprem">("vpc");
  const [teamSize, setTeamSize] = useState(500);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });

  const activeModule = displayProduct.modules[activeModIdx] || displayProduct.modules[0];
  const currentDeploy =
    ui.deployModes.find((d) => d.id === deployMode) || ui.deployModes[0];

  const roiStats = useMemo(() => {
    const hoursSaved = Math.round(teamSize * 3.4);
    const annualGain = Math.round(hoursSaved * 12 * 42);
    return {
      hoursSaved: hoursSaved.toLocaleString("en-US"),
      annualGain: `$${annualGain.toLocaleString("en-US")}`,
    };
  }, [teamSize]);

  /* Three.js Subtle 3D Architectural Field in Hero */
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
    const mat = new THREE.PointsMaterial({
      size: 0.08,
      vertexColors: true,
      transparent: true,
      opacity: 0.35,
    });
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

  /* Entrance Choreography */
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

  const flipRtl = isRTL ? { transform: "scaleX(-1)" } : undefined;

  return (
    <div ref={rootRef} className="pd-page">
      <ProductContactPopup productName={displayProduct.shortName} />
      {/* Top Scroll Progress Line */}
      <motion.div className="pd-progress-bar" style={{ scaleX }} aria-hidden="true" />

      {/* 1. Light Editorial Split Hero */}
      <section className="pd-hero">
        <div className="pd-dot-bg" aria-hidden="true" />
        <canvas ref={heroCanvasRef} className="pd-hero-canvas" aria-hidden="true" />
        <div className="pd-wrap">
          <div className="pd-hero-grid">
            <div className="pd-hero-left">
              <nav className="pd-crumb" aria-label={ui.breadcrumbAria}>
                <Link href="/products">
                  <ArrowLeft size={14} style={flipRtl} />
                  <span>{ui.breadcrumbRoot}</span>
                </Link>
                <span aria-hidden>/</span>
                <span className="pd-crumb-cur">{displayProduct.shortName}</span>
              </nav>

              <div className="pd-badge">
                <ProductIcon name={product.icon} size={15} color="#ED1918" />
                <span>{displayProduct.badge}</span>
              </div>

              <h1 className="pd-h1">
                <span className="pd-mask">
                  <span className="pd-title-line">{displayProduct.shortName}</span>
                </span>
                <span className="pd-mask">
                  <span className="pd-title-line pd-h1-sub">{displayProduct.category}</span>
                </span>
              </h1>

              <p className="pd-sub">{displayProduct.heroSubtitle}</p>

              <div className="pd-actions">
                <Link href="/contact" className="pd-btn-primary">
                  <span>{ui.requestDemo}</span>
                  <ArrowRight size={16} style={flipRtl} />
                </Link>
                <a href="#modules" className="pd-btn-secondary">
                  <span>{ui.exploreArchitecture}</span>
                </a>
              </div>
            </div>

            {/* Clean Executive Product Showcase Frame */}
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
                    src={product.heroImage}
                    alt={displayProduct.name}
                    fill
                    priority
                    sizes="(max-width: 960px) 100vw, 50vw"
                    style={{ objectFit: "cover" }}
                  />
                  <div className="pd-media-scrim" />
                </div>

                {/* Floating Executive KPI Card overlapping bottom-start */}
                <div className="pd-exec-glance">
                  <div className="pd-exec-val">{displayProduct.metrics[0]?.value}</div>
                  <div className="pd-exec-lbl">{displayProduct.metrics[0]?.label}</div>
                  <div className="pd-exec-sub">{displayProduct.metrics[0]?.detail}</div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Sticky Editorial Sub-Nav */}
      <div className="pd-subnav">
        <div className="pd-wrap pd-subnav-in">
          <strong>{displayProduct.shortName}</strong>
          <nav aria-label={ui.subnavAria}>
            <a href="#overview">{ui.subnavOverview}</a>
            <a href="#simulator">{ui.subnavSimulator}</a>
            <a href="#modules">{ui.subnavModules}</a>
            <a href="#capabilities">{ui.subnavCapabilities}</a>
            <a href="#other-platforms">{ui.subnavRelated}</a>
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
              <div className="pd-label">{ui.overviewLabel}</div>
              <h2 className="pd-h2">{displayProduct.tagline}</h2>
              <p className="pd-body">{displayProduct.overview}</p>
            </div>

            <div className="pd-kpi-ledger">
              {displayProduct.metrics.map((m, idx) => (
                <motion.div
                  key={m.label}
                  className="pd-kpi-row"
                  initial={{ opacity: 0, x: isRTL ? -18 : 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                >
                  <div className="pd-kpi-val">{m.value}</div>
                  <div>
                    <div className="pd-kpi-name">{m.label}</div>
                    <div className="pd-kpi-detail">{m.detail}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3.5 Interactive Deployment & ROI Architecture Lab */}
      <section id="simulator" className="pd-sec pd-lab-sec">
        <div className="pd-wrap">
          <div className="pd-lab-head">
            <div>
              <div className="pd-label">{ui.labLabel}</div>
              <h2 className="pd-h2">{ui.labTitle}</h2>
            </div>

            <div className="pd-mode-switch" role="tablist" aria-label={ui.deployModeAria}>
              {ui.deployModes.map((m) => {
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
                        layoutId="pd-mode-pill"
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
            {/* Live Signal-Flow Topology */}
            <div className="pd-topo-card">
              <div className="pd-topo-nodes">
                <div className="pd-topo-node">
                  <Database size={18} color="#ED1918" />
                  <b>{ui.topoIngestTitle}</b>
                  <span>{ui.topoIngestSub}</span>
                </div>
                <div className="pd-topo-wire"><i /></div>
                <div className="pd-topo-node is-core">
                  <Cpu size={18} color="#FFFFFF" />
                  <b>{displayProduct.shortName}</b>
                  <span>{currentDeploy.label}</span>
                </div>
                <div className="pd-topo-wire"><i /></div>
                <div className="pd-topo-node">
                  <Lock size={18} color="#1E3A8A" />
                  <b>{ui.topoAuditTitle}</b>
                  <span>{currentDeploy.compliance}</span>
                </div>
                <div className="pd-topo-wire"><i /></div>
                <div className="pd-topo-node">
                  <Globe size={18} color="#0F172A" />
                  <b>{ui.topoApiTitle}</b>
                  <span>{currentDeploy.latency} {ui.topoLatencySuffix}</span>
                </div>
              </div>

              <div className="pd-topo-specs">
                <div>
                  <Zap size={15} color="#ED1918" />
                  <span>{ui.specLatency} <strong>{currentDeploy.latency}</strong></span>
                </div>
                <div>
                  <Server size={15} color="#1E3A8A" />
                  <span>{ui.specSla} <strong>{currentDeploy.sla}</strong></span>
                </div>
                <div>
                  <ShieldCheck size={15} color="#0F172A" />
                  <span>{ui.specPosture} <strong>{currentDeploy.compliance}</strong></span>
                </div>
              </div>
            </div>

            {/* Live ROI & Efficiency Estimator */}
            <div className="pd-roi-card">
              <div className="pd-roi-top">
                <span className="pd-roi-tag">{ui.roiTag}</span>
                <strong>
                  {teamSize.toLocaleString("en-US")} {ui.roiUsersSuffix}
                </strong>
              </div>

              <input
                type="range"
                min={100}
                max={5000}
                step={100}
                value={teamSize}
                onChange={(e) => setTeamSize(Number(e.target.value))}
                aria-label={ui.roiSliderAria}
                className="pd-roi-slider"
              />

              <div className="pd-roi-results">
                <div>
                  <span>{ui.roiHoursLabel}</span>
                  <b>{roiStats.hoursSaved} {ui.roiHoursUnit}</b>
                </div>
                <div>
                  <span>{ui.roiGainLabel}</span>
                  <b className="is-red">{roiStats.annualGain}</b>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interactive Module Inspector */}
      <section id="modules" className="pd-sec pd-sec-alt">
        <div className="pd-wrap">
          <div className="pd-sec-head">
            <div className="pd-label">{ui.modulesLabel}</div>
            <h2 className="pd-h2">{ui.modulesTitle}</h2>
          </div>

          <div className="pd-inspector">
            <div className="pd-mod-tabs" role="tablist" aria-label={ui.modulesTabAria}>
              {displayProduct.modules.map((mod, idx) => {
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
                        layoutId="pd-mod-bar"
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
                  key={`${locale}-${activeModule.id}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="pd-mod-card"
                >
                  <div className="pd-mod-card-top">
                    <span className="pd-mod-chip">
                      <Layers size={14} />
                      {ui.moduleChipPrefix} 0{activeModIdx + 1}
                    </span>
                    <span className="pd-mod-ready">
                      <ShieldCheck size={15} color="#ED1918" />
                      {ui.moduleReady}
                    </span>
                  </div>

                  <h3>{activeModule.title}</h3>
                  <p>{activeModule.description}</p>

                  <div className="pd-mod-highlights">
                    <h4>{ui.keyCapabilities}</h4>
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

      {/* 5. Benefits, Integrations & Ideal Sectors Bento */}
      <section id="capabilities" className="pd-sec">
        <div className="pd-wrap">
          <div className="pd-bento-grid">
            <motion.div
              className="pd-bento-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="pd-bento-ico">
                <Sparkles size={18} color="#ED1918" />
              </div>
              <h3>{ui.keyBenefitsTitle}</h3>
              <ul className="pd-check-list">
                {displayProduct.keyBenefits.map((b) => (
                  <li key={b}>
                    <CheckCircle2 size={15} color="#ED1918" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              className="pd-bento-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              <div className="pd-bento-ico">
                <Cpu size={18} color="#ED1918" />
              </div>
              <h3>{ui.integrationsTitle}</h3>
              <div className="pd-pill-wrap">
                {displayProduct.integrations.map((intg) => (
                  <span key={intg} className="pd-pill">
                    {intg}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="pd-bento-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.16 }}
            >
              <div className="pd-bento-ico">
                <ShieldCheck size={18} color="#ED1918" />
              </div>
              <h3>{ui.idealFitTitle}</h3>
              <ul className="pd-check-list">
                {displayProduct.idealFor.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={15} color="#ED1918" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5.5 Frequently Asked Questions */}
      {faqs.length > 0 && (
        <section id="faq" className="pd-sec" aria-labelledby="pd-faq-title">
          <div className="pd-wrap">
            <div className="pd-label">FAQ</div>
            <h2 id="pd-faq-title" className="pd-h2" style={{ marginBottom: "1.75rem" }}>
              {displayProduct.shortName} — Frequently Asked Questions
            </h2>
            <div
              style={{
                borderTop: "1px solid rgba(11, 21, 40, 0.14)",
                maxWidth: "880px",
              }}
            >
              {faqs.map((item) => (
                <details
                  key={item.q}
                  style={{
                    borderBottom: "1px solid rgba(11, 21, 40, 0.14)",
                  }}
                >
                  <summary
                    style={{
                      listStyle: "none",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "1rem",
                      padding: "1.15rem 0",
                      fontSize: "1.02rem",
                      fontWeight: 700,
                      color: "#0B1528",
                    }}
                  >
                    <span>{item.q}</span>
                    <span aria-hidden="true">+</span>
                  </summary>
                  <p
                    style={{
                      margin: "0 0 1.15rem",
                      fontSize: "0.94rem",
                      lineHeight: 1.65,
                      color: "#334155",
                      maxWidth: "70ch",
                    }}
                  >
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. Other Platforms + Three.js CTA */}
      <section id="other-platforms" className="pd-sec pd-sec-alt">
        <div className="pd-wrap">
          <div className="pd-other-head">
            <div>
              <div className="pd-label">{ui.ecosystemLabel}</div>
              <h2 className="pd-h2">{ui.relatedTitle}</h2>
            </div>
            <Link href="/products" className="pd-all-link">
              <span>{ui.allPlatforms}</span>
              <ArrowRight size={16} style={flipRtl} />
            </Link>
          </div>

          <div className="pd-other-grid">
            {otherProducts.map((item) => {
              const li = pt.products[item.slug];
              return (
                <Link key={item.slug} href={item.href} className="pd-other-card">
                  <div className="pd-other-img">
                    <Image
                      src={item.heroImage}
                      alt={li?.name ?? item.name}
                      fill
                      sizes="(max-width: 900px) 100vw, 33vw"
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                  <div className="pd-other-body">
                    <span className="pd-other-cat">{li?.category ?? item.category}</span>
                    <h3>{li?.shortName ?? item.shortName}</h3>
                    <p>{li?.shortDescription ?? item.shortDescription}</p>
                    <span className="pd-other-go">
                      <span>{ui.explorePlatform}</span>
                      <ArrowUpRight size={15} style={flipRtl} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          <ProductsCtaThree>
            <h2
              style={{
                fontSize: "clamp(1.5rem, 3.5vw, 2.15rem)",
                fontWeight: 800,
                color: "#FFFFFF",
                marginBottom: "1rem",
                lineHeight: 1.25,
              }}
            >
              {ui.ctaTitlePrefix} {displayProduct.shortName}
              {ui.ctaTitleSuffix}
            </h2>
            <p
              style={{
                fontSize: "clamp(0.95rem, 1.8vw, 1.05rem)",
                color: "#E2E8F0",
                maxWidth: "640px",
                margin: "0 auto 2rem auto",
                lineHeight: 1.65,
              }}
            >
              {ui.ctaSubtitle}
            </p>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <Button
                href="/contact"
                variant="primary"
                size="md"
                icon={<ArrowRight size={18} style={flipRtl} />}
              >
                {ui.ctaButton}
              </Button>
            </div>
          </ProductsCtaThree>
        </div>
      </section>
    </div>
  );
}
