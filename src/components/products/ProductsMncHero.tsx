"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import * as THREE from "three";
import gsap from "gsap";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { productsData } from "@/data/products";
import { useLanguage, type Locale } from "@/lib/i18n";
import "./ProductsMncHero.css";

const HERO_COPY: Record<
  Locale,
  {
    ariaLabel: string;
    eyebrow: string;
    line1: string;
    line2: string;
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    stat1Label: string;
    stat2Label: string;
    stat3Value: string;
    stat3Label: string;
  }
> = {
  en: {
    ariaLabel: "Enterprise Software Products",
    eyebrow: "ROACS ENTERPRISE PRODUCTS",
    line1: "Intelligent platforms built",
    line2: "for modern enterprises.",
    lead: "Production-grade AI copilots, edge computer vision safety systems, and modular enterprise operations software engineered for global scale.",
    ctaPrimary: "Explore Product Suite",
    ctaSecondary: "Book Architecture Briefing",
    stat1Label: "Enterprise Platforms",
    stat2Label: "Production SLA",
    stat3Value: "VPC & Cloud",
    stat3Label: "Ready",
  },
  fr: {
    ariaLabel: "Produits logiciels d'entreprise",
    eyebrow: "PRODUITS ENTREPRISE ROACS",
    line1: "Des plateformes intelligentes",
    line2: "pour les entreprises modernes.",
    lead: "Copilotes IA de production, systèmes de sécurité par vision par ordinateur et logiciels d'opérations modulaires conçus pour l'échelle mondiale.",
    ctaPrimary: "Explorer la suite produits",
    ctaSecondary: "Planifier un briefing",
    stat1Label: "Plateformes Entreprise",
    stat2Label: "SLA Production",
    stat3Value: "VPC & Cloud",
    stat3Label: "Prêt",
  },
  es: {
    ariaLabel: "Productos de software empresarial",
    eyebrow: "PRODUCTOS EMPRESARIALES ROACS",
    line1: "Plataformas inteligentes para",
    line2: "empresas modernas.",
    lead: "Copilotos de IA en producción, sistemas de seguridad con visión por computadora y software modular de operaciones diseñado a escala global.",
    ctaPrimary: "Explorar productos",
    ctaSecondary: "Agendar sesión técnica",
    stat1Label: "Plataformas Empresariales",
    stat2Label: "SLA de Producción",
    stat3Value: "VPC y Nube",
    stat3Label: "Listo",
  },
  ar: {
    ariaLabel: "منتجات البرمجيات المؤسسية",
    eyebrow: "منتجات روكس للمؤسسات",
    line1: "منصات ذكية مصممة",
    line2: "للمؤسسات الحديثة.",
    lead: "مساعدات ذكاء اصطناعي جاهزة للإنتاج، وأنظمة سلامة بالرؤية الحاسوبية، وبرمجيات عمليات مؤسسية معيارية مصممة للتوسع العالمي.",
    ctaPrimary: "استكشف مجموعة المنتجات",
    ctaSecondary: "احجز جلسة معمارية",
    stat1Label: "منصات مؤسسية",
    stat2Label: "اتفاقية مستوى الخدمة",
    stat3Value: "VPC والسحابة",
    stat3Label: "جاهز",
  },
};

export function ProductsMncHero() {
  const { locale, isRTL } = useLanguage();
  const copy = HERO_COPY[locale] || HERO_COPY.en;
  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  /* 1. Three.js Minimalist Light-Theme 3D Enterprise Globe */
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = heroRef.current;
    if (!canvas || !container) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 600;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 14);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const desktopX = isRTL ? -3.8 : 3.8;
    const globeGroup = new THREE.Group();
    globeGroup.position.set(desktopX, 0, 0);
    scene.add(globeGroup);

    const dotCount = 950;
    const radius = 3.65;
    const positions = new Float32Array(dotCount * 3);
    const colors = new Float32Array(dotCount * 3);
    const cNavy = new THREE.Color("#0F172A");
    const cBlue = new THREE.Color("#1E3A8A");
    const cCrimson = new THREE.Color("#ED1918");

    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    for (let i = 0; i < dotCount; i++) {
      const theta = (2 * Math.PI * i) / goldenRatio;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / dotCount);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);

      const isAccent = i % 17 === 0;
      const isBlue = i % 5 === 0;
      const c = isAccent ? cCrimson : isBlue ? cBlue : cNavy;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const dotGeo = new THREE.BufferGeometry();
    dotGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    dotGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const dotMat = new THREE.PointsMaterial({
      size: 0.075,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
    });
    const spherePoints = new THREE.Points(dotGeo, dotMat);
    globeGroup.add(spherePoints);

    const ringGeo = new THREE.TorusGeometry(4.15, 0.012, 12, 120);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x1e3a8a,
      transparent: true,
      opacity: 0.16,
    });
    const ring1 = new THREE.Mesh(ringGeo, ringMat);
    ring1.rotation.x = Math.PI / 2.4;
    globeGroup.add(ring1);

    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0xed1918,
      transparent: true,
      opacity: 0.22,
    });
    const ring2 = new THREE.Mesh(ringGeo, ring2Mat);
    ring2.rotation.y = Math.PI / 3.2;
    ring2.rotation.x = Math.PI / 6;
    globeGroup.add(ring2);

    let mouseX = 0;
    let mouseY = 0;
    const onPointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener("mousemove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (w < 920) {
        globeGroup.position.set(0, 0, -2);
        globeGroup.scale.setScalar(0.75);
      } else {
        globeGroup.position.set(desktopX, 0, 0);
        globeGroup.scale.setScalar(1);
      }
    };
    onResize();
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const animate = () => {
      if (!reducedMotion) {
        spherePoints.rotation.y += 0.0022;
        ring1.rotation.z += 0.0012;
        ring2.rotation.z -= 0.0015;

        globeGroup.rotation.y += (mouseX * 0.2 - globeGroup.rotation.y) * 0.04;
        globeGroup.rotation.x += (mouseY * 0.12 - globeGroup.rotation.x) * 0.04;
      }

      renderer.render(scene, camera);
      if (!reducedMotion) {
        rafId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onPointerMove);
      window.removeEventListener("resize", onResize);
      dotGeo.dispose();
      dotMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      ring2Mat.dispose();
      renderer.dispose();
    };
  }, [isRTL]);

  /* 2. GSAP Clean Sequential Entrance */
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".pmh-eyebrow", { y: 12, opacity: 0, duration: 0.45 })
        .from(".pmh-line-inner", { yPercent: 105, duration: 0.75, stagger: 0.1 }, "-=0.2")
        .from(".pmh-lead", { y: 16, opacity: 0, duration: 0.55 }, "-=0.4")
        .from(".pmh-actions", { y: 14, opacity: 0, duration: 0.5 }, "-=0.35")
        .from(".pmh-meta-row", { y: 12, opacity: 0, duration: 0.5 }, "-=0.3");
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="pmh-hero" aria-label={copy.ariaLabel}>
      <div className="pmh-dot-grid" aria-hidden="true" />
      <canvas ref={canvasRef} className="pmh-canvas" aria-hidden="true" />
      <div className="pmh-scrim" aria-hidden="true" />

      <div className="pmh-container">
        <div className="pmh-content">
          <div className="pmh-eyebrow">
            <span className="pmh-dot" />
            <span>{copy.eyebrow}</span>
          </div>

          <h1 className="pmh-title">
            <span className="pmh-line-mask">
              <span className="pmh-line-inner">{copy.line1}</span>
            </span>
            <span className="pmh-line-mask">
              <span className="pmh-line-inner pmh-accent-line">{copy.line2}</span>
            </span>
          </h1>

          <p className="pmh-lead">{copy.lead}</p>

          <motion.div
            className="pmh-actions"
            whileHover={{ transition: { staggerChildren: 0.05 } }}
          >
            <Link href="#product-suite" className="pmh-btn-primary">
              <span>{copy.ctaPrimary}</span>
              <ArrowRight size={16} style={isRTL ? { transform: "scaleX(-1)" } : undefined} />
            </Link>
            <Link href="/contact" className="pmh-btn-secondary">
              <span>{copy.ctaSecondary}</span>
            </Link>
          </motion.div>

          <div className="pmh-meta-row">
            <span><strong>{productsData.length}</strong> {copy.stat1Label}</span>
            <i aria-hidden="true" />
            <span><strong>99.98%</strong> {copy.stat2Label}</span>
            <i aria-hidden="true" />
            <span><strong>{copy.stat3Value}</strong> {copy.stat3Label}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
