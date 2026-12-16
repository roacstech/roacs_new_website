import React from "react";
import { notFound } from "next/navigation";
import { Hanken_Grotesk } from "next/font/google";
import { industriesData } from "@/data/industries";
import { constructMetadata } from "@/lib/metadata";
import { IndustryDetailClient } from "@/components/industries/IndustryDetailClient";
import "./industry-detail.css";
import "./delivery-journey.css";

const sans = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--f-sans",
  weight: ["400", "500", "600", "700"],
});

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
    title: `${industry.name} Software & Engineering | Roacs Corporation`,
    description: industry.shortDescription,
    path: `/industries/${industry.id}`,
  });
}

export default async function IndustryDetailPage({ params }: IndustryDetailPageProps) {
  const { slug } = await params;
  const industry = industriesData.find((i) => i.id === slug);
  if (!industry) notFound();

  return (
    <IndustryDetailClient
      industry={industry}
      allIndustries={industriesData}
      sansClassName={sans.variable}
    />
  );
}
