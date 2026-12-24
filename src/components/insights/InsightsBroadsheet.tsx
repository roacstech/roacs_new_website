"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { insightsData } from "@/data/insights";
import type { DbInsightItem } from "@/lib/content/insights";
import { useLanguage } from "@/lib/i18n";
import { INSIGHTS_PAGE_TRANSLATIONS } from "@/lib/translations/insightsPage";
import "./InsightsBroadsheet.css";

const ALL_TOPIC = "All";

interface InsightsBroadsheetProps {
  items?: DbInsightItem[];
}

export function InsightsBroadsheet({ items = insightsData }: InsightsBroadsheetProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [topic, setTopic] = useState(ALL_TOPIC);
  const { locale, isRTL } = useLanguage();
  const t = INSIGHTS_PAGE_TRANSLATIONS[locale];

  const localizedInsights = useMemo(
    () =>
      items.map((item) => {
        const dbLoc = item.translations?.[locale];
        const staticLoc = t.items[item.slug];
        return {
          ...item,
          ...(staticLoc ?? {}),
          ...(locale === "en" && item.translations
            ? {
                title: item.title,
                excerpt: item.excerpt,
                category: item.category,
                readTime: item.readTime,
                publishedDate: item.publishedDate,
              }
            : {}),
          ...(dbLoc ?? {}),
          rawCategory: item.category,
        };
      }),
    [items, locale, t]
  );

  const topics = useMemo(
    () => [ALL_TOPIC, ...Array.from(new Set(items.map((i) => i.category)))],
    [items]
  );

  const filtered = useMemo(
    () =>
      topic === ALL_TOPIC
        ? localizedInsights
        : localizedInsights.filter((i) => i.rawCategory === topic),
    [topic, localizedInsights]
  );

  // Interactive 3D orbital particle mesh canvas (lightweight 60fps Three.js-style hero backdrop)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let width = 0;
    let height = 0;
    const mouse = { x: 0.7, y: 0.5, tx: 0.7, ty: 0.5 };

    const particles = Array.from({ length: 68 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00045,
      vy: (Math.random() - 0.5) * 0.00045,
      r: 1.4 + Math.random() * 1.8,
      accent: Math.random() < 0.22,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.tx = (e.clientX - rect.left) / Math.max(1, rect.width);
      mouse.ty = (e.clientY - rect.top) / Math.max(1, rect.height);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      const pts = particles.map((p) => {
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > 1) p.vx *= -1;
          if (p.y < 0 || p.y > 1) p.vy *= -1;
        }
        return {
          px: p.x * width + (mouse.x - 0.5) * 26 * (p.r / 2.2),
          py: p.y * height + (mouse.y - 0.5) * 20 * (p.r / 2.2),
          r: p.r,
          accent: p.accent,
        };
      });

      const maxDist = 145;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].px - pts[j].px;
          const dy = pts[i].py - pts[j].py;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.22;
            ctx.strokeStyle =
              pts[i].accent || pts[j].accent
                ? `rgba(168, 16, 16, ${alpha * 1.4})`
                : `rgba(11, 21, 40, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(pts[i].px, pts[i].py);
            ctx.lineTo(pts[j].px, pts[j].py);
            ctx.stroke();
          }
        }
      }

      pts.forEach((p) => {
        ctx.fillStyle = p.accent ? "rgba(168, 16, 16, 0.85)" : "rgba(11, 21, 40, 0.42)";
        ctx.beginPath();
        ctx.arc(p.px, p.py, p.r, 0, Math.PI * 2);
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

  // GSAP ScrollTrigger clip-path wipes & scrubbed image parallax
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const root = pageRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const heroTl = gsap.timeline({ defaults: { ease: "expo.out" } });
      heroTl
        .from(".ib-hero-kicker", { y: 16, opacity: 0, duration: 0.6 })
        .fromTo(
          ".ib-hero-title .ib-word",
          { yPercent: 120, skewY: 4 },
          { yPercent: 0, skewY: 0, duration: 0.92, stagger: 0.06 },
          "-=0.35"
        )
        .from(".ib-hero-sub, .ib-hero-actions", { y: 20, opacity: 0, duration: 0.72, stagger: 0.08, ease: "power3.out" }, "-=0.55");

      const rows = gsap.utils.toArray<HTMLElement>(".ib-row");
      rows.forEach((row) => {
        const media = row.querySelector<HTMLElement>(".ib-row-media");
        const img = row.querySelector<HTMLImageElement>(".ib-row-media img");
        const copy = row.querySelectorAll(".ib-row-copy > *");

        if (media) {
          gsap.fromTo(
            media,
            { clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)" },
            {
              clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
              duration: 1,
              ease: "expo.inOut",
              scrollTrigger: { trigger: row, start: "top 88%", once: true },
            }
          );
        }

        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -10, scale: 1.2 },
            {
              yPercent: 10,
              scale: 1.08,
              ease: "none",
              scrollTrigger: {
                trigger: row,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.85,
              },
            }
          );
        }

        gsap.from(copy, {
          y: 24,
          opacity: 0,
          duration: 0.7,
          stagger: 0.07,
          ease: "power3.out",
          scrollTrigger: { trigger: row, start: "top 86%", once: true },
        });
      });

      ScrollTrigger.refresh();
    }, pageRef);

    return () => ctx.revert();
  }, [topic]);

  return (
    <div ref={pageRef} className="ib-page">
      {/* Interactive 3D Particle Network Hero */}
      <header className="ib-hero">
        <canvas ref={canvasRef} className="ib-canvas" aria-hidden="true" />
        <div className="ib-hero-scrim" aria-hidden="true" />

        <div className="ib-wrap">
          <div className="ib-hero-inner">
            <p className="ib-hero-kicker">{t.broadsheet.kicker}</p>
            <h1 className="ib-hero-title">
              {t.broadsheet.headingLine1.split(" ").map((word, idx) => (
                <span key={idx} className="ib-word-mask">
                  <span className="ib-word">{word}</span>
                </span>
              ))}
              <br />
              {t.broadsheet.headingLine2.split(" ").map((word, idx) => (
                <span key={idx} className="ib-word-mask">
                  <span className="ib-word">{word}</span>
                </span>
              ))}
            </h1>
            <p className="ib-hero-sub">
              {t.broadsheet.subtitle}
            </p>

            <div className="ib-hero-actions">
              <a href="#insights-list" className="ib-hero-cta">
                <span>{t.broadsheet.exploreCta}</span>
                <ArrowDown size={15} aria-hidden="true" />
              </a>
              <span className="ib-hero-meta">
                {String(items.length).padStart(2, "0")} {t.broadsheet.publishedSuffix}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Motion layoutId Filter Bar + GSAP Alternating Parallax Showcase */}
      <section id="insights-list" className="ib-body" aria-label="Insights showcase">
        <div className="ib-wrap">
          <div className="ib-toolbar">
            <div className="ib-tabs" role="tablist" aria-label="Filter insights">
              {topics.map((top) => {
                const isActive = topic === top;
                return (
                  <button
                    key={top}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setTopic(top)}
                    className={`ib-tab${isActive ? " is-active" : ""}`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="ib-topic-pill"
                        className="ib-tab-pill"
                        transition={{ type: "spring", stiffness: 460, damping: 36 }}
                      />
                    )}
                    <span className="ib-tab-text">
                      {top === ALL_TOPIC
                        ? t.broadsheet.allTopic
                        : localizedInsights.find((i) => i.rawCategory === top)?.category ?? top}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="ib-count">
              {String(filtered.length).padStart(2, "0")}{" "}
              {filtered.length === 1 ? t.broadsheet.briefingSingular : t.broadsheet.briefingPlural}
            </p>
          </div>

          <div className="ib-rows">
            {filtered.map((item, idx) => (
              <Link
                key={item.id}
                href={`/insights/${item.slug}`}
                className={`ib-row${idx % 2 === 1 ? " is-flipped" : ""}`}
              >
                <div className="ib-row-media">
                  <span className="ib-row-num">{String(idx + 1).padStart(2, "0")}</span>
                  <img
                    src={item.image || "/images/services/web-app-development.jpg"}
                    alt={item.title}
                    loading={idx === 0 ? "eager" : "lazy"}
                  />
                </div>

                <div className="ib-row-copy">
                  <div className="ib-row-meta">
                    <span className="ib-cat">{item.category}</span>
                    <span>·</span>
                    <span>{item.publishedDate}</span>
                    <span>·</span>
                    <span>{item.readTime}</span>
                  </div>

                  <h2 className="ib-row-title">{item.title}</h2>
                  <p className="ib-row-excerpt">{item.excerpt}</p>

                  <span className="ib-row-cta">
                    <span>{t.broadsheet.readBriefing}</span>
                    {isRTL ? <ArrowUpLeft size={15} aria-hidden="true" /> : <ArrowUpRight size={15} aria-hidden="true" />}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
