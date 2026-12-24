import React from "react";
import { notFound } from "next/navigation";
import { industriesData } from "@/data/industries";
import { JsonLd } from "@/components/common/JsonLd";
import {
  constructMetadata,
  generateBreadcrumbSchema,
  generateServiceSchema,
} from "@/lib/metadata";
import { IndustryDetailClient } from "@/components/industries/IndustryDetailClient";
import "./industry-detail.css";
import "./delivery-journey.css";

interface IndustryDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return industriesData.map((ind) => ({ slug: ind.id }));
}

export async function generateMetadata({ params }: IndustryDetailPageProps) {
  const { slug } = await params;
  const industry = industriesData.find((i) => i.id === slug);
  if (!industry) return {};
  return constructMetadata({
    title: `${industry.name} Software Solutions`,
    description: industry.shortDescription,
    path: `/industries/${industry.id}`,
  });
}

export default async function IndustryDetailPage({ params }: IndustryDetailPageProps) {
  const { slug } = await params;
  const industry = industriesData.find((i) => i.id === slug);
  if (!industry) notFound();

  const jsonLd = [
    generateServiceSchema({
      name: `${industry.name} Software Development`,
      description: industry.shortDescription,
      path: `/industries/${industry.id}`,
      image: industry.coverImage,
    }),
    generateBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Industries", path: "/industries" },
      { name: industry.name, path: `/industries/${industry.id}` },
    ]),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <IndustryDetailClient
        industry={industry}
        allIndustries={industriesData}
        sansClassName=""
      />
    </>
  );
}
