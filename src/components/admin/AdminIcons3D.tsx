"use client";

import React, { useId } from "react";
import type { ContentType } from "@/lib/content/types";

export function AdminOverviewIcon({
  size = 18,
  active = false,
}: {
  size?: number;
  active?: boolean;
}) {
  const stroke = active ? "#ffffff" : "#475569";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="3.5"
        y="3.5"
        width="7"
        height="7"
        rx="1.6"
        stroke={stroke}
        strokeWidth="1.9"
      />
      <rect
        x="13.5"
        y="3.5"
        width="7"
        height="7"
        rx="1.6"
        stroke={stroke}
        strokeWidth="1.9"
      />
      <rect
        x="3.5"
        y="13.5"
        width="7"
        height="7"
        rx="1.6"
        stroke={stroke}
        strokeWidth="1.9"
      />
      <rect
        x="13.5"
        y="13.5"
        width="7"
        height="7"
        rx="1.6"
        stroke={stroke}
        strokeWidth="1.9"
      />
    </svg>
  );
}

export function AdminAnalyticsIcon({
  size = 18,
  active = false,
}: {
  size?: number;
  active?: boolean;
}) {
  const stroke = active ? "#ffffff" : "#334155";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 4.5V18.5C4 19.05 4.45 19.5 5 19.5H20"
        stroke={stroke}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.5 14.5L11.2 10.8L14.3 13.3L19.5 7.5"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AdminBlogIcon({
  size = 19,
  active = false,
}: {
  size?: number;
  active?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  if (active) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M3.5 5.5C6.5 5.5 9.5 6.4 12 8C14.5 6.4 17.5 5.5 20.5 5.5V18C17.5 18 14.5 18.8 12 20.2C9.5 18.8 6.5 18 3.5 18V5.5Z"
          fill="rgba(255,255,255,0.22)"
          stroke="#ffffff"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M12 8V20" stroke="#ffffff" strokeWidth="1.6" />
      </svg>
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`bookL-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fca5a5" />
          <stop offset="55%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#b91c1c" />
        </linearGradient>
        <linearGradient id={`bookR-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f87171" />
          <stop offset="100%" stopColor="#dc2626" />
        </linearGradient>
      </defs>
      <path
        d="M3 6.2C6 5.4 9.5 6 12 7.8V19.6C9.4 18.1 6 17.7 3 18.3V6.2Z"
        fill={`url(#bookL-${uid})`}
      />
      <path
        d="M21 6.2C18 5.4 14.5 6 12 7.8V19.6C14.6 18.1 18 17.7 21 18.3V6.2Z"
        fill={`url(#bookR-${uid})`}
      />
      <path
        d="M4.6 5.4C7.2 4.8 9.8 5.4 12 7C14.2 5.4 16.8 4.8 19.4 5.4V16.8C16.8 16.3 14.2 16.8 12 18.2C9.8 16.8 7.2 16.3 4.6 16.8V5.4Z"
        fill="#fff5f5"
        opacity="0.34"
      />
      <path d="M12 7.6V19.6" stroke="#991b1b" strokeWidth="1.2" opacity="0.45" />
    </svg>
  );
}

export function AdminInsightIcon({
  size = 19,
  active = false,
}: {
  size?: number;
  active?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  if (active) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3.5C8.4 3.5 5.5 6.4 5.5 10C5.5 12.4 6.8 14.4 8.7 15.5C9.2 15.8 9.5 16.4 9.5 17H14.5C14.5 16.4 14.8 15.8 15.3 15.5C17.2 14.4 18.5 12.4 18.5 10C18.5 6.4 15.6 3.5 12 3.5Z"
          fill="rgba(255,255,255,0.22)"
          stroke="#ffffff"
          strokeWidth="1.8"
        />
        <path d="M9.8 19.5H14.2" stroke="#ffffff" strokeWidth="1.9" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id={`bulb-${uid}`} cx="40%" cy="32%" r="65%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="45%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#d97706" />
        </radialGradient>
      </defs>
      <path
        d="M12 3C8.2 3 5.3 5.9 5.3 9.7C5.3 12.2 6.6 14.3 8.6 15.5C9.1 15.8 9.4 16.3 9.5 16.9H14.5C14.6 16.3 14.9 15.8 15.4 15.5C17.4 14.3 18.7 12.2 18.7 9.7C18.7 5.9 15.8 3 12 3Z"
        fill={`url(#bulb-${uid})`}
      />
      <ellipse cx="9.6" cy="7.3" rx="1.6" ry="2.4" transform="rotate(-24 9.6 7.3)" fill="#ffffff" opacity="0.55" />
      <rect x="9.3" y="16.8" width="5.4" height="2.4" rx="1" fill="#cbd5e1" />
      <rect x="10" y="19.3" width="4" height="1.9" rx="0.9" fill="#64748b" />
    </svg>
  );
}

export function AdminCaseStudyIcon({
  size = 19,
  active = false,
}: {
  size?: number;
  active?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  if (active) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M9 6.5V5.2C9 4.54 9.54 4 10.2 4H13.8C14.46 4 15 4.54 15 5.2V6.5"
          stroke="#ffffff"
          strokeWidth="1.8"
        />
        <rect
          x="3.5"
          y="6.8"
          width="17"
          height="13"
          rx="2.6"
          fill="rgba(255,255,255,0.22)"
          stroke="#ffffff"
          strokeWidth="1.8"
        />
        <path d="M3.5 11.8H20.5" stroke="#ffffff" strokeWidth="1.5" />
      </svg>
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`caseTop-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
        <linearGradient id={`caseBody-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1e40af" />
        </linearGradient>
      </defs>
      <path
        d="M9 6.5V5C9 4.2 9.6 3.6 10.4 3.6H13.6C14.4 3.6 15 4.2 15 5V6.5"
        stroke="#1e40af"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect x="3" y="6.8" width="18" height="13.2" rx="3" fill={`url(#caseBody-${uid})`} />
      <path
        d="M3 9.4C3 7.96 4.16 6.8 5.6 6.8H18.4C19.84 6.8 21 7.96 21 9.4V12C21 12.55 20.55 13 20 13H4C3.45 13 3 12.55 3 12V9.4Z"
        fill={`url(#caseTop-${uid})`}
      />
      <rect x="10.6" y="11.3" width="2.8" height="2.4" rx="0.8" fill="#dbeafe" />
    </svg>
  );
}

export function AdminWhitepaperIcon({
  size = 19,
  active = false,
}: {
  size?: number;
  active?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  if (active) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M6.5 3.5H14.2L18.5 7.8V19.5C18.5 20.05 18.05 20.5 17.5 20.5H6.5C5.95 20.5 5.5 20.05 5.5 19.5V4.5C5.5 3.95 5.95 3.5 6.5 3.5Z"
          fill="rgba(255,255,255,0.22)"
          stroke="#ffffff"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M9 11.5H15M9 15H13.5" stroke="#ffffff" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`docG-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#86efac" />
          <stop offset="50%" stopColor="#22c55e" />
          <stop offset="100%" stopColor="#15803d" />
        </linearGradient>
      </defs>
      <path
        d="M6 3.5H14.3L18.8 8V19.2C18.8 20.03 18.13 20.7 17.3 20.7H6.7C5.87 20.7 5.2 20.03 5.2 19.2V5C5.2 4.17 5.87 3.5 6.7 3.5H6Z"
        fill={`url(#docG-${uid})`}
      />
      <path
        d="M14.3 3.5V7C14.3 7.55 14.75 8 15.3 8H18.8L14.3 3.5Z"
        fill="#dcfce7"
        opacity="0.85"
      />
      <path
        d="M8.5 11.6H15.2M8.5 14.6H15.2M8.5 17.4H12.5"
        stroke="#ecfdf5"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AdminCategoryIcon({
  type,
  size = 20,
}: {
  type: ContentType;
  size?: number;
}) {
  switch (type) {
    case "BLOG":
      return <AdminBlogIcon size={size} />;
    case "INSIGHT":
      return <AdminInsightIcon size={size} />;
    case "CASE_STUDY":
      return <AdminCaseStudyIcon size={size} />;
    case "WHITEPAPER":
      return <AdminWhitepaperIcon size={size} />;
  }
}
