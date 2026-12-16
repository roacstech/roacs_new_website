import { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import { constructMetadata } from "@/lib/metadata";
import { CaseStudiesExperience } from "@/components/projects/CaseStudiesExperience";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});
const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = constructMetadata({
  title: "Case Studies | Roacs Corporation",
  description:
    "Explore verified client case studies across modular housing, global trade, industrial safety, healthcare, and enterprise platforms.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <main
      className={`${display.variable} ${body.variable}`}
      style={{ fontFamily: "var(--font-body), system-ui, sans-serif" }}
    >
      <CaseStudiesExperience />
    </main>
  );
}
