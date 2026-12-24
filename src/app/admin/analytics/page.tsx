import { AdminShell } from "@/components/admin/AdminShell";
import {
  AnalyticsSeoClient,
  type AnalyticsTabKey,
  type AuditIssueFilter,
} from "@/components/admin/AnalyticsSeoClient";
import { getGoogleConnectionStatus } from "@/lib/admin/googleAuth";
import { fetchGa4Report, type Ga4ReportData } from "@/lib/admin/googleAnalytics";
import {
  fetchGscReport,
  type GscReportData,
} from "@/lib/admin/googleSearchConsole";
import {
  runSiteSeoAudit,
  type SiteSeoAuditSummary,
} from "@/lib/admin/seoAudit";

export const dynamic = "force-dynamic";

const VALID_TABS = new Set<AnalyticsTabKey>([
  "visitors",
  "search",
  "audit",
  "setup",
]);

const VALID_ISSUES = new Set<AuditIssueFilter>([
  "all",
  "summary",
  "title",
  "cover",
  "langs",
]);

export default async function AdminAnalyticsPage({
  searchParams,
}: {
  searchParams: Promise<{
    tab?: string;
    issue?: string;
    connected?: string;
    oauth_error?: string;
  }>;
}) {
  const sp = await searchParams;
  const rawTab = sp.tab?.toLowerCase() as AnalyticsTabKey | undefined;
  const initialTab: AnalyticsTabKey =
    rawTab && VALID_TABS.has(rawTab) ? rawTab : "visitors";
  const rawIssue = sp.issue?.toLowerCase() as AuditIssueFilter | undefined;
  const initialIssue: AuditIssueFilter =
    rawIssue && VALID_ISSUES.has(rawIssue) ? rawIssue : "all";
  const oauthNotice = sp.connected === "1"
    ? "connected"
    : sp.oauth_error
      ? sp.oauth_error
      : null;

  const connection = await getGoogleConnectionStatus();

  const [ga4Res, gscRes, auditRes] = await Promise.allSettled([
    fetchGa4Report(7),
    fetchGscReport(7),
    runSiteSeoAudit(),
  ]);

  const ga4: Ga4ReportData =
    ga4Res.status === "fulfilled"
      ? ga4Res.value
      : {
          configured: connection.ga4Configured,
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

  const gsc: GscReportData =
    gscRes.status === "fulfilled"
      ? gscRes.value
      : {
          configured: connection.gscConfigured,
          days: 7,
          summary: {
            clicks: 0,
            impressions: 0,
            ctrPct: 0,
            avgPosition: 0,
            clicksDeltaPct: null,
            ctrDeltaPct: null,
          },
          topQueries: [],
          quickWins: [],
          topPages: [],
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
      <AnalyticsSeoClient
        initialTab={initialTab}
        initialIssue={initialIssue}
        oauthNotice={oauthNotice}
        initialConnection={connection}
        initialGa4={ga4}
        initialGsc={gsc}
        initialAudit={audit}
      />
    </AdminShell>
  );
}
