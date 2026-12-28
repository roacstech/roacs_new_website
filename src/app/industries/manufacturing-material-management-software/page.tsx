import { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import { PRODUCT_SEO_PAGES } from "@/data/productSeoPages";
import { StaffingLandingView } from "@/components/staffing/StaffingLandingView";

const pageConfig = PRODUCT_SEO_PAGES["manufacturing-material-management-software"];

export const metadata: Metadata = constructMetadata({
  title: pageConfig.seoTitle,
  description: pageConfig.metaDescription,
  path: pageConfig.path,
  keywords: pageConfig.keywords,
});

export default function ManufacturingMaterialManagementSoftwarePage() {
  return (
    <StaffingLandingView
      config={pageConfig}
      parentBreadcrumb={{ name: "Industries", path: "/industries" }}
    />
  );
}
