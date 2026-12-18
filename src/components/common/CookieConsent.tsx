"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { SITE_MISC_TRANSLATIONS } from "@/lib/translations/siteMisc";

interface CookiePreferences {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
}

const STORAGE_KEY = "roacs_cookie_consent";
export const OPEN_PREFERENCES_EVENT = "roacs-open-cookie-preferences";

const DEFAULT_PREFERENCES: CookiePreferences = {
  essential: true,
  analytics: false,
  marketing: false,
};

function readSavedPreferences(): CookiePreferences | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const value: unknown = saved ? JSON.parse(saved) : null;
    if (typeof value !== "object" || value === null) return null;

    const preferences = value as Record<string, unknown>;
    if (
      typeof preferences.analytics !== "boolean" ||
      typeof preferences.marketing !== "boolean"
    ) {
      return null;
    }

    return {
      essential: true,
      analytics: preferences.analytics,
      marketing: preferences.marketing,
    };
  } catch {
    return null;
  }
}

export function CookieConsent() {
  const { locale } = useLanguage();
  const c = SITE_MISC_TRANSLATIONS[locale].cookie;
  const [visible, setVisible] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [prefs, setPrefs] = useState<CookiePreferences>(DEFAULT_PREFERENCES);

  useEffect(() => {
    if (readSavedPreferences()) return;
    const rafId = window.requestAnimationFrame(() => setVisible(true));
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    const openPreferences = () => {
      setPrefs(readSavedPreferences() || DEFAULT_PREFERENCES);
      setVisible(true);
      setShowCustomize(true);
    };

    window.addEventListener(OPEN_PREFERENCES_EVENT, openPreferences);
    return () => window.removeEventListener(OPEN_PREFERENCES_EVENT, openPreferences);
  }, []);

  const savePreferences = (nextPrefs: CookiePreferences) => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          ...nextPrefs,
          essential: true,
          updatedAt: new Date().toISOString(),
        })
      );
    } catch {
      // Ignore storage errors in private browsing
    }
    window.dispatchEvent(new Event("roacs-consent-updated"));
    setVisible(false);
    setShowCustomize(false);
  };

  if (!visible) return null;

  return (
    <>
      {/* Bottom Cookie Consent Banner */}
      <div
        role="dialog"
        aria-label={c.ariaLabel}
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 99998,
          backgroundColor: "#0A0D12",
          borderTop: "1px solid rgba(255, 255, 255, 0.12)",
          color: "#E4E4E7",
          padding: "1.15rem clamp(1.25rem, 4vw, 3.5rem)",
          boxShadow: "0 -8px 32px rgba(0, 0, 0, 0.45)",
        }}
      >
        <div
          style={{
            maxWidth: "1360px",
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1.25rem",
          }}
        >
          <div style={{ flex: "1 1 520px", minWidth: "260px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                fontSize: "1.05rem",
                fontWeight: 600,
                color: "#FFFFFF",
                marginBottom: "0.35rem",
              }}
            >
              <span aria-hidden="true">🍪</span>
              <span>{c.title}</span>
            </div>
            <p
              style={{
                fontSize: "0.84rem",
                lineHeight: 1.55,
                color: "#A1A1AA",
                margin: 0,
              }}
            >
              {c.bodyPrefix}{" "}
              <Link
                href="/privacy-policy"
                style={{
                  color: "#A81010",
                  textDecoration: "underline",
                  textUnderlineOffset: "3px",
                }}
              >
                {c.policyLink}
              </Link>
              .
            </p>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              flexShrink: 0,
            }}
          >
            <button
              type="button"
              onClick={() => savePreferences({ essential: true, analytics: true, marketing: true })}
              style={{
                backgroundColor: "#A81010",
                color: "#FFFFFF",
                border: "none",
                borderRadius: "4px",
                padding: "0.65rem 1.35rem",
                fontSize: "0.85rem",
                fontWeight: 600,
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              {c.accept}
            </button>

            <button
              type="button"
              onClick={() => setShowCustomize(true)}
              style={{
                backgroundColor: "#FFFFFF",
                color: "#18181B",
                border: "none",
                borderRadius: "4px",
                padding: "0.65rem 1.35rem",
                fontSize: "0.85rem",
                fontWeight: 600,
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              {c.customise}
            </button>
          </div>
        </div>
      </div>

      {/* Customise Cookies Modal */}
      {showCustomize && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={c.modalAria}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99999,
            backgroundColor: "rgba(0, 0, 0, 0.7)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1rem",
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: "480px",
              backgroundColor: "#111622",
              border: "1px solid rgba(255, 255, 255, 0.14)",
              borderRadius: "8px",
              padding: "1.5rem",
              color: "#FFFFFF",
              boxShadow: "0 20px 50px rgba(0, 0, 0, 0.55)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "1rem",
              }}
            >
              <h3 style={{ margin: 0, fontSize: "1.1rem", fontWeight: 600 }}>
                {c.modalTitle}
              </h3>
              <button
                type="button"
                onClick={() => setShowCustomize(false)}
                aria-label={c.closeAria}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "#A1A1AA",
                  cursor: "pointer",
                  padding: "0.25rem",
                }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem", marginBottom: "1.5rem" }}>
              <label style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
                <div>
                  <div style={{ fontSize: "0.9rem", fontWeight: 600 }}>{c.essentialTitle}</div>
                  <div style={{ fontSize: "0.78rem", color: "#A1A1AA" }}>{c.essentialDesc}</div>
                </div>
                <input type="checkbox" checked disabled />
              </label>

              <label style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", cursor: "pointer" }}>
                <div>
                  <div style={{ fontSize: "0.9rem", fontWeight: 600 }}>{c.analyticsTitle}</div>
                  <div style={{ fontSize: "0.78rem", color: "#A1A1AA" }}>{c.analyticsDesc}</div>
                </div>
                <input
                  type="checkbox"
                  name="analytics"
                  checked={prefs.analytics}
                  onChange={(e) => setPrefs((p) => ({ ...p, analytics: e.target.checked }))}
                />
              </label>

              <label style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", cursor: "pointer" }}>
                <div>
                  <div style={{ fontSize: "0.9rem", fontWeight: 600 }}>{c.marketingTitle}</div>
                  <div style={{ fontSize: "0.78rem", color: "#A1A1AA" }}>{c.marketingDesc}</div>
                </div>
                <input
                  type="checkbox"
                  name="marketing"
                  checked={prefs.marketing}
                  onChange={(e) => setPrefs((p) => ({ ...p, marketing: e.target.checked }))}
                />
              </label>
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.75rem" }}>
              <button
                type="button"
                onClick={() => savePreferences({ essential: true, analytics: false, marketing: false })}
                style={{
                  backgroundColor: "transparent",
                  color: "#E4E4E7",
                  border: "1px solid rgba(255, 255, 255, 0.25)",
                  borderRadius: "4px",
                  padding: "0.55rem 1rem",
                  fontSize: "0.84rem",
                  cursor: "pointer",
                }}
              >
                {c.reject}
              </button>
              <button
                type="button"
                onClick={() => savePreferences(prefs)}
                style={{
                  backgroundColor: "#A81010",
                  color: "#FFFFFF",
                  border: "none",
                  borderRadius: "4px",
                  padding: "0.55rem 1.15rem",
                  fontSize: "0.84rem",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {c.save}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
