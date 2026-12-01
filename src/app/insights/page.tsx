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

      {/* Hero section with sleek 3D architectural glass banner matching the blog cards */}
      <section
        style={{
          backgroundColor: "#F5F6FA",
          color: "var(--color-primary-navy, #101D35)",
          paddingTop: "4.5rem",
          paddingBottom: "4.5rem",
          minHeight: "320px",
          borderBottom: "1px solid rgba(15, 23, 42, 0.05)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background 2560x620 HD 3D architectural glass banner */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            zIndex: 1,
          }}
        >
          <Image
            src="/images/insights/insights-hero-glass-hd.jpg"
            alt="Architectural Crystal Glass Insights Banner"
            fill
            priority
            quality={100}
            sizes="100vw"
            style={{
              objectFit: "cover",
              objectPosition: "center center",
            }}
          />
          {/* Subtle top/bottom atmospheric blend into the card grid below */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0) 45%, rgba(243, 244, 248, 0.85) 100%)",
            }}
          />
        </div>

        <Container style={{ position: "relative", zIndex: 2 }}>
          <div style={{ maxWidth: "820px", margin: "0 auto", textAlign: "center" }}>
            <div style={{ marginBottom: "1.15rem" }}>
              <span
                style={{
                  backgroundColor: "rgba(237, 25, 24, 0.08)",
                  border: "1px solid rgba(237, 25, 24, 0.22)",
                  color: "#ED1918",
                  padding: "0.35rem 1.15rem",
                  borderRadius: "9999px",
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.45rem",
                  backdropFilter: "blur(8px)",
                }}
              >
                <span
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    backgroundColor: "#ED1918",
                  }}
                />
                Latest Insights
              </span>
            </div>
            <h1
              style={{
                fontSize: "clamp(2.1rem, 4.6vw, 3.25rem)",
                fontWeight: 800,
                color: "var(--color-primary-navy, #101D35)",
                marginBottom: "1rem",
                lineHeight: 1.18,
                letterSpacing: "-0.025em",
              }}
            >
              Technical viewpoints on building{" "}
              <span
                style={{
                  background: "linear-gradient(90deg, #ED1918 0%, #FF3B30 55%, #DC2626 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                software that scales.
              </span>
            </h1>
            <p
              style={{
                fontSize: "1.08rem",
                color: "#475569",
                lineHeight: 1.65,
                maxWidth: "660px",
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
