import { Hero } from "@/components/home/Hero";
import { ModernizeBusinessBanner } from "@/components/home/ModernizeBusinessBanner";
import { ServicesEditorialDial } from "@/components/home/ServicesEditorialDial";
import { IndustriesRibbonSection } from "@/components/home/IndustriesRibbonSection";
import { LogoCloudSection } from "@/components/home/LogoCloudSection";
import { HomeInsightsSection } from "@/components/home/HomeInsightsSection";
import { SectionScrollCurtain } from "@/components/home/SectionScrollCurtain";

export default function HomePage() {
  return (
    <div data-home-page="true" style={{ display: "contents" }}>
      {/* 1 & 2. Hero + AI Digital Modernization Banner */}
      <div style={{ position: "relative" }}>
        <Hero />
        <ModernizeBusinessBanner />
      </div>

      {/* 3. Editorial Rotary Dial Capabilities Showcase ("What We Do") */}
      <SectionScrollCurtain
        prevBackground="linear-gradient(100deg, #E89D34 0%, #F4B34C 55%, #F8C66D 100%)"
        lineTheme="light"
        zIndex={3}
      >
        <ServicesEditorialDial />
      </SectionScrollCurtain>

      {/* 4. Client Logo Cloud */}
      <SectionScrollCurtain
        prevBackground="#09101E"
        lineTheme="dark"
        zIndex={4}
      >
        <LogoCloudSection />
      </SectionScrollCurtain>

      {/* 5. Industries 3D Perspective Ribbon */}
      <IndustriesRibbonSection />

      {/* 6. Latest Insights (Editorial Asymmetric Layout) */}
      <SectionScrollCurtain
        prevBackground="#FFFFFF"
        lineTheme="light"
        zIndex={6}
      >
        <HomeInsightsSection />
      </SectionScrollCurtain>
    </div>
  );
}
