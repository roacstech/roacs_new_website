import { Metadata } from "next";
import { IndustriesEditorialHero } from "@/components/industries/IndustriesEditorialHero";
import { IndustriesLearnMoreGrid } from "@/components/industries/IndustriesLearnMoreGrid";
import { IndustriesOrbitShowcase } from "@/components/industries/IndustriesOrbitShowcase";
import { constructMetadata } from "@/lib/metadata";

export const metadata: Metadata = constructMetadata({
  title: "Industries & Sector Expertise | Roacs Corporation",
  description:
    "Specialized software development and IT consulting for AI & Intelligent Systems, Prefab & Smart Housing, Global Trade, Industrial Safety, Healthcare, Media, FinTech, Travel, and Enterprise SaaS.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <div>
      {/* 1. Editorial Skyline Banner + Translucent Overlap Box + Intro */}
      <IndustriesEditorialHero />

      {/* 2. Learn More by Industry (3-Column Photo + Overlapping White Title Cards) */}
      <IndustriesLearnMoreGrid />

      {/* 3. 3D Rotating Industry Ecosystem Ring */}
      <IndustriesOrbitShowcase />
    </div>
  );
}
