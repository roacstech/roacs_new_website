import { Metadata } from "next";
import { IndustriesShowcaseStrip } from "@/components/home/IndustriesShowcaseStrip";
import { IndustriesLearnMoreGrid } from "@/components/industries/IndustriesLearnMoreGrid";
import { IndustriesOrbitShowcase } from "@/components/industries/IndustriesOrbitShowcase";
import { JsonLd } from "@/components/common/JsonLd";
import { industriesData } from "@/data/industries";
import {
  constructMetadata,
  generateBreadcrumbSchema,
  generateItemListSchema,
} from "@/lib/metadata";

export const metadata: Metadata = constructMetadata({
  title: "Industries & Sector Software Solutions",
  description:
    "Specialized software development and IT consulting for AI & Intelligent Systems, Prefab & Smart Housing, Global Trade, Industrial Safety, Healthcare, Media, FinTech, Travel, and Enterprise SaaS.",
  path: "/industries",
});

export default function IndustriesPage() {
  const jsonLd = [
    generateItemListSchema({
      name: "Industries Served by Roacs Corporation",
      items: industriesData.map((ind) => ({
        name: ind.name,
        path: `/industries/${ind.id}`,
      })),
    }),
    generateBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Industries", path: "/industries" },
    ]),
  ];

  return (
    <div>
      <JsonLd data={jsonLd} />
      {/* 1. Hero Section: Industries We Work With */}
      <IndustriesShowcaseStrip />

      {/* 2. Learn More by Industry (3-Column Photo + Overlapping White Title Cards) */}
      <IndustriesLearnMoreGrid />

      {/* 3. 3D Rotating Industry Ecosystem Ring */}
      <IndustriesOrbitShowcase />
    </div>
  );
}
