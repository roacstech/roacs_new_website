"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BarChart3, TrendingDown, TrendingUp } from "lucide-react";
import type { Ga4ReportData } from "@/lib/admin/googleAnalytics";
import { AnimatedMetricNumber } from "@/components/admin/AdminAnimatedNumber";

function formatCompact(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toLocaleString("en-US");
}

function computeNiceMax(rawMax: number): number {
  const safe = Math.max(4, rawMax);
  const roughStep = safe / 4;
  const pow10 = Math.pow(10, Math.floor(Math.log10(roughStep)));
  const norm = roughStep / pow10;
  const niceNorm =
    norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10;
  return Math.ceil(niceNorm * pow10) * 4;
}

function formatAxisTick(val: number): string {
  if (val >= 1_000_000) {
    const m = val / 1_000_000;
    return `${Number.isInteger(m) ? m : m.toFixed(1)}M`;
  }
  if (val >= 1_000) {
    const k = val / 1_000;
    return `${Number.isInteger(k) ? k : k.toFixed(1)}K`;
  }
  return String(Math.round(val));
}

function buildSmoothPath(
  points: { x: number; y: number }[],
  minY: number,
  maxY: number
): string {
  if (points.length === 0) return "";
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

  const clampY = (val: number) => Math.max(minY, Math.min(maxY, val));

  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = clampY(p1.y + (p2.y - p0.y) / 6);
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = clampY(p2.y - (p3.y - p1.y) / 6);

    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

export function TrafficSplineCard({
  ga4,
  days,
  loading,
  onChangeDays,
  embedded = false,
  compact = false,
}: {
  ga4: Ga4ReportData;
  days: number;
  loading?: boolean;
  onChangeDays: (days: 7 | 30 | 90) => void;
  embedded?: boolean;
  compact?: boolean;
}) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const width = compact ? 780 : 900;
  const height = compact ? 205 : 175;
  const padLeft = 36;
  const padRight = 10;
  const padTop = 12;
  const padBottom = 22;
  const innerW = width - padLeft - padRight;
  const innerH = height - padTop - padBottom;

  const chart = useMemo(() => {
    const series = ga4.daily;
    if (series.length === 0) return null;

    const rawMax = Math.max(
      4,
      ...series.map((d) => Math.max(d.pageViews, d.activeUsers))
    );
    const niceMax = computeNiceMax(rawMax);
    const stepX = series.length > 1 ? innerW / (series.length - 1) : 0;

    const points = series.map((d, idx) => {
      const x = series.length === 1 ? padLeft + innerW / 2 : padLeft + idx * stepX;
      const y = padTop + innerH - (d.pageViews / niceMax) * innerH;
      const prevViews = idx > 0 ? series[idx - 1].pageViews : null;
      const deltaViews = prevViews !== null ? d.pageViews - prevViews : null;
      return { x, y, item: d, deltaViews };
    });

    const yTicks = [0, 0.25, 0.5, 0.75, 1].map((pct) => ({
      pct,
      y: padTop + innerH * (1 - pct),
      label: formatAxisTick(niceMax * pct),
    }));

    const linePath = buildSmoothPath(points, padTop, padTop + innerH);
    const last = points[points.length - 1];
    const first = points[0];
    const areaPath = `${linePath} L ${last.x.toFixed(1)} ${(padTop + innerH).toFixed(1)} L ${first.x.toFixed(1)} ${(padTop + innerH).toFixed(1)} Z`;

    const labelIndices: number[] = [];
    if (series.length <= 8) {
      for (let i = 0; i < series.length; i++) {
        labelIndices.push(i);
      }
    } else {
      const tickCount = 5;
      for (let i = 0; i < tickCount; i++) {
        labelIndices.push(
          Math.round((i / (tickCount - 1)) * (series.length - 1))
        );
      }
    }

    return { points, linePath, areaPath, labelIndices, yTicks };
  }, [ga4.daily, innerH, innerW]);

  const activePoint =
    chart && hoverIdx !== null && chart.points[hoverIdx]
      ? chart.points[hoverIdx]
      : chart
        ? chart.points[Math.floor(chart.points.length * 0.72)] ?? null
        : null;

  const hoveredOnly =
    chart && hoverIdx !== null && chart.points[hoverIdx]
      ? chart.points[hoverIdx]
      : null;

  return (
    <section
      className={
        embedded
          ? "roacs-unified-left roacs-traffic-card"
          : "roacs-admin-3d-card roacs-traffic-card"
      }
    >
      <div className="roacs-traffic-top">
        <div className="roacs-traffic-metrics">
          <div className="roacs-metric-inline">
            <span className="roacs-metric-value">
              {ga4.configured && !ga4.error ? (
                <AnimatedMetricNumber
                  value={ga4.summary.activeUsers}
                  formatter={formatCompact}
                  durationMs={2200}
                />
              ) : (
                "—"
              )}
            </span>
            <span className="roacs-metric-label">Active Users</span>
            {ga4.configured &&
            !ga4.error &&
            ga4.summary.usersDeltaPct !== null ? (
              <span
                className={`roacs-delta-pill ${
                  ga4.summary.usersDeltaPct >= 0 ? "up" : "down"
                }`}
              >
                {ga4.summary.usersDeltaPct >= 0 ? (
                  <TrendingUp style={{ width: 11, height: 11 }} />
                ) : (
                  <TrendingDown style={{ width: 11, height: 11 }} />
                )}
                {ga4.summary.usersDeltaPct >= 0 ? "+" : ""}
                {ga4.summary.usersDeltaPct}%
              </span>
            ) : null}
          </div>

          <span className="roacs-metric-divider" aria-hidden="true" />

          <div className="roacs-metric-inline">
            <span className="roacs-metric-value">
              {ga4.configured && !ga4.error ? (
                <AnimatedMetricNumber
                  value={ga4.summary.pageViews}
                  formatter={formatCompact}
                  durationMs={2200}
                />
              ) : (
                "—"
              )}
            </span>
            <span className="roacs-metric-label">Page Views</span>
            {ga4.configured &&
            !ga4.error &&
            ga4.summary.viewsDeltaPct !== null ? (
              <span
                className={`roacs-delta-pill ${
                  ga4.summary.viewsDeltaPct >= 0 ? "up" : "down"
                }`}
              >
                {ga4.summary.viewsDeltaPct >= 0 ? (
                  <TrendingUp style={{ width: 11, height: 11 }} />
                ) : (
                  <TrendingDown style={{ width: 11, height: 11 }} />
                )}
                {ga4.summary.viewsDeltaPct >= 0 ? "+" : ""}
                {ga4.summary.viewsDeltaPct}%
              </span>
            ) : null}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {ga4.configured && !ga4.error ? (
            <span className="roacs-live-inline">
              <span className="roacs-live-dot" />
              Live: {ga4.liveActiveUsers} active
            </span>
          ) : null}

          <div className="roacs-range-pills" role="group" aria-label="Date range">
            {([7, 30, 90] as const).map((d) => (
              <button
                key={d}
                type="button"
                disabled={loading}
                onClick={() => onChangeDays(d)}
                className={`roacs-range-pill ${days === d ? "active" : ""}`}
              >
                {d}d
              </button>
            ))}
          </div>
        </div>
      </div>

      {!ga4.configured ? (
        <div className="roacs-connect-banner">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontSize: 14,
              fontWeight: 700,
              color: "#101d35",
            }}
          >
            <BarChart3 style={{ width: 18, height: 18, color: "#2563eb" }} />
            <span>Connect Google Analytics to show live website visitors</span>
          </div>
          <p style={{ margin: 0, fontSize: 12.5, color: "#475569", maxWidth: 520, lineHeight: 1.55 }}>
            Your site already tracks visitors (<code>G-NHK82VPPPV</code>). Once you finish the
            one-time Google connection setup, daily Active Users, Page Views, and
            Contact Leads will appear right here.
          </p>
          <Link
            href="/admin/analytics?tab=setup"
            className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
            style={{ marginTop: 4 }}
          >
            Open Step-by-Step Setup
            <ArrowUpRight style={{ width: 13, height: 13 }} />
          </Link>
        </div>
      ) : ga4.error ? (
        <div className="roacs-connect-banner" style={{ borderColor: "rgba(220,38,38,0.3)" }}>
          <div style={{ fontSize: 13.5, fontWeight: 700, color: "#991b1b" }}>
            Could not load Google Analytics yet
          </div>
          <p style={{ margin: 0, fontSize: 12, color: "#7f1d1d" }}>{ga4.error}</p>
          <Link
            href="/admin/analytics?tab=setup"
            className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
          >
            Check Connection Settings
          </Link>
        </div>
      ) : chart ? (
        <div className="roacs-chart-box">
          {hoveredOnly ? (
            <div className="roacs-chart-tooltip-pill" style={{ left: 44 }}>
              <strong>{hoveredOnly.item.label}:</strong>
              <span>
                {hoveredOnly.item.pageViews.toLocaleString("en-US")} views ·{" "}
                {hoveredOnly.item.activeUsers.toLocaleString("en-US")} users
              </span>
              {hoveredOnly.deltaViews !== null ? (
                <span
                  style={{
                    fontWeight: 700,
                    color:
                      hoveredOnly.deltaViews > 0
                        ? "#15803d"
                        : hoveredOnly.deltaViews < 0
                          ? "#b91c1c"
                          : "#64748b",
                  }}
                >
                  {hoveredOnly.deltaViews > 0
                    ? `↑ +${hoveredOnly.deltaViews}`
                    : hoveredOnly.deltaViews < 0
                      ? `↓ ${hoveredOnly.deltaViews}`
                      : "0"}
                </span>
              ) : null}
            </div>
          ) : null}

          <svg
            viewBox={`0 0 ${width} ${height}`}
            style={{
              width: "100%",
              height: "auto",
              ...(compact ? {} : { maxHeight: 205 }),
              display: "block",
            }}
            role="img"
            aria-label="Website page views over time"
            onMouseLeave={() => setHoverIdx(null)}
          >
            <defs>
              <linearGradient id="roacsTrafficFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4F79F8" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#4F79F8" stopOpacity="0.02" />
              </linearGradient>
              <filter id="roacsLineShadow" x="-10%" y="-20%" width="120%" height="150%">
                <feDropShadow
                  dx="0"
                  dy="4"
                  stdDeviation="3"
                  floodColor="#3B66F5"
                  floodOpacity="0.25"
                />
              </filter>
            </defs>

            <rect
              x={padLeft}
              y={padTop}
              width={innerW}
              height={innerH}
              fill="rgba(255,255,255,0.45)"
              stroke="#e5e3da"
              strokeWidth="1"
            />

            {chart.yTicks.map((tick) => (
              <g key={tick.pct}>
                {tick.pct > 0 && tick.pct < 1 ? (
                  <line
                    x1={padLeft}
                    x2={width - padRight}
                    y1={tick.y}
                    y2={tick.y}
                    stroke="#ebe9e1"
                    strokeWidth="1"
                  />
                ) : null}
                <text
                  x={padLeft - 7}
                  y={tick.y}
                  textAnchor="end"
                  dominantBaseline="middle"
                  fontSize="10"
                  fill="#94a3b8"
                >
                  {tick.label}
                </text>
              </g>
            ))}

            {chart.labelIndices.map((idx, pos) => {
              const pt = chart.points[idx];
              if (!pt) return null;
              const anchor =
                pos === 0
                  ? "start"
                  : pos === chart.labelIndices.length - 1
                    ? "end"
                    : "middle";
              return (
                <g key={idx}>
                  <line
                    x1={pt.x}
                    x2={pt.x}
                    y1={padTop}
                    y2={padTop + innerH}
                    stroke="#ebe9e1"
                    strokeWidth="1"
                  />
                  <text
                    x={pt.x}
                    y={height - 5}
                    textAnchor={anchor}
                    fontSize="10.5"
                    fill="#64748b"
                  >
                    {pt.item.label}
                  </text>
                </g>
              );
            })}

            {hoveredOnly ? (
              <line
                x1={hoveredOnly.x}
                x2={hoveredOnly.x}
                y1={padTop}
                y2={padTop + innerH}
                stroke="rgba(76, 116, 238, 0.35)"
                strokeDasharray="3 3"
                strokeWidth="1.2"
              />
            ) : null}

            <path d={chart.areaPath} fill="url(#roacsTrafficFill)" />
            <path
              d={chart.linePath}
              fill="none"
              stroke="#4C74EE"
              strokeWidth="2.5"
              strokeLinecap="round"
              filter="url(#roacsLineShadow)"
            />

            {chart.points.length <= 31
              ? chart.points.map((pt, idx) => (
                  <circle
                    key={`pt-${idx}`}
                    cx={pt.x}
                    cy={pt.y}
                    r="2.6"
                    fill="#ffffff"
                    stroke="#4C74EE"
                    strokeWidth="1.6"
                  />
                ))
              : null}

            {activePoint ? (
              <circle
                cx={activePoint.x}
                cy={activePoint.y}
                r="5.5"
                fill="#4C74EE"
                stroke="#ffffff"
                strokeWidth="2.5"
              />
            ) : null}

            {chart.points.map((pt, idx) => (
              <rect
                key={idx}
                x={pt.x - Math.max(8, innerW / chart.points.length / 2)}
                y={padTop}
                width={Math.max(16, innerW / chart.points.length)}
                height={innerH}
                fill="transparent"
                style={{ cursor: "crosshair" }}
                onMouseEnter={() => setHoverIdx(idx)}
              />
            ))}
          </svg>
        </div>
      ) : (
        <div className="roacs-connect-banner">
          <div style={{ fontSize: 13.5, fontWeight: 600, color: "#334155" }}>
            Connected to Google Analytics — no visits recorded yet for this range.
          </div>
        </div>
      )}
    </section>
  );
}
