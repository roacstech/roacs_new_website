import { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import { LogoCloudSection } from "@/components/home/LogoCloudSection";
import { AboutImageScaleHero } from "@/components/about/AboutImageScaleHero";
import { AboutKineticHero } from "@/components/about/AboutKineticHero";
import { AboutLowerSections } from "@/components/about/AboutLowerSections";
import { AiShowcaseSection } from "@/components/home/AiShowcaseSection";
import "./about.css";

export const metadata: Metadata = constructMetadata({
  title: "About Us | Roacs Corporation",
  description:
    "Roacs Corporation is a team of senior engineers delivering software engineering, cloud services, and IT consulting for enterprises in India, the United States, and worldwide.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="ab">
      <AboutKineticHero />

      {/* CURTAIN STACK: AiShowcaseSection stays sticky while AboutImageScaleHero scrolls up over it like a curtain */}
      <div style={{ position: "relative", overflow: "clip" }}>
        <div className="ab-curtain-sticky">
          <AiShowcaseSection />
        </div>

        <div
          style={{
            position: "relative",
            zIndex: 2,
            backgroundColor: "#f8f7f3",
            boxShadow: "0 -12px 40px rgba(10, 15, 28, 0.08)",
          }}
        >
          <AboutImageScaleHero />
        </div>
      </div>

      <LogoCloudSection />

      <AboutLowerSections />
    </div>
  );
}
