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
import { StaffAugmentationCalculator } from "@/components/tools/InteractiveToolsClient";
import "@/components/tools/InteractiveTools.css";

const PATH = "/tools/staff-augmentation-cost-calculator";

export const metadata: Metadata = constructMetadata({
  title: "IT Staff Augmentation Cost Calculator | Roacs Corporation",
  description:
    "Estimate dedicated developer costs in India vs. local hiring in the USA, Canada, UAE, Singapore and Europe across Full Stack, Java, .NET, Flutter and AWS.",
  path: PATH,
});

export default function StaffAugmentationCalculatorPage() {
  const jsonLd = [
    generateSoftwareApplicationSchema({
      name: "IT Staff Augmentation Cost Calculator",
      description:
        "Interactive calculator comparing dedicated software engineering team costs in India against local hiring benchmarks.",
      path: PATH,
      category: "BusinessApplication",
    }),
    generateBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Staff Augmentation", path: "/services/staff-augmentation" },
      { name: "Cost Calculator", path: PATH },
    ]),
  ];

  return (
    <div className="rtl-tool-wrap">
      <JsonLd data={jsonLd} />
      <section className="rtl-hero">
        <Container wide>
          <span className="rtl-eyebrow">Interactive Planning Tool</span>
          <h1 className="rtl-h1">IT Staff Augmentation Cost Calculator</h1>
          <p className="rtl-lead">
            Compare indicative monthly and multi-quarter budgets for dedicated Full Stack, Java, .NET, Flutter, and AWS engineers from India against local hiring benchmarks.
          </p>
        </Container>
      </section>

      <section className="rtl-body">
        <Container wide>
          <StaffAugmentationCalculator />
        </Container>
      </section>

      <section className="rtl-related">
        <Container wide>
          <strong>Explore Staff Augmentation Pages</strong>
          <div className="rtl-related-links">
            <Link href="/services/staff-augmentation" className="rtl-related-link">
              IT Staff Augmentation India <ArrowUpRight size={14} />
            </Link>
            <Link href="/services/hire-full-stack-developers" className="rtl-related-link">
              Hire Full Stack Developers <ArrowUpRight size={14} />
            </Link>
            <Link href="/services/hire-flutter-developers" className="rtl-related-link">
              Hire Flutter Developers <ArrowUpRight size={14} />
            </Link>
            <Link href="/services/hire-aws-engineers" className="rtl-related-link">
              Hire AWS Engineers <ArrowUpRight size={14} />
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
