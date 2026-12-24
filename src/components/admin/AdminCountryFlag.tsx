"use client";

import React from "react";
import { Globe } from "lucide-react";

function normalizeCountry(raw: string): string {
  return raw
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
}

export function AdminCountryFlag({
  country,
  size = 18,
}: {
  country: string;
  size?: number;
}) {
  const key = normalizeCountry(country);
  const h = Math.round((size * 3) / 4);

  if (key === "india") {
    return (
      <svg width={size} height={h} viewBox="0 0 24 18" style={{ borderRadius: 3, flexShrink: 0, boxShadow: "0 1px 2px rgba(16,29,53,0.14)" }} aria-hidden="true">
        <rect width="24" height="6" y="0" fill="#FF9933" />
        <rect width="24" height="6" y="6" fill="#FFFFFF" />
        <rect width="24" height="6" y="12" fill="#138808" />
        <circle cx="12" cy="9" r="2.2" fill="none" stroke="#000080" strokeWidth="0.9" />
        <circle cx="12" cy="9" r="0.6" fill="#000080" />
      </svg>
    );
  }

  if (key === "united states" || key === "usa" || key === "us") {
    return (
      <svg width={size} height={h} viewBox="0 0 24 18" style={{ borderRadius: 3, flexShrink: 0, boxShadow: "0 1px 2px rgba(16,29,53,0.14)" }} aria-hidden="true">
        <rect width="24" height="18" fill="#FFFFFF" />
        <rect width="24" height="2.6" y="0" fill="#B22234" />
        <rect width="24" height="2.6" y="5.1" fill="#B22234" />
        <rect width="24" height="2.6" y="10.2" fill="#B22234" />
        <rect width="24" height="2.7" y="15.3" fill="#B22234" />
        <rect width="11" height="10.2" fill="#3C3B6E" />
        <circle cx="3.2" cy="3" r="0.7" fill="#FFFFFF" />
        <circle cx="7.2" cy="3" r="0.7" fill="#FFFFFF" />
        <circle cx="5.2" cy="5.2" r="0.7" fill="#FFFFFF" />
        <circle cx="3.2" cy="7.4" r="0.7" fill="#FFFFFF" />
        <circle cx="7.2" cy="7.4" r="0.7" fill="#FFFFFF" />
      </svg>
    );
  }

  if (key === "france" || key === "reunion") {
    return (
      <svg width={size} height={h} viewBox="0 0 24 18" style={{ borderRadius: 3, flexShrink: 0, boxShadow: "0 1px 2px rgba(16,29,53,0.14)" }} aria-hidden="true">
        <rect width="8" height="18" x="0" fill="#0055A4" />
        <rect width="8" height="18" x="8" fill="#FFFFFF" />
        <rect width="8" height="18" x="16" fill="#EF4135" />
      </svg>
    );
  }

  if (key === "united kingdom" || key === "uk" || key === "great britain") {
    return (
      <svg width={size} height={h} viewBox="0 0 24 18" style={{ borderRadius: 3, flexShrink: 0, boxShadow: "0 1px 2px rgba(16,29,53,0.14)" }} aria-hidden="true">
        <rect width="24" height="18" fill="#012169" />
        <path d="M0 0L24 18M24 0L0 18" stroke="#FFFFFF" strokeWidth="3" />
        <path d="M0 0L24 18M24 0L0 18" stroke="#C8102E" strokeWidth="1.4" />
        <path d="M12 0V18M0 9H24" stroke="#FFFFFF" strokeWidth="5" />
        <path d="M12 0V18M0 9H24" stroke="#C8102E" strokeWidth="2.8" />
      </svg>
    );
  }

  if (key === "united arab emirates" || key === "uae") {
    return (
      <svg width={size} height={h} viewBox="0 0 24 18" style={{ borderRadius: 3, flexShrink: 0, boxShadow: "0 1px 2px rgba(16,29,53,0.14)" }} aria-hidden="true">
        <rect width="18" height="6" x="6" y="0" fill="#00732F" />
        <rect width="18" height="6" x="6" y="6" fill="#FFFFFF" />
        <rect width="18" height="6" x="6" y="12" fill="#000000" />
        <rect width="6" height="18" x="0" y="0" fill="#FF0000" />
      </svg>
    );
  }

  if (key === "germany") {
    return (
      <svg width={size} height={h} viewBox="0 0 24 18" style={{ borderRadius: 3, flexShrink: 0, boxShadow: "0 1px 2px rgba(16,29,53,0.14)" }} aria-hidden="true">
        <rect width="24" height="6" y="0" fill="#000000" />
        <rect width="24" height="6" y="6" fill="#DD0000" />
        <rect width="24" height="6" y="12" fill="#FFCE00" />
      </svg>
    );
  }

  if (key === "canada") {
    return (
      <svg width={size} height={h} viewBox="0 0 24 18" style={{ borderRadius: 3, flexShrink: 0, boxShadow: "0 1px 2px rgba(16,29,53,0.14)" }} aria-hidden="true">
        <rect width="6" height="18" x="0" fill="#D80621" />
        <rect width="12" height="18" x="6" fill="#FFFFFF" />
        <rect width="6" height="18" x="18" fill="#D80621" />
        <path d="M12 4.2L13.2 7.2L15.6 6.8L14 9.2L15.2 10.6L12.6 10.6L12.6 13.4H11.4V10.6H8.8L10 9.2L8.4 6.8L10.8 7.2L12 4.2Z" fill="#D80621" />
      </svg>
    );
  }

  if (key === "singapore") {
    return (
      <svg width={size} height={h} viewBox="0 0 24 18" style={{ borderRadius: 3, flexShrink: 0, boxShadow: "0 1px 2px rgba(16,29,53,0.14)" }} aria-hidden="true">
        <rect width="24" height="9" y="0" fill="#EF3340" />
        <rect width="24" height="9" y="9" fill="#FFFFFF" />
        <circle cx="6.2" cy="4.5" r="2.6" fill="#FFFFFF" />
        <circle cx="7.4" cy="4.5" r="2.1" fill="#EF3340" />
      </svg>
    );
  }

  if (key === "australia") {
    return (
      <svg width={size} height={h} viewBox="0 0 24 18" style={{ borderRadius: 3, flexShrink: 0, boxShadow: "0 1px 2px rgba(16,29,53,0.14)" }} aria-hidden="true">
        <rect width="24" height="18" fill="#00008B" />
        <rect width="11" height="8.5" fill="#012169" />
        <path d="M5.5 0V8.5M0 4.25H11" stroke="#FFFFFF" strokeWidth="2.2" />
        <path d="M5.5 0V8.5M0 4.25H11" stroke="#C8102E" strokeWidth="1.2" />
        <circle cx="17.5" cy="5.5" r="1" fill="#FFFFFF" />
        <circle cx="15" cy="11.5" r="1" fill="#FFFFFF" />
        <circle cx="19.5" cy="11" r="1.2" fill="#FFFFFF" />
        <circle cx="6" cy="13.2" r="1.4" fill="#FFFFFF" />
      </svg>
    );
  }

  if (key === "japan") {
    return (
      <svg width={size} height={h} viewBox="0 0 24 18" style={{ borderRadius: 3, flexShrink: 0, boxShadow: "0 1px 2px rgba(16,29,53,0.14)" }} aria-hidden="true">
        <rect width="24" height="18" fill="#FFFFFF" />
        <circle cx="12" cy="9" r="4.5" fill="#BC002D" />
      </svg>
    );
  }

  if (key === "saudi arabia") {
    return (
      <svg width={size} height={h} viewBox="0 0 24 18" style={{ borderRadius: 3, flexShrink: 0, boxShadow: "0 1px 2px rgba(16,29,53,0.14)" }} aria-hidden="true">
        <rect width="24" height="18" fill="#006C35" />
        <path d="M6 12.2H18" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M7 7.2H17" stroke="#FFFFFF" strokeWidth="1.2" strokeDasharray="2 1.5" />
      </svg>
    );
  }

  if (key === "netherlands") {
    return (
      <svg width={size} height={h} viewBox="0 0 24 18" style={{ borderRadius: 3, flexShrink: 0, boxShadow: "0 1px 2px rgba(16,29,53,0.14)" }} aria-hidden="true">
        <rect width="24" height="6" y="0" fill="#AE1C28" />
        <rect width="24" height="6" y="6" fill="#FFFFFF" />
        <rect width="24" height="6" y="12" fill="#21468B" />
      </svg>
    );
  }

  if (key === "spain") {
    return (
      <svg width={size} height={h} viewBox="0 0 24 18" style={{ borderRadius: 3, flexShrink: 0, boxShadow: "0 1px 2px rgba(16,29,53,0.14)" }} aria-hidden="true">
        <rect width="24" height="4.5" y="0" fill="#AA151B" />
        <rect width="24" height="9" y="4.5" fill="#F1BF00" />
        <rect width="24" height="4.5" y="13.5" fill="#AA151B" />
      </svg>
    );
  }

  return (
    <Globe
      style={{ width: size - 2, height: size - 2, color: "#64748b", flexShrink: 0 }}
      aria-hidden="true"
    />
  );
}
