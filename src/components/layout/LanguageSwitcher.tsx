"use client";

import React, { useState, useRef, useEffect } from "react";
import { Globe, ChevronDown, Check } from "lucide-react";
import { LOCALE_OPTIONS, useLanguage, type Locale } from "@/lib/i18n";

interface LanguageSwitcherProps {
  isLightText?: boolean;
}

export function LanguageSwitcher({ isLightText = false }: LanguageSwitcherProps) {
  const { locale, setLocale } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  const current = LOCALE_OPTIONS.find((opt) => opt.code === locale) ?? LOCALE_OPTIONS[0];

  useEffect(() => {
    const onClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const handleSelect = (code: Locale) => {
    setLocale(code);
    setOpen(false);
  };

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Select Language"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.42rem",
          padding: "0.52rem 0.78rem",
          borderRadius: "0px",
          border: isLightText
            ? "1px solid rgba(255, 255, 255, 0.35)"
            : "1px solid rgba(16, 29, 53, 0.22)",
          backgroundColor: "transparent",
          color: isLightText ? "#FFFFFF" : "#101D35",
          fontSize: "0.8rem",
          fontWeight: 500,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          cursor: "pointer",
          transition: "border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease",
          whiteSpace: "nowrap",
        }}
      >
        <Globe size={15} strokeWidth={1.75} aria-hidden="true" />
        <span>{current.shortLabel}</span>
        <ChevronDown
          size={13}
          strokeWidth={2}
          aria-hidden="true"
          style={{
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.2s ease",
          }}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Languages"
          style={{
            position: "absolute",
            top: "calc(100% + 8px)",
            insetInlineEnd: 0,
            minWidth: "165px",
            backgroundColor: "#FFFFFF",
            border: "1px solid rgba(16, 29, 53, 0.14)",
            boxShadow: "0 16px 36px -12px rgba(16, 29, 53, 0.22)",
            padding: "0.35rem",
            zIndex: 100010,
          }}
        >
          {LOCALE_OPTIONS.map((option) => {
            const active = option.code === locale;
            return (
              <button
                key={option.code}
                type="button"
                role="option"
                aria-selected={active}
                dir={option.dir}
                onClick={() => handleSelect(option.code)}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "0.75rem",
                  padding: "0.55rem 0.7rem",
                  backgroundColor: active ? "#F6F5F1" : "transparent",
                  color: "#101D35",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "0.875rem",
                  fontWeight: active ? 700 : 500,
                  textAlign: "start",
                  transition: "background-color 0.15s ease",
                }}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                  <span
                    style={{
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      letterSpacing: "0.06em",
                      color: active ? "#c8a27a" : "#64748B",
                      minWidth: "20px",
                    }}
                  >
                    {option.shortLabel}
                  </span>
                  <span>{option.nativeName}</span>
                </span>
                {active && <Check size={14} color="#c8a27a" strokeWidth={2.5} />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
