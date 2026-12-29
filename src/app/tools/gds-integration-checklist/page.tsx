import { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/common/Container";
import { JsonLd } from "@/components/common/JsonLd";
import {
  constructMetadata,
  generateBreadcrumbSchema,
  generateSoftwareApplicationSchema,
} from "@/lib/metadata";
import { GdsReadinessChecklist } from "@/components/tools/InteractiveToolsClient";
import "@/components/tools/InteractiveTools.css";

const PATH = "/tools/gds-integration-checklist";

export const metadata: Metadata = constructMetadata({
  title: "GDS Integration Readiness Checklist | Roacs Corporation",
  description:
    "Interactive 16-point technical and commercial readiness checklist for Amadeus, Travelport Galileo, LCC and NDC flight booking portal integrations.",
  path: PATH,
});

export default function GdsIntegrationChecklistPage() {
  const jsonLd = [
    generateSoftwareApplicationSchema({
      name: "GDS Integration Readiness Checklist",
      description:
        "Interactive pre-launch checklist covering PCC credentials, caching, PNR ticketing, SSR, refunds and GDS certification.",
      path: PATH,
      category: "TravelApplication",
    }),
    generateBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "GDS API Integration", path: "/services/gds-api-integration" },
      { name: "Readiness Checklist", path: PATH },
    ]),
  ];

  return (
    <div className="rtl-tool-wrap">
      <JsonLd data={jsonLd} />
      <section className="rtl-hero">
        <Container wide>
          <span className="rtl-eyebrow">Travel Tech Architecture Tool</span>
          <h1 className="rtl-h1">GDS Integration Readiness Checklist</h1>
          <p className="rtl-lead">
            Verify commercial credentials, look-to-book caching, PNR/ticketing safeguards, and certification steps before launching your Amadeus, Galileo, or multi-aggregator flight portal.
          </p>
        </Container>
      </section>

      <section className="rtl-body">
        <Container wide>
          <GdsReadinessChecklist />
        </Container>
      </section>

      <section className="rtl-related">
        <Container wide>
          <strong>Explore Travel &amp; GDS Engineering</strong>
          <div className="rtl-related-links">
            <Link href="/services/travel-software-development" className="rtl-related-link">
              Travel Portal Development <ArrowUpRight size={14} />
            </Link>
            <Link href="/services/gds-api-integration" className="rtl-related-link">
              GDS API Integration <ArrowUpRight size={14} />
            </Link>
            <Link href="/services/amadeus-api-integration" className="rtl-related-link">
              Amadeus Integration <ArrowUpRight size={14} />
            </Link>
            <Link href="/services/galileo-api-integration" className="rtl-related-link">
              Galileo Integration <ArrowUpRight size={14} />
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
