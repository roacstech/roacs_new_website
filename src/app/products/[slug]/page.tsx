import { Metadata } from "next";
import { notFound } from "next/navigation";
import { productsData, getProductBySlug } from "@/data/products";
import { constructMetadata } from "@/lib/metadata";
import { ProductDetailClient } from "@/components/products/ProductDetailClient";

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

export async function generateMetadata({ params }: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  return constructMetadata({
    title: product.name,
    description: product.shortDescription,
    image: product.heroImage,
    path: `/products/${product.slug}`,
  });
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const otherProducts = productsData.filter((p) => p.slug !== product.slug).slice(0, 3);

  return <ProductDetailClient product={product} otherProducts={otherProducts} />;
}
