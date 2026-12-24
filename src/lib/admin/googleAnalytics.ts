import { getGa4PropertyId, getGoogleAccessToken } from "@/lib/admin/googleAuth";

const GA4_SCOPE = "https://www.googleapis.com/auth/analytics.readonly";

export interface Ga4DailyPoint {
  date: string; // YYYYMMDD -> formatted label
  label: string;
  activeUsers: number;
  pageViews: number;
}

export interface Ga4TopPage {
  path: string;
  title: string;
  views: number;
  users: number;
  avgEngagementSeconds: number;
}

export interface Ga4ChannelRow {
  channel: string;
  sessions: number;
  users: number;
}

export interface Ga4CountryRow {
  country: string;
  users: number;
  views: number;
}

export interface Ga4DeviceRow {
  device: string;
  users: number;
}

export interface Ga4ReportData {
  configured: boolean;
  error?: string;
  days: number;
  liveActiveUsers: number;
  summary: {
    activeUsers: number;
    pageViews: number;
    sessions: number;
    engagementRate: number; // 0..100
    leadEvents: number;
    usersDeltaPct: number | null;
    viewsDeltaPct: number | null;
  };
  daily: Ga4DailyPoint[];
  topPages: Ga4TopPage[];
  pageViewsByPath: Record<string, number>;
  channels: Ga4ChannelRow[];
  countries: Ga4CountryRow[];
  devices: Ga4DeviceRow[];
}

interface Ga4ApiResponse {
  rows?: {
    dimensionValues?: { value?: string }[];
    metricValues?: { value?: string }[];
  }[];
  error?: { message?: string };
}

function emptyReport(days: number, configured: boolean, error?: string): Ga4ReportData {
  return {
    configured,
    ...(error ? { error } : {}),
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
  };
}

function formatGaDateLabel(yyyymmdd: string): string {
  if (!/^\d{8}$/.test(yyyymmdd)) return yyyymmdd;
  const y = Number(yyyymmdd.slice(0, 4));
  const m = Number(yyyymmdd.slice(4, 6)) - 1;
  const d = Number(yyyymmdd.slice(6, 8));
  const dt = new Date(Date.UTC(y, m, d));
  return dt.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

function calcDeltaPct(current: number, previous: number): number | null {
  if (previous <= 0) return current > 0 ? 100 : null;
  return Math.round(((current - previous) / previous) * 100);
}

async function runGa4Report(
  propertyId: string,
  accessToken: string,
  body: Record<string, unknown>
): Promise<Ga4ApiResponse> {
  const res = await fetch(
    `https://analyticsdata.googleapis.com/v1beta/properties/${propertyId}:runReport`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      cache: "no-store",
    }
  );
  const data = (await res.json()) as Ga4ApiResponse;
  if (!res.ok) {
    throw new Error(data.error?.message ?? `GA4 API error (${res.status})`);
  }
  return data;
}

async function runGa4Realtime(
  propertyId: string,
  accessToken: string
): Promise<number> {
  try {
    const res = await fetch(
      `https://analyticsdata.googleapis.com/v1beta/properties/${propertyId}:runRealtimeReport`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          metrics: [{ name: "activeUsers" }],
        }),
        cache: "no-store",
      }
    );
    if (!res.ok) return 0;
    const data = (await res.json()) as Ga4ApiResponse;
    return Number(data.rows?.[0]?.metricValues?.[0]?.value ?? 0) || 0;
  } catch {
    return 0;
  }
}

export async function fetchGa4Report(days = 30): Promise<Ga4ReportData> {
  const safeDays = days === 7 || days === 90 ? days : 30;
  const propertyId = getGa4PropertyId();
  if (!propertyId) {
    return emptyReport(safeDays, false);
  }

  let accessToken: string | null = null;
  try {
    accessToken = await getGoogleAccessToken([GA4_SCOPE]);
  } catch (err) {
    return emptyReport(
      safeDays,
      true,
      err instanceof Error ? err.message : "Failed to authenticate with Google"
    );
  }

  if (!accessToken) {
    return emptyReport(safeDays, false);
  }

  try {
    const currentStart = `${safeDays}daysAgo`;
    const prevStart = `${safeDays * 2}daysAgo`;
    const prevEnd = `${safeDays + 1}daysAgo`;

    const [
      summaryRes,
      prevSummaryRes,
      leadsRes,
      dailyRes,
      pagesRes,
      channelsRes,
      countriesRes,
      devicesRes,
      liveActiveUsers,
    ] = await Promise.all([
      runGa4Report(propertyId, accessToken, {
        dateRanges: [{ startDate: currentStart, endDate: "today" }],
        metrics: [
          { name: "activeUsers" },
          { name: "screenPageViews" },
          { name: "sessions" },
          { name: "engagementRate" },
        ],
      }),
      runGa4Report(propertyId, accessToken, {
        dateRanges: [{ startDate: prevStart, endDate: prevEnd }],
        metrics: [{ name: "activeUsers" }, { name: "screenPageViews" }],
      }),
      runGa4Report(propertyId, accessToken, {
        dateRanges: [{ startDate: currentStart, endDate: "today" }],
        dimensions: [{ name: "eventName" }],
        metrics: [{ name: "eventCount" }],
        dimensionFilter: {
          filter: {
            fieldName: "eventName",
            stringFilter: { matchType: "EXACT", value: "generate_lead" },
          },
        },
      }),
      runGa4Report(propertyId, accessToken, {
        dateRanges: [{ startDate: currentStart, endDate: "today" }],
        dimensions: [{ name: "date" }],
        metrics: [{ name: "activeUsers" }, { name: "screenPageViews" }],
        orderBys: [{ dimension: { dimensionName: "date" } }],
      }),
      runGa4Report(propertyId, accessToken, {
        dateRanges: [{ startDate: currentStart, endDate: "today" }],
        dimensions: [{ name: "pagePath" }, { name: "pageTitle" }],
        metrics: [
          { name: "screenPageViews" },
          { name: "activeUsers" },
          { name: "userEngagementDuration" },
        ],
        orderBys: [{ metric: { metricName: "screenPageViews" }, desc: true }],
        limit: 40,
      }),
      runGa4Report(propertyId, accessToken, {
        dateRanges: [{ startDate: currentStart, endDate: "today" }],
        dimensions: [{ name: "sessionDefaultChannelGroup" }],
        metrics: [{ name: "sessions" }, { name: "activeUsers" }],
        orderBys: [{ metric: { metricName: "sessions" }, desc: true }],
        limit: 8,
      }),
      runGa4Report(propertyId, accessToken, {
        dateRanges: [{ startDate: currentStart, endDate: "today" }],
        dimensions: [{ name: "country" }],
        metrics: [{ name: "activeUsers" }, { name: "screenPageViews" }],
        orderBys: [{ metric: { metricName: "activeUsers" }, desc: true }],
        limit: 8,
      }),
      runGa4Report(propertyId, accessToken, {
        dateRanges: [{ startDate: currentStart, endDate: "today" }],
        dimensions: [{ name: "deviceCategory" }],
        metrics: [{ name: "activeUsers" }],
        orderBys: [{ metric: { metricName: "activeUsers" }, desc: true }],
        limit: 5,
      }),
      runGa4Realtime(propertyId, accessToken),
    ]);

    const sRow = summaryRes.rows?.[0]?.metricValues ?? [];
    const activeUsers = Number(sRow[0]?.value ?? 0) || 0;
    const pageViews = Number(sRow[1]?.value ?? 0) || 0;
    const sessions = Number(sRow[2]?.value ?? 0) || 0;
    const engagementRate = Math.round((Number(sRow[3]?.value ?? 0) || 0) * 100);

    const pRow = prevSummaryRes.rows?.[0]?.metricValues ?? [];
    const prevUsers = Number(pRow[0]?.value ?? 0) || 0;
    const prevViews = Number(pRow[1]?.value ?? 0) || 0;

    const leadEvents =
      Number(leadsRes.rows?.[0]?.metricValues?.[0]?.value ?? 0) || 0;

    const rawDaily = new Map<string, { activeUsers: number; pageViews: number }>();
    for (const r of dailyRes.rows ?? []) {
      const dateRaw = r.dimensionValues?.[0]?.value ?? "";
      if (!/^\d{8}$/.test(dateRaw)) continue;
      rawDaily.set(dateRaw, {
        activeUsers: Number(r.metricValues?.[0]?.value ?? 0) || 0,
        pageViews: Number(r.metricValues?.[1]?.value ?? 0) || 0,
      });
    }

    const utcTodayYmd = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    const returnedDates = Array.from(rawDaily.keys()).sort();
    const endYmd =
      returnedDates.length > 0 ? returnedDates[returnedDates.length - 1] : utcTodayYmd;

    const endDt = new Date(
      Date.UTC(
        Number(endYmd.slice(0, 4)),
        Number(endYmd.slice(4, 6)) - 1,
        Number(endYmd.slice(6, 8))
      )
    );

    const daily: Ga4DailyPoint[] = [];
    for (let offset = safeDays - 1; offset >= 0; offset--) {
      const cur = new Date(endDt);
      cur.setUTCDate(endDt.getUTCDate() - offset);
      const ymd = cur.toISOString().slice(0, 10).replace(/-/g, "");
      const found = rawDaily.get(ymd);
      daily.push({
        date: ymd,
        label: formatGaDateLabel(ymd),
        activeUsers: found?.activeUsers ?? 0,
        pageViews: found?.pageViews ?? 0,
      });
    }

    const pageViewsByPath: Record<string, number> = {};
    const topPages: Ga4TopPage[] = [];
    for (const r of pagesRes.rows ?? []) {
      const path = r.dimensionValues?.[0]?.value ?? "/";
      const title = r.dimensionValues?.[1]?.value ?? path;
      const views = Number(r.metricValues?.[0]?.value ?? 0) || 0;
      const users = Number(r.metricValues?.[1]?.value ?? 0) || 0;
      const totalEngSec = Number(r.metricValues?.[2]?.value ?? 0) || 0;

      pageViewsByPath[path] = (pageViewsByPath[path] ?? 0) + views;
      topPages.push({
        path,
        title,
        views,
        users,
        avgEngagementSeconds: users > 0 ? Math.round(totalEngSec / users) : 0,
      });
    }

    const channels: Ga4ChannelRow[] = (channelsRes.rows ?? []).map((r) => ({
      channel: r.dimensionValues?.[0]?.value || "Direct",
      sessions: Number(r.metricValues?.[0]?.value ?? 0) || 0,
      users: Number(r.metricValues?.[1]?.value ?? 0) || 0,
    }));

    const countries: Ga4CountryRow[] = (countriesRes.rows ?? []).map((r) => ({
      country: r.dimensionValues?.[0]?.value || "Unknown",
      users: Number(r.metricValues?.[0]?.value ?? 0) || 0,
      views: Number(r.metricValues?.[1]?.value ?? 0) || 0,
    }));

    const devices: Ga4DeviceRow[] = (devicesRes.rows ?? []).map((r) => ({
      device: r.dimensionValues?.[0]?.value || "desktop",
      users: Number(r.metricValues?.[0]?.value ?? 0) || 0,
    }));

    return {
      configured: true,
      days: safeDays,
      liveActiveUsers,
      summary: {
        activeUsers,
        pageViews,
        sessions,
        engagementRate,
        leadEvents,
        usersDeltaPct: calcDeltaPct(activeUsers, prevUsers),
        viewsDeltaPct: calcDeltaPct(pageViews, prevViews),
      },
      daily,
      topPages: topPages.slice(0, 40),
      pageViewsByPath,
      channels,
      countries,
      devices,
    };
  } catch (err) {
    return emptyReport(
      safeDays,
      true,
      err instanceof Error ? err.message : "Failed to load Google Analytics data"
    );
  }
}
