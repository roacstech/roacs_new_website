import { Metadata } from "next";
import { FaqPageClient } from "@/components/home/FaqPageClient";
import { constructMetadata } from "@/lib/metadata";

export const metadata: Metadata = constructMetadata({
  title: "Frequently Asked Questions | Roacs Corporation",
  description: "Find clear answers to common questions about Roacs Corporation software engineering services, web application timelines, pricing models, and cloud hosting.",
  path: "/faq",
});

export default function FaqPage() {
  return <FaqPageClient />;
}
