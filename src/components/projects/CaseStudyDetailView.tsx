"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, ArrowUpLeft, ArrowUpRight } from "lucide-react";
import type { DbCaseStudy } from "@/lib/content/caseStudies";
import { useLanguage } from "@/lib/i18n";
import { CASE_STUDIES_TRANSLATIONS } from "@/lib/translations/caseStudiesPage";
import "./CaseStudyDetailView.css";

interface CaseStudyDetailViewProps {
  study: DbCaseStudy;
  prevStudy: DbCaseStudy;
  nextStudy: DbCaseStudy;
}

const CHAPTERS = [
  { id: "chapter-challenge", num: "01", label: "Challenge" },
  { id: "chapter-solution", num: "02", label: "Architecture" },
  { id: "chapter-stack", num: "03", label: "Capabilities" },
];

interface RelatedMoneyLink {
  type: "Service" | "Product" | "Industry";
  label: string;
  href: string;
}

const CASE_STUDY_RELATED_LINKS: Record<string, RelatedMoneyLink[]> = {
  "cazanoo-prefab-smart-housing": [
    { type: "Service", label: "Web Application Development", href: "/services/web-development" },
    { type: "Service", label: "UI/UX & Product Design", href: "/services/ui-ux-design" },
    { type: "Industry", label: "Prefab & Smart Housing", href: "/industries/smart-housing" },
  ],
  "a-and-b-impex-global-trade": [
    { type: "Service", label: "AI & Intelligent Automation", href: "/services/ai-solutions" },
    { type: "Service", label: "Custom Software Development", href: "/services/custom-software-development" },
    { type: "Industry", label: "Global Trade & Export", href: "/industries/global-trade" },
  ],
  "ambit-triangle-industrial-safety": [
    { type: "Product", label: "PPE Detection & Safety AI", href: "/products/ppe-detection" },
    { type: "Service", label: "Custom Software Development", href: "/services/custom-software-development" },
    { type: "Industry", label: "Industrial Safety & EHS", href: "/industries/industrial-safety" },
  ],
  "bec-global-corporate-platform": [
    { type: "Service", label: "Custom Software Development", href: "/services/custom-software-development" },
    { type: "Service", label: "Cloud Architecture & DevOps", href: "/services/cloud-devops" },
    { type: "Industry", label: "Enterprise SaaS Platforms", href: "/industries/enterprise-saas" },
  ],
  "clinical-posture-analytics-healthtech": [
    { type: "Product", label: "Accupose Posture AI", href: "/products/accupose" },
    { type: "Service", label: "Computer Vision & OCR", href: "/services/computer-vision-ocr" },
    { type: "Industry", label: "Healthcare & Wellness", href: "/industries/healthcare-wellness" },
  ],
  "abir-ayurveda-wellness-tech": [
    { type: "Service", label: "Web Application Development", href: "/services/web-development" },
    { type: "Service", label: "Mobile App Development", href: "/services/mobile-development" },
    { type: "Industry", label: "Healthcare & Wellness", href: "/industries/healthcare-wellness" },
  ],
  "tetas-podcast-media-streaming": [
    { type: "Service", label: "Web Application Development", href: "/services/web-development" },
    { type: "Service", label: "Cloud Architecture & DevOps", href: "/services/cloud-devops" },
    { type: "Industry", label: "Media & Streaming", href: "/industries/media-streaming" },
  ],
};

const DEFAULT_RELATED_LINKS: RelatedMoneyLink[] = [
  { type: "Service", label: "Custom Software Development", href: "/services/custom-software-development" },
  { type: "Service", label: "AI & Intelligent Automation", href: "/services/ai-solutions" },
  { type: "Product", label: "Enterprise AI Platforms", href: "/products" },
];

export function CaseStudyDetailView({
  study,
  prevStudy,
  nextStudy,
}: CaseStudyDetailViewProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  const [activeChapter, setActiveChapter] = useState(CHAPTERS[0].id);
  const { locale, isRTL } = useLanguage();
  const t = CASE_STUDIES_TRANSLATIONS[locale];
  const localizeCaseStudy = (cs: DbCaseStudy) => {
    const dbLoc = cs.translations?.[locale];
    const staticLoc = t.studies[cs.slug];
    return {
      ...cs,
      ...(staticLoc ?? {}),
      ...(locale === "en" && cs.translations
        ? {
            category: cs.category,
            industry: cs.industry,
            title: cs.title,
            description: cs.description,
            challenge: cs.challenge,
            solution: cs.solution,
            results: cs.results,
            tags: cs.tags,
          }
        : {}),
      ...(dbLoc ?? {}),
    };
  };
  const localizedStudy = localizeCaseStudy(study);
  const localizedPrev = localizeCaseStudy(prevStudy);
  const localizedNext = localizeCaseStudy(nextStudy);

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
            <Link href="/case-studies" className="csd-back">
              {isRTL ? <ArrowRight size={15} aria-hidden="true" /> : <ArrowLeft size={15} aria-hidden="true" />}
              <span>{t.detail.backToAll}</span>
            </Link>
          </div>

          <div className="csd-hero-grid">
            <div>
              <div className="csd-hero-kicker">
                <span className="csd-hero-num">{localizedStudy.num}</span>
                <span className="csd-cat-line" aria-hidden="true" />
                <span className="csd-cat">{localizedStudy.category}</span>
              </div>

              <h1 className="csd-title">
                {localizedStudy.title.split(" ").map((word, idx, arr) => (
                  <span key={idx} className="csd-word-mask">
                    <span className={`csd-word${idx === arr.length - 1 ? " is-last" : ""}`}>
                      {word}
                    </span>
                  </span>
                ))}
              </h1>
              <p className="csd-lead">{localizedStudy.description}</p>
            </div>

            <div className="csd-hero-ledger" aria-label="Case study overview">
              <div className="csd-ledger-row">
                <p className="csd-ledger-label">{t.detail.industryLabel}</p>
                <p className="csd-ledger-val">{localizedStudy.industry}</p>
              </div>
              <div className="csd-ledger-row">
                <p className="csd-ledger-label">{t.detail.categoryLabel}</p>
                <p className="csd-ledger-val">{localizedStudy.category}</p>
              </div>
              <div className="csd-ledger-row">
                <p className="csd-ledger-label">{t.detail.scopeLabel}</p>
                <p className="csd-ledger-val">{t.detail.scopeValue}</p>
              </div>
              <div className="csd-ledger-row">
                <p className="csd-ledger-label">{t.detail.statusLabel}</p>
                <p className="csd-ledger-val">{t.detail.statusValue}</p>
              </div>
            </div>
          </div>
        </header>

        <div className="csd-cover">
          <img src={study.image} alt={localizedStudy.title} />
        </div>

        {/* Sticky Chapter Narrative */}
        <section className="csd-story" aria-label="Case study details">
          <nav className="csd-rail" aria-label="Sections">
            {CHAPTERS.map((chapter, idx) => (
              <button
                key={chapter.id}
                type="button"
                onClick={() => scrollToChapter(chapter.id)}
                className={`csd-rail-item${activeChapter === chapter.id ? " is-active" : ""}`}
              >
                <span>{chapter.num}</span>
                {t.detail.chapters[idx] ?? chapter.label}
              </button>
            ))}
          </nav>

          <div className="csd-chapters">
            <div id="chapter-challenge" className="csd-chapter">
              <p className="csd-chapter-eyebrow">01 / {t.detail.challengeTitle}</p>
              <h2 className="csd-h2">
                {t.detail.challengeTitle.split(" ").map((word, idx) => (
                  <span key={idx} className="csd-word-mask">
                    <span className="csd-word">{word}</span>
                  </span>
                ))}
              </h2>
              <p className="csd-text">{localizedStudy.challenge}</p>
              <ul className="csd-points">
                {(localizedStudy.challengePoints && localizedStudy.challengePoints.length > 0
                  ? localizedStudy.challengePoints
                  : t.detail.challengePoints
                ).map((pt, idx) => (
                  <li key={idx}>{pt}</li>
                ))}
              </ul>
            </div>

            <div id="chapter-solution" className="csd-chapter">
              <p className="csd-chapter-eyebrow">02 / {t.detail.solutionTitle}</p>
              <h2 className="csd-h2">
                {t.detail.solutionTitle.split(" ").map((word, idx) => (
                  <span key={idx} className="csd-word-mask">
                    <span className="csd-word">{word}</span>
                  </span>
                ))}
              </h2>
              <p className="csd-text">{localizedStudy.solution}</p>
              <ul className="csd-points">
                {(localizedStudy.solutionPoints && localizedStudy.solutionPoints.length > 0
                  ? localizedStudy.solutionPoints
                  : t.detail.solutionPoints
                ).map((pt, idx) => (
                  <li key={idx}>{pt}</li>
                ))}
              </ul>
            </div>

            <div id="chapter-stack" className="csd-chapter">
              <p className="csd-chapter-eyebrow">03 / {t.detail.techLabel}</p>
              <h2 className="csd-h2">
                {t.detail.techLabel.split(" ").map((word, idx) => (
                  <span key={idx} className="csd-word-mask">
                    <span className="csd-word">{word}</span>
                  </span>
                ))}
              </h2>
              <p className="csd-text">
                {localizedStudy.capabilitiesText || t.detail.capabilitiesText}
              </p>
              <ul className="csd-points">
                {(localizedStudy.capabilitiesPoints && localizedStudy.capabilitiesPoints.length > 0
                  ? localizedStudy.capabilitiesPoints
                  : t.detail.capabilitiesPoints
                ).map((pt, idx) => (
                  <li key={idx}>{pt}</li>
                ))}
              </ul>
              <div className="csd-tags">
                {localizedStudy.tags.map((tag) => (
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
              <p className="csd-impact-eyebrow">{t.detail.resultsTitle}</p>
              <h2 id="csd-impact-title" className="csd-impact-title">
                {t.detail.resultsTitle.split(" ").map((word, idx) => (
                  <span key={idx} className="csd-word-mask">
                    <span className="csd-word">{word}</span>
                  </span>
                ))}
              </h2>
            </div>

            <Link href="/contact" className="csd-impact-cta">
              <span>{t.detail.ctaButton}</span>
              {isRTL ? <ArrowUpLeft size={15} aria-hidden="true" /> : <ArrowUpRight size={15} aria-hidden="true" />}
            </Link>
          </div>

          <div className="csd-outcomes-list">
            {localizedStudy.results.map((item, idx) => (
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

      {/* Related Services, Products & Industries (SEO internal linking) */}
      <section className="csd-related" aria-label={t.detail.relatedSectionAria}>
        <div className="csd-wrap">
          <p className="csd-related-eyebrow">{t.detail.relatedCapabilitiesLabel}</p>
          <div className="csd-related-grid">
            {(CASE_STUDY_RELATED_LINKS[study.slug] ?? DEFAULT_RELATED_LINKS).map((item) => (
              <Link key={item.href} href={item.href} className="csd-related-card">
                <span className="csd-related-type">{t.detail.relatedTypes[item.type]}</span>
                <span className="csd-related-title">
                  <span>{t.detail.relatedLabels[item.label] ?? item.label}</span>
                  {isRTL ? <ArrowUpLeft size={15} aria-hidden="true" /> : <ArrowUpRight size={15} aria-hidden="true" />}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Next Case Study Visual Teaser */}
      <section className="csd-next-section" aria-label="Next case study">
        <div className="csd-wrap">
          <Link href={`/case-studies/${localizedNext.slug}`} className="csd-next-card">
            <div>
              <p className="csd-next-label">
                <span>{t.detail.nextStudy}</span>
                {isRTL ? <ArrowLeft size={15} aria-hidden="true" /> : <ArrowRight size={15} aria-hidden="true" />}
              </p>
              <h2 className="csd-next-title">{localizedNext.title}</h2>
              <p className="csd-text">{localizedNext.description}</p>
            </div>

            <div className="csd-next-media">
              <img src={localizedNext.image} alt={localizedNext.title} loading="lazy" />
            </div>
          </Link>

          <Link href={`/case-studies/${localizedPrev.slug}`} className="csd-next-prev">
            {isRTL ? <ArrowRight size={14} aria-hidden="true" /> : <ArrowLeft size={14} aria-hidden="true" />}
            <span>{t.detail.prevStudy}: {localizedPrev.title}</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
