import type { Metadata } from "next";
import { LegalGovernanceClient } from "@/components/legal/LegalGovernanceClient";
import { constructMetadata } from "@/lib/metadata";

export const metadata: Metadata = constructMetadata({
  title: "Privacy Policy | Roacs Corporation",
  description:
    "Learn how Roacs Corporation collects, uses, and safeguards your information across roacs.com, our contact forms, cookies, and the Roxy AI assistant.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return <LegalGovernanceClient initialDoc="privacy" />;
}
