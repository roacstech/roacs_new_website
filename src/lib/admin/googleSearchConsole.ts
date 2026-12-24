import { getGoogleAccessToken, getGscSiteUrl } from "@/lib/admin/googleAuth";

const GSC_SCOPE = "https://www.googleapis.com/auth/webmasters.readonly";

export interface GscQueryRow {
  query: string;
  clicks: number;
  impressions: number;
  ctrPct: number;
  position: number;
}

export interface GscPageRow {
  page: string;
  clicks: number;
  impressions: number;
  ctrPct: number;
  position: number;
}

export interface GscReportData {
  configured: boolean;
  error?: string;
  days: number;
  summary: {
    clicks: number;
    impressions: number;
    ctrPct: number;
    avgPosition: number;
    clicksDeltaPct: number | null;
    ctrDeltaPct: number | null;
  };
  topQueries: GscQueryRow[];
  quickWins: GscQueryRow[];
  topPages: GscPageRow[];
}

interface GscApiRow {
  keys?: string[];
  clicks?: number;
  impressions?: number;
  ctr?: number;
  position?: number;
}

interface GscApiResponse {
  rows?: GscApiRow[];
  error?: { message?: string };
}

function emptyGscReport(
  days: number,
  configured: boolean,
  error?: string
): GscReportData {
  return {
    configured,
    ...(error ? { error } : {}),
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
  };
}

function isoDateDaysAgo(daysAgo: number): string {
  const dt = new Date();
  dt.setUTCDate(dt.getUTCDate() - daysAgo);
  return dt.toISOString().slice(0, 10);
}

async function queryGsc(
  siteUrl: string,
  accessToken: string,
  body: Record<string, unknown>
): Promise<GscApiResponse> {
  const endpoint = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(siteUrl)}/searchAnalytics/query`;
  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  const data = (await res.json()) as GscApiResponse;
  if (!res.ok) {
    throw new Error(
      data.error?.message ?? `Search Console API error (${res.status})`
    );
  }
  return data;
}

export async function fetchGscReport(days = 30): Promise<GscReportData> {
  const safeDays = days === 7 || days === 90 ? days : 30;
  const siteUrl = getGscSiteUrl();
  if (!siteUrl) {
    return emptyGscReport(safeDays, false);
  }

  let accessToken: string | null = null;
  try {
    accessToken = await getGoogleAccessToken([GSC_SCOPE]);
  } catch (err) {
    return emptyGscReport(
      safeDays,
      true,
      err instanceof Error ? err.message : "Failed to authenticate with Google"
    );
  }

  if (!accessToken) {
    return emptyGscReport(safeDays, false);
  }

  try {
    // GSC search data usually lags ~2 days behind today
    const endDate = isoDateDaysAgo(2);
    const startDate = isoDateDaysAgo(safeDays + 2);
    const prevEndDate = isoDateDaysAgo(safeDays + 3);
    const prevStartDate = isoDateDaysAgo(safeDays * 2 + 3);

    const [totalsRes, prevTotalsRes, queriesRes, pagesRes] = await Promise.all([
      queryGsc(siteUrl, accessToken, {
        startDate,
        endDate,
        rowLimit: 1,
      }),
      queryGsc(siteUrl, accessToken, {
        startDate: prevStartDate,
        endDate: prevEndDate,
        rowLimit: 1,
      }),
      queryGsc(siteUrl, accessToken, {
        startDate,
        endDate,
        dimensions: ["query"],
        rowLimit: 25,
      }),
      queryGsc(siteUrl, accessToken, {
        startDate,
        endDate,
        dimensions: ["page"],
        rowLimit: 15,
      }),
    ]);

    const tRow = totalsRes.rows?.[0];
    const pRow = prevTotalsRes.rows?.[0];

    const clicks = Math.round(tRow?.clicks ?? 0);
    const impressions = Math.round(tRow?.impressions ?? 0);
    const ctrPct = Number(((tRow?.ctr ?? 0) * 100).toFixed(1));
    const avgPosition = Number((tRow?.position ?? 0).toFixed(1));

    const prevClicks = Math.round(pRow?.clicks ?? 0);
    const prevCtrPct = Number(((pRow?.ctr ?? 0) * 100).toFixed(1));

    const clicksDeltaPct =
      prevClicks > 0
        ? Math.round(((clicks - prevClicks) / prevClicks) * 100)
        : clicks > 0
          ? 100
          : null;
    const ctrDeltaPct =
      prevCtrPct > 0
        ? Number((ctrPct - prevCtrPct).toFixed(1))
        : null;

    const topQueries: GscQueryRow[] = (queriesRes.rows ?? []).map((r) => ({
      query: r.keys?.[0] ?? "",
      clicks: Math.round(r.clicks ?? 0),
      impressions: Math.round(r.impressions ?? 0),
      ctrPct: Number(((r.ctr ?? 0) * 100).toFixed(1)),
      position: Number((r.position ?? 0).toFixed(1)),
    }));

    const quickWins = topQueries
      .filter((q) => q.position >= 8 && q.position <= 20 && q.impressions >= 10)
      .slice(0, 6);

    const topPages: GscPageRow[] = (pagesRes.rows ?? []).map((r) => ({
      page: r.keys?.[0] ?? "",
      clicks: Math.round(r.clicks ?? 0),
      impressions: Math.round(r.impressions ?? 0),
      ctrPct: Number(((r.ctr ?? 0) * 100).toFixed(1)),
      position: Number((r.position ?? 0).toFixed(1)),
    }));

    return {
      configured: true,
      days: safeDays,
      summary: {
        clicks,
        impressions,
        ctrPct,
        avgPosition,
        clicksDeltaPct,
        ctrDeltaPct,
      },
      topQueries,
      quickWins,
      topPages,
    };
  } catch (err) {
    return emptyGscReport(
      safeDays,
      true,
      err instanceof Error ? err.message : "Failed to load Search Console data"
    );
  }
}
