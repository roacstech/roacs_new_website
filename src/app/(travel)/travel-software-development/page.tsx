import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import { TRAVEL_PAGES } from "@/data/travelTechnology";
import { StaffingLandingView } from "@/components/staffing/StaffingLandingView";

const PAGE_CONFIG = TRAVEL_PAGES["travel-software-development"];

export const metadata: Metadata = constructMetadata({
  title: PAGE_CONFIG.seoTitle,
  description: PAGE_CONFIG.metaDescription,
  path: PAGE_CONFIG.path,
  keywords: PAGE_CONFIG.keywords,
  languages: {
    en: PAGE_CONFIG.path,
    ar: "/ar/travel-software-development",
    "x-default": PAGE_CONFIG.path,
  },
});

export default function TravelSoftwareDevelopmentPage() {
  return (
    <StaffingLandingView
      config={PAGE_CONFIG}
      parentBreadcrumb={{ name: "Travel Portal Development", path: "/travel-software-development" }}
    />
  );
}
