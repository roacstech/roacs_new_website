"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { PreFooterContact } from "@/components/layout/PreFooterContact";
import { Footer } from "@/components/layout/Footer";
import { TargetCursor } from "@/components/common/TargetCursor";
import { CookieConsent } from "@/components/common/CookieConsent";
import { RoacsChatbot } from "@/components/common/RoacsChatbot";
import { HomeSmoothScroll } from "@/components/home/HomeSmoothScroll";
import { Preloader } from "@/components/common/Preloader";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  if (isAdmin) {
    return <main style={{ minHeight: "100vh" }}>{children}</main>;
  }

  return (
    <>
      <HomeSmoothScroll />
      <TargetCursor />
      <Header />
      <div style={{ minHeight: "calc(100vh - 70px)", position: "relative" }}>
        <main style={{ display: "contents" }}>{children}</main>
        <PreFooterContact />
      </div>
      <Footer />
      <CookieConsent />
      <RoacsChatbot />
      <Preloader />
    </>
  );
}
