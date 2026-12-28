import { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import { GEO_MARKET_PAGES } from "@/data/geoMarketPages";
import { StaffingLandingView } from "@/components/staffing/StaffingLandingView";

const pageConfig = GEO_MARKET_PAGES["mexico"];

export const metadata: Metadata = constructMetadata({
  title: pageConfig.seoTitle,
  description: pageConfig.metaDescription,
  path: pageConfig.path,
  keywords: pageConfig.keywords,
  languages: {
    en: pageConfig.path,
    "es-MX": "/es/software-development-company-mexico",
    es: "/es/software-development-company-mexico",
    "x-default": pageConfig.path,
  },
});

export default function SoftwareDevelopmentCompanyMexicoPage() {
  return (
    <StaffingLandingView
      config={pageConfig}
      parentBreadcrumb={{ name: pageConfig.h1, path: pageConfig.path }}
    />
  );
}
