"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowUpLeft, ArrowUpRight, FileText } from "lucide-react";
import { whitepapersData } from "@/data/whitepapers";
import type { DbWhitepaperItem } from "@/lib/content/whitepapers";
import { useLanguage } from "@/lib/i18n";
import { WHITEPAPERS_PAGE_TRANSLATIONS } from "@/lib/translations/whitepapersPage";
import "./WhitepapersLibrary.css";

const ALL_CATEGORY = "All";

interface WhitepapersLibraryProps {
  papers?: DbWhitepaperItem[];
}

export function WhitepapersLibrary({ papers = whitepapersData }: WhitepapersLibraryProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [category, setCategory] = useState(ALL_CATEGORY);
  const { locale, isRTL } = useLanguage();
  const t = WHITEPAPERS_PAGE_TRANSLATIONS[locale];

  const localizedPapers = useMemo(
    () =>
      papers.map((w) => {
        const dbLoc = w.translations?.[locale];
        const staticLoc = t.items[w.slug];
        return {
          ...w,
          ...(staticLoc ?? {}),
          ...(locale === "en" && w.translations
            ? {
                category: w.category,
                title: w.title,
                subtitle: w.subtitle,
                pages: w.pages,
                readTime: w.readTime,
                edition: w.edition,
                abstract: w.abstract,
              }
            : {}),
          ...(dbLoc ?? {}),
          rawCategory: w.category,
        };
      }),
    [papers, locale, t]
  );

  const categories = useMemo(
    () => [ALL_CATEGORY, ...Array.from(new Set(papers.map((w) => w.category)))],
    [papers]
  );

  const filtered = useMemo(
    () =>
      category === ALL_CATEGORY
        ? localizedPapers
        : localizedPapers.filter((w) => w.rawCategory === category),
    [category, localizedPapers]
  );

  // Interactive 3D Rotating Wireframe Blueprint Cube / Octahedron (60fps Canvas 3D projection)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let w = 0;
    let h = 0;
    const angleX = 0.45;
    let angleY = 0.6;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    // Outer cube + inner architectural planes
    const vertices: [number, number, number][] = [
      [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
      [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1],
      // Inner blueprint sheet vertices
      [-0.58, -0.58, 0], [0.58, -0.58, 0], [0.58, 0.58, 0], [-0.58, 0.58, 0],
      // Center axis poles
      [0, -1.35, 0], [0, 1.35, 0],
    ];

    const edges: [number, number, boolean][] = [
      [0, 1, false], [1, 2, false], [2, 3, false], [3, 0, false],
      [4, 5, false], [5, 6, false], [6, 7, false], [7, 4, false],
      [0, 4, false], [1, 5, false], [2, 6, false], [3, 7, false],
      // Highlighted inner architectural plane
      [8, 9, true], [9, 10, true], [10, 11, true], [11, 8, true],
      [12, 13, true],
      [8, 12, false], [10, 13, false],
    ];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.tx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 0.85;
      mouse.ty = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 0.85;
    };

    const project = (v: [number, number, number], ax: number, ay: number) => {
      const [x, y, z] = v;
      // Rotate Y
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;
      // Rotate X
      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      const scale = Math.min(w, h) * 0.28;
      const persp = 3.8 / (3.8 - z2 * 0.72);
      return {
        sx: w / 2 + x1 * scale * persp,
        sy: h / 2 + y2 * scale * persp,
        z: z2,
      };
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      if (!prefersReducedMotion) {
        angleY += 0.0045;
      }

      const projected = vertices.map((v) => project(v, angleX + mouse.y, angleY + mouse.x));

      edges.forEach(([a, b, isAccent]) => {
        const pa = projected[a];
        const pb = projected[b];
        ctx.strokeStyle = isAccent
          ? "rgba(168, 16, 16, 0.78)"
          : "rgba(11, 21, 40, 0.28)";
        ctx.lineWidth = isAccent ? 1.5 : 1;
        ctx.beginPath();
        ctx.moveTo(pa.sx, pa.sy);
        ctx.lineTo(pb.sx, pb.sy);
        ctx.stroke();
      });

      projected.forEach((p, idx) => {
        const isAccent = idx >= 8;
        ctx.fillStyle = isAccent ? "#A81010" : "#0B1528";
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, isAccent ? 3.4 : 2.2, 0, Math.PI * 2);
        ctx.fill();
      });

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  // GSAP SplitText-style hero reveal & shelf stagger
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const root = pageRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".wpl-title .wpl-word",
        { yPercent: 120, skewY: 4 },
        { yPercent: 0, skewY: 0, duration: 0.9, stagger: 0.06, ease: "expo.out" }
      );

      gsap.from(".wpl-hero-fade", {
        y: 20,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        delay: 0.15,
        ease: "power3.out",
      });

      gsap.from(".wpl-monograph", {
        y: 34,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".wpl-shelf",
          start: "top 90%",
          once: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, [category]);

  return (
    <div ref={pageRef} className="wpl-page">
      <div className="wpl-wrap">
        <header className="wpl-hero">
          <div>
            <p className="wpl-eyebrow wpl-hero-fade">{t.library.eyebrow}</p>
            <h1 className="wpl-title">
              {t.library.headingLine1.split(" ").map((word, idx) => (
                <span key={idx} className="wpl-word-mask">
                  <span className="wpl-word">{word}</span>
                </span>
              ))}
              <br />
              {t.library.headingLine2.split(" ").map((word, idx) => (
                <span key={idx} className="wpl-word-mask">
                  <span className="wpl-word">{word}</span>
                </span>
              ))}
            </h1>
            <p className="wpl-sub wpl-hero-fade">
              {t.library.subtitle}
            </p>

            <div className="wpl-hero-stats wpl-hero-fade">
              <div>
                <p className="wpl-stat-val">{String(papers.length).padStart(2, "0")}</p>
                <p className="wpl-stat-label">{t.library.monographsLabel}</p>
              </div>
              <div>
                <p className="wpl-stat-val">106</p>
                <p className="wpl-stat-label">{t.library.totalPagesLabel}</p>
              </div>
              <div>
                <p className="wpl-stat-val">{t.library.freeValue}</p>
                <p className="wpl-stat-label">{t.library.readSaveLabel}</p>
              </div>
            </div>
          </div>

          <div className="wpl-canvas-box" aria-hidden="true">
            <canvas ref={canvasRef} className="wpl-canvas" />
          </div>
        </header>

        <div className="wpl-toolbar">
          <div className="wpl-tabs" role="tablist" aria-label="Filter whitepapers">
            {categories.map((cat) => {
              const isActive = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setCategory(cat)}
                  className={`wpl-tab${isActive ? " is-active" : ""}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="wpl-topic-pill"
                      className="wpl-tab-pill"
                      transition={{ type: "spring", stiffness: 460, damping: 36 }}
                    />
                  )}
                  <span className="wpl-tab-text">
                    {cat === ALL_CATEGORY
                      ? t.library.allCategory
                      : localizedPapers.find((w) => w.rawCategory === cat)?.category ?? cat}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="wpl-count">
            {String(filtered.length).padStart(2, "0")}{" "}
            {filtered.length === 1 ? t.library.reportSingular : t.library.reportPlural}
          </p>
        </div>

        <section className="wpl-shelf" aria-label="Whitepaper library">
          {filtered.map((wp) => (
            <Link
              key={wp.code}
              href={`/whitepapers/${wp.slug}`}
              className="wpl-monograph"
            >
              <div className={`wpl-cover is-${wp.theme}`}>
                <div className="wpl-cover-pattern" aria-hidden="true" />
                <div className="wpl-cover-top">
                  <span>{t.library.researchLabel}</span>
                  <span>{wp.edition}</span>
                </div>
                <div>
                  <p className="wpl-cover-code">{wp.code}</p>
                  <p className="wpl-cover-ed">{wp.pages}</p>
                </div>
              </div>

              <div className="wpl-info">
                <div>
                  <div className="wpl-meta">
                    <span className="wpl-cat">{wp.category}</span>
                    <span className="wpl-pages">{wp.readTime}</span>
                  </div>
                  <h2 className="wpl-card-title">{wp.title}</h2>
                  <p className="wpl-abstract">{wp.abstract}</p>
                </div>

                <div className="wpl-foot">
                  <span className="wpl-cta">
                    <span>{t.library.readWhitepaper}</span>
                    {isRTL ? <ArrowUpLeft size={15} aria-hidden="true" /> : <ArrowUpRight size={15} aria-hidden="true" />}
                  </span>
                  <span className="wpl-pdf-tag">
                    <FileText size={13} aria-hidden="true" />
                    <span>{t.library.pdfReady}</span>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </section>
      </div>
    </div>
  );
}
