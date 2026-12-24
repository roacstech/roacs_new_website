"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  Link2,
  MailCheck,
  Monitor,
  MousePointerClick,
  Pencil,
  Search as SearchIcon,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Tablet,
  Users,
} from "lucide-react";
import type { GoogleConnectionStatus } from "@/lib/admin/googleAuth";
import type { Ga4ReportData } from "@/lib/admin/googleAnalytics";
import type { GscReportData } from "@/lib/admin/googleSearchConsole";
import type { ContentSeoItem, SiteSeoAuditSummary } from "@/lib/admin/seoAudit";
import { CONTENT_TYPE_LABEL, getPrimaryFixKey } from "@/lib/admin/seoScore";
import { TrafficSplineCard } from "@/components/admin/TrafficSplineCard";
import { SeoHealthCard } from "@/components/admin/SeoHealthCard";
import { AnimatedMetricNumber } from "@/components/admin/AdminAnimatedNumber";
import { AdminCountryFlag } from "@/components/admin/AdminCountryFlag";

export type AnalyticsTabKey = "visitors" | "search" | "audit" | "setup";
export type AuditIssueFilter = "all" | "summary" | "title" | "cover" | "langs";

const PAGE_SIZE = 10;

const TABS: { key: AnalyticsTabKey; label: string }[] = [
  { key: "visitors", label: "Visitors (Analytics)" },
  { key: "search", label: "Google Search (Rank)" },
  { key: "audit", label: "Page Checkup (SEO)" },
  { key: "setup", label: "Connect Google" },
];

function formatDuration(sec: number): string {
  if (!sec || sec <= 0) return "0s";
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}

function renderDeviceIcon(device: string) {
  const key = device.trim().toLowerCase();
  if (key.includes("mobile") || key.includes("phone")) {
    return <Smartphone style={{ width: 14, height: 14, color: "#2563eb" }} />;
  }
  if (key.includes("tablet")) {
    return <Tablet style={{ width: 14, height: 14, color: "#7c3aed" }} />;
  }
  return <Monitor style={{ width: 14, height: 14, color: "#0f766e" }} />;
}

function describeAuditHints(item: ContentSeoItem): string[] {
  const hints: string[] = [];
  if (!item.checks.hasSummary) {
    const fieldName = item.type === "BLOG" ? "Short Summary" : "Excerpt / Summary";
    hints.push(
      item.excerptLen === 0
        ? `Add ${fieldName} (70–175 chars)`
        : `${fieldName}: ${item.excerptLen} chars (keep 70–175)`
    );
  }
  if (!item.checks.hasGoodTitle) {
    const fieldName = item.type === "BLOG" ? "Headline" : "Title";
    hints.push(
      item.titleLen < 20
        ? `${fieldName}: ${item.titleLen} chars (aim 20–68)`
        : `${fieldName}: ${item.titleLen} chars (shorten under 68)`
    );
  }
  if (!item.checks.hasCoverImage) {
    hints.push(item.type === "BLOG" ? "Upload Cover Photo" : "Upload Cover Image");
  }
  if (!item.checks.allLanguagesReady && item.missingLocales.length > 0) {
    hints.push(
      `Missing translations: ${item.missingLocales.map((l) => l.toUpperCase()).join(", ")}`
    );
  }
  return hints;
}

function TablePaginationFooter({
  total,
  page,
  onChangePage,
}: {
  total: number;
  page: number;
  onChangePage: (next: number) => void;
}) {
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * PAGE_SIZE;

  return (
    <div className="roacs-table-footer">
      <span>
        Showing{" "}
        {total === 0
          ? 0
          : `${startIdx + 1}–${Math.min(startIdx + PAGE_SIZE, total)}`}{" "}
        of {total} items · Page {safePage} of {totalPages}
      </span>

      {totalPages > 1 ? (
        <div className="roacs-pagination">
          <button
            type="button"
            className="roacs-page-btn"
            disabled={safePage <= 1}
            onClick={() => onChangePage(Math.max(1, safePage - 1))}
          >
            <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}>
              <ChevronLeft style={{ width: 13, height: 13 }} />
              Previous
            </span>
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1)
            .slice(Math.max(0, safePage - 3), Math.min(totalPages, safePage + 2))
            .map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => onChangePage(p)}
                className={`roacs-page-btn ${safePage === p ? "active" : ""}`}
              >
                {p}
              </button>
            ))}

          <button
            type="button"
            className="roacs-page-btn"
            disabled={safePage >= totalPages}
            onClick={() => onChangePage(Math.min(totalPages, safePage + 1))}
          >
            <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}>
              Next
              <ChevronRight style={{ width: 13, height: 13 }} />
            </span>
          </button>
        </div>
      ) : null}
    </div>
  );
}

export function AnalyticsSeoClient({
  initialTab,
  initialIssue = "all",
  oauthNotice = null,
  initialConnection,
  initialGa4,
  initialGsc,
  initialAudit,
}: {
  initialTab: AnalyticsTabKey;
  initialIssue?: AuditIssueFilter;
  oauthNotice?: string | null;
  initialConnection: GoogleConnectionStatus;
  initialGa4: Ga4ReportData;
  initialGsc: GscReportData;
  initialAudit: SiteSeoAuditSummary;
}) {
  const [tab, setTab] = useState<AnalyticsTabKey>(initialTab);
  const [issueFilter, setIssueFilter] = useState<AuditIssueFilter>(initialIssue);
  const [days, setDays] = useState<7 | 30 | 90>(7);
  const [loadingRange, setLoadingRange] = useState(false);
  const [disconnecting, setDisconnecting] = useState(false);
  const [pagesPage, setPagesPage] = useState(1);
  const [queriesPage, setQueriesPage] = useState(1);
  const [auditPage, setAuditPage] = useState(1);
  const [connection, setConnection] =
    useState<GoogleConnectionStatus>(initialConnection);
  const [ga4, setGa4] = useState<Ga4ReportData>(initialGa4);
  const [gsc, setGsc] = useState<GscReportData>(initialGsc);
  const [audit, setAudit] = useState<SiteSeoAuditSummary>(initialAudit);

  async function handleDisconnectGoogle() {
    setDisconnecting(true);
    try {
      await fetch("/api/admin/google/disconnect", { method: "POST" });
      await handleChangeDays(days);
    } finally {
      setDisconnecting(false);
    }
  }

  async function handleChangeDays(nextDays: 7 | 30 | 90) {
    setDays(nextDays);
    setPagesPage(1);
    setQueriesPage(1);
    setLoadingRange(true);
    try {
      const res = await fetch(`/api/admin/analytics?days=${nextDays}`);
      if (!res.ok) return;
      const data = (await res.json()) as {
        connection?: GoogleConnectionStatus;
        ga4?: Ga4ReportData;
        gsc?: GscReportData;
        audit?: SiteSeoAuditSummary;
      };
      if (data.connection) setConnection(data.connection);
      if (data.ga4) setGa4(data.ga4);
      if (data.gsc) setGsc(data.gsc);
      if (data.audit) setAudit(data.audit);
    } finally {
      setLoadingRange(false);
    }
  }

  const pagedTopPages = ga4.topPages.slice(
    (Math.min(pagesPage, Math.max(1, Math.ceil(ga4.topPages.length / PAGE_SIZE))) - 1) * PAGE_SIZE,
    Math.min(pagesPage, Math.max(1, Math.ceil(ga4.topPages.length / PAGE_SIZE))) * PAGE_SIZE
  );

  const pagedQueries = gsc.topQueries.slice(
    (Math.min(queriesPage, Math.max(1, Math.ceil(gsc.topQueries.length / PAGE_SIZE))) - 1) * PAGE_SIZE,
    Math.min(queriesPage, Math.max(1, Math.ceil(gsc.topQueries.length / PAGE_SIZE))) * PAGE_SIZE
  );

  const filteredAuditItems = audit.items.filter((item) => {
    if (issueFilter === "summary") return !item.checks.hasSummary;
    if (issueFilter === "title") return !item.checks.hasGoodTitle;
    if (issueFilter === "cover") return !item.checks.hasCoverImage;
    if (issueFilter === "langs") return !item.checks.allLanguagesReady;
    return true;
  });

  const safeAuditPage = Math.min(
    auditPage,
    Math.max(1, Math.ceil(filteredAuditItems.length / PAGE_SIZE))
  );
  const pagedAuditItems = filteredAuditItems.slice(
    (safeAuditPage - 1) * PAGE_SIZE,
    safeAuditPage * PAGE_SIZE
  );

  const summaryCount = audit.items.filter((i) => !i.checks.hasSummary).length;
  const titleCount = audit.items.filter((i) => !i.checks.hasGoodTitle).length;
  const coverCount = audit.items.filter((i) => !i.checks.hasCoverImage).length;
  const langsCount = audit.items.filter((i) => !i.checks.allLanguagesReady).length;

  return (
    <div>
      <div className="roacs-admin-header-row">
        <div>
          <h1 className="roacs-admin-page-title">Analytics &amp; SEO</h1>
          <p className="roacs-admin-page-subtitle">
            Website visitors, Google search rank, and page checkups in one clean view
          </p>
        </div>

        <div className="roacs-filter-pills" role="tablist" aria-label="Analytics and SEO tabs">
          {TABS.map((item) => (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={tab === item.key}
              onClick={() => setTab(item.key)}
              className={`roacs-filter-pill ${tab === item.key ? "active" : ""}`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {oauthNotice === "connected" ? (
        <div
          className="roacs-admin-alert roacs-admin-alert-success"
          style={{ marginBottom: 16 }}
        >
          Google account connected! Live Analytics &amp; Search Console data are now active.
        </div>
      ) : oauthNotice ? (
        <div
          className="roacs-admin-alert roacs-admin-alert-error"
          style={{ marginBottom: 16 }}
        >
          Google connection notice: {oauthNotice}
        </div>
      ) : null}

      {tab === "visitors" ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div className="roacs-admin-kpi-grid" style={{ marginBottom: 0 }}>
            <div className="roacs-admin-kpi-card">
              <div>
                <div className="roacs-admin-kpi-label">Active Visitors ({days}d)</div>
                <div className="roacs-admin-kpi-value">
                  {ga4.configured && !ga4.error ? (
                    <AnimatedMetricNumber
                      value={ga4.summary.activeUsers}
                      durationMs={2200}
                    />
                  ) : (
                    "—"
                  )}
                </div>
              </div>
              <div className="roacs-admin-kpi-icon">
                <Users style={{ width: 20, height: 20, color: "#2563eb" }} />
              </div>
            </div>

            <div className="roacs-admin-kpi-card">
              <div>
                <div className="roacs-admin-kpi-label">Page Views ({days}d)</div>
                <div className="roacs-admin-kpi-value">
                  {ga4.configured && !ga4.error ? (
                    <AnimatedMetricNumber
                      value={ga4.summary.pageViews}
                      durationMs={2200}
                    />
                  ) : (
                    "—"
                  )}
                </div>
              </div>
              <div className="roacs-admin-kpi-icon">
                <Eye style={{ width: 20, height: 20, color: "#0ea5e9" }} />
              </div>
            </div>

            <div className="roacs-admin-kpi-card">
              <div>
                <div className="roacs-admin-kpi-label">Engaged Visits</div>
                <div className="roacs-admin-kpi-value">
                  {ga4.configured && !ga4.error ? (
                    <AnimatedMetricNumber
                      value={ga4.summary.engagementRate}
                      durationMs={2200}
                      formatter={(v) => `${v}%`}
                    />
                  ) : (
                    "—"
                  )}
                </div>
              </div>
              <div className="roacs-admin-kpi-icon">
                <Activity style={{ width: 20, height: 20, color: "#059669" }} />
              </div>
            </div>

            <div className="roacs-admin-kpi-card">
              <div>
                <div className="roacs-admin-kpi-label">Contact Leads ({days}d)</div>
                <div className="roacs-admin-kpi-value">
                  {ga4.configured && !ga4.error ? (
                    <AnimatedMetricNumber
                      value={ga4.summary.leadEvents}
                      durationMs={2200}
                    />
                  ) : (
                    "—"
                  )}
                </div>
              </div>
              <div className="roacs-admin-kpi-icon">
                <MailCheck style={{ width: 20, height: 20, color: "#dc2626" }} />
              </div>
            </div>
          </div>

          <TrafficSplineCard
            ga4={ga4}
            days={days}
            loading={loadingRange}
            onChangeDays={handleChangeDays}
          />

          <div
            id="most-visited-pages"
            className="roacs-overview-bento"
            style={{ marginBottom: 0 }}
          >
            <section className="roacs-admin-card">
              <div className="roacs-content-toolbar">
                <div>
                  <div
                    className="roacs-admin-heading-3d"
                    style={{ fontSize: 15, fontWeight: 700, color: "#101d35" }}
                  >
                    Most-Visited Pages
                  </div>
                  <div style={{ fontSize: 12, color: "#64748b" }}>
                    Which pages visitors read most over the last {days} days
                  </div>
                </div>
              </div>
              <div className="roacs-admin-table-wrap">
                <table className="roacs-admin-table roacs-analytics-table">
                  <thead>
                    <tr>
                      <th>Page</th>
                      <th>Views</th>
                      <th>Visitors</th>
                      <th>Avg. Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pagedTopPages.length === 0 ? (
                      <tr>
                        <td colSpan={4} style={{ padding: 28, textAlign: "center", color: "#64748b" }}>
                          {ga4.configured
                            ? "No page view data yet for this date range."
                            : "Connect Google Analytics to see your top pages."}
                        </td>
                      </tr>
                    ) : (
                      pagedTopPages.map((row) => (
                        <tr key={`${row.path}-${row.title}`}>
                          <td data-label="Page">
                            <div className="roacs-admin-item-title" title={row.title}>
                              {row.path}
                            </div>
                            <div className="roacs-admin-item-slug" title={row.title}>
                              {row.title}
                            </div>
                          </td>
                          <td data-label="Views">
                            <strong>{row.views.toLocaleString("en-US")}</strong>
                          </td>
                          <td data-label="Visitors">
                            {row.users.toLocaleString("en-US")}
                          </td>
                          <td data-label="Avg. Time">
                            {formatDuration(row.avgEngagementSeconds)}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
              {ga4.topPages.length > 0 ? (
                <TablePaginationFooter
                  total={ga4.topPages.length}
                  page={pagesPage}
                  onChangePage={setPagesPage}
                />
              ) : null}
            </section>

            <section className="roacs-admin-3d-card roacs-seo-card" style={{ gap: 14 }}>
              <h2 className="roacs-seo-card-title">Where Visitors Come From</h2>

              <div className="roacs-visitor-subcard">
                <div className="roacs-visitor-subhead">Traffic Channels</div>
                {ga4.channels.length === 0 ? (
                  <p style={{ fontSize: 12.5, color: "#64748b", margin: 0 }}>
                    {ga4.configured
                      ? "No channel data yet."
                      : "Waiting for Google Analytics connection."}
                  </p>
                ) : (
                  <div className="roacs-seo-fixes-list">
                    {ga4.channels.map((ch) => (
                      <div key={ch.channel} className="roacs-seo-fix-row">
                        <span style={{ fontWeight: 600, color: "#1e293b" }}>{ch.channel}</span>
                        <span style={{ fontWeight: 700, color: "#101d35", whiteSpace: "nowrap" }}>
                          {ch.sessions.toLocaleString("en-US")} visits
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="roacs-visitor-subcard">
                <div className="roacs-visitor-subhead">Top Countries</div>
                {ga4.countries.length === 0 ? (
                  <p style={{ fontSize: 12.5, color: "#64748b", margin: 0 }}>
                    {ga4.configured
                      ? "No country data yet."
                      : "Countries appear once connected."}
                  </p>
                ) : (
                  <div className="roacs-seo-fixes-list">
                    {ga4.countries.map((c) => (
                      <div key={c.country} className="roacs-seo-fix-row">
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 9, fontWeight: 600, color: "#1e293b" }}>
                          <AdminCountryFlag country={c.country} size={18} />
                          <span>{c.country}</span>
                        </span>
                        <span style={{ fontWeight: 700, color: "#101d35", whiteSpace: "nowrap" }}>
                          {c.users.toLocaleString("en-US")} users
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {ga4.devices.length > 0 ? (
                <div className="roacs-visitor-subcard">
                  <div className="roacs-visitor-subhead">Devices</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {ga4.devices.map((d) => (
                      <span key={d.device} className="roacs-device-chip">
                        {renderDeviceIcon(d.device)}
                        <span style={{ textTransform: "capitalize" }}>{d.device}</span>
                        <strong style={{ color: "#101d35" }}>
                          {d.users.toLocaleString("en-US")}
                        </strong>
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}
            </section>
          </div>
        </div>
      ) : null}

      {tab === "search" ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div className="roacs-admin-kpi-grid" style={{ marginBottom: 0 }}>
            <div className="roacs-admin-kpi-card">
              <div>
                <div className="roacs-admin-kpi-label">Google Clicks ({days}d)</div>
                <div className="roacs-admin-kpi-value">
                  {gsc.configured && !gsc.error ? (
                    <AnimatedMetricNumber
                      value={gsc.summary.clicks}
                      durationMs={2200}
                    />
                  ) : (
                    "—"
                  )}
                </div>
              </div>
              <div className="roacs-admin-kpi-icon">
                <MousePointerClick style={{ width: 20, height: 20, color: "#2563eb" }} />
              </div>
            </div>

            <div className="roacs-admin-kpi-card">
              <div>
                <div className="roacs-admin-kpi-label">Shown on Google</div>
                <div className="roacs-admin-kpi-value">
                  {gsc.configured && !gsc.error ? (
                    <AnimatedMetricNumber
                      value={gsc.summary.impressions}
                      durationMs={2200}
                    />
                  ) : (
                    "—"
                  )}
                </div>
              </div>
              <div className="roacs-admin-kpi-icon">
                <Eye style={{ width: 20, height: 20, color: "#0ea5e9" }} />
              </div>
            </div>

            <div className="roacs-admin-kpi-card">
              <div>
                <div className="roacs-admin-kpi-label">Click Rate (CTR)</div>
                <div className="roacs-admin-kpi-value">
                  {gsc.configured && !gsc.error ? (
                    <AnimatedMetricNumber
                      value={Math.round(gsc.summary.ctrPct * 10)}
                      durationMs={2200}
                      formatter={(v) => `${(v / 10).toFixed(1)}%`}
                    />
                  ) : (
                    "—"
                  )}
                </div>
              </div>
              <div className="roacs-admin-kpi-icon">
                <BarChart3 style={{ width: 20, height: 20, color: "#059669" }} />
              </div>
            </div>

            <div className="roacs-admin-kpi-card">
              <div>
                <div className="roacs-admin-kpi-label">Average Google Place</div>
                <div className="roacs-admin-kpi-value">
                  {gsc.configured && !gsc.error && gsc.summary.avgPosition > 0 ? (
                    <AnimatedMetricNumber
                      value={Math.round(gsc.summary.avgPosition)}
                      durationMs={2200}
                      formatter={(v) => `#${v}`}
                    />
                  ) : (
                    "—"
                  )}
                </div>
              </div>
              <div className="roacs-admin-kpi-icon">
                <Sparkles style={{ width: 20, height: 20, color: "#d97706" }} />
              </div>
            </div>
          </div>

          {!gsc.configured ? (
            <div className="roacs-admin-3d-card" style={{ padding: 24 }}>
              <div className="roacs-connect-banner">
                <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 700, color: "#101d35" }}>
                  <SearchIcon style={{ width: 18, height: 18, color: "#2563eb" }} />
                  <span>Connect Google Search Console to see your Google Rank &amp; Search Words</span>
                </div>
                <p style={{ margin: 0, fontSize: 13, color: "#475569", maxWidth: 620, lineHeight: 1.6 }}>
                  Once connected, you will see the exact words people typed into Google before
                  clicking <strong>roacs.com</strong>, plus your rank (#1, #5, #12) for each search.
                </p>
                <button
                  type="button"
                  onClick={() => setTab("setup")}
                  className="roacs-admin-btn roacs-admin-btn-primary roacs-admin-btn-sm"
                  style={{ marginTop: 4 }}
                >
                  View Connection Steps
                </button>
              </div>
            </div>
          ) : gsc.error ? (
            <div className="roacs-admin-alert roacs-admin-alert-error">
              <strong>Google Search Console error:</strong> {gsc.error}
            </div>
          ) : (
            <>
              <div className="roacs-overview-bento" style={{ marginBottom: 0 }}>
                <section className="roacs-admin-card">
                  <div className="roacs-content-toolbar">
                    <div>
                      <div
                        className="roacs-admin-heading-3d"
                        style={{ fontSize: 15, fontWeight: 700, color: "#101d35" }}
                      >
                        What People Typed on Google
                      </div>
                      <div style={{ fontSize: 12, color: "#64748b" }}>
                        Search words, your rank (#1 = top spot), and clicks
                      </div>
                    </div>
                  </div>
                  <div className="roacs-admin-table-wrap">
                    <table className="roacs-admin-table roacs-analytics-table">
                      <thead>
                        <tr>
                          <th>Search Words</th>
                          <th>Your Rank</th>
                          <th>Clicks</th>
                          <th>Views</th>
                        </tr>
                      </thead>
                      <tbody>
                        {pagedQueries.length === 0 ? (
                          <tr>
                            <td colSpan={4} style={{ padding: 28, textAlign: "center", color: "#64748b" }}>
                              No search data available yet for this period.
                            </td>
                          </tr>
                        ) : (
                          pagedQueries.map((q) => (
                            <tr key={q.query}>
                              <td data-label="Search Words">
                                <strong>{q.query}</strong>
                              </td>
                              <td data-label="Your Rank">
                                <span
                                  className={`roacs-score-text-only ${
                                    q.position <= 5
                                      ? "good"
                                      : q.position <= 15
                                        ? "warn"
                                        : "poor"
                                  }`}
                                >
                                  #{q.position}
                                </span>
                              </td>
                              <td data-label="Clicks">
                                {q.clicks.toLocaleString("en-US")}
                              </td>
                              <td data-label="Views">
                                {q.impressions.toLocaleString("en-US")}
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                  {gsc.topQueries.length > 0 ? (
                    <TablePaginationFooter
                      total={gsc.topQueries.length}
                      page={queriesPage}
                      onChangePage={setQueriesPage}
                    />
                  ) : null}
                </section>

                <section className="roacs-admin-3d-card roacs-seo-card">
                  <h2 className="roacs-seo-card-title">
                    Close to Page 1 (Easy Wins)
                  </h2>
                  <p style={{ margin: 0, fontSize: 12.5, color: "#64748b", lineHeight: 1.5 }}>
                    Searches where you already sit at rank #8–#20. Improving headings on these
                    pages can bring quick Page 1 clicks.
                  </p>
                  {gsc.quickWins.length === 0 ? (
                    <p style={{ fontSize: 12.5, color: "#64748b" }}>
                      No #8–#20 opportunities detected yet.
                    </p>
                  ) : (
                    <div className="roacs-seo-fixes-list">
                      {gsc.quickWins.map((qw) => (
                        <div key={qw.query} className="roacs-seo-fix-row">
                          <span style={{ fontWeight: 600, color: "#1e293b" }}>{qw.query}</span>
                          <span className="roacs-score-text-only warn" style={{ whiteSpace: "nowrap" }}>
                            #{qw.position} · {qw.impressions} views
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              </div>
            </>
          )}
        </div>
      ) : null}

      {tab === "audit" ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div className="roacs-overview-bento" style={{ marginBottom: 0 }}>
            <section className="roacs-admin-3d-card" style={{ padding: 22 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <ShieldCheck style={{ width: 20, height: 20, color: "#0ea5e9" }} />
                <h2
                  className="roacs-admin-heading-3d"
                  style={{ margin: 0, fontSize: 16, fontWeight: 700, color: "#101d35" }}
                >
                  How Page Checkup Scores Your Content
                </h2>
              </div>
              <p style={{ margin: "0 0 14px", fontSize: 13, color: "#475569", lineHeight: 1.6 }}>
                Every article in your database is checked automatically for the 4 essentials
                Google looks for before ranking a page:
              </p>
              <div className="roacs-admin-grid-2">
                <div className="roacs-seo-fix-row">
                  <span>1. Clear Google Title (20–68 chars)</span>
                  <strong>25 pts</strong>
                </div>
                <div className="roacs-seo-fix-row">
                  <span>2. 2-Line Google Summary (70–175 chars)</span>
                  <strong>30 pts</strong>
                </div>
                <div className="roacs-seo-fix-row">
                  <span>3. Cover Photo for Google &amp; Social</span>
                  <strong>20 pts</strong>
                </div>
                <div className="roacs-seo-fix-row">
                  <span>4. Topic Tags + 4 Languages (EN/FR/ES/AR)</span>
                  <strong>25 pts</strong>
                </div>
              </div>
            </section>

            <SeoHealthCard audit={audit} />
          </div>

          <section className="roacs-admin-card">
            <div className="roacs-content-toolbar">
              <div>
                <div
                  className="roacs-admin-heading-3d"
                  style={{ fontSize: 15, fontWeight: 700, color: "#101d35" }}
                >
                  Page-by-Page Checkup ({filteredAuditItems.length} items)
                </div>
                <div style={{ fontSize: 12, color: "#64748b" }}>
                  Click Fix on any item to jump directly to the field that needs updating
                </div>
              </div>

              <div className="roacs-filter-pills" role="tablist" aria-label="Filter SEO issues">
                {(
                  [
                    { key: "all", label: `All (${audit.items.length})` },
                    { key: "summary", label: `Need Summary (${summaryCount})` },
                    { key: "title", label: `Need Title (${titleCount})` },
                    { key: "cover", label: `Missing Photo (${coverCount})` },
                    { key: "langs", label: `Need Languages (${langsCount})` },
                  ] as const
                ).map((pill) => (
                  <button
                    key={pill.key}
                    type="button"
                    role="tab"
                    aria-selected={issueFilter === pill.key}
                    onClick={() => {
                      setIssueFilter(pill.key);
                      setAuditPage(1);
                    }}
                    className={`roacs-filter-pill ${issueFilter === pill.key ? "active" : ""}`}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="roacs-admin-table-wrap">
              <table className="roacs-admin-table roacs-analytics-table">
                <thead>
                  <tr>
                    <th>Content Item</th>
                    <th>Score</th>
                    <th>Title</th>
                    <th>Summary</th>
                    <th>Photo</th>
                    <th>4 Languages</th>
                    <th style={{ textAlign: "right" }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {pagedAuditItems.length === 0 ? (
                    <tr>
                      <td colSpan={7} style={{ padding: 32, textAlign: "center", color: "#64748b" }}>
                        No items match this filter.
                      </td>
                    </tr>
                  ) : (
                    pagedAuditItems.map((item) => {
                      const tone =
                        item.seoScore >= 80
                          ? "good"
                          : item.seoScore >= 60
                            ? "warn"
                            : "poor";
                      const hints = describeAuditHints(item);
                      const fixKey =
                        issueFilter !== "all"
                          ? issueFilter
                          : getPrimaryFixKey(item.checks);
                      const editHref = fixKey
                        ? `/admin/edit/${item.id}?fix=${fixKey}`
                        : `/admin/edit/${item.id}`;

                      return (
                        <tr key={item.id}>
                          <td data-label="Content Item">
                            <div style={{ display: "flex", alignItems: "center", gap: 7, minWidth: 0 }}>
                              <span className="roacs-audit-type-label">
                                {CONTENT_TYPE_LABEL[item.type]}
                              </span>
                              <div className="roacs-admin-item-title" title={item.title} style={{ marginBottom: 0 }}>
                                {item.title}
                              </div>
                            </div>
                            <div className="roacs-admin-item-slug">
                              {hints.length > 0 ? (
                                <span style={{ color: "#b45309", fontWeight: 500 }}>
                                  {hints.join(" · ")}
                                </span>
                              ) : (
                                `/${item.slug}`
                              )}
                            </div>
                          </td>
                          <td data-label="Score">
                            <span className={`roacs-score-text-only ${tone}`}>
                              {item.seoScore}/100
                            </span>
                          </td>
                          <td data-label="Title">
                            {item.checks.hasGoodTitle ? (
                              <CheckCircle2 style={{ width: 16, height: 16, color: "#16a34a" }} />
                            ) : (
                              <AlertTriangle style={{ width: 16, height: 16, color: "#d97706" }} />
                            )}
                          </td>
                          <td data-label="Summary">
                            {item.checks.hasSummary ? (
                              <CheckCircle2 style={{ width: 16, height: 16, color: "#16a34a" }} />
                            ) : (
                              <AlertTriangle style={{ width: 16, height: 16, color: "#d97706" }} />
                            )}
                          </td>
                          <td data-label="Photo">
                            {item.checks.hasCoverImage ? (
                              <CheckCircle2 style={{ width: 16, height: 16, color: "#16a34a" }} />
                            ) : (
                              <AlertTriangle style={{ width: 16, height: 16, color: "#d97706" }} />
                            )}
                          </td>
                          <td data-label="4 Languages">
                            {item.checks.allLanguagesReady ? (
                              <CheckCircle2 style={{ width: 16, height: 16, color: "#16a34a" }} />
                            ) : (
                              <span style={{ fontSize: 11.5, color: "#b45309", fontWeight: 600 }}>
                                {item.locales.length}/4
                              </span>
                            )}
                          </td>
                          <td data-label="Action" style={{ textAlign: "right" }}>
                            <Link
                              href={editHref}
                              className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
                            >
                              <Pencil style={{ width: 13, height: 13 }} />
                              Fix
                            </Link>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
            {filteredAuditItems.length > 0 ? (
              <TablePaginationFooter
                total={filteredAuditItems.length}
                page={safeAuditPage}
                onChangePage={setAuditPage}
              />
            ) : null}
          </section>
        </div>
      ) : null}

      {tab === "setup" ? (
        <div className="roacs-admin-3d-card" style={{ padding: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <Link2 style={{ width: 20, height: 20, color: "#2563eb" }} />
            <h2
              className="roacs-admin-heading-3d"
              style={{ margin: 0, fontSize: 17, fontWeight: 700, color: "#101d35" }}
            >
              Connect Google Analytics &amp; Search Console
            </h2>
          </div>
          <p style={{ margin: "0 0 18px", fontSize: 13, color: "#475569", lineHeight: 1.6 }}>
            Connect directly using your owner Google account (e.g.{" "}
            <strong>roacstech@gmail.com</strong>) so both Google Analytics and Search Console
            start working right away without waiting for service account propagation.
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 14,
              padding: "16px 18px",
              borderRadius: 14,
              marginBottom: 20,
              background: connection.oauthConnected
                ? "linear-gradient(180deg, #f0fdf4 0%, #ffffff 100%)"
                : "linear-gradient(180deg, #eff6ff 0%, #ffffff 100%)",
              border: connection.oauthConnected
                ? "1px solid #bbf7d0"
                : "1px solid rgba(37, 99, 235, 0.22)",
            }}
          >
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#101d35" }}>
                {connection.oauthConnected
                  ? `Connected as ${connection.oauthEmail}`
                  : connection.hasOauthClient
                    ? "Ready to Sign In with Google"
                    : "Step 1: Add Google OAuth Client ID & Secret to .env"}
              </div>
              <div style={{ fontSize: 12, color: "#475569", marginTop: 3 }}>
                {connection.oauthConnected
                  ? "Read-only access active for Google Analytics & Search Console."
                  : connection.hasOauthClient
                    ? "Click the button to sign in once with your Google account and allow read-only access."
                    : "In Google Cloud (roacs-admin) → OAuth consent screen + Credentials → OAuth client ID (Web application)."}
              </div>
            </div>

            {connection.oauthConnected ? (
              <button
                type="button"
                disabled={disconnecting}
                onClick={handleDisconnectGoogle}
                className="roacs-admin-btn roacs-admin-btn-danger roacs-admin-btn-sm"
              >
                {disconnecting ? "Disconnecting..." : "Disconnect Google"}
              </button>
            ) : connection.hasOauthClient ? (
              <a
                href="/api/admin/google/connect"
                className="roacs-admin-btn roacs-admin-btn-primary"
              >
                Connect with Google
              </a>
            ) : (
              <span className="roacs-seo-score-pill warn">
                Waiting for GOOGLE_OAUTH_CLIENT_ID
              </span>
            )}
          </div>

          <div className="roacs-admin-grid-2" style={{ marginBottom: 22 }}>
            <div className="roacs-seo-fix-row" style={{ padding: 14 }}>
              <div>
                <div style={{ fontWeight: 700, color: "#101d35" }}>1. GA4_PROPERTY_ID</div>
                <div style={{ fontSize: 11.5, color: "#64748b" }}>
                  Numeric Property ID from Google Analytics → Admin → Property details
                </div>
              </div>
              {connection.hasGa4PropertyId ? (
                <span className="roacs-seo-score-pill good">
                  Set ({connection.ga4PropertyIdMasked})
                </span>
              ) : (
                <span className="roacs-seo-score-pill warn">Not set</span>
              )}
            </div>

            <div className="roacs-seo-fix-row" style={{ padding: 14 }}>
              <div>
                <div style={{ fontWeight: 700, color: "#101d35" }}>2. GSC_SITE_URL</div>
                <div style={{ fontSize: 11.5, color: "#64748b" }}>
                  Usually <code>https://roacs.com/</code> or <code>sc-domain:roacs.com</code>
                </div>
              </div>
              {connection.hasGscSiteUrl ? (
                <span className="roacs-seo-score-pill good">
                  {connection.gscSiteUrl}
                </span>
              ) : (
                <span className="roacs-seo-score-pill warn">Not set</span>
              )}
            </div>

            <div className="roacs-seo-fix-row" style={{ padding: 14 }}>
              <div>
                <div style={{ fontWeight: 700, color: "#101d35" }}>
                  3. GOOGLE_OAUTH_CLIENT_ID &amp; SECRET
                </div>
                <div style={{ fontSize: 11.5, color: "#64748b" }}>
                  From Google Cloud → Credentials → OAuth 2.0 Client IDs
                </div>
              </div>
              {connection.hasOauthClient ? (
                <span className="roacs-seo-score-pill good">Configured</span>
              ) : (
                <span className="roacs-seo-score-pill warn">Not set</span>
              )}
            </div>

            <div className="roacs-seo-fix-row" style={{ padding: 14 }}>
              <div>
                <div style={{ fontWeight: 700, color: "#101d35" }}>
                  4. Active Google Login
                </div>
                <div style={{ fontSize: 11.5, color: "#64748b" }}>
                  Connected owner account or fallback Service Account
                </div>
              </div>
              {connection.oauthConnected ? (
                <span className="roacs-seo-score-pill good">
                  OAuth ({connection.oauthEmail})
                </span>
              ) : connection.hasServiceAccountEmail && connection.hasServiceAccountKey ? (
                <span className="roacs-seo-score-pill warn">
                  Service Account (waiting Google sync)
                </span>
              ) : (
                <span className="roacs-seo-score-pill warn">Not connected</span>
              )}
            </div>
          </div>

          <div
            style={{
              background: "#faf9f5",
              border: "1px solid rgba(16, 29, 53, 0.08)",
              borderRadius: 12,
              padding: 16,
              fontSize: 13,
              color: "#334155",
              lineHeight: 1.65,
            }}
          >
            <strong>Redirect URLs for Google Cloud OAuth Client:</strong>
            <div style={{ marginTop: 6 }}>
              <code>http://localhost:3000/api/admin/google/callback</code>
              <br />
              <code>https://admin.roacs.com/api/admin/google/callback</code>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
