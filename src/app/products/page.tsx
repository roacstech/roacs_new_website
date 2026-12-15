import { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/common/Button";
import { ProductsMncHero } from "@/components/products/ProductsMncHero";
import { ProductsCtaThree } from "@/components/products/ProductsCtaThree";
import { ProductsCatalogView } from "@/components/products/ProductsCatalogView";
import { constructMetadata } from "@/lib/metadata";

export const metadata: Metadata = constructMetadata({
  title: "Enterprise Software Products & Platforms | Roacs Corporation",
  description:
    "Explore Roacs software products and AI platforms: EHS, PPE Detection, Accupose, Material Management, Leave Management System (LMS), and Asset Management (EAM).",
  path: "/products",
});

export default function ProductsOverviewPage() {
  return (
    <div style={{ backgroundColor: "#FAF9F6" }}>
      {/* MNC Enterprise Hero (Three.js + GSAP + Motion) */}
      <ProductsMncHero />

      {/* Color-Block Product Mosaic Grid */}
      <section
        id="product-suite"
        style={{
          backgroundColor: "#FAF9F6",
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
          <ProductsCtaThree>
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
                color: "#E2E8F0",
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
          </ProductsCtaThree>
        </Container>
      </section>
    </div>
  );
}
