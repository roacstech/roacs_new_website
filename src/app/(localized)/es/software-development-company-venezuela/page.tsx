import { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import { LOCALIZED_MARKET_PAGES } from "@/data/localizedMarketPages";
import { StaffingLandingView } from "@/components/staffing/StaffingLandingView";

const entry = LOCALIZED_MARKET_PAGES["es-venezuela"];

export const metadata: Metadata = constructMetadata({
  title: entry.config.seoTitle,
  description: entry.config.metaDescription,
  path: entry.config.path,
  keywords: entry.config.keywords,
  languages: entry.languages,
  ogLocale: entry.ogLocale,
});

export default function EsVenezuelaPage() {
  return (
    <StaffingLandingView
      config={entry.config}
      parentBreadcrumb={entry.parentBreadcrumb}
    />
  );
}
