import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin/auth";
import { getGoogleConnectionStatus } from "@/lib/admin/googleAuth";
import { fetchGa4Report } from "@/lib/admin/googleAnalytics";
import { fetchGscReport } from "@/lib/admin/googleSearchConsole";
import { runSiteSeoAudit } from "@/lib/admin/seoAudit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const rawDays = Number(searchParams.get("days") ?? 30);
  const days = rawDays === 7 || rawDays === 90 ? rawDays : 30;

  const connection = await getGoogleConnectionStatus();

  const [ga4Result, gscResult, auditResult] = await Promise.allSettled([
    fetchGa4Report(days),
    fetchGscReport(days),
    runSiteSeoAudit(),
  ]);

  return NextResponse.json({
    connection,
    ga4:
      ga4Result.status === "fulfilled"
        ? ga4Result.value
        : {
            configured: connection.ga4Configured,
            error: "Failed to load Google Analytics report",
            days,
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
          },
    gsc:
      gscResult.status === "fulfilled"
        ? gscResult.value
        : {
            configured: connection.gscConfigured,
            error: "Failed to load Search Console report",
            days,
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
          },
    audit:
      auditResult.status === "fulfilled"
        ? auditResult.value
        : {
            overallScore: 0,
            totalItems: 0,
            publishedItems: 0,
            sitemapHealthy: true,
            robotsHealthy: true,
            items: [],
            fixes: [],
          },
  });
}
