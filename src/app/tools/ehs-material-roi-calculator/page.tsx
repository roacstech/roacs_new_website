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
import { EhsMaterialRoiCalculator } from "@/components/tools/InteractiveToolsClient";
import "@/components/tools/InteractiveTools.css";

const PATH = "/tools/ehs-material-roi-calculator";

export const metadata: Metadata = constructMetadata({
  title: "EHS & Material Management ROI Calculator | Roacs",
  description:
    "Estimate potential material variance recovery and EHS inspection hours saved across manufacturing plants, warehouses and construction jobsites.",
  path: PATH,
});

export default function EhsMaterialRoiCalculatorPage() {
  const jsonLd = [
    generateSoftwareApplicationSchema({
      name: "EHS & Material Management ROI Calculator",
      description:
        "Interactive calculator estimating material wastage savings and safety inspection time reclaimed across plants and jobsites.",
      path: PATH,
      category: "BusinessApplication",
    }),
    generateBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Products", path: "/products" },
      { name: "EHS & Material ROI Calculator", path: PATH },
    ]),
  ];

  return (
    <div className="rtl-tool-wrap">
      <JsonLd data={jsonLd} />
      <section className="rtl-hero">
        <Container wide>
          <span className="rtl-eyebrow">Industrial Operations Estimator</span>
          <h1 className="rtl-h1">EHS &amp; Material Wastage ROI Calculator</h1>
          <p className="rtl-lead">
            Model conservative annual material recovery from barcode GRN &amp; site-transfer control alongside supervisor hours reclaimed through mobile safety inspections.
          </p>
        </Container>
      </section>

      <section className="rtl-body">
        <Container wide>
          <EhsMaterialRoiCalculator />
        </Container>
      </section>

      <section className="rtl-related">
        <Container wide>
          <strong>Explore Industrial Platforms</strong>
          <div className="rtl-related-links">
            <Link href="/material-management" className="rtl-related-link">
              Material Management Software <ArrowUpRight size={14} />
            </Link>
            <Link href="/products/ehs-ai-software" className="rtl-related-link">
              EHS AI Software <ArrowUpRight size={14} />
            </Link>
            <Link href="/products/ppe-detection-software" className="rtl-related-link">
              PPE Detection Software <ArrowUpRight size={14} />
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
