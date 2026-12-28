"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import type { DbCaseStudy } from "@/lib/content/caseStudies";
import { CASE_STUDIES_TRANSLATIONS } from "@/lib/translations/caseStudiesPage";
import "./CaseStudiesExperience.css";

interface CaseStudyEntry {
  num: string;
  slug: string;
  category: string;
  industry: string;
  title: string;
  description: string;
  outcome: string;
  image: string;
}

// Fresh domain imagery & completely anonymized (no client names or logos)
const CASE_STUDIES: CaseStudyEntry[] = [
  {
    num: "01",
    slug: "cazanoo-prefab-smart-housing",
    category: "Modular Architecture",
    industry: "Prefab & Smart Housing",
    title: "Smart Modular Housing & Configurator Platform",
    description:
      "Interactive digital commerce and engineering specification platform for modular smart construction.",
    outcome: "Sub-second mobile & desktop loads with streamlined buyer consultation routing.",
    image: "/images/case-studies/cs-housing.jpg",
  },
  {
    num: "02",
    slug: "a-and-b-impex-global-trade",
    category: "Trade Automation",
    industry: "Export & Global Logistics",
    title: "AI-Assisted Export Catalog & RFQ System",
    description:
      "Smart product search, structured international catalogs, and automated quotation workflows across time zones.",
    outcome: "Accelerated overseas quotation cycles and eliminated manual spec handoffs.",
    image: "/images/case-studies/cs-logistics.jpg",
  },
  {
    num: "03",
    slug: "ambit-triangle-industrial-safety",
    category: "Compliance & EHS",
    industry: "Industrial Manufacturing",
    title: "Industrial Safety & Compliance Platform",
    description:
      "Centralized occupational safety protocol libraries, emergency documentation, and job-site inspection tracking.",
    outcome: "Standardized compliance audits across sites with zero shift downtime.",
    image: "/images/case-studies/cs-safety.jpg",
  },
  {
    num: "04",
    slug: "bec-global-corporate-platform",
    category: "Enterprise Platform",
    industry: "Global Advisory & Commerce",
    title: "Global Corporate Advisory & Trade Portal",
    description:
      "Multilingual-ready enterprise headquarters engineered for international partner ecosystems and high trust.",
    outcome: "Seamless cross-border partner flows with strong accessibility and SEO.",
    image: "/images/case-studies/cs-enterprise.jpg",
  },
  {
    num: "05",
    slug: "clinical-posture-analytics-healthtech",
    category: "HealthTech AI",
    industry: "Healthcare Technology",
    title: "Clinical Posture & Biomechanical Analytics",
    description:
      "Biomechanical angle charts, longitudinal recovery tracking, and encrypted clinician reporting workflows.",
    outcome: "Accelerated clinical documentation workflows with strict tenant data isolation.",
    image: "/images/industries/ind-ai-v2.jpg",
  },
  {
    num: "06",
    slug: "abir-ayurveda-wellness-tech",
    category: "Digital Healthcare",
    industry: "Clinical Wellness",
    title: "Digital Clinical Wellness & Booking Portal",
    description:
      "Patient-first consultation scheduling, structured intake workflows, and holistic treatment indexing.",
    outcome: "Increased online appointment bookings while reducing first-visit intake friction.",
    image: "/images/industries/ind-healthcare-v2.jpg",
  },
  {
    num: "07",
    slug: "tetas-podcast-media-streaming",
    category: "Media Streaming",
    industry: "Digital Broadcasting",
    title: "High-Bitrate Audio Streaming & Distribution",
    description:
      "Persistent background playback, searchable transcripts, and automated multi-channel syndication.",
    outcome: "Buffer-free playback across fluctuating mobile networks and growing engagement.",
    image: "/images/services/web-app-development.jpg",
  },
];

const HERO_WORDS = [
  { text: "Built", accent: false },
  { text: "to", accent: false },
  { text: "deliver", accent: false },
  { text: "measurable", accent: false },
  { text: "outcomes.", accent: true },
];

interface CaseStudiesExperienceProps {
  studies?: DbCaseStudy[];
}

export function CaseStudiesExperience({ studies }: CaseStudiesExperienceProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { locale, isRTL } = useLanguage();
  const t = CASE_STUDIES_TRANSLATIONS[locale];
  const sourceStudies: DbCaseStudy[] =
    studies && studies.length > 0
      ? studies
      : CASE_STUDIES.map((s) => ({
          ...s,
          challenge: "",
          solution: "",
          results: [s.outcome],
          tags: [],
          bannerImage: s.image,
        }));

  const localizedStudies = sourceStudies.map((s) => {
    const dbLoc = s.translations?.[locale];
    const staticLoc = t.studies[s.slug];
    return {
      ...s,
      ...(staticLoc ?? {}),
      ...(locale === "en" && s.translations
        ? {
            category: s.category,
            industry: s.industry,
            title: s.title,
            description: s.description,
            outcome: s.outcome,
          }
        : {}),
      ...(dbLoc ?? {}),
    };
  });
  const featuredPanels = localizedStudies.slice(0, 5);
  const heroWords = [
    ...t.experience.headingLine1.split(" ").map((text) => ({ text, accent: false })),
    ...t.experience.headingLine2.split(" ").map((text) => ({ text, accent: false })),
    { text: t.experience.headingAccent, accent: true },
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const root = pageRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Hero kinetic word-by-word reveal
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.fromTo(".cse-eyebrow-line", { scaleX: 0 }, { scaleX: 1, duration: 0.7 })
        .fromTo(
          ".cse-word",
          { yPercent: 118 },
          { yPercent: 0, duration: 0.95, stagger: 0.07 },
          "-=0.45"
        )
        .from(
          ".cse-hero-lead",
          { y: 20, opacity: 0, duration: 0.75, ease: "power3.out" },
          "-=0.6"
        )
        .fromTo(
          ".cse-panel",
          { clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)", opacity: 0 },
          {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
            opacity: 1,
            duration: 1,
            stagger: 0.07,
            ease: "expo.inOut",
          },
          "-=0.55"
        );

      // Dossier row hairline draws + staggered reveals
      gsap.utils.toArray<HTMLElement>(".cse-rule").forEach((rule) => {
        gsap.fromTo(
          rule,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.9,
            ease: "expo.inOut",
            scrollTrigger: { trigger: rule.parentElement, start: "top 90%", once: true },
          }
        );
      });

      gsap.from(".cse-row", {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: { trigger: ".cse-dossier", start: "top 82%", once: true },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="cse-page">
      <section className="cse-hero">
        <div className="cse-wrap">
          <p className="cse-eyebrow">
            <span className="cse-eyebrow-line" aria-hidden="true" />
            <span>{t.experience.eyebrow}</span>
          </p>

          <div className="cse-hero-row">
            <h1 className="cse-hero-title">
              {heroWords.map((word, idx) => (
                <span key={idx} className="cse-word-mask">
                  <span className={`cse-word${word.accent ? " is-accent" : ""}`}>
                    {word.text}
                  </span>
                </span>
              ))}
            </h1>

            <p className="cse-hero-lead">
              {t.experience.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Interactive GSAP Expanding Panel Accordion */}
      <section className="cse-accordion-wrap" aria-label="Featured case studies">
        <div className="cse-wrap">
          <div className="cse-accordion">
            {featuredPanels.map((study, idx) => (
              <Link
                key={study.slug}
                href={`/case-studies/${study.slug}`}
                className={`cse-panel${activeIdx === idx ? " is-active" : ""}`}
                onMouseEnter={() => setActiveIdx(idx)}
                onFocus={() => setActiveIdx(idx)}
              >
                <img src={study.image} alt={study.title} className="cse-panel-img" />
                <div className="cse-panel-scrim" aria-hidden="true" />

                <span className="cse-panel-num">{study.num}</span>
                <span className="cse-panel-vertical" aria-hidden="true">
                  {study.category}
                </span>

                <div className="cse-panel-content">
                  <p className="cse-panel-cat">
                    {study.category} · {study.industry}
                  </p>
                  <h2 className="cse-panel-title">{study.title}</h2>
                  <p className="cse-panel-desc">{study.description}</p>
                  <span className="cse-panel-cta">
                    <span>{t.experience.exploreLabel}</span>
                    {isRTL ? <ArrowUpLeft size={15} aria-hidden="true" /> : <ArrowUpRight size={15} aria-hidden="true" />}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Clean Full-Width Dossier Index */}
      <section className="cse-dossier" aria-labelledby="cse-dossier-title">
        <div className="cse-wrap">
          <div className="cse-dossier-head">
            <h2 id="cse-dossier-title" className="cse-dossier-title">
              {t.experience.eyebrow}
            </h2>
            <p className="cse-dossier-count">
              {String(localizedStudies.length).padStart(2, "0")}
            </p>
            <span className="cse-rule" aria-hidden="true" />
          </div>

          <div>
            {localizedStudies.map((study) => (
              <Link key={study.slug} href={`/case-studies/${study.slug}`} className="cse-row">
                <span className="cse-row-num">{study.num}</span>

                <div>
                  <p className="cse-row-cat">
                    {study.category} · {study.industry}
                  </p>
                  <h3 className="cse-row-title">{study.title}</h3>
                </div>

                <p className="cse-row-outcome">{study.outcome}</p>

                <span className="cse-row-arrow" aria-hidden="true">
                  {isRTL ? <ArrowUpLeft size={17} /> : <ArrowUpRight size={17} />}
                </span>

                <span className="cse-rule" aria-hidden="true" />
                <span className="cse-row-active-rule" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
