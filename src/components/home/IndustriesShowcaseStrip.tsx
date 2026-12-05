"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { RotatingWords } from "./RotatingWords";

interface IndustryPanel {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
}

const PANELS: IndustryPanel[] = [
  {
    id: "travel",
    number: "01",
    title: "Travels & Booking",
    description:
      "Booking engines, dynamic itinerary orchestration and seamless guest-facing platforms.",
    image: "/images/industries/ind-travel.jpg",
  },
  {
    id: "healthcare",
    number: "02",
    title: "Healthcare",
    description:
      "Internal tools, patient-facing applications and clinical workflow automation.",
    image: "/images/industries/ind-healthcare.jpg",
  },
  {
    id: "manufacturing",
    number: "03",
    title: "Manufacturing",
    description:
      "Industrial IoT dashboards, predictive maintenance and supply-chain automation.",
    image: "/images/industries/ind-manufacturing.jpg",
  },
  {
    id: "ai",
    number: "04",
    title: "AI & Intelligent Systems",
    description:
      "Domain LLM assistants, RAG pipelines and real-time computer vision systems.",
    image: "/images/industries/ind-ai.jpg",
  },
  {
    id: "saas",
    number: "05",
    title: "SaaS and Technology",
    description:
      "Product engineering and scalable cloud architecture for software companies.",
    image: "/images/industries/ind-saas.jpg",
  },
];

const TRANSFORM_WORDS = [
  "Transforms",
  "Grows",
  "Scales",
  "Empowers",
  "Accelerates",
];

export function IndustriesShowcaseStrip() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const [maxScroll, setMaxScroll] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const updateMetrics = () => {
      const desktop = window.innerWidth >= 1024;
      setIsDesktop(desktop);
      if (viewportRef.current && trackRef.current) {
        const overflow = trackRef.current.scrollWidth - viewportRef.current.clientWidth;
        setMaxScroll(overflow > 0 ? overflow : 0);
      }
    };

    updateMetrics();
    window.addEventListener("resize", updateMetrics);

    return () => {
      window.removeEventListener("resize", updateMetrics);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.45,
  });

  const trackX = useTransform(smoothProgress, [0, 1], [0, -maxScroll]);

  return (
    <section
      ref={sectionRef}
      id="industries-ribbon"
      aria-label="Industries We Work With"
      className={`ind-strip-section ${
        isDesktop && !shouldReduceMotion ? "is-sticky-desktop" : ""
      }`}
    >
      <div className="ind-strip-sticky">
        <div className="ind-strip-container">
          {/* Compact Editorial Header (Left Eyebrow + Centered Heading) */}
          <div
            className="ind-strip-header"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr auto 1fr",
              alignItems: "baseline",
              gap: "1rem",
              textAlign: "left",
            }}
          >
            <span
              style={{
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#64748B",
              }}
            >
              Industries We Work With
            </span>
            <h2
              className="ind-strip-heading"
              style={{ textAlign: "center", margin: 0 }}
            >
              Technology That{" "}
              <RotatingWords
                words={TRANSFORM_WORDS}
                variant="text-loop"
                color="#ED1918"
              />{" "}
              Businesses
            </h2>
            <div />
          </div>

          {/* 4-Visible Equal-Size Cards Viewport (Scroll-Pinned Horizontal Travel) */}
          <div ref={viewportRef} className="ind-strip-viewport">
            <motion.div
              ref={trackRef}
              className="ind-strip-track"
              style={
                isDesktop && !shouldReduceMotion
                  ? { x: trackX, willChange: "transform" }
                  : undefined
              }
            >
              {PANELS.map((panel) => {
                const isActive = activeId === panel.id;

                return (
                  <Link
                    key={panel.id}
                    href="/industries"
                    onMouseEnter={() => setActiveId(panel.id)}
                    onMouseLeave={() => setActiveId(null)}
                    onFocus={() => setActiveId(panel.id)}
                    onBlur={() => setActiveId(null)}
                    className={`ind-strip-panel ${isActive ? "is-active" : ""}`}
                  >
                    {/* Monochrome Background Photo */}
                    <div className="ind-strip-bg" aria-hidden="true">
                      <Image
                        src={panel.image}
                        alt={panel.title}
                        fill
                        quality={90}
                        sizes="(max-width: 640px) 82vw, (max-width: 1023px) 46vw, 340px"
                        className="ind-strip-img"
                      />
                      <div className="ind-strip-scrim" />
                    </div>

                    {/* Top Row: Index */}
                    <div className="ind-strip-top">
                      <span className="ind-strip-num">{panel.number}</span>
                    </div>

                    {/* Bottom Row: Title + Red Divider + Description */}
                    <div className="ind-strip-bottom">
                      <h3 className="ind-strip-title">{panel.title}</h3>
                      <span className="ind-strip-accent" aria-hidden="true" />
                      <p className="ind-strip-desc">{panel.description}</p>
                    </div>
                  </Link>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
