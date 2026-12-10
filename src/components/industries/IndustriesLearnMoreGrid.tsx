"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Container } from "@/components/common/Container";
import { industriesData, type IndustryItem } from "@/data/industries";
import { ArrowRight, CheckCircle2, X } from "lucide-react";

export function IndustriesLearnMoreGrid() {
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryItem | null>(null);

  return (
    <section
      id="industries-grid"
      aria-label="Learn more by industry"
      style={{
        background: "linear-gradient(180deg, #F1F4F8 0%, #FFFFFF 14%, #FFFFFF 100%)",
        borderTop: "1px solid rgba(15, 23, 42, 0.06)",
        paddingTop: "clamp(3.25rem, 6vw, 4.75rem)",
        paddingBottom: "clamp(4rem, 7vw, 5.75rem)",
        color: "#0F172A",
      }}
    >
      <Container wide>
        {/* Clean Editorial Heading */}
        <h2
          style={{
            fontFamily: "var(--font-heading), sans-serif",
            fontSize: "clamp(1.65rem, 2.5vw, 2.15rem)",
            fontWeight: 400,
            color: "#1E293B",
            letterSpacing: "-0.015em",
            lineHeight: 1.25,
            margin: "0 0 clamp(1.75rem, 3vw, 2.5rem) 0",
          }}
        >
          Learn more by industry
        </h2>

        {/* 3-Column Photo + Overlapping White Title Card Grid */}
        <div className="learn-more-industry-grid">
          {industriesData.map((ind) => (
            <button
              key={ind.id}
              type="button"
              onClick={() => setSelectedIndustry(ind)}
              className="industry-overlap-card"
              style={{
                background: "transparent",
                border: "none",
                padding: 0,
                textAlign: "left",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Rectangular Sector Photo */}
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: "clamp(195px, 18.5vw, 240px)",
                  overflow: "hidden",
                  backgroundColor: "#E2E8F0",
                  borderRadius: "2px",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={ind.coverImage}
                  alt={ind.name}
                  className="industry-overlap-img"
                  style={{
                    display: "block",
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center center",
                    transition: "transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                />
              </div>

              {/* Overlapping White Title Card */}
              <div
                className="industry-overlap-box"
                style={{
                  position: "relative",
                  zIndex: 2,
                  backgroundColor: "#FFFFFF",
                  margin: "-44px clamp(1rem, 2vw, 1.5rem) 0",
                  padding: "clamp(1.25rem, 2.2vw, 1.65rem) 1.25rem",
                  boxShadow: "0 12px 30px rgba(15, 23, 42, 0.08)",
                  borderRadius: "2px",
                  textAlign: "center",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                }}
              >
                <h3
                  style={{
                    fontSize: "1.06rem",
                    fontWeight: 500,
                    color: "#1E293B",
                    lineHeight: 1.35,
                    margin: 0,
                  }}
                >
                  {ind.name}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </Container>

      {/* Interactive Sector Details Modal when Clicking Any Industry Card */}
      {selectedIndustry && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedIndustry.name}
          onClick={() => setSelectedIndustry(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1000,
            backgroundColor: "rgba(15, 23, 42, 0.58)",
            backdropFilter: "blur(4px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1.25rem",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: "10px",
              maxWidth: "560px",
              width: "100%",
              overflow: "hidden",
              boxShadow: "0 24px 60px rgba(15, 23, 42, 0.28)",
            }}
          >
            <div style={{ position: "relative", height: "200px", width: "100%" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedIndustry.coverImage}
                alt={selectedIndustry.name}
                style={{
                  display: "block",
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
              <button
                type="button"
                onClick={() => setSelectedIndustry(null)}
                aria-label="Close sector details"
                style={{
                  position: "absolute",
                  top: "0.85rem",
                  right: "0.85rem",
                  width: "34px",
                  height: "34px",
                  borderRadius: "9999px",
                  border: "none",
                  backgroundColor: "rgba(15, 23, 42, 0.72)",
                  color: "#FFFFFF",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <X size={16} />
              </button>
            </div>

            <div style={{ padding: "1.75rem" }}>
              <h3
                style={{
                  fontSize: "1.4rem",
                  fontWeight: 700,
                  color: "#101D35",
                  margin: "0 0 0.65rem 0",
                }}
              >
                {selectedIndustry.name}
              </h3>
              <p
                style={{
                  fontSize: "0.95rem",
                  color: "#475569",
                  lineHeight: 1.65,
                  margin: "0 0 1.35rem 0",
                }}
              >
                {selectedIndustry.shortDescription}
              </p>

              <div
                style={{
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  color: "#9E1232",
                  marginBottom: "0.65rem",
                }}
              >
                Key Capabilities
              </div>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: "0 0 1.6rem 0",
                  display: "grid",
                  gap: "0.5rem",
                }}
              >
                {selectedIndustry.focusAreas.map((area) => (
                  <li
                    key={area}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.55rem",
                      fontSize: "0.9rem",
                      color: "#1E293B",
                      fontWeight: 500,
                    }}
                  >
                    <CheckCircle2 size={16} color="#9E1232" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.75rem" }}>
                <Link
                  href="/contact"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.45rem",
                    padding: "0.68rem 1.25rem",
                    borderRadius: "6px",
                    backgroundColor: "#ED1918",
                    color: "#FFFFFF",
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                >
                  <span>Discuss Sector Requirements</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .learn-more-industry-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.25rem 1.75rem;
        }
        @media (min-width: 640px) {
          .learn-more-industry-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 1024px) {
          .learn-more-industry-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        .industry-overlap-card:hover .industry-overlap-img {
          transform: scale(1.045);
        }
        .industry-overlap-card:hover .industry-overlap-box {
          transform: translateY(-4px);
          box-shadow: 0 18px 38px rgba(15, 23, 42, 0.13);
        }
      `}</style>
    </section>
  );
}
