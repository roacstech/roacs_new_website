import { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import { constructMetadata } from "@/lib/metadata";
import { WhitepapersLibrary } from "@/components/whitepapers/WhitepapersLibrary";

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
  title: "Whitepapers & Technical Blueprints | Roacs Corporation",
  description:
    "In-depth architecture whitepapers, security standards, and modernization playbooks for CTOs, architects, and enterprise delivery teams.",
  path: "/whitepapers",
});

export default function WhitepapersPage() {
  return (
    <main
      className={`${display.variable} ${body.variable}`}
      style={{ fontFamily: "var(--font-body), system-ui, sans-serif" }}
    >
      <WhitepapersLibrary />
    </main>
  );
}
