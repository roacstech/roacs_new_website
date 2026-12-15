"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

export type Locale = "en" | "fr" | "es" | "ar";

export interface LocaleOption {
  code: Locale;
  label: string;
  nativeName: string;
  shortLabel: string;
  dir: "ltr" | "rtl";
}

export const LOCALE_OPTIONS: LocaleOption[] = [
  { code: "en", label: "English", nativeName: "English", shortLabel: "EN", dir: "ltr" },
  { code: "fr", label: "French", nativeName: "Français", shortLabel: "FR", dir: "ltr" },
  { code: "es", label: "Spanish", nativeName: "Español", shortLabel: "ES", dir: "ltr" },
  { code: "ar", label: "Arabic", nativeName: "العربية", shortLabel: "AR", dir: "rtl" },
];

const STORAGE_KEY = "roacs_locale";

interface LanguageContextValue {
  locale: Locale;
  dir: "ltr" | "rtl";
  setLocale: (next: Locale) => void;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "en",
  dir: "ltr",
  setLocale: () => {},
  isRTL: false,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
      if (saved && (saved === "en" || saved === "fr" || saved === "es" || saved === "ar")) {
        setLocaleState(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    const dir = locale === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  }, []);

  return (
    <LanguageContext.Provider
      value={{
        locale,
        dir: locale === "ar" ? "rtl" : "ltr",
        setLocale,
        isRTL: locale === "ar",
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
