import { Metadata } from "next";
import { FaqPageClient } from "@/components/home/FaqPageClient";
import { JsonLd } from "@/components/common/JsonLd";
import {
  constructMetadata,
  generateBreadcrumbSchema,
  generateFaqSchema,
} from "@/lib/metadata";
import { SITE_MISC_TRANSLATIONS } from "@/lib/translations/siteMisc";

export const metadata: Metadata = constructMetadata({
  title: "Frequently Asked Questions | Roacs Corporation",
  description: "Find clear answers to common questions about Roacs Corporation software engineering services, web application timelines, pricing models, and cloud hosting.",
  path: "/faq",
});

export default function FaqPage() {
  const faqItems = SITE_MISC_TRANSLATIONS.en.faqPage.items;
  const jsonLd = [
    generateFaqSchema(faqItems),
    generateBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "FAQ", path: "/faq" },
    ]),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <FaqPageClient />
    </>
  );
}
