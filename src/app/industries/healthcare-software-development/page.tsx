import { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import { SERVICE_SEO_PAGES } from "@/data/serviceSeoPages";
import { StaffingLandingView } from "@/components/staffing/StaffingLandingView";

const pageConfig = SERVICE_SEO_PAGES["healthcare-software-development"];

export const metadata: Metadata = constructMetadata({
  title: pageConfig.seoTitle,
  description: pageConfig.metaDescription,
  path: pageConfig.path,
  keywords: pageConfig.keywords,
});

export default function HealthcareSoftwareDevelopmentPage() {
  return (
    <StaffingLandingView
      config={pageConfig}
      parentBreadcrumb={{ name: "Industries", path: "/industries" }}
    />
  );
}
