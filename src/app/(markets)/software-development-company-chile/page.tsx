import { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import { GEO_MARKET_PAGES } from "@/data/geoMarketPages";
import { StaffingLandingView } from "@/components/staffing/StaffingLandingView";

const pageConfig = GEO_MARKET_PAGES["chile"];

export const metadata: Metadata = constructMetadata({
  title: pageConfig.seoTitle,
  description: pageConfig.metaDescription,
  path: pageConfig.path,
  keywords: pageConfig.keywords,
  languages: {
    en: pageConfig.path,
    "es-CL": "/es/software-development-company-chile",
    es: "/es/software-development-company-chile",
    "x-default": pageConfig.path,
  },
});

export default function SoftwareDevelopmentCompanyChilePage() {
  return (
    <StaffingLandingView
      config={pageConfig}
      parentBreadcrumb={{ name: pageConfig.h1, path: pageConfig.path }}
    />
  );
}
