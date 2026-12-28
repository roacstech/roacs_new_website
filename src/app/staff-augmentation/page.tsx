import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import { STAFF_AUGMENTATION_HUB } from "@/data/staffAugmentation";
import { StaffingLandingView } from "@/components/staffing/StaffingLandingView";

export const metadata: Metadata = constructMetadata({
  title: STAFF_AUGMENTATION_HUB.seoTitle,
  description: STAFF_AUGMENTATION_HUB.metaDescription,
  path: STAFF_AUGMENTATION_HUB.path,
  keywords: STAFF_AUGMENTATION_HUB.keywords,
});

export default function StaffAugmentationPage() {
  return <StaffingLandingView config={STAFF_AUGMENTATION_HUB} />;
}
