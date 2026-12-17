import { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import { WhitepapersLibrary } from "@/components/whitepapers/WhitepapersLibrary";

export const metadata: Metadata = constructMetadata({
  title: "Whitepapers & Technical Blueprints | Roacs Corporation",
  description:
    "In-depth architecture whitepapers, security standards, and modernization playbooks for CTOs, architects, and enterprise delivery teams.",
  path: "/whitepapers",
});

export default function WhitepapersPage() {
  return (
    <main style={{ fontFamily: "var(--font-bona-nova), Georgia, serif" }}>
      <WhitepapersLibrary />
    </main>
  );
}
