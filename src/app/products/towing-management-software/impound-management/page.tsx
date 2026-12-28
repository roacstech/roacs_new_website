import { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import { PRODUCT_SEO_PAGES } from "@/data/productSeoPages";
import { StaffingLandingView } from "@/components/staffing/StaffingLandingView";

const pageConfig = PRODUCT_SEO_PAGES["impound-management"];

export const metadata: Metadata = constructMetadata({
  title: pageConfig.seoTitle,
  description: pageConfig.metaDescription,
  path: pageConfig.path,
  keywords: pageConfig.keywords,
});

export default function ImpoundManagementPage() {
  return (
    <StaffingLandingView
      config={pageConfig}
      parentBreadcrumb={{
        name: "Towing Management Software",
        path: "/products/towing-management-software",
      }}
    />
  );
}
