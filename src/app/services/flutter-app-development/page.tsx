import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import { FLUTTER_SERVICE_PAGE } from "@/data/staffAugmentation";
import { StaffingLandingView } from "@/components/staffing/StaffingLandingView";

export const metadata: Metadata = constructMetadata({
  title: FLUTTER_SERVICE_PAGE.seoTitle,
  description: FLUTTER_SERVICE_PAGE.metaDescription,
  path: FLUTTER_SERVICE_PAGE.path,
  keywords: FLUTTER_SERVICE_PAGE.keywords,
});

export default function FlutterAppDevelopmentPage() {
  return (
    <StaffingLandingView
      config={FLUTTER_SERVICE_PAGE}
      parentBreadcrumb={{ name: "Services", path: "/services" }}
    />
  );
}
