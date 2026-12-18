"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

const GA_ID = "G-NHK82VPPPV";
const STORAGE_KEY = "roacs_cookie_consent";

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

export function trackGenerateLead(source: string) {
  if (typeof window === "undefined" || !window.gtag) return;

  window.gtag("event", "generate_lead", {
    source,
  });
}

export function GoogleAnalytics() {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const checkConsent = () => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        const preferences = saved ? JSON.parse(saved) : null;
        setAllowed(preferences?.analytics === true);
      } catch {
        setAllowed(false);
      }
    };

    checkConsent();

    window.addEventListener("storage", checkConsent);
    window.addEventListener("roacs-consent-updated", checkConsent);

    return () => {
      window.removeEventListener("storage", checkConsent);
      window.removeEventListener("roacs-consent-updated", checkConsent);
    };
  }, []);

  if (!allowed) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GA_ID}');
        `}
      </Script>
    </>
  );
}
