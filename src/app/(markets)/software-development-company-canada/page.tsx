import { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import { GEO_MARKET_PAGES } from "@/data/geoMarketPages";
import { StaffingLandingView } from "@/components/staffing/StaffingLandingView";

const pageConfig = GEO_MARKET_PAGES["canada"];

export const metadata: Metadata = constructMetadata({
  title: pageConfig.seoTitle,
  description: pageConfig.metaDescription,
  path: pageConfig.path,
  keywords: pageConfig.keywords,
  languages: {
    "en-CA": pageConfig.path,
    en: pageConfig.path,
    "fr-CA": "/fr-ca/software-development-company-canada",
    "x-default": pageConfig.path,
  },
});

export default function SoftwareDevelopmentCompanyCanadaPage() {
  return (
    <StaffingLandingView
      config={pageConfig}
      parentBreadcrumb={{ name: pageConfig.h1, path: pageConfig.path }}
    />
  );
}
