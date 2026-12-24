import React from "react";

const CHART_BAR_HEIGHTS = [38, 62, 54, 86, 68, 92, 74];

export function OverviewLoadingSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading dashboard overview">
      <div className="roacs-admin-header-row roacs-overview-topbar">
        <div>
          <div className="roacs-sk" style={{ width: 215, height: 28 }} />
        </div>
      </div>

      {/* Unified Overview Bento Skeleton (Traffic Left | SEO Health Right) */}
      <div className="roacs-admin-3d-card roacs-unified-bento">
        <div
          className="roacs-traffic-card roacs-unified-left"
          style={{ gap: 14, padding: 18 }}
        >
          <div className="roacs-traffic-top">
            <div style={{ display: "flex", gap: 22 }}>
              <div>
                <div className="roacs-sk" style={{ width: 72, height: 26, marginBottom: 6 }} />
                <div className="roacs-sk roacs-sk-soft" style={{ width: 88, height: 12 }} />
              </div>
              <div>
                <div className="roacs-sk" style={{ width: 82, height: 26, marginBottom: 6 }} />
                <div className="roacs-sk roacs-sk-soft" style={{ width: 84, height: 12 }} />
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div className="roacs-sk roacs-sk-pill" style={{ width: 92, height: 22 }} />
              <div className="roacs-sk roacs-sk-pill" style={{ width: 112, height: 28 }} />
            </div>
          </div>

          <div
            style={{
              height: 158,
              borderRadius: 12,
              padding: "18px 16px 12px",
              background: "rgba(255, 255, 255, 0.55)",
              border: "1px solid rgba(16, 29, 53, 0.05)",
              display: "flex",
              alignItems: "flex-end",
              gap: 14,
            }}
          >
            {CHART_BAR_HEIGHTS.map((pct, idx) => (
              <div
                key={idx}
                style={{
                  flex: 1,
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <div
                  className="roacs-sk roacs-sk-soft"
                  style={{ width: "100%", maxWidth: 42, height: `${pct}%`, borderRadius: 6 }}
                />
                <div className="roacs-sk roacs-sk-soft" style={{ width: "75%", height: 10 }} />
              </div>
            ))}
          </div>
        </div>

        <div
          className="roacs-seo-card roacs-unified-right"
          style={{ gap: 14, padding: 18 }}
        >
          <div className="roacs-seo-card-head">
            <div className="roacs-sk" style={{ width: 142, height: 18 }} />
            <div className="roacs-sk roacs-sk-pill" style={{ width: 72, height: 20 }} />
          </div>

          <div className="roacs-seo-gauge-wrap" style={{ justifyContent: "flex-start" }}>
            <div
              className="roacs-sk roacs-sk-circle"
              style={{ width: 100, height: 100, flexShrink: 0 }}
            />
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
              <div className="roacs-sk" style={{ width: 110, height: 16 }} />
              <div className="roacs-sk roacs-sk-soft" style={{ width: 140, height: 12 }} />
              <div className="roacs-sk roacs-sk-soft" style={{ width: 120, height: 12 }} />
            </div>
          </div>

          <div className="roacs-seo-fixes-tray" style={{ gap: 10, padding: "10px 12px" }}>
            {[0, 1, 2].map((row) => (
              <div
                key={row}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <div className="roacs-sk roacs-sk-soft" style={{ width: "70%", height: 12 }} />
                <div className="roacs-sk" style={{ width: 40, height: 22 }} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* All Content Table Skeleton */}
      <div className="roacs-admin-card" style={{ padding: 18 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            marginBottom: 16,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div className="roacs-sk" style={{ width: 130, height: 18 }} />
            <div className="roacs-sk roacs-sk-soft" style={{ width: 280, height: 12 }} />
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {[72, 72, 76, 86, 94].map((w, idx) => (
              <div key={idx} className="roacs-sk roacs-sk-pill" style={{ width: w, height: 30 }} />
            ))}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {[0, 1, 2].map((row) => (
            <div
              key={row}
              style={{
                display: "grid",
                gridTemplateColumns: "2.4fr 1fr 0.8fr 0.8fr 1fr 0.9fr",
                alignItems: "center",
                gap: 14,
                padding: "12px 0",
                borderTop: "1px solid rgba(16, 29, 53, 0.06)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div className="roacs-sk roacs-sk-soft" style={{ width: 46, height: 34, borderRadius: 6 }} />
                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
                  <div className="roacs-sk" style={{ width: "80%", height: 13 }} />
                  <div className="roacs-sk roacs-sk-soft" style={{ width: "52%", height: 10 }} />
                </div>
              </div>
              <div className="roacs-sk roacs-sk-pill" style={{ width: "100%", maxWidth: 76, height: 22 }} />
              <div className="roacs-sk roacs-sk-soft" style={{ width: "100%", maxWidth: 54, height: 14 }} />
              <div className="roacs-sk roacs-sk-soft" style={{ width: "100%", maxWidth: 64, height: 14 }} />
              <div className="roacs-sk roacs-sk-soft" style={{ width: "100%", maxWidth: 74, height: 14 }} />
              <div className="roacs-sk" style={{ width: "100%", maxWidth: 88, height: 28 }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AnalyticsLoadingSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading analytics and SEO report">
      <div className="roacs-admin-header-row">
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div className="roacs-sk" style={{ width: 195, height: 28 }} />
          <div className="roacs-sk roacs-sk-soft" style={{ width: 320, height: 13 }} />
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {[132, 148, 138, 118].map((w, idx) => (
            <div key={idx} className="roacs-sk roacs-sk-pill" style={{ width: w, height: 34 }} />
          ))}
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="roacs-admin-kpi-grid" style={{ marginBottom: 18 }}>
        {[0, 1, 2, 3].map((idx) => (
          <div key={idx} className="roacs-admin-kpi-card">
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div className="roacs-sk roacs-sk-soft" style={{ width: 108, height: 11 }} />
              <div className="roacs-sk" style={{ width: 68, height: 28 }} />
            </div>
            <div className="roacs-sk" style={{ width: 42, height: 42, borderRadius: 11 }} />
          </div>
        ))}
      </div>

      {/* Main Traffic Chart Card */}
      <div
        className="roacs-admin-3d-card"
        style={{ padding: 18, marginBottom: 18 }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 16,
          }}
        >
          <div style={{ display: "flex", gap: 24 }}>
            <div>
              <div className="roacs-sk" style={{ width: 64, height: 24, marginBottom: 6 }} />
              <div className="roacs-sk roacs-sk-soft" style={{ width: 90, height: 11 }} />
            </div>
            <div>
              <div className="roacs-sk" style={{ width: 72, height: 24, marginBottom: 6 }} />
              <div className="roacs-sk roacs-sk-soft" style={{ width: 82, height: 11 }} />
            </div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <div className="roacs-sk roacs-sk-pill" style={{ width: 94, height: 24 }} />
            <div className="roacs-sk roacs-sk-pill" style={{ width: 118, height: 28 }} />
          </div>
        </div>

        <div
          style={{
            height: 175,
            borderRadius: 12,
            padding: "18px 16px 12px",
            background: "rgba(255, 255, 255, 0.52)",
            border: "1px solid rgba(16, 29, 53, 0.05)",
            display: "flex",
            alignItems: "flex-end",
            gap: 16,
          }}
        >
          {CHART_BAR_HEIGHTS.map((pct, idx) => (
            <div
              key={idx}
              style={{
                flex: 1,
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                alignItems: "center",
                gap: 8,
              }}
            >
              <div
                className="roacs-sk roacs-sk-soft"
                style={{ width: "100%", maxWidth: 52, height: `${pct}%`, borderRadius: 7 }}
              />
              <div className="roacs-sk roacs-sk-soft" style={{ width: "65%", height: 10 }} />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom 2-Column Section (Most-Visited Pages | Where Visitors Come From) */}
      <div className="roacs-overview-bento" style={{ marginBottom: 0 }}>
        <div className="roacs-admin-card" style={{ padding: 18 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 16 }}>
            <div className="roacs-sk" style={{ width: 165, height: 17 }} />
            <div className="roacs-sk roacs-sk-soft" style={{ width: 255, height: 12 }} />
          </div>

          {[0, 1, 2, 3, 4, 5].map((row) => (
            <div
              key={row}
              style={{
                display: "grid",
                gridTemplateColumns: "2.4fr 0.6fr 0.6fr 0.7fr",
                alignItems: "center",
                gap: 14,
                padding: "11px 0",
                borderTop: "1px solid rgba(16, 29, 53, 0.06)",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <div className="roacs-sk" style={{ width: "42%", height: 13 }} />
                <div className="roacs-sk roacs-sk-soft" style={{ width: "74%", height: 10 }} />
              </div>
              <div className="roacs-sk" style={{ width: "100%", maxWidth: 34, height: 14 }} />
              <div className="roacs-sk roacs-sk-soft" style={{ width: "100%", maxWidth: 28, height: 14 }} />
              <div className="roacs-sk roacs-sk-soft" style={{ width: "100%", maxWidth: 44, height: 14 }} />
            </div>
          ))}
        </div>

        <div className="roacs-admin-card" style={{ padding: 18, display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="roacs-sk" style={{ width: 175, height: 17 }} />

          {[0, 1, 2].map((section) => (
            <div key={section} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div className="roacs-sk roacs-sk-soft" style={{ width: 112, height: 11 }} />
              {[0, 1, 2].map((item) => (
                <div
                  key={item}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div className="roacs-sk" style={{ width: 105, height: 13 }} />
                  <div className="roacs-sk roacs-sk-soft" style={{ width: 52, height: 13 }} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ContentListLoadingSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading content items">
      <div className="roacs-admin-header-row">
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div className="roacs-sk" style={{ width: 160, height: 28 }} />
          <div className="roacs-sk roacs-sk-soft" style={{ width: 270, height: 13 }} />
        </div>
        <div className="roacs-sk" style={{ width: 126, height: 38 }} />
      </div>

      <div className="roacs-admin-card" style={{ padding: 18 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            marginBottom: 16,
            flexWrap: "wrap",
          }}
        >
          <div className="roacs-sk roacs-sk-soft" style={{ width: 260, height: 36 }} />
          <div style={{ display: "flex", gap: 8 }}>
            {[64, 82, 74].map((w, idx) => (
              <div key={idx} className="roacs-sk roacs-sk-pill" style={{ width: w, height: 30 }} />
            ))}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {[0, 1, 2, 3, 4, 5].map((row) => (
            <div
              key={row}
              style={{
                display: "grid",
                gridTemplateColumns: "2.4fr 0.8fr 0.7fr 0.9fr 1fr",
                alignItems: "center",
                gap: 14,
                padding: "12px 0",
                borderTop: "1px solid rgba(16, 29, 53, 0.06)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div className="roacs-sk roacs-sk-soft" style={{ width: 48, height: 36, borderRadius: 6 }} />
                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
                  <div className="roacs-sk" style={{ width: "78%", height: 13 }} />
                  <div className="roacs-sk roacs-sk-soft" style={{ width: "48%", height: 10 }} />
                </div>
              </div>
              <div className="roacs-sk roacs-sk-pill" style={{ width: "100%", maxWidth: 72, height: 22 }} />
              <div className="roacs-sk roacs-sk-soft" style={{ width: "100%", maxWidth: 48, height: 14 }} />
              <div className="roacs-sk roacs-sk-soft" style={{ width: "100%", maxWidth: 72, height: 14 }} />
              <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
                <div className="roacs-sk" style={{ width: 58, height: 28 }} />
                <div className="roacs-sk roacs-sk-soft" style={{ width: 64, height: 28 }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
