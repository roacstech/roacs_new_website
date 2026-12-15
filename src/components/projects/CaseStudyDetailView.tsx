"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { AnonymousCaseStudy } from "@/data/caseStudiesMeta";
import "./CaseStudyDetailView.css";

interface CaseStudyDetailViewProps {
  study: AnonymousCaseStudy;
  prevStudy: AnonymousCaseStudy;
  nextStudy: AnonymousCaseStudy;
}

const CHAPTERS = [
  { id: "chapter-challenge", num: "01", label: "Challenge" },
  { id: "chapter-solution", num: "02", label: "Architecture" },
  { id: "chapter-stack", num: "03", label: "Capabilities" },
];

export function CaseStudyDetailView({
  study,
  prevStudy,
  nextStudy,
}: CaseStudyDetailViewProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  const [activeChapter, setActiveChapter] = useState(CHAPTERS[0].id);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const root = pageRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Hero kinetic SplitText-style word reveal + ledger stagger
      const heroTl = gsap.timeline({ defaults: { ease: "expo.out" } });
      heroTl
        .from(".csd-hero-num", { y: 20, opacity: 0, duration: 0.65 })
        .fromTo(".csd-cat-line", { scaleX: 0 }, { scaleX: 1, duration: 0.6 }, "-=0.45")
        .fromTo(
          ".csd-title .csd-word",
          { yPercent: 120, skewY: 4 },
          { yPercent: 0, skewY: 0, duration: 0.95, stagger: 0.05 },
          "-=0.4"
        )
        .from(".csd-lead", { y: 18, opacity: 0, duration: 0.7, ease: "power3.out" }, "-=0.6")
        .from(
          ".csd-ledger-row",
          { y: 16, opacity: 0, duration: 0.6, stagger: 0.07, ease: "power3.out" },
          "-=0.55"
        );

      // Scroll-triggered word-by-word reveal on section headings
      gsap.utils.toArray<HTMLElement>(".csd-h2, .csd-impact-title").forEach((heading) => {
        const words = heading.querySelectorAll(".csd-word");
        if (words.length > 0) {
          gsap.fromTo(
            words,
            { yPercent: 115, skewY: 3 },
            {
              yPercent: 0,
              skewY: 0,
              duration: 0.85,
              stagger: 0.045,
              ease: "expo.out",
              scrollTrigger: { trigger: heading, start: "top 88%", once: true },
            }
          );
        }
      });

      // 3. Cover curtain wipe + scrubbed parallax
      const cover = root.querySelector<HTMLElement>(".csd-cover");
      const coverImg = root.querySelector<HTMLImageElement>(".csd-cover img");
      if (cover) {
        gsap.fromTo(
          cover,
          { clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)" },
          {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
            duration: 1.05,
            ease: "expo.inOut",
          }
        );
      }
      if (cover && coverImg) {
        gsap.fromTo(
          coverImg,
          { yPercent: -8, scale: 1.18 },
          {
            yPercent: 8,
            scale: 1.06,
            ease: "none",
            scrollTrigger: {
              trigger: cover,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.9,
            },
          }
        );
      }

      // 4. Spec bar line draw + stagger
      gsap.fromTo(
        ".csd-spec-rule",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.95,
          ease: "expo.inOut",
          scrollTrigger: { trigger: ".csd-specs", start: "top 90%", once: true },
        }
      );

      gsap.from(".csd-spec", {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: "power3.out",
        scrollTrigger: { trigger: ".csd-specs", start: "top 90%", once: true },
      });

      // 5. Sticky chapter scroll-spy
      CHAPTERS.forEach((chapter) => {
        const el = document.getElementById(chapter.id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 45%",
          onEnter: () => setActiveChapter(chapter.id),
          onEnterBack: () => setActiveChapter(chapter.id),
        });
      });

      // 5. Kinetic outcomes scrubbed line fills + row reveal
      gsap.utils.toArray<HTMLElement>(".csd-outcome-row").forEach((row) => {
        const bar = row.querySelector<HTMLElement>(".csd-outcome-progress");
        if (bar) {
          gsap.fromTo(
            bar,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: row,
                start: "top 88%",
                end: "top 45%",
                scrub: 0.7,
              },
            }
          );
        }

        gsap.from(row, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: { trigger: row, start: "top 90%", once: true },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const scrollToChapter = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    setActiveChapter(id);
  };

  return (
    <div ref={pageRef} className="csd-page">
      {/* Hero */}
      <div className="csd-wrap">
        <header className="csd-hero">
          <div className="csd-hero-top">
            <Link href="/projects" className="csd-back">
              <ArrowLeft size={15} aria-hidden="true" />
              <span>All Case Studies</span>
            </Link>
          </div>

          <div className="csd-hero-grid">
            <div>
              <div className="csd-hero-kicker">
                <span className="csd-hero-num">{study.num}</span>
                <span className="csd-cat-line" aria-hidden="true" />
                <span className="csd-cat">{study.category}</span>
              </div>

              <h1 className="csd-title">
                {study.title.split(" ").map((word, idx, arr) => (
                  <span key={idx} className="csd-word-mask">
                    <span className={`csd-word${idx === arr.length - 1 ? " is-last" : ""}`}>
                      {word}
                    </span>
                  </span>
                ))}
              </h1>
              <p className="csd-lead">{study.description}</p>
            </div>

            <div className="csd-hero-ledger" aria-label="Case study overview">
              <div className="csd-ledger-row">
                <p className="csd-ledger-label">Industry</p>
                <p className="csd-ledger-val">{study.industry}</p>
              </div>
              <div className="csd-ledger-row">
                <p className="csd-ledger-label">Domain</p>
                <p className="csd-ledger-val">{study.category}</p>
              </div>
              <div className="csd-ledger-row">
                <p className="csd-ledger-label">Scope</p>
                <p className="csd-ledger-val">End-to-End Delivery</p>
              </div>
              <div className="csd-ledger-row">
                <p className="csd-ledger-label">Status</p>
                <p className="csd-ledger-val">In Production</p>
              </div>
            </div>
          </div>
        </header>

        <div className="csd-cover">
          <img src={study.image} alt={study.title} />
        </div>

        {/* Sticky Chapter Narrative */}
        <section className="csd-story" aria-label="Case study details">
          <nav className="csd-rail" aria-label="Sections">
            {CHAPTERS.map((chapter) => (
              <button
                key={chapter.id}
                type="button"
                onClick={() => scrollToChapter(chapter.id)}
                className={`csd-rail-item${activeChapter === chapter.id ? " is-active" : ""}`}
              >
                <span>{chapter.num}</span>
                {chapter.label}
              </button>
            ))}
          </nav>

          <div className="csd-chapters">
            <div id="chapter-challenge" className="csd-chapter">
              <p className="csd-chapter-eyebrow">01 / Challenge</p>
              <h2 className="csd-h2">
                {"The Operational Challenge".split(" ").map((word, idx) => (
                  <span key={idx} className="csd-word-mask">
                    <span className="csd-word">{word}</span>
                  </span>
                ))}
              </h2>
              <p className="csd-text">{study.challenge}</p>
              <ul className="csd-points">
                <li>Fragmented workflows slowed down customer response and review cycles.</li>
                <li>High technical specifications needed clear, scannable presentation across devices.</li>
                <li>Performance bottlenecks hurt mobile engagement during peak traffic windows.</li>
                <li>Manual handoffs created unnecessary operational overhead for internal teams.</li>
              </ul>
            </div>

            <div id="chapter-solution" className="csd-chapter">
              <p className="csd-chapter-eyebrow">02 / Architecture</p>
              <h2 className="csd-h2">
                {"The Engineering Solution".split(" ").map((word, idx) => (
                  <span key={idx} className="csd-word-mask">
                    <span className="csd-word">{word}</span>
                  </span>
                ))}
              </h2>
              <p className="csd-text">{study.solution}</p>
              <ul className="csd-points">
                <li>Modular component architecture built for rapid updates and long-term scale.</li>
                <li>Optimized media delivery, caching layers, and responsive layout engineering.</li>
                <li>Clean API boundaries with validation, structured logging, and error handling.</li>
                <li>Role-aware access patterns and automated QA checks across critical user flows.</li>
              </ul>
            </div>

            <div id="chapter-stack" className="csd-chapter">
              <p className="csd-chapter-eyebrow">03 / Capabilities</p>
              <h2 className="csd-h2">
                {"Core Focus Areas".split(" ").map((word, idx) => (
                  <span key={idx} className="csd-word-mask">
                    <span className="csd-word">{word}</span>
                  </span>
                ))}
              </h2>
              <p className="csd-text">
                Engineered for reliability, maintainability, and seamless handoff to internal operations teams with clean documentation, automated quality gates, and clear observability.
              </p>
              <ul className="csd-points">
                <li>End-to-end architecture review and technical discovery blueprint.</li>
                <li>Accessible, responsive UI engineered for speed and clarity.</li>
                <li>Automated CI/CD deployment pipeline with zero-downtime releases.</li>
                <li>Complete handover documentation and operational runbooks.</li>
              </ul>
              <div className="csd-tags">
                {study.tags.map((tag) => (
                  <span key={tag} className="csd-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Light Kinetic Outcomes Band */}
      <section className="csd-impact" aria-labelledby="csd-impact-title">
        <div className="csd-wrap">
          <div className="csd-impact-head">
            <div>
              <p className="csd-impact-eyebrow">Verified Impact</p>
              <h2 id="csd-impact-title" className="csd-impact-title">
                {"Delivered Outcomes".split(" ").map((word, idx) => (
                  <span key={idx} className="csd-word-mask">
                    <span className="csd-word">{word}</span>
                  </span>
                ))}
              </h2>
            </div>

            <Link href="/contact" className="csd-impact-cta">
              <span>Start a Similar Build</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="csd-outcomes-list">
            {study.results.map((item, idx) => (
              <div key={idx} className="csd-outcome-row">
                <span className="csd-outcome-progress" aria-hidden="true" />
                <p className="csd-outcome-num">0{idx + 1}</p>
                <p className="csd-outcome-text">{item}</p>
                <span className="csd-outcome-mark" aria-hidden="true">
                  <ArrowUpRight size={16} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Next Case Study Visual Teaser */}
      <section className="csd-next-section" aria-label="Next case study">
        <div className="csd-wrap">
          <Link href={`/projects/${nextStudy.slug}`} className="csd-next-card">
            <div>
              <p className="csd-next-label">
                <span>Next Case Study</span>
                <ArrowRight size={15} aria-hidden="true" />
              </p>
              <h2 className="csd-next-title">{nextStudy.title}</h2>
              <p className="csd-text">{nextStudy.description}</p>
            </div>

            <div className="csd-next-media">
              <img src={nextStudy.image} alt={nextStudy.title} loading="lazy" />
            </div>
          </Link>

          <Link href={`/projects/${prevStudy.slug}`} className="csd-next-prev">
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Previous: {prevStudy.title}</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
