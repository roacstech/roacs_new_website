import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";

export const metadata: Metadata = constructMetadata({
  title: "Contact Us",
  description:
    "Connect with Roacs Corporation's enterprise software architects, AI engineers, and cloud consultants in the US and India. Request a quote or schedule a consultation.",
  path: "/contact",
  keywords: [
    "Contact Roacs Corporation",
    "Enterprise Software Consultation",
    "AI Engineering Quote",
    "IT Consulting Contact",
  ],
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
