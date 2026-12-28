import { Metadata } from "next";
import { ServicesCurtainShowcase } from "@/components/services/ServicesCurtainShowcase";
import { ServicesEditorialDial } from "@/components/home/ServicesEditorialDial";
import { ServicesHoverGrid } from "@/components/home/ServicesHoverGrid";
import { CoreTechnologiesSection } from "@/components/home/CoreTechnologiesSection";
import { ServicesFaq } from "@/components/services/ServicesFaq";
import { JsonLd } from "@/components/common/JsonLd";
import { servicesData } from "@/data/services";
import {
  constructMetadata,
  generateBreadcrumbSchema,
  generateItemListSchema,
} from "@/lib/metadata";

export const metadata: Metadata = constructMetadata({
  title: "Software Development Services | Roacs Corporation",
  description:
    "Custom software, web and mobile apps, cloud, DevOps and AI services from Roacs Corporation — one accountable engineering partner.",
  path: "/services",
  keywords: [
    "Software Development Company",
    "Custom Software Development",
    "IT Consulting Services",
    "Enterprise AI Solutions",
    "Cloud & DevOps",
  ],
});

export default function ServicesPage() {
  const jsonLd = [
    generateItemListSchema({
      name: "Roacs Corporation IT Services",
      items: servicesData.map((s) => ({
        name: s.title,
        path: `/services/${s.slug}`,
      })),
    }),
    generateBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ]),
  ];

  return (
    <div style={{ overflowX: "clip" }}>
      <JsonLd data={jsonLd} />
      {/* Dark Navy Curtain Hero + Elevated White Services Section */}
      <ServicesCurtainShowcase />

      {/* What We Do Best (Editorial Capabilities Showcase) */}
      <ServicesEditorialDial />

      {/* 8-Service Full-Grid Hover Showcase */}
      <ServicesHoverGrid />

      {/* Our Core Technologies (Web, Mobile, AI Logo Carousel) */}
      <CoreTechnologiesSection />

      {/* Services FAQ Section */}
      <ServicesFaq />
    </div>
  );
}
