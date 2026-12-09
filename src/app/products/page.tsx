import { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/common/Button";
import { ProductsHero } from "@/components/products/ProductsHero";
import { ProductsCatalogView } from "@/components/products/ProductsCatalogView";
import { constructMetadata } from "@/lib/metadata";

export const metadata: Metadata = constructMetadata({
  title: "Enterprise Software Products & Platforms | Roacs Corporation",
  description:
    "Explore Roacs enterprise software platforms: Material Management, Leave Management System (LMS), and Enterprise Asset Management (EAM).",
  path: "/products",
});

export default function ProductsOverviewPage() {
  return (
    <div>
      {/* Full-Bleed Architectural Hero matching MaterialHero */}
      <ProductsHero />

      {/* Catalog Grid */}
      <section className="material-modules-section" id="product-suite">
        <Container wide>
          <div style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto 2.5rem" }}>
            <h2 className="material-modules-title">Three Purpose-Built Business Platforms</h2>
            <p className="material-modules-subtitle">
              Start with the operational platform you need today and connect adjacent workflows seamlessly across your organization.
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
