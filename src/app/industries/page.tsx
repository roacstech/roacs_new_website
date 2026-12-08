import { Metadata } from "next";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/common/Button";
import { industriesData } from "@/data/industries";
import { IndustriesOrbitShowcase } from "@/components/industries/IndustriesOrbitShowcase";
import { constructMetadata } from "@/lib/metadata";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = constructMetadata({
  title: "Industries & Sector Expertise | Roacs Corporation",
  description: "Specialized software development and IT consulting for AI & Intelligent Systems, Prefab & Smart Housing, Global Trade, Industrial Safety, Healthcare, Media, and Enterprise SaaS.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <div>
      {/* 3D Rotating Industry Ecosystem Ring */}
      <IndustriesOrbitShowcase />

      {/* Industries Grid */}
      <section className="section section-light" id="industries-grid">
        <Container wide>
          <div className="grid-2">
            {industriesData.map((ind) => (
              <div
                key={ind.id}
                style={{
                  padding: "2.5rem",
                  borderRadius: "var(--radius-md)",
                  backgroundColor: "var(--color-bg-subtle)",
                  border: "1px solid var(--border-light)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <h3
                    style={{
                      fontSize: "1.5rem",
                      fontWeight: 700,
                      color: "var(--color-primary-navy)",
                      marginBottom: "1rem",
                    }}
                  >
                    {ind.name}
                  </h3>

                  <p
                    style={{
                      fontSize: "1rem",
                      color: "var(--color-text-secondary)",
                      lineHeight: 1.6,
                      marginBottom: "1.75rem",
                    }}
                  >
                    {ind.shortDescription}
                  </p>

                  <div style={{ marginBottom: "1.75rem" }}>
                    <div style={{ fontSize: "0.8rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--color-brand-accent)", marginBottom: "0.75rem" }}>
                      Key Architectural Capabilities
                    </div>
                    <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                      {ind.focusAreas.map((area, idx) => (
                        <li key={idx} style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.925rem", color: "var(--color-text-primary)" }}>
                          <CheckCircle2 size={16} color="var(--color-brand-accent)" />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div>
                  <Button href="/contact" variant="outline-navy" size="sm" icon={<ArrowRight size={14} />}>
                    Discuss Sector Requirements
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
