import { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import { INDUSTRY_LOCATION_PAGES } from "@/data/industryLocationPages";
import { StaffingLandingView } from "@/components/staffing/StaffingLandingView";

const pageConfig = INDUSTRY_LOCATION_PAGES["textile-cotton-software"];

export const metadata: Metadata = constructMetadata({
  title: pageConfig.seoTitle,
  description: pageConfig.metaDescription,
  path: pageConfig.path,
  keywords: pageConfig.keywords,
});

export default function TextileCottonSoftwarePage() {
  return (
    <StaffingLandingView
      config={pageConfig}
      parentBreadcrumb={{ name: "Industries", path: "/industries" }}
    />
  );
}
