import { Metadata } from "next";
import { ContactCTA } from "@/components/home/ContactCTA";
import { ServicesCurtainShowcase } from "@/components/services/ServicesCurtainShowcase";
import { ServicesEditorialDial } from "@/components/home/ServicesEditorialDial";
import { ServicesHoverGrid } from "@/components/home/ServicesHoverGrid";
import { CoreTechnologiesSection } from "@/components/home/CoreTechnologiesSection";
import { ServicesFaq } from "@/components/services/ServicesFaq";
import { constructMetadata } from "@/lib/metadata";

export const metadata: Metadata = constructMetadata({
  title: "IT Services & Digital Engineering | Roacs Corporation",
  description: "Explore enterprise software engineering, web application development, mobile applications, AI solutions, cloud DevOps, and strategic IT consultancy.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <div style={{ overflowX: "clip" }}>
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

      {/* Contact CTA */}
      <ContactCTA />
    </div>
  );
}
