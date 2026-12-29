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
import { FlutterCostCalculator } from "@/components/tools/InteractiveToolsClient";
import "@/components/tools/InteractiveTools.css";

const PATH = "/tools/flutter-app-cost-calculator";

export const metadata: Metadata = constructMetadata({
  title: "Flutter App Cost Calculator | Roacs Corporation",
  description:
    "Estimate timeline and budget for building a cross-platform iOS and Android app with Flutter, offline sync, payments, GPS tracking and AI features.",
  path: PATH,
});

export default function FlutterCostCalculatorPage() {
  const jsonLd = [
    generateSoftwareApplicationSchema({
      name: "Flutter App Development Cost Calculator",
      description:
        "Interactive estimator for cross-platform Flutter iOS and Android app development timelines and budgets.",
      path: PATH,
      category: "DeveloperApplication",
    }),
    generateBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Flutter App Development", path: "/services/flutter-app-development" },
      { name: "Cost Calculator", path: PATH },
    ]),
  ];

  return (
    <div className="rtl-tool-wrap">
      <JsonLd data={jsonLd} />
      <section className="rtl-hero">
        <Container wide>
          <span className="rtl-eyebrow">Interactive Scoping Tool</span>
          <h1 className="rtl-h1">Flutter App Cost &amp; Timeline Calculator</h1>
          <p className="rtl-lead">
            Select your app scope and core modules to estimate sprint count, delivery weeks, and indicative budget for a single-codebase iOS and Android Flutter app.
          </p>
        </Container>
      </section>

      <section className="rtl-body">
        <Container wide>
          <FlutterCostCalculator />
        </Container>
      </section>

      <section className="rtl-related">
        <Container wide>
          <strong>Explore Flutter &amp; Mobile Services</strong>
          <div className="rtl-related-links">
            <Link href="/services/flutter-app-development" className="rtl-related-link">
              Flutter App Development <ArrowUpRight size={14} />
            </Link>
            <Link href="/services/hire-flutter-developers" className="rtl-related-link">
              Hire Flutter Developers <ArrowUpRight size={14} />
            </Link>
            <Link href="/services/mobile-development" className="rtl-related-link">
              Mobile App Development <ArrowUpRight size={14} />
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
