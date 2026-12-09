"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { X } from "lucide-react";

interface CookiePreferences {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
}

const STORAGE_KEY = "roacs_cookie_consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [prefs, setPrefs] = useState<CookiePreferences>({
    essential: true,
    analytics: true,
    marketing: false,
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const savePreferences = (nextPrefs: CookiePreferences) => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ ...nextPrefs, updatedAt: new Date().toISOString() })
      );
    } catch {
      // Ignore storage errors in private browsing
    }
    setVisible(false);
    setShowCustomize(false);
  };

  if (!visible) return null;

  return (
    <>
      {/* Bottom Cookie Consent Banner */}
      <div
        role="dialog"
        aria-label="Cookie Consent"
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
              <span>Accept Cookies &amp; Privacy Policy?</span>
            </div>
            <p
              style={{
                fontSize: "0.84rem",
                lineHeight: 1.55,
                color: "#A1A1AA",
                margin: 0,
              }}
            >
              We use cookies to enable website functionality, understand the performance of our site,
              and serve more relevant content to you. For more information, please review our{" "}
              <Link
                href="/privacy-policy"
                style={{
                  color: "#E01918",
                  textDecoration: "underline",
                  textUnderlineOffset: "3px",
                }}
              >
                Privacy Policy and Cookies Policy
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
              onClick={() =>
                savePreferences({ essential: true, analytics: true, marketing: true })
              }
              style={{
                backgroundColor: "#E01918",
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
              Accept Cookies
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
              Customise Cookies
            </button>
          </div>
        </div>
      </div>

      {/* Customise Cookies Modal */}
      {showCustomize && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Customise Cookie Preferences"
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
                Cookie Preferences
              </h3>
              <button
                type="button"
                onClick={() => setShowCustomize(false)}
                aria-label="Close"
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
                  <div style={{ fontSize: "0.9rem", fontWeight: 600 }}>Essential Cookies</div>
                  <div style={{ fontSize: "0.78rem", color: "#A1A1AA" }}>Required for core site functionality.</div>
                </div>
                <input type="checkbox" checked disabled />
              </label>

              <label style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", cursor: "pointer" }}>
                <div>
                  <div style={{ fontSize: "0.9rem", fontWeight: 600 }}>Analytics &amp; Performance</div>
                  <div style={{ fontSize: "0.78rem", color: "#A1A1AA" }}>Helps us measure traffic and improve UX.</div>
                </div>
                <input
                  type="checkbox"
                  checked={prefs.analytics}
                  onChange={(e) => setPrefs((p) => ({ ...p, analytics: e.target.checked }))}
                />
              </label>

              <label style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", cursor: "pointer" }}>
                <div>
                  <div style={{ fontSize: "0.9rem", fontWeight: 600 }}>Marketing &amp; Personalisation</div>
                  <div style={{ fontSize: "0.78rem", color: "#A1A1AA" }}>Used to deliver relevant content and campaigns.</div>
                </div>
                <input
                  type="checkbox"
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
                Reject Non-Essential
              </button>
              <button
                type="button"
                onClick={() => savePreferences(prefs)}
                style={{
                  backgroundColor: "#E01918",
                  color: "#FFFFFF",
                  border: "none",
                  borderRadius: "4px",
                  padding: "0.55rem 1.15rem",
                  fontSize: "0.84rem",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
