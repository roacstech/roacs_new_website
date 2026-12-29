import { Metadata } from "next";
import { ProductsPageClient } from "@/components/products/ProductsPageClient";
import { JsonLd } from "@/components/common/JsonLd";
import { productsData } from "@/data/products";
import {
  constructMetadata,
  generateBreadcrumbSchema,
  generateFaqSchema,
  generateItemListSchema,
} from "@/lib/metadata";

export const metadata: Metadata = constructMetadata({
  title: "Enterprise AI Products & Platforms | Roacs Corporation",
  description:
    "Nine production platforms from Roacs: Knowledge AI, PPE Detection, Posture AI and modular operations software for enterprise teams.",
  path: "/products",
});

export default function ProductsOverviewPage() {
  const jsonLd = [
    generateItemListSchema({
      name: "Roacs Corporation Software Products",
      items: productsData.map((p) => ({
        name: p.name,
        path: p.slug === "material-management" ? "/material-management" : `/products/${p.slug}`,
      })),
    }),
    generateFaqSchema([
      {
        question: "Can Roacs AI and operations products be deployed in our private cloud or VPC?",
        answer:
          "Yes. Knowledge AI, PPE Detection, Posture AI, Doc OCR AI, and our operations platforms support isolated VPC or on-premise deployments with role-based access control.",
      },
      {
        question: "Do your products integrate with existing ERPs, cameras, and identity providers?",
        answer:
          "Yes. We provide REST APIs, webhooks, RTSP/ONVIF camera connectors, and SSO/Active Directory integration out of the box.",
      },
      {
        question: "Can we pilot one module before rolling out across multiple sites?",
        answer:
          "Yes. Every platform can be piloted at a single warehouse, factory floor, or department before scaling across regions.",
      },
    ]),
    generateBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Products", path: "/products" },
    ]),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <ProductsPageClient />
    </>
  );
}
