import type { Metadata } from "next";
import {
  constructMetadata,
  generateBreadcrumbSchema,
  generateContactPageSchema,
  generateLocalBusinessSchema,
} from "@/lib/metadata";
import { JsonLd } from "@/components/common/JsonLd";

export const metadata: Metadata = constructMetadata({
  title: "Contact Roacs Corporation | Software & AI Inquiries",
  description:
    "Contact Roacs Corporation to discuss custom software, Flutter apps, AI systems, staff augmentation, travel technology or product demos with our engineering team.",
  path: "/contact",
  keywords: [
    "Contact Roacs Corporation",
    "Enterprise Software Consultation",
    "AI Engineering Quote",
    "IT Consulting Contact",
  ],
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const breadcrumbJsonLd = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Contact Us", path: "/contact" },
  ]);
  const localBusinessJsonLd = generateLocalBusinessSchema();
  const contactPageJsonLd = generateContactPageSchema();

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={localBusinessJsonLd} />
      <JsonLd data={contactPageJsonLd} />
      {children}
    </>
  );
}
