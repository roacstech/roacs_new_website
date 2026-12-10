import { Metadata } from "next";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/common/Button";
import { constructMetadata } from "@/lib/metadata";
import { MaterialHero } from "@/components/material-management/MaterialHero";
import { EnterpriseModulesShowcase } from "@/components/material-management/EnterpriseModulesShowcase";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = constructMetadata({
  title: "Material Management Software Platform | Roacs Corporation",
  description: "Enterprise material management and inventory control software engineered by Roacs. Streamline multi-warehouse inventory, procurement flows, and supplier logistics.",
  path: "/material-management",
});

export default function MaterialManagementPage() {
  return (
    <div>
      {/* Enterprise SaaS Control Tower Hero */}
      <MaterialHero />

      {/* Enterprise Modules Interactive Accordion + Visual Showcase */}
      <section className="material-modules-section" id="capabilities">
        <Container wide>
          <EnterpriseModulesShowcase />

          {/* CTA Box */}
          <div
            className="material-cta-card"
            style={{
              marginTop: "4.5rem",
              backgroundColor: "var(--color-primary-navy)",
              color: "#FFFFFF",
              borderRadius: "var(--radius-lg)",
              padding: "clamp(2rem, 5vw, 3.5rem) clamp(1.25rem, 4vw, 2.5rem)",
              textAlign: "center",
              overflow: "hidden",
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
              Ready to modernize your material & inventory operations?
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
              Schedule a personalized technical demonstration with Roacs solution architects to explore deployment options for your enterprise.
            </p>
            <div style={{ display: "flex", justifyContent: "center", width: "100%" }}>
              <Button
                href="/contact"
                variant="primary"
                size="md"
                icon={<ArrowRight size={18} />}
                className="material-cta-btn"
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
