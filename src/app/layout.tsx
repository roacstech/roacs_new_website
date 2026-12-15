import type { Metadata, Viewport } from "next";
import "@/app/globals.css";
import { Header } from "@/components/layout/Header";
import { PreFooterContact } from "@/components/layout/PreFooterContact";
import { Footer } from "@/components/layout/Footer";
import { TargetCursor } from "@/components/common/TargetCursor";
import { CookieConsent } from "@/components/common/CookieConsent";
import { HomeSmoothScroll } from "@/components/home/HomeSmoothScroll";
import { LanguageProvider } from "@/lib/i18n";
import { constructMetadata, generateOrganizationSchema } from "@/lib/metadata";

export const viewport: Viewport = {
  themeColor: "#101D35",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = constructMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = generateOrganizationSchema();

  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="apple-touch-icon" href="/roacs-icon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        <LanguageProvider>
          <HomeSmoothScroll />
          <TargetCursor />
          <Header />
          <main style={{ minHeight: "calc(100vh - 70px)" }}>{children}</main>
          <PreFooterContact />
          <Footer />
          <CookieConsent />
        </LanguageProvider>
      </body>
    </html>
  );
}
