import type { Metadata } from "next";
import { constructMetadata, generateBreadcrumbSchema } from "@/lib/metadata";
import { JsonLd } from "@/components/common/JsonLd";

export const metadata: Metadata = constructMetadata({
  title: "Contact Us — Project Inquiries & Consulting",
  description:
    "Connect with Roacs Corporation's enterprise software architects, AI engineers, and cloud consultants in the US and India. Request a quote or schedule a consultation.",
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
  const jsonLd = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Contact Us", path: "/contact" },
  ]);

  return (
    <>
      <JsonLd data={jsonLd} />
      {children}
    </>
  );
}
