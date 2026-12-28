import { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import { GEO_MARKET_PAGES } from "@/data/geoMarketPages";
import { StaffingLandingView } from "@/components/staffing/StaffingLandingView";

const pageConfig = GEO_MARKET_PAGES["abu-dhabi"];

export const metadata: Metadata = constructMetadata({
  title: pageConfig.seoTitle,
  description: pageConfig.metaDescription,
  path: pageConfig.path,
  keywords: pageConfig.keywords,
  languages: {
    en: pageConfig.path,
    "ar-AE": "/ar/software-development-company-abu-dhabi",
    ar: "/ar/software-development-company-abu-dhabi",
    "x-default": pageConfig.path,
  },
});

export default function SoftwareDevelopmentCompanyAbuDhabiPage() {
  return (
    <StaffingLandingView
      config={pageConfig}
      parentBreadcrumb={{
        name: "Software Development Company in UAE",
        path: "/software-development-company-uae",
      }}
    />
  );
}
