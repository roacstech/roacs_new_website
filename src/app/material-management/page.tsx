import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetailTemplate } from "@/components/products/ProductDetailTemplate";
import { productsData, getProductBySlug } from "@/data/products";
import { constructMetadata } from "@/lib/metadata";

export const metadata: Metadata = constructMetadata({
  title: "Material Management Software Platform | Roacs Corporation",
  description:
    "Enterprise material management and inventory control software engineered by Roacs. Streamline multi-warehouse inventory, procurement flows, and supplier logistics.",
  path: "/material-management",
});

export default function MaterialManagementPage() {
  const product = getProductBySlug("material-management");

  if (!product) {
    notFound();
  }

  const otherProducts = productsData
    .filter((p) => p.slug !== product.slug)
    .slice(0, 3);

  return <ProductDetailTemplate product={product} otherProducts={otherProducts} />;
}
