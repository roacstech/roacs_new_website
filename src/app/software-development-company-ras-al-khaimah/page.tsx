import { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import { GEO_MARKET_PAGES } from "@/data/geoMarketPages";
import { StaffingLandingView } from "@/components/staffing/StaffingLandingView";

const pageConfig = GEO_MARKET_PAGES["ras-al-khaimah"];

export const metadata: Metadata = constructMetadata({
  title: pageConfig.seoTitle,
  description: pageConfig.metaDescription,
  path: pageConfig.path,
  keywords: pageConfig.keywords,
});

export default function SoftwareDevelopmentCompanyRasAlKhaimahPage() {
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
