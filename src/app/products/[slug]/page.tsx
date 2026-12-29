import { Metadata } from "next";
import { notFound } from "next/navigation";
import { productsData, getProductBySlug } from "@/data/products";
import { getProductFaqs } from "@/data/productFaqs";
import { JsonLd } from "@/components/common/JsonLd";
import {
  constructMetadata,
  generateBreadcrumbSchema,
  generateFaqSchema,
  generateSoftwareApplicationSchema,
} from "@/lib/metadata";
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
    title: product.seoTitle || product.name,
    description: product.metaDescription || product.shortDescription,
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
  const faqs = getProductFaqs(product.slug, product.name);
  const jsonLd = [
    generateSoftwareApplicationSchema({
      name: product.name,
      description: product.overview || product.shortDescription,
      path: `/products/${product.slug}`,
      category: product.category,
      image: product.heroImage,
      features: product.keyBenefits,
    }),
    generateFaqSchema(faqs.map((f) => ({ question: f.q, answer: f.a }))),
    generateBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Products", path: "/products" },
      { name: product.name, path: `/products/${product.slug}` },
    ]),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <ProductDetailClient product={product} otherProducts={otherProducts} faqs={faqs} />
    </>
  );
}
