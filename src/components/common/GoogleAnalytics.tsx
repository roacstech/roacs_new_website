"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import type { ContactFormSource } from "@/lib/contact-form";

const GA_ID = "G-NHK82VPPPV";
const STORAGE_KEY = "roacs_cookie_consent";
const SCRIPT_ID = "roacs-google-analytics";

interface AnalyticsConsent {
  analytics: boolean;
  marketing: boolean;
}

declare global {
  interface Window {
    dataLayer?: IArguments[];
    gtag?: (...args: unknown[]) => void;
    __roacsAnalyticsInitialized?: boolean;
    __roacsAnalyticsConsent?: boolean;
    __roacsLastPageView?: string;
  }
}

function readConsent(): AnalyticsConsent {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const preferences: unknown = saved ? JSON.parse(saved) : null;
    if (typeof preferences !== "object" || preferences === null) {
      return { analytics: false, marketing: false };
    }

    const consent = preferences as Record<string, unknown>;
    return {
      analytics: consent.analytics === true,
      marketing: consent.marketing === true,
    };
  } catch {
    return { analytics: false, marketing: false };
  }
}

function consentValues(consent: AnalyticsConsent) {
  return {
    analytics_storage: consent.analytics ? "granted" : "denied",
    ad_storage: consent.marketing ? "granted" : "denied",
    ad_user_data: consent.marketing ? "granted" : "denied",
    ad_personalization: consent.marketing ? "granted" : "denied",
  };
}

function initializeGoogleAnalytics(consent: AnalyticsConsent) {
  if (!consent.analytics || typeof window === "undefined") return;

  if (!window.__roacsAnalyticsInitialized) {
    const dataLayer = (window.dataLayer = window.dataLayer || []);
    function gtag() {
      // gtag.js expects the standard Arguments object pushed onto dataLayer
      // eslint-disable-next-line prefer-rest-params
      dataLayer.push(arguments);
    }
    window.gtag = gtag;
    window.gtag("consent", "default", {
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    window.gtag("js", new Date());
    window.gtag("config", GA_ID, { send_page_view: false });
    window.__roacsAnalyticsInitialized = true;

    if (!document.getElementById(SCRIPT_ID)) {
      const script = document.createElement("script");
      script.id = SCRIPT_ID;
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
      script.onerror = () => {
        window.__roacsAnalyticsInitialized = false;
        window.__roacsAnalyticsConsent = false;
        script.remove();
      };
      document.head.appendChild(script);
    }
  }

  window.gtag?.("consent", "update", consentValues(consent));
  window.__roacsAnalyticsConsent = true;
}

function updateGoogleAnalyticsConsent(consent: AnalyticsConsent) {
  if (consent.analytics) {
    initializeGoogleAnalytics(consent);
    return;
  }

  window.__roacsAnalyticsConsent = false;
  if (window.__roacsAnalyticsInitialized) {
    window.gtag?.("consent", "update", consentValues(consent));
  }
}

export function trackGenerateLead(source: ContactFormSource) {
  if (typeof window === "undefined") return;

  const consent = readConsent();
  if (!consent.analytics) {
    updateGoogleAnalyticsConsent(consent);
    return;
  }

  initializeGoogleAnalytics(consent);
  if (window.__roacsAnalyticsConsent !== true || !window.gtag) return;

  window.gtag("event", "generate_lead", { source });
}

export function GoogleAnalytics() {
  const pathname = usePathname();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const checkConsent = () => {
      if (pathname?.startsWith("/admin")) {
        setAllowed(false);
        return;
      }
      const consent = readConsent();
      updateGoogleAnalyticsConsent(consent);
      setAllowed(consent.analytics);
    };

    checkConsent();
    window.addEventListener("storage", checkConsent);
    window.addEventListener("roacs-consent-updated", checkConsent);

    return () => {
      window.removeEventListener("storage", checkConsent);
      window.removeEventListener("roacs-consent-updated", checkConsent);
    };
  }, [pathname]);

  useEffect(() => {
    if (pathname?.startsWith("/admin")) return;
    const consent = readConsent();
    if (
      !allowed ||
      !consent.analytics ||
      window.__roacsAnalyticsConsent !== true ||
      !window.gtag
    ) {
      return;
    }

    const page = `${pathname}${window.location.search}`;
    if (window.__roacsLastPageView === page) return;

    window.__roacsLastPageView = page;
    window.gtag("event", "page_view", {
      page_path: page,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [allowed, pathname]);

  return null;
}
