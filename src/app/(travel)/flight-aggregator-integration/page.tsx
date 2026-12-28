import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import { TRAVEL_PAGES } from "@/data/travelTechnology";
import { StaffingLandingView } from "@/components/staffing/StaffingLandingView";

const PAGE_CONFIG = TRAVEL_PAGES["flight-aggregator-integration"];

export const metadata: Metadata = constructMetadata({
  title: PAGE_CONFIG.seoTitle,
  description: PAGE_CONFIG.metaDescription,
  path: PAGE_CONFIG.path,
  keywords: PAGE_CONFIG.keywords,
});

export default function FlightAggregatorIntegrationPage() {
  return (
    <StaffingLandingView
      config={PAGE_CONFIG}
      parentBreadcrumb={{ name: "Travel Portal Development", path: "/travel-software-development" }}
    />
  );
}
