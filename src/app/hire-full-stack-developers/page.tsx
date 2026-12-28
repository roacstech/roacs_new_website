import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import { STAFF_ROLE_PAGES } from "@/data/staffAugmentation";
import { StaffingLandingView } from "@/components/staffing/StaffingLandingView";

const PAGE_CONFIG = STAFF_ROLE_PAGES["hire-full-stack-developers"];

export const metadata: Metadata = constructMetadata({
  title: PAGE_CONFIG.seoTitle,
  description: PAGE_CONFIG.metaDescription,
  path: PAGE_CONFIG.path,
  keywords: PAGE_CONFIG.keywords,
});

export default function HireFullStackDevelopersPage() {
  return <StaffingLandingView config={PAGE_CONFIG} />;
}
