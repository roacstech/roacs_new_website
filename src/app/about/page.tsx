import { Metadata } from "next";
import { constructMetadata, generateBreadcrumbSchema } from "@/lib/metadata";
import { JsonLd } from "@/components/common/JsonLd";
import { LogoCloudSection } from "@/components/home/LogoCloudSection";
import { AboutImageScaleHero } from "@/components/about/AboutImageScaleHero";
import { AboutKineticHero } from "@/components/about/AboutKineticHero";
import { AboutLowerSections } from "@/components/about/AboutLowerSections";
import { AiShowcaseSection } from "@/components/home/AiShowcaseSection";
import "./about.css";

export const metadata: Metadata = constructMetadata({
  title: "About Us — Custom Software & IT Consulting",
  description:
    "Roacs Corporation is a team of senior engineers delivering custom software development, cloud services, and IT consulting in India, the US, and worldwide.",
  path: "/about",
  keywords: [
    "About Roacs Corporation",
    "Software Development Company",
    "Senior Software Engineers",
    "Enterprise IT Consulting",
  ],
});

export default function AboutPage() {
  const jsonLd = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
  ]);

  return (
    <div className="ab">
      <JsonLd data={jsonLd} />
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
