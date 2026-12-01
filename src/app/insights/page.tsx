import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/common/Container";
import { insightsData } from "@/data/insights";
import { constructMetadata } from "@/lib/metadata";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = constructMetadata({
  title: "Engineering Insights & Articles | Roacs Corporation",
  description: "Read technical articles and architecture perspectives from Roacs Corporation on modern web frameworks, cloud DevOps, and enterprise AI orchestration.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <div style={{ backgroundColor: "#FFFFFF" }}>

      {/* Hero section with clean, sharp whiteboard sketches & perfectly balanced visibility */}
      <section
        style={{
          backgroundColor: "#FFFFFF",
          color: "var(--color-primary-navy, #101D35)",
          paddingTop: "4.75rem",
          paddingBottom: "4.75rem",
          minHeight: "330px",
          borderBottom: "1px solid rgba(0, 0, 0, 0.08)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background high-res whiteboard doodles banner */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            zIndex: 1,
          }}
        >
          <Image
            src="/images/insights/insights-hero-whiteboard.jpg"
            alt="Engineering Concepts & Ideas Whiteboard"
            fill
            priority
            quality={100}
            sizes="100vw"
            style={{
              objectFit: "cover",
              objectPosition: "center 45%",
              opacity: 0.95,
            }}
          />
          {/* Gentle translucent central veil: text is 100% crisp while all surrounding doodles are clearly visible */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse at center, rgba(255, 255, 255, 0.82) 0%, rgba(255, 255, 255, 0.58) 45%, rgba(255, 255, 255, 0.15) 80%, rgba(255, 255, 255, 0.02) 100%)",
            }}
          />
        </div>

        <Container style={{ position: "relative", zIndex: 2 }}>
          <div style={{ maxWidth: "860px", margin: "0 auto", textAlign: "center" }}>
            <div style={{ marginBottom: "1.25rem" }}>
              <span
                style={{
                  backgroundColor: "var(--color-primary-navy, #101D35)",
                  color: "#FFFFFF",
                  padding: "0.35rem 1.35rem",
                  borderRadius: "9999px",
                  fontSize: "0.85rem",
                  fontWeight: 700,
                  display: "inline-block",
                  boxShadow: "0 4px 14px rgba(16, 29, 53, 0.18)",
                  letterSpacing: "0.02em",
                }}
              >
                Latest
              </span>
            </div>
            <h1
              style={{
                fontSize: "clamp(2.2rem, 5vw, 3.4rem)",
                fontWeight: 800,
                color: "var(--color-primary-navy, #101D35)",
                marginBottom: "1rem",
                lineHeight: 1.2,
                letterSpacing: "-0.02em",
              }}
            >
              Technical viewpoints on building software that scales.
            </h1>
            <p
              style={{
                fontSize: "1.125rem",
                color: "#475569",
                lineHeight: 1.6,
                maxWidth: "700px",
                margin: "0 auto",
                fontWeight: 500,
              }}
            >
              Insights into distributed architecture, database migrations, developer velocity, and pragmatic enterprise AI.
            </p>
          </div>
        </Container>
      </section>

      {/* Blog Cards Grid Section (Filter bar intentionally excluded per user instruction) */}
      <section className="insights-grid-section">
        <Container wide>
          <div className="insights-expand-grid">
            {insightsData.map((item, index) => (
              <Link
                key={item.id}
                href={`/insights/${item.slug}`}
                className="insight-expand-card"
                style={{ animationDelay: `${index * 0.07}s` }}
              >
                {/* Top Half: Cover Image */}
                <div className="insight-expand-media">
                  <Image
                    src={item.image || "/images/blog/blog-hd-1.jpg"}
                    alt={item.title}
                    fill
                    priority={index < 3}
                    quality={100}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 680px"
                    className="insight-expand-img"
                  />
                </div>

                {/* Bottom Expanding Content Panel */}
                <div className="insight-expand-panel">
                  <div className="insight-expand-top">
                    <div className="insight-expand-category">{item.category}</div>
                    <h3 className="insight-expand-title">{item.title}</h3>
                  </div>

                  {/* Revealed smoothly on hover as panel expands upward */}
                  <div className="insight-expand-body">
                    <p className="insight-expand-excerpt">{item.excerpt}</p>
                    <span className="insight-expand-cta">
                      <span>Learn more</span>
                      <ArrowRight size={15} className="insight-expand-arrow" />
                    </span>
                  </div>

                  {/* Pinned Footer Metadata */}
                  <div className="insight-expand-footer">
                    <span>{item.publishedDate}</span>
                    <span>{item.readTime}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
