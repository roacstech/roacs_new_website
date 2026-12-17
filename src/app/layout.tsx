import type { Metadata, Viewport } from "next";
import { Bona_Nova } from "next/font/google";
import { cookies } from "next/headers";
import "@/app/globals.css";
import { Header } from "@/components/layout/Header";
import { PreFooterContact } from "@/components/layout/PreFooterContact";
import { Footer } from "@/components/layout/Footer";
import { TargetCursor } from "@/components/common/TargetCursor";
import { CookieConsent } from "@/components/common/CookieConsent";
import { RoacsChatbot } from "@/components/common/RoacsChatbot";
import { HomeSmoothScroll } from "@/components/home/HomeSmoothScroll";
import { LanguageProvider, type Locale } from "@/lib/i18n";
import { constructMetadata, generateOrganizationSchema } from "@/lib/metadata";

const VALID_LOCALES: Locale[] = ["en", "fr", "es", "ar"];

const bonaNova = Bona_Nova({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-bona-nova-base",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#101D35",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = constructMetadata();

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = generateOrganizationSchema();
  const cookieStore = await cookies();
  const rawLocale = cookieStore.get("roacs_locale")?.value;
  const initialLocale: Locale =
    rawLocale && VALID_LOCALES.includes(rawLocale as Locale)
      ? (rawLocale as Locale)
      : "en";
  const initialDir = initialLocale === "ar" ? "rtl" : "ltr";

  return (
    <html lang={initialLocale} dir={initialDir} className={bonaNova.variable}>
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
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&text=0123456789&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        <LanguageProvider initialLocale={initialLocale}>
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
        </LanguageProvider>
      </body>
    </html>
  );
}
