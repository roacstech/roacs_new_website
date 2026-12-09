import { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/common/Button";
import { ProductsWaveBanner } from "@/components/products/ProductsWaveBanner";
import { ProductsCatalogView } from "@/components/products/ProductsCatalogView";
import { constructMetadata } from "@/lib/metadata";

export const metadata: Metadata = constructMetadata({
  title: "Enterprise Software Products & Platforms | Roacs Corporation",
  description:
    "Explore Roacs software products and AI platforms: Material Management, Leave Management System (LMS), Asset Management (EAM), Accupose, AI Knowledge Copilot, and Vision & Predictive AI.",
  path: "/products",
});

export default function ProductsOverviewPage() {
  return (
    <div>
      {/* Moving Wave Editorial Hero Band */}
      <ProductsWaveBanner />

      {/* Color-Block Product Mosaic Grid */}
      <section
        id="product-suite"
        style={{
          backgroundColor: "#F3F4F6",
          paddingTop: "clamp(3.75rem, 6vw, 5rem)",
          paddingBottom: "clamp(4.25rem, 7vw, 5.75rem)",
        }}
      >
        <Container wide>
          <div style={{ textAlign: "center", maxWidth: "860px", margin: "0 auto 2.75rem" }}>
            <h2
              style={{
                fontFamily: "var(--font-heading), sans-serif",
                fontSize: "clamp(1.85rem, 3.3vw, 2.55rem)",
                fontWeight: 800,
                color: "#091E42",
                letterSpacing: "-0.02em",
                lineHeight: 1.2,
                margin: "0 0 0.75rem 0",
              }}
            >
              Six Specialized Software &amp; AI Platforms
            </h2>
            <p
              style={{
                fontSize: "clamp(0.95rem, 1.15vw, 1.04rem)",
                color: "#475569",
                lineHeight: 1.6,
                margin: 0,
              }}
            >
              Creating business value at the intersection of enterprise workflows and modern AI engineering.
            </p>
          </div>

          <ProductsCatalogView />

          {/* Consultation CTA */}
          <div
            className="material-cta-card"
            style={{
              marginTop: "4.5rem",
              backgroundColor: "var(--color-primary-navy)",
              color: "#FFFFFF",
              borderRadius: "var(--radius-lg)",
              padding: "clamp(2rem, 5vw, 3.5rem) clamp(1.25rem, 4vw, 2.5rem)",
              textAlign: "center",
            }}
          >
            <h2
              style={{
                fontSize: "clamp(1.5rem, 3.8vw, 2rem)",
                fontWeight: 800,
                color: "#FFFFFF",
                marginBottom: "1rem",
                lineHeight: 1.25,
              }}
            >
              Need a tailored multi-product deployment?
            </h2>
            <p
              style={{
                fontSize: "clamp(0.925rem, 2vw, 1.05rem)",
                color: "var(--color-muted-blue)",
                maxWidth: "680px",
                margin: "0 auto 2rem auto",
                lineHeight: 1.6,
              }}
            >
              Speak with our solution architects to configure cloud hosting, custom ERP integrations, or dedicated enterprise licensing across departments.
            </p>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <Button
                href="/contact"
                variant="primary"
                size="md"
                icon={<ArrowRight size={18} />}
              >
                Request Enterprise Consultation
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
