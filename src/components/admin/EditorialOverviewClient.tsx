"use client";

import React, { useState } from "react";
import type { Ga4ReportData } from "@/lib/admin/googleAnalytics";
import type { SiteSeoAuditSummary } from "@/lib/admin/seoAudit";
import type { AdminContentRow } from "@/lib/admin/queries";
import { TrafficSplineCard } from "@/components/admin/TrafficSplineCard";
import { SeoHealthCard } from "@/components/admin/SeoHealthCard";
import { ContentListClient } from "@/components/admin/ContentListClient";

export function EditorialOverviewClient({
  initialItems,
  initialGa4,
  initialAudit,
}: {
  initialItems: AdminContentRow[];
  initialGa4: Ga4ReportData;
  initialAudit: SiteSeoAuditSummary;
}) {
  const [days, setDays] = useState<7 | 30 | 90>(7);
  const [ga4, setGa4] = useState<Ga4ReportData>(initialGa4);
  const [audit, setAudit] = useState<SiteSeoAuditSummary>(initialAudit);
  const [loadingRange, setLoadingRange] = useState(false);

  async function handleChangeDays(nextDays: 7 | 30 | 90) {
    setDays(nextDays);
    setLoadingRange(true);
    try {
      const res = await fetch(`/api/admin/analytics?days=${nextDays}`);
      if (!res.ok) return;
      const json = (await res.json()) as {
        ga4?: Ga4ReportData;
        audit?: SiteSeoAuditSummary;
      };
      if (json.ga4) setGa4(json.ga4);
      if (json.audit) setAudit(json.audit);
    } finally {
      setLoadingRange(false);
    }
  }

  return (
    <div>
      <div className="roacs-admin-header-row roacs-overview-topbar">
        <div>
          <h1 className="roacs-admin-page-title">Dashboard Overview</h1>
        </div>
      </div>

      <div className="roacs-admin-3d-card roacs-unified-bento">
        <TrafficSplineCard
          ga4={ga4}
          days={days}
          loading={loadingRange}
          onChangeDays={handleChangeDays}
          embedded
          compact
        />
        <SeoHealthCard audit={audit} embedded />
      </div>

      <ContentListClient
        heading="All Content"
        subtitle="Blogs, Insights, Case Studies & Whitepapers (latest updates first)"
        initialItems={initialItems}
        viewsByPath={ga4.pageViewsByPath}
        viewsDays={days}
        hideSearch
        hidePageHeader
        pageSize={3}
      />
    </div>
  );
}
