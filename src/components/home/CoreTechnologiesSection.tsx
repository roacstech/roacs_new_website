"use client";

import React from "react";
import { useLanguage } from "@/lib/i18n";
import { SERVICES_PAGE_TRANSLATIONS } from "@/lib/translations/servicesPage";

interface TechItem {
  name: string;
  iconUrl: string;
}

const TECH_ROWS: { category: string; items: TechItem[]; reverse?: boolean }[] = [
  {
    category: "Web & Databases",
    items: [
      {
        name: "Next.js",
        iconUrl: "/images/tech/nextjs.svg",
      },
      {
        name: "React",
        iconUrl: "/images/tech/react.svg",
      },
      {
        name: "Node.js",
        iconUrl: "/images/tech/nodejs.svg",
      },
      {
        name: "Express",
        iconUrl: "/images/tech/express.svg",
      },
      {
        name: "JavaScript",
        iconUrl: "/images/tech/javascript.svg",
      },
      {
        name: "TypeScript",
        iconUrl: "/images/tech/typescript.svg",
      },
      {
        name: "PostgreSQL",
        iconUrl: "/images/tech/postgresql.svg",
      },
      {
        name: "MongoDB",
        iconUrl: "/images/tech/mongodb.svg",
      },
      {
        name: "GraphQL",
        iconUrl: "/images/tech/graphql.svg",
      },
    ],
  },
  {
    category: "Mobile",
    reverse: true,
    items: [
      {
        name: "React Native",
        iconUrl: "/images/tech/react.svg",
      },
      {
        name: "Flutter",
        iconUrl: "/images/tech/flutter.svg",
      },
      {
        name: "Swift",
        iconUrl: "/images/tech/swift.svg",
      },
      {
        name: "Kotlin",
        iconUrl: "/images/tech/kotlin.svg",
      },
      {
        name: "Android",
        iconUrl: "/images/tech/android.svg",
      },
      {
        name: "Firebase",
        iconUrl: "/images/tech/firebase.svg",
      },
    ],
  },
  {
    category: "AI, APIs & Cloud",
    items: [
      {
        name: "Python",
        iconUrl: "/images/tech/python.svg",
      },
      {
        name: "FastAPI",
        iconUrl: "/images/tech/fastapi.svg",
      },
      {
        name: "PyTorch",
        iconUrl: "/images/tech/pytorch.svg",
      },
      {
        name: "TensorFlow",
        iconUrl: "/images/tech/tensorflow.svg",
      },
      {
        name: "AWS",
        iconUrl: "/images/tech/aws.svg",
      },
      {
        name: "Kubernetes",
        iconUrl: "/images/tech/kubernetes.svg",
      },
      {
        name: "Docker",
        iconUrl: "/images/tech/docker.svg",
      },
      {
        name: "Redis",
        iconUrl: "/images/tech/redis.svg",
      },
    ],
  },
];

export function CoreTechnologiesSection() {
  const { locale, isRTL } = useLanguage();
  const t = SERVICES_PAGE_TRANSLATIONS[locale].coreTech;

  return (
    <section
      aria-label={t.heading}
      style={{
        position: "relative",
        backgroundColor: "#FFFFFF",
        color: "#101D35",
        padding: "clamp(3.5rem, 6vw, 5rem) 0",
        overflow: "hidden",
      }}
    >
      <style>{`
        @keyframes tech-marquee-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes tech-marquee-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .tech-marquee-track {
          display: flex;
          align-items: center;
          width: max-content;
          will-change: transform;
        }
        .tech-marquee-group {
          display: flex;
          align-items: center;
          justify-content: space-around;
          min-width: 100vw;
          gap: clamp(2.5rem, 5vw, 4.5rem);
          padding-inline-end: clamp(2.5rem, 5vw, 4.5rem);
        }
        .tech-marquee-track.left {
          animation: tech-marquee-left 32s linear infinite;
        }
        .tech-marquee-track.right {
          animation: tech-marquee-right 34s linear infinite;
        }
        .tech-marquee-wrap:hover .tech-marquee-track {
          animation-play-state: paused;
        }
      `}</style>

      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 clamp(1.5rem, 5vw, 4.5rem)",
          marginBottom: "clamp(2rem, 4vw, 3rem)",
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-bona-nova), Georgia, serif',
            fontStyle: isRTL ? "normal" : "italic",
            fontSize: "1.05rem",
            color: "#64748B",
            marginBottom: "0.4rem",
          }}
        >
          {t.eyebrow}
        </div>
        <h2
          style={{
            fontFamily: 'var(--font-bona-nova), Georgia, serif',
            fontSize: "clamp(1.85rem, 3vw, 2.75rem)",
            fontWeight: 400,
            letterSpacing: isRTL ? "0" : "0.015em",
            textTransform: isRTL ? "none" : "uppercase",
            color: "#101D35",
            margin: 0,
            lineHeight: isRTL ? 1.25 : 1.02,
          }}
        >
          {t.heading}
        </h2>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "2.25rem" }}>
        {TECH_ROWS.map((row, rowIdx) => (
            <div key={row.category}>
              <div
                style={{
                  maxWidth: "1280px",
                  margin: "0 auto 0.85rem",
                  padding: "0 clamp(1.5rem, 5vw, 4.5rem)",
                  fontSize: "0.82rem",
                  fontWeight: 700,
                  letterSpacing: isRTL ? "0" : "0.12em",
                  textTransform: isRTL ? "none" : "uppercase",
                  color: "#A81010",
                }}
              >
                {t.categories[rowIdx] ?? row.category}
              </div>

              <div
                className="tech-marquee-wrap"
                dir="ltr"
                style={{
                  position: "relative",
                  width: "100%",
                  overflow: "hidden",
                  maskImage:
                    "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
                  WebkitMaskImage:
                    "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
                }}
              >
                <div
                  className={`tech-marquee-track ${row.reverse ? "right" : "left"}`}
                >
                  {[0, 1].map((copyIdx) => (
                    <div
                      key={`${row.category}-copy-${copyIdx}`}
                      className="tech-marquee-group"
                      aria-hidden={copyIdx === 1 ? true : undefined}
                    >
                      {row.items.map((tech) => (
                        <div
                          key={`${row.category}-${copyIdx}-${tech.name}`}
                          title={tech.name}
                          style={{
                            display: "inline-flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "0.5rem",
                            backgroundColor: "transparent",
                            padding: "0.35rem 0",
                          }}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={tech.iconUrl}
                            alt={copyIdx === 1 ? "" : tech.name}
                            width={44}
                            height={44}
                            loading="lazy"
                            decoding="async"
                            style={{
                              height: "44px",
                              width: "44px",
                              objectFit: "contain",
                              display: "block",
                            }}
                          />
                          <span
                            style={{
                              fontFamily: "var(--font-sans)",
                              fontSize: "0.82rem",
                              fontWeight: 500,
                              color: "#334155",
                              letterSpacing: "0.02em",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {tech.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
        ))}
      </div>
    </section>
  );
}
