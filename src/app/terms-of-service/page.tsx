import type { Metadata } from "next";
import { LegalGovernanceClient } from "@/components/legal/LegalGovernanceClient";
import { constructMetadata } from "@/lib/metadata";

export const metadata: Metadata = constructMetadata({
  title: "Terms of Service | Roacs Corporation",
  description:
    "Review the Terms of Service governing your use of roacs.com, our enterprise software resources, and the Roxy AI assistant.",
  path: "/terms-of-service",
});

export default function TermsOfServicePage() {
  return <LegalGovernanceClient initialDoc="terms" />;
}
