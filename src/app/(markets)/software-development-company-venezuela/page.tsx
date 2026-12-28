import { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import { GEO_MARKET_PAGES } from "@/data/geoMarketPages";
import { StaffingLandingView } from "@/components/staffing/StaffingLandingView";

const pageConfig = GEO_MARKET_PAGES["venezuela"];

export const metadata: Metadata = constructMetadata({
  title: pageConfig.seoTitle,
  description: pageConfig.metaDescription,
  path: pageConfig.path,
  keywords: pageConfig.keywords,
  languages: {
    en: pageConfig.path,
    "es-VE": "/es/software-development-company-venezuela",
    es: "/es/software-development-company-venezuela",
    "x-default": pageConfig.path,
  },
});

export default function SoftwareDevelopmentCompanyVenezuelaPage() {
  return (
    <StaffingLandingView
      config={pageConfig}
      parentBreadcrumb={{ name: pageConfig.h1, path: pageConfig.path }}
    />
  );
}
