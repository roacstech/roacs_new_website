import { Hero } from "@/components/home/Hero";
import { ModernizeBusinessBanner } from "@/components/home/ModernizeBusinessBanner";
import { ServicesEditorialDial } from "@/components/home/ServicesEditorialDial";
import { IndustriesRibbonSection } from "@/components/home/IndustriesRibbonSection";
import { HomeInsightsSection } from "@/components/home/HomeInsightsSection";
import { SectionScrollCurtain } from "@/components/home/SectionScrollCurtain";
import { HomeSmoothScroll } from "@/components/home/HomeSmoothScroll";

export default function HomePage() {
  return (
    <div data-home-page="true" style={{ display: "contents" }}>
      <HomeSmoothScroll />
      {/* 1 & 2. Hero + AI Digital Modernization Banner */}
      <div style={{ position: "relative" }}>
        <Hero />
        <ModernizeBusinessBanner />
      </div>

      {/* 3 & 4. Editorial Capabilities Showcase ("What We Do") + Transparent Industries Overlay */}
      <SectionScrollCurtain
        prevBackground="linear-gradient(90deg, #E89D34 0%, #F4B34C 55%, #F8C66D 100%)"
        lineTheme="light"
        zIndex={3}
      >
        <ServicesEditorialDial afterReveal={<IndustriesRibbonSection />} />
      </SectionScrollCurtain>

      {/* 5. Latest Insights (Editorial Asymmetric Layout) */}
      <div style={{ position: "relative", zIndex: 5 }}>
        <HomeInsightsSection />
      </div>
    </div>
  );
}
