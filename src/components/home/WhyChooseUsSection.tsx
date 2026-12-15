"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Search, Smartphone, Code2, BrainCircuit, Layers, Quote } from "lucide-react";
import { geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import worldData from "world-atlas/countries-110m.json";

const AOS_EASE = [0.25, 0.46, 0.45, 0.94] as const;

const CARDS = [
  {
    num: "01",
    title: "Intelligent AI Solutions",
    description:
      "Domain-specific LLM & RAG systems, intelligent workflows, and zero-downtime cloud infrastructure hardened for enterprise.",
    href: "/services/ai-solutions",
    image: "/images/industries/ind-ai.jpg",
    icon: BrainCircuit,
  },
  {
    num: "02",
    title: "Next-Gen Web Solutions",
    description:
      "High-performance web applications and multi-tenant SaaS portals engineered with Next.js for speed, SEO, and global scale.",
    href: "/services/web-development",
    image: "/images/industries/ind-saas.jpg",
    icon: Code2,
  },
  {
    num: "03",
    title: "Mobile Technology",
    description:
      "Native and cross-platform iOS & Android applications built for offline resilience, biometric security, and fluid user experiences.",
    href: "/services/mobile-development",
    image: "/images/industries/ind-healthcare.jpg",
    icon: Smartphone,
  },
  {
    num: "04",
    title: "Enterprise Software Systems",
    description:
      "Tailored ERP integrations, legacy modernization, and mission-critical backend architectures designed for long-term reliability.",
    href: "/services/custom-software-development",
    image: "/images/industries/ind-manufacturing.jpg",
    icon: Layers,
  },
];

const TESTIMONIALS = [
  {
    quote:
      "We are very fortunate to have chosen Roacs Corporation to engineer our enterprise platform. The creative process, technical depth, and ongoing support exceeded every expectation.",
    author: "Marcus Vance, US",
  },
  {
    quote:
      "Their customer service, architectural know-how, and accountability on our digital transformation project were unmatched. Our team could not be more satisfied.",
    author: "Elena Rostova, Chile",
  },
];

export function WhyChooseUsSection() {
  const shouldReduceMotion = useReducedMotion();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const currentTestimonial = TESTIMONIALS[testimonialIdx];

  const worldMapPaths = useMemo(() => {
    const topology = worldData as unknown as Topology<{
      countries: GeometryCollection;
    }>;
    const geojson = feature(topology, topology.objects.countries);
    const filtered = geojson.features.filter((f) => String(f.id) !== "010");
    const projection = geoNaturalEarth1().scale(125).translate([300, 160]);
    const pathGen = geoPath().projection(projection);
    return filtered.map((f, i) => ({
      id: String(f.id ?? i),
      d: pathGen(f) ?? "",
    }));
  }, []);

  return (
    <section
      aria-label="Why Choose Us"
      style={{
        position: "relative",
        backgroundColor: "#0B111C",
        backgroundImage:
          "linear-gradient(rgba(9, 14, 24, 0.58), rgba(9, 14, 24, 0.72)), url('/images/services/cybersecurity.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        color: "#FFFFFF",
        padding: "clamp(4.5rem, 8vw, 6.5rem) clamp(1.5rem, 5vw, 4.5rem)",
        overflowX: "clip",
      }}
    >
      <div
        className="why-choose-grid"
        style={{
          maxWidth: "1380px",
          margin: "0 auto",
          display: "grid",
          alignItems: "center",
          gap: "clamp(2rem, 4vw, 3.5rem)",
        }}
      >
        <style>{`
          .why-choose-grid {
            grid-template-columns: 0.8fr 1.2fr;
          }
          @media (max-width: 1024px) {
            .why-choose-grid {
              grid-template-columns: 1fr;
            }
          }
        `}</style>
        {/* Left Column: Why Choose Us + Clean Testimonial */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "0px 0px -120px 0px" }}
          transition={{ duration: 0.9, ease: AOS_EASE }}
        >
          <div
            style={{
              fontFamily: '"Cormorant Garamond", Georgia, serif',
              fontStyle: "italic",
              fontSize: "1.05rem",
              fontWeight: 400,
              color: "rgba(255, 255, 255, 0.78)",
              marginBottom: "0.65rem",
            }}
          >
            Why Us
          </div>

          <h2
            style={{
              fontFamily: '"Bebas Neue", var(--font-heading), sans-serif',
              fontSize: "clamp(2rem, 3.2vw, 2.85rem)",
              fontWeight: 400,
              lineHeight: 1.04,
              letterSpacing: "0.015em",
              textTransform: "uppercase",
              color: "#FFFFFF",
              margin: "0 0 1.25rem",
              paddingLeft: "1rem",
              borderLeft: "4px solid #FFFFFF",
              position: "relative",
            }}
          >
            We deal with the aspects of professional IT Services
          </h2>

          <p
            style={{
              fontSize: "0.96rem",
              lineHeight: 1.72,
              color: "rgba(255, 255, 255, 0.82)",
              margin: "0 0 2.25rem",
            }}
          >
            We deliver top-notch quality assistance for all IT services. A dedicated
            and inquisitive team of engineers gives you the confidence to focus on
            running your business, backed by 24/7 support and scalable architecture.
          </p>

          {/* Clean Transparent Testimonial Carousel Card with World Map Watermark */}
          <div
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.1)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              color: "#FFFFFF",
              borderRadius: "0px",
              padding: "1.25rem 1.5rem",
              boxShadow: "0 14px 34px rgba(0, 0, 0, 0.3)",
              position: "relative",
              overflow: "hidden",
              height: "215px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            {/* Real World Map Watermark */}
            <svg
              aria-hidden="true"
              viewBox="0 0 600 300"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                opacity: 0.16,
                pointerEvents: "none",
                fill: "#FFFFFF",
                zIndex: 0,
              }}
            >
              {worldMapPaths.map((c) => (
                <path key={c.id} d={c.d} />
              ))}
            </svg>

            <div
              style={{
                position: "relative",
                zIndex: 1,
                color: "#A81010",
                marginBottom: "0.75rem",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Quote size={20} fill="#A81010" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={testimonialIdx}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.45, ease: AOS_EASE }}
                style={{ position: "relative", zIndex: 1 }}
              >
                <p
                  style={{
                    fontSize: "0.92rem",
                    lineHeight: 1.6,
                    color: "rgba(255, 255, 255, 0.9)",
                    margin: "0 0 1rem",
                  }}
                >
                  {currentTestimonial.quote}
                </p>

                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <div
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "9999px",
                      backgroundColor: "#A81010",
                      color: "#FFFFFF",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700,
                      fontSize: "0.95rem",
                      flexShrink: 0,
                    }}
                  >
                    {currentTestimonial.author.charAt(0)}
                  </div>
                  <div>
                    <div style={{ fontSize: "0.88rem", fontWeight: 700, color: "#FFFFFF" }}>
                      {currentTestimonial.author.split(",")[0]}
                    </div>
                    <div style={{ fontSize: "0.78rem", color: "rgba(255, 255, 255, 0.7)" }}>
                      Enterprise Partner Â· {currentTestimonial.author.split(",")[1]?.trim() || "Global"}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Right Column: 2x2 Cards with 900ms Reveal + Slow Zoom-Out Hover */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {CARDS.map((card, idx) => {
            const Icon = card.icon;
            const isHovered = hoveredIdx === idx;

            return (
              <motion.div
                key={card.num}
                initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "0px 0px -120px 0px" }}
                transition={{ duration: 0.9, delay: idx * 0.14, ease: AOS_EASE }}
              >
                <Link
                  href={card.href}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onFocus={() => setHoveredIdx(idx)}
                  onBlur={() => setHoveredIdx(null)}
                  style={{
                    position: "relative",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    height: "220px",
                    padding: "1.45rem 1.6rem",
                    backgroundColor: "#1B3B78",
                    border: isHovered
                      ? "1px solid rgba(147, 197, 253, 0.65)"
                      : "1px solid rgba(255, 255, 255, 0.08)",
                    borderRadius: "0px",
                    textDecoration: "none",
                    color: "#FFFFFF",
                    overflow: "hidden",
                    boxShadow: isHovered
                      ? "0 18px 40px rgba(0, 0, 0, 0.45)"
                      : "0 10px 24px rgba(0, 0, 0, 0.25)",
                    transition: "border-color 0.7s ease, box-shadow 0.7s ease",
                  }}
                >
                  {/* Hover Background Image with Slow Zoom-Out Effect */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      inset: 0,
                      opacity: isHovered ? 1 : 0,
                      transform: isHovered ? "scale(1)" : "scale(1.14)",
                      transition:
                        "opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1), transform 1.4s cubic-bezier(0.22, 1, 0.36, 1)",
                      willChange: "opacity, transform",
                      zIndex: 0,
                    }}
                  >
                    <Image
                      src={card.image}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      style={{ objectFit: "cover" }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(180deg, rgba(20, 42, 88, 0.38) 0%, rgba(14, 28, 60, 0.68) 100%)",
                      }}
                    />
                  </div>

                  {/* Top Row: Icon Circle + Watermark Number */}
                  <div
                    style={{
                      position: "relative",
                      zIndex: 1,
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      marginBottom: "1.15rem",
                    }}
                  >
                    <div
                      style={{
                        width: "54px",
                        height: "54px",
                        borderRadius: "9999px",
                        backgroundColor: isHovered ? "#1B3B78" : "#A81010",
                        color: "#FFFFFF",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "background-color 0.7s ease",
                      }}
                    >
                      <Icon size={24} />
                    </div>

                    <span
                      style={{
                        fontSize: "3.75rem",
                        fontWeight: 800,
                        lineHeight: 0.9,
                        color: isHovered
                          ? "rgba(30, 64, 135, 0.95)"
                          : "rgba(15, 34, 74, 0.65)",
                        textShadow: isHovered
                          ? "0 6px 16px rgba(0, 0, 0, 0.72)"
                          : "0 4px 10px rgba(0, 0, 0, 0.35)",
                        transition: "color 0.7s ease, text-shadow 0.7s ease",
                      }}
                    >
                      {card.num}
                    </span>
                  </div>

                  {/* Bottom Row: Title + Description */}
                  <div style={{ position: "relative", zIndex: 1 }}>
                    <h3
                      style={{
                        margin: "0 0 0.55rem",
                        fontSize: "1.15rem",
                        fontWeight: 700,
                        color: "#FFFFFF",
                        textShadow: isHovered ? "0 2px 8px rgba(0, 0, 0, 0.6)" : "none",
                      }}
                    >
                      {card.title}
                    </h3>
                    <p
                      style={{
                        margin: 0,
                        fontSize: "0.86rem",
                        lineHeight: 1.58,
                        color: "rgba(255, 255, 255, 0.9)",
                        textShadow: isHovered ? "0 1px 6px rgba(0, 0, 0, 0.55)" : "none",
                      }}
                    >
                      {card.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
