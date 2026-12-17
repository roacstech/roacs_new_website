import { Metadata } from "next";
import { ProductsPageClient } from "@/components/products/ProductsPageClient";
import { constructMetadata } from "@/lib/metadata";

export const metadata: Metadata = constructMetadata({
  title: "Enterprise Software Products & Platforms | Roacs Corporation",
  description:
    "Explore Roacs enterprise software products and AI platforms: Knowledge AI, PPE Detection, Posture AI, Material Management, Leave Management (LMS), Asset Management (EAM), AI Document & OCR, AI Agent Studio, and Predictive BI.",
  path: "/products",
});

export default function ProductsOverviewPage() {
  return <ProductsPageClient />;
}
