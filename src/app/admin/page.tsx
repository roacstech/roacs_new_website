import { AdminShell } from "@/components/admin/AdminShell";
import { EditorialOverviewClient } from "@/components/admin/EditorialOverviewClient";
import { listAdminContent } from "@/lib/admin/queries";
import { fetchGa4Report, type Ga4ReportData } from "@/lib/admin/googleAnalytics";
import {
  runSiteSeoAudit,
  type SiteSeoAuditSummary,
} from "@/lib/admin/seoAudit";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [itemsRes, ga4Res, auditRes] = await Promise.allSettled([
    listAdminContent(),
    fetchGa4Report(7),
    runSiteSeoAudit(),
  ]);

  const items = itemsRes.status === "fulfilled" ? itemsRes.value : [];
  const ga4: Ga4ReportData =
    ga4Res.status === "fulfilled"
      ? ga4Res.value
      : {
          configured: false,
          days: 7,
          liveActiveUsers: 0,
          summary: {
            activeUsers: 0,
            pageViews: 0,
            sessions: 0,
            engagementRate: 0,
            leadEvents: 0,
            usersDeltaPct: null,
            viewsDeltaPct: null,
          },
          daily: [],
          topPages: [],
          pageViewsByPath: {},
          channels: [],
          countries: [],
          devices: [],
        };
  const audit: SiteSeoAuditSummary =
    auditRes.status === "fulfilled"
      ? auditRes.value
      : {
          overallScore: 0,
          totalItems: 0,
          publishedItems: 0,
          sitemapHealthy: true,
          robotsHealthy: true,
          items: [],
          fixes: [],
        };

  return (
    <AdminShell>
      <EditorialOverviewClient
        initialItems={items}
        initialGa4={ga4}
        initialAudit={audit}
      />
    </AdminShell>
  );
}
