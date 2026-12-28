import { Metadata } from "next";
import { ProductsPageClient } from "@/components/products/ProductsPageClient";
import { JsonLd } from "@/components/common/JsonLd";
import { productsData } from "@/data/products";
import {
  constructMetadata,
  generateBreadcrumbSchema,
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
