"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useRef,
} from "react";
import { useRouter } from "next/navigation";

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
const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

function isValidLocale(value: string | null | undefined): value is Locale {
  return value === "en" || value === "fr" || value === "es" || value === "ar";
}

function writeLocaleCookie(next: Locale) {
  try {
    document.cookie = `${STORAGE_KEY}=${next}; path=/; max-age=${ONE_YEAR_SECONDS}; SameSite=Lax`;
  } catch {
    // ignore cookie errors
  }
}

interface LanguageContextValue {
  locale: Locale;
  dir: "ltr" | "rtl";
  setLocale: (next: Locale) => void;
  isRTL: boolean;
  isSwitching: boolean;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "en",
  dir: "ltr",
  setLocale: () => {},
  isRTL: false,
  isSwitching: false,
});

export function LanguageProvider({
  children,
  initialLocale = "en",
}: {
  children: React.ReactNode;
  initialLocale?: Locale;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const [isSwitching, setIsSwitching] = useState(false);
  const switchTimerRef = useRef<number | null>(null);
  const router = useRouter();

  // One-time migration fallback if user had localStorage saved before cookie existed
  useEffect(() => {
    try {
      const hasCookie = document.cookie
        .split("; ")
        .some((row) => row.startsWith(`${STORAGE_KEY}=`));
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!hasCookie && isValidLocale(saved)) {
        writeLocaleCookie(saved);
        if (saved !== locale) {
          setLocaleState(saved);
        }
      } else if (!hasCookie) {
        writeLocaleCookie(initialLocale);
      }
    } catch {
      // ignore storage errors
    }
  }, [initialLocale, locale]);

  useEffect(() => {
    const dir = locale === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale]);

  useEffect(() => {
    return () => {
      if (switchTimerRef.current) {
        window.clearTimeout(switchTimerRef.current);
      }
    };
  }, []);

  const setLocale = useCallback(
    (next: Locale) => {
      if (next === locale) return;
      if (switchTimerRef.current) {
        window.clearTimeout(switchTimerRef.current);
      }

      setIsSwitching(true);
      writeLocaleCookie(next);
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // ignore storage errors
      }

      // Apply locale cleanly while loader overlay covers the RTL/LTR swap
      window.requestAnimationFrame(() => {
        setLocaleState(next);
        router.refresh();
        switchTimerRef.current = window.setTimeout(() => {
          setIsSwitching(false);
        }, 320);
      });
    },
    [locale, router]
  );

  return (
    <LanguageContext.Provider
      value={{
        locale,
        dir: locale === "ar" ? "rtl" : "ltr",
        setLocale,
        isRTL: locale === "ar",
        isSwitching,
      }}
    >
      {children}

      {isSwitching && (
        <div
          role="status"
          aria-live="polite"
          aria-label="Switching language"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "rgba(246, 245, 241, 0.88)",
            backdropFilter: "blur(6px)",
            WebkitBackdropFilter: "blur(6px)",
          }}
        >
          <span
            style={{
              width: "40px",
              height: "40px",
              border: "3px solid rgba(11, 21, 40, 0.14)",
              borderTopColor: "#A81010",
              borderRadius: "50%",
              animation: "roacs-lang-spin 0.65s linear infinite",
            }}
          />
          <style>{`
            @keyframes roacs-lang-spin {
              to { transform: rotate(360deg); }
            }
          `}</style>
        </div>
      )}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
