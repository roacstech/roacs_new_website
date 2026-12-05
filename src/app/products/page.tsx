import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/common/Button";
import { ProductsCatalogView } from "@/components/products/ProductsCatalogView";
import { constructMetadata } from "@/lib/metadata";

export const metadata: Metadata = constructMetadata({
  title: "Enterprise Software Products & Platforms | Roacs Corporation",
  description:
    "Explore Roacs enterprise software platforms: Material Management, Learning Management System (LMS), Asset Management (EAM), HRMS & Payroll, Smart CRM, and Cloud ERP & Billing.",
  path: "/products",
});

export default function ProductsOverviewPage() {
  return (
    <div>
      {/* Dark Architectural Hero */}
      <section
        style={{
          background:
            "radial-gradient(ellipse at top right, rgba(158, 18, 50, 0.22) 0%, rgba(16, 29, 53, 1) 55%, #0B111A 100%)",
          color: "#FFFFFF",
          paddingTop: "clamp(6.5rem, 11vw, 8.5rem)",
          paddingBottom: "clamp(3.75rem, 7vw, 5.25rem)",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
        }}
      >
        <Container wide>
          <div style={{ maxWidth: "820px", margin: "0 auto", textAlign: "center" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.4rem 1rem",
                borderRadius: "9999px",
                backgroundColor: "rgba(255, 255, 255, 0.08)",
                border: "1px solid rgba(255, 255, 255, 0.16)",
                fontSize: "0.78rem",
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                marginBottom: "1.35rem",
              }}
            >
              <Layers size={14} style={{ color: "#ED1918" }} />
              <span>Roacs Enterprise Product Suite</span>
            </div>

            <h1
              style={{
                fontFamily: "var(--font-heading), sans-serif",
                fontSize: "clamp(2.15rem, 4.5vw, 3.5rem)",
                fontWeight: 800,
                color: "#FFFFFF",
                lineHeight: 1.12,
                letterSpacing: "-0.02em",
                margin: "0 0 1.25rem 0",
              }}
            >
              MODULAR ENTERPRISE PLATFORMS BUILT FOR SCALE
            </h1>

            <p
              style={{
                fontSize: "clamp(1rem, 1.35vw, 1.14rem)",
                color: "rgba(226, 232, 240, 0.9)",
                lineHeight: 1.65,
                maxWidth: "680px",
                margin: "0 auto 2rem",
              }}
            >
              Deploy standalone or integrated SaaS products covering Material Management, Learning Management (LMS), Enterprise Asset Management, HRMS, CRM, and Cloud ERP Billing.
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "1rem",
              }}
            >
              <Link href="/contact" className="material-hero-primary-btn">
                Schedule Suite Demo
              </Link>
              <Link href="#product-suite" className="material-hero-secondary-btn">
                Browse Platforms
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Catalog Grid */}
      <section className="material-modules-section" id="product-suite">
        <Container wide>
          <div style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto 2.5rem" }}>
            <h2 className="material-modules-title">Six Integrated Business Clouds</h2>
            <p className="material-modules-subtitle">
              Start with the operational platform you need today and connect adjacent workflows seamlessly on shared master data and SSO.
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
