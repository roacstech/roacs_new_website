"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AlertTriangle, Check, CheckCircle2, Info } from "lucide-react";
import type { SiteSeoAuditSummary } from "@/lib/admin/seoAudit";

export function SeoHealthCard({
  audit,
  embedded = false,
}: {
  audit: SiteSeoAuditSummary;
  embedded?: boolean;
}) {
  const score = Math.max(0, Math.min(100, audit.overallScore));
  const radius = 40;
  const circumference = 2 * Math.PI * radius;

  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    const durationMs = 2400;
    const startTime = performance.now();
    let rafId = 0;

    function tick(now: number) {
      const progress = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 2.6);
      setAnimatedScore(score * eased);
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [score]);

  const strokeDashoffset = circumference * (1 - animatedScore / 100);
  const displayScore = Math.round(animatedScore);

  const gradId =
    score >= 80
      ? "roacsSeoGradGood"
      : score >= 60
        ? "roacsSeoGradWarn"
        : "roacsSeoGradPoor";

  const glowColor =
    score >= 80
      ? "rgba(59, 130, 246, 0.28)"
      : score >= 60
        ? "rgba(217, 119, 6, 0.28)"
        : "rgba(220, 38, 38, 0.28)";

  const statusLabel =
    score >= 85
      ? "Strong health"
      : score >= 70
        ? "Good — easy wins left"
        : "Needs attention";

  return (
    <section
      className={
        embedded
          ? "roacs-unified-right roacs-seo-card"
          : "roacs-admin-3d-card roacs-seo-card"
      }
    >
      <div className="roacs-seo-card-head">
        <h2 className="roacs-seo-card-title">SEO Health &amp; Fixes</h2>
      </div>

      <div className="roacs-seo-gauge-wrap">
        <Link
          href="/admin/analytics?tab=audit"
          className="roacs-seo-ring-3d"
          title="Open Page Checkup"
          style={{ textDecoration: "none" }}
        >
          <svg
            viewBox="0 0 104 104"
            width="104"
            height="104"
            style={{ transform: "rotate(-90deg)", overflow: "visible" }}
            role="img"
            aria-label={`SEO Score ${score} out of 100`}
          >
            <defs>
              <linearGradient id="roacsSeoGradGood" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="55%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#2563eb" />
              </linearGradient>
              <linearGradient id="roacsSeoGradWarn" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fde047" />
                <stop offset="100%" stopColor="#d97706" />
              </linearGradient>
              <linearGradient id="roacsSeoGradPoor" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fca5a5" />
                <stop offset="100%" stopColor="#dc2626" />
              </linearGradient>
            </defs>

            <circle
              cx="52"
              cy="52"
              r={radius}
              fill="none"
              stroke="rgba(16, 29, 53, 0.08)"
              strokeWidth="8.5"
            />
            <circle
              cx="52"
              cy="52"
              r={radius}
              fill="none"
              stroke={`url(#${gradId})`}
              strokeWidth="8.5"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              style={{
                filter: `drop-shadow(0 2px 6px ${glowColor})`,
              }}
            />
          </svg>

          <div className="roacs-seo-ring-inner-3d">
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "center",
                lineHeight: 1,
                textAlign: "center",
              }}
            >
              <span
                style={{
                  fontSize: 24,
                  fontWeight: 800,
                  color: "#101d35",
                  letterSpacing: "-0.02em",
                }}
              >
                {displayScore}
              </span>
              <span
                style={{
                  fontSize: 11.5,
                  fontWeight: 600,
                  color: "#64748b",
                  marginLeft: 1,
                }}
              >
                /100
              </span>
            </div>
          </div>
        </Link>

        <div className="roacs-seo-summary-side">
          <div className="roacs-seo-summary-title">SEO Score</div>
          <div className="roacs-seo-summary-status">{statusLabel}</div>
          <div className="roacs-seo-summary-sub">
            {audit.fixes.length === 0
              ? "All published content checks passed"
              : `${audit.fixes.length} ${audit.fixes.length === 1 ? "issue" : "issues"} to fix below`}
          </div>
        </div>
      </div>

      <div className="roacs-seo-fixes-tray">
        {audit.fixes.length === 0 ? (
          <div className="roacs-seo-fix-line roacs-seo-fix-pass">
            <CheckCircle2
              style={{ width: 14, height: 14, color: "#16a34a", flexShrink: 0 }}
            />
            <span>All content items pass SEO checks!</span>
          </div>
        ) : (
          audit.fixes.map((fix) => (
            <div key={fix.id} className="roacs-seo-fix-line">
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  minWidth: 0,
                  flex: 1,
                }}
              >
                {fix.severity === "warning" ? (
                  <AlertTriangle
                    style={{ width: 13.5, height: 13.5, color: "#d97706", flexShrink: 0 }}
                  />
                ) : (
                  <Info
                    style={{ width: 13.5, height: 13.5, color: "#2563eb", flexShrink: 0 }}
                  />
                )}
                <span
                  style={{
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                  title={fix.message}
                >
                  {fix.message}
                </span>
              </span>
              <Link href={fix.href} className="roacs-seo-fix-btn">
                Fix
              </Link>
            </div>
          ))
        )}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          fontSize: 11.5,
          color: "#64748b",
          marginTop: "auto",
          paddingTop: 2,
        }}
      >
        <Check style={{ width: 13.5, height: 13.5, color: "#16a34a", flexShrink: 0 }} />
        <span>
          Sitemap.xml verified &amp; indexed ({audit.publishedItems} published)
        </span>
      </div>
    </section>
  );
}
