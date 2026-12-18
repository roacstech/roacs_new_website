"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { X, ShieldCheck, Lock, BarChart3, Sparkles } from "lucide-react";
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
          onClick={() => {
            setShowCustomize(false);
            if (readSavedPreferences()) setVisible(false);
          }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99999,
            backgroundColor: "rgba(10, 17, 30, 0.62)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1rem",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "500px",
              backgroundColor: "#FFFFFF",
              border: "1px solid rgba(16, 29, 53, 0.12)",
              borderTop: "3px solid #A81010",
              borderRadius: "16px",
              padding: "1.5rem",
              color: "#101D35",
              boxShadow: "0 28px 70px -16px rgba(10, 17, 30, 0.38)",
            }}
          >
            {/* Modal Header */}
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
                gap: "1rem",
                paddingBottom: "1rem",
                marginBottom: "1.1rem",
                borderBottom: "1px solid rgba(16, 29, 53, 0.1)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <div
                  style={{
                    width: "38px",
                    height: "38px",
                    borderRadius: "10px",
                    backgroundColor: "#F6F5F1",
                    border: "1px solid rgba(16, 29, 53, 0.1)",
                    display: "grid",
                    placeItems: "center",
                    color: "#A81010",
                    flexShrink: 0,
                  }}
                >
                  <ShieldCheck size={19} />
                </div>
                <div>
                  <h3
                    style={{
                      margin: 0,
                      fontSize: "1.2rem",
                      fontWeight: 700,
                      letterSpacing: "-0.02em",
                      color: "#101D35",
                    }}
                  >
                    {c.modalTitle}
                  </h3>
                  <p
                    style={{
                      margin: "0.15rem 0 0",
                      fontSize: "0.82rem",
                      color: "#4A5568",
                      lineHeight: 1.4,
                    }}
                  >
                    Manage your privacy and analytics consent settings.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setShowCustomize(false);
                  if (readSavedPreferences()) setVisible(false);
                }}
                aria-label={c.closeAria}
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "999px",
                  background: "#F6F5F1",
                  border: "1px solid rgba(16, 29, 53, 0.1)",
                  color: "#4A5568",
                  display: "grid",
                  placeItems: "center",
                  cursor: "pointer",
                  flexShrink: 0,
                }}
              >
                <X size={16} />
              </button>
            </div>

            {/* Category Cards */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "1.35rem" }}>
              {/* Essential */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "1rem",
                  padding: "0.95rem 1rem",
                  backgroundColor: "#F6F5F1",
                  border: "1px solid rgba(16, 29, 53, 0.08)",
                  borderRadius: "10px",
                }}
              >
                <div style={{ display: "flex", alignItems: "flex-start", gap: "0.7rem" }}>
                  <Lock size={16} color="#101D35" style={{ marginTop: "3px", flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: "0.94rem", fontWeight: 700, color: "#101D35" }}>
                      {c.essentialTitle}
                    </div>
                    <div style={{ fontSize: "0.8rem", color: "#4A5568", lineHeight: 1.45, marginTop: "2px" }}>
                      {c.essentialDesc}
                    </div>
                  </div>
                </div>
                <span
                  style={{
                    flexShrink: 0,
                    padding: "0.25rem 0.65rem",
                    borderRadius: "999px",
                    backgroundColor: "rgba(18, 165, 148, 0.12)",
                    border: "1px solid rgba(18, 165, 148, 0.3)",
                    color: "#0F766E",
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    whiteSpace: "nowrap",
                  }}
                >
                  Always Active
                </span>
              </div>

              {/* Analytics */}
              <div
                onClick={() => setPrefs((p) => ({ ...p, analytics: !p.analytics }))}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "1rem",
                  padding: "0.95rem 1rem",
                  backgroundColor: prefs.analytics ? "rgba(16, 29, 53, 0.03)" : "#FFFFFF",
                  border: prefs.analytics
                    ? "1px solid rgba(16, 29, 53, 0.28)"
                    : "1px solid rgba(16, 29, 53, 0.1)",
                  borderRadius: "10px",
                  cursor: "pointer",
                  transition: "border-color 0.2s ease, background-color 0.2s ease",
                }}
              >
                <div style={{ display: "flex", alignItems: "flex-start", gap: "0.7rem" }}>
                  <BarChart3 size={16} color="#A81010" style={{ marginTop: "3px", flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: "0.94rem", fontWeight: 700, color: "#101D35" }}>
                      {c.analyticsTitle}
                    </div>
                    <div style={{ fontSize: "0.8rem", color: "#4A5568", lineHeight: 1.45, marginTop: "2px" }}>
                      {c.analyticsDesc}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={prefs.analytics}
                  aria-label={c.analyticsTitle}
                  onClick={(e) => {
                    e.stopPropagation();
                    setPrefs((p) => ({ ...p, analytics: !p.analytics }));
                  }}
                  style={{
                    position: "relative",
                    width: "44px",
                    height: "24px",
                    borderRadius: "999px",
                    border: 0,
                    padding: 0,
                    backgroundColor: prefs.analytics ? "#101D35" : "#CBD5E1",
                    cursor: "pointer",
                    flexShrink: 0,
                    transition: "background-color 0.2s ease",
                  }}
                >
                  <span
                    style={{
                      position: "absolute",
                      top: "3px",
                      left: prefs.analytics ? "23px" : "3px",
                      width: "18px",
                      height: "18px",
                      borderRadius: "50%",
                      backgroundColor: "#FFFFFF",
                      boxShadow: "0 1px 3px rgba(0, 0, 0, 0.25)",
                      transition: "left 0.2s ease",
                    }}
                  />
                </button>
              </div>

              {/* Marketing */}
              <div
                onClick={() => setPrefs((p) => ({ ...p, marketing: !p.marketing }))}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "1rem",
                  padding: "0.95rem 1rem",
                  backgroundColor: prefs.marketing ? "rgba(16, 29, 53, 0.03)" : "#FFFFFF",
                  border: prefs.marketing
                    ? "1px solid rgba(16, 29, 53, 0.28)"
                    : "1px solid rgba(16, 29, 53, 0.1)",
                  borderRadius: "10px",
                  cursor: "pointer",
                  transition: "border-color 0.2s ease, background-color 0.2s ease",
                }}
              >
                <div style={{ display: "flex", alignItems: "flex-start", gap: "0.7rem" }}>
                  <Sparkles size={16} color="#A81010" style={{ marginTop: "3px", flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: "0.94rem", fontWeight: 700, color: "#101D35" }}>
                      {c.marketingTitle}
                    </div>
                    <div style={{ fontSize: "0.8rem", color: "#4A5568", lineHeight: 1.45, marginTop: "2px" }}>
                      {c.marketingDesc}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={prefs.marketing}
                  aria-label={c.marketingTitle}
                  onClick={(e) => {
                    e.stopPropagation();
                    setPrefs((p) => ({ ...p, marketing: !p.marketing }));
                  }}
                  style={{
                    position: "relative",
                    width: "44px",
                    height: "24px",
                    borderRadius: "999px",
                    border: 0,
                    padding: 0,
                    backgroundColor: prefs.marketing ? "#101D35" : "#CBD5E1",
                    cursor: "pointer",
                    flexShrink: 0,
                    transition: "background-color 0.2s ease",
                  }}
                >
                  <span
                    style={{
                      position: "absolute",
                      top: "3px",
                      left: prefs.marketing ? "23px" : "3px",
                      width: "18px",
                      height: "18px",
                      borderRadius: "50%",
                      backgroundColor: "#FFFFFF",
                      boxShadow: "0 1px 3px rgba(0, 0, 0, 0.25)",
                      transition: "left 0.2s ease",
                    }}
                  />
                </button>
              </div>
            </div>

            {/* Footer Actions */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "flex-end",
                gap: "0.65rem",
                paddingTop: "1rem",
                borderTop: "1px solid rgba(16, 29, 53, 0.1)",
              }}
            >
              <button
                type="button"
                onClick={() => savePreferences({ essential: true, analytics: false, marketing: false })}
                style={{
                  backgroundColor: "transparent",
                  color: "#101D35",
                  border: "1px solid rgba(16, 29, 53, 0.24)",
                  borderRadius: "8px",
                  padding: "0.6rem 1.05rem",
                  fontSize: "0.85rem",
                  fontWeight: 700,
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
                  borderRadius: "8px",
                  padding: "0.6rem 1.25rem",
                  fontSize: "0.85rem",
                  fontWeight: 700,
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
