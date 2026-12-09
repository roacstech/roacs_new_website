"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";

interface ServiceGridItem {
  id: string;
  title: string;
  href: string;
  image: string;
}

const SERVICES_GRID: ServiceGridItem[] = [
  {
    id: "custom-software",
    title: "CUSTOM SOFTWARE\nDEVELOPMENT",
    href: "/services/custom-software-development",
    image: "/images/services/custom-software.avif",
  },
  {
    id: "web-development",
    title: "WEB APPLICATION\nDEVELOPMENT",
    href: "/services/web-development",
    image: "/images/blog/insight-1-hd.jpg",
  },
  {
    id: "mobile-development",
    title: "MOBILE APP\nDEVELOPMENT",
    href: "/services/mobile-development",
    image: "/images/blog/insight-2-hd.jpg",
  },
  {
    id: "ai-solutions",
    title: "AI & INTELLIGENT\nAUTOMATION",
    href: "/services/ai-solutions",
    image: "/images/about/ai-cloud-solutions.jpg",
  },
  {
    id: "cloud-devops",
    title: "CLOUD & DEVOPS\nENGINEERING",
    href: "/services/cloud-devops",
    image: "/images/about/cloud-infrastructure.jpg",
  },
  {
    id: "ui-ux-design",
    title: "UI/UX & PRODUCT\nDESIGN",
    href: "/services/ui-ux-design",
    image: "/images/industries/ind-saas.jpg",
  },
  {
    id: "it-consultancy",
    title: "STRATEGIC IT\nCONSULTANCY",
    href: "/services/it-consultancy",
    image: "/images/services/it-strategy-consultancy.jpg",
  },
  {
    id: "material-management",
    title: "MATERIAL\nMANAGEMENT ERP",
    href: "/material-management",
    image: "/images/case-studies/cs-logistics.jpg",
  },
];

export function ServicesHoverGrid() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const hoveredService = SERVICES_GRID.find((s) => s.id === hoveredId) ?? null;

  return (
    <section
      aria-label="Our Core Services"
      style={{
        position: "relative",
        width: "100%",
        overflow: "hidden",
        backgroundColor: "#0D1520",
      }}
      onMouseLeave={() => setHoveredId(null)}
    >
      <style>{`
        .services-hover-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          position: relative;
          z-index: 2;
        }
        .services-hover-tile {
          position: relative;
          height: clamp(220px, 26vw, 320px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
          text-align: center;
          text-decoration: none;
          overflow: hidden;
          border-right: 1px solid rgba(255, 255, 255, 0.85);
          border-bottom: 1px solid rgba(255, 255, 255, 0.85);
        }
        .services-hover-tile:nth-child(4n) {
          border-right: none;
        }
        .services-hover-tile:nth-child(n + 5) {
          border-bottom: none;
        }
        @media (max-width: 1024px) {
          .services-hover-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .services-hover-tile:nth-child(2n) {
            border-right: none;
          }
          .services-hover-tile:nth-child(n + 5) {
            border-bottom: 1px solid rgba(255, 255, 255, 0.85);
          }
          .services-hover-tile:nth-child(n + 7) {
            border-bottom: none;
          }
        }
        @media (max-width: 600px) {
          .services-hover-grid {
            grid-template-columns: 1fr;
          }
          .services-hover-tile {
            border-right: none;
            height: 200px;
          }
          .services-hover-tile:nth-child(n + 7) {
            border-bottom: 1px solid rgba(255, 255, 255, 0.85);
          }
          .services-hover-tile:last-child {
            border-bottom: none;
          }
        }
      `}</style>

      {/* Full-Grid Smooth Pop-In Background Image on Hover */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none",
          overflow: "hidden",
        }}
      >
        {SERVICES_GRID.map((service) => {
          const isActive = hoveredService?.id === service.id;
          return (
            <div
              key={service.id}
              style={{
                position: "absolute",
                inset: 0,
                opacity: isActive ? 1 : 0,
                transform: isActive ? "scale(1.05)" : "scale(1)",
                transition:
                  "opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1), transform 1.4s cubic-bezier(0.22, 1, 0.36, 1)",
                willChange: "opacity, transform",
                zIndex: isActive ? 2 : 1,
              }}
            >
              <Image
                src={service.image}
                alt=""
                fill
                sizes="100vw"
                style={{ objectFit: "cover" }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "rgba(10, 18, 30, 0.38)",
                }}
              />
            </div>
          );
        })}
      </div>

      {/* 4x2 Service Tiles */}
      <div className="services-hover-grid">
        {SERVICES_GRID.map((service) => {
          const isHovered = hoveredId === service.id;
          const anyHovered = hoveredId !== null;

          return (
            <Link
              key={service.id}
              href={service.href}
              className="services-hover-tile"
              onMouseEnter={() => setHoveredId(service.id)}
              onFocus={() => setHoveredId(service.id)}
              onBlur={() => setHoveredId(null)}
            >
              {/* Individual Tile Default Background (fades out when any tile is hovered) */}
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: 0,
                  opacity: anyHovered ? 0 : 1,
                  transition: "opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
                  zIndex: 0,
                }}
              >
                <Image
                  src={service.image}
                  alt=""
                  fill
                  sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  style={{ objectFit: "cover" }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "rgba(11, 19, 32, 0.68)",
                  }}
                />
              </div>

              {/* Hovered Tile Red Tint Overlay */}
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundColor: "rgba(224, 25, 24, 0.68)",
                  opacity: isHovered ? 1 : 0,
                  transition: "opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
                  zIndex: 1,
                }}
              />

              {/* Centered Uppercase Title */}
              <span
                style={{
                  position: "relative",
                  zIndex: 2,
                  color: "#FFFFFF",
                  fontSize: "clamp(1rem, 1.35vw, 1.25rem)",
                  fontWeight: 400,
                  letterSpacing: "0.08em",
                  lineHeight: 1.4,
                  textTransform: "uppercase",
                  whiteSpace: "pre-line",
                  textShadow: "0 2px 12px rgba(0, 0, 0, 0.45)",
                }}
              >
                {service.title}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
