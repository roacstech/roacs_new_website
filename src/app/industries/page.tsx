import { Metadata } from "next";
import { IndustriesEditorialHero } from "@/components/industries/IndustriesEditorialHero";
import { IndustriesOrbitShowcase } from "@/components/industries/IndustriesOrbitShowcase";
import { IndustriesCardCarousel } from "@/components/industries/IndustriesCardCarousel";
import { constructMetadata } from "@/lib/metadata";

export const metadata: Metadata = constructMetadata({
  title: "Industries & Sector Expertise | Roacs Corporation",
  description:
    "Specialized software development and IT consulting for AI & Intelligent Systems, Prefab & Smart Housing, Global Trade, Industrial Safety, Healthcare, Media, and Enterprise SaaS.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <div>
      {/* 1. Editorial Skyline Banner + Translucent Overlap Box + Intro */}
      <IndustriesEditorialHero />

      {/* 2. 3D Rotating Industry Ecosystem Ring */}
      <IndustriesOrbitShowcase />

      {/* Center-Focused Elevated Sector Card Carousel */}
      <IndustriesCardCarousel />
    </div>
  );
}
