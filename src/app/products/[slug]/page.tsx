import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetailTemplate } from "@/components/products/ProductDetailTemplate";
import { productsData, getProductBySlug } from "@/data/products";
import { constructMetadata } from "@/lib/metadata";

interface ProductDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return productsData
    .filter((p) => p.slug !== "material-management")
    .map((p) => ({
      slug: p.slug,
    }));
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  return constructMetadata({
    title: `${product.name} | Roacs Corporation`,
    description: product.shortDescription,
    path: `/products/${product.slug}`,
  });
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const otherProducts = productsData
    .filter((p) => p.slug !== product.slug)
    .slice(0, 3);

  return <ProductDetailTemplate product={product} otherProducts={otherProducts} />;
}
