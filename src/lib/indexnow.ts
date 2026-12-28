import { siteConfig } from "@/lib/metadata";

export const DEFAULT_INDEXNOW_KEY = "8f3c9a2e4b7d1064a5e8f2c19d7b3402";
const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

export interface IndexNowResult {
  ok: boolean;
  status: number;
  submittedCount: number;
  urls: string[];
  error?: string;
}

/**
 * Normalizes paths or URLs against the canonical site host and submits them to IndexNow.
 */
export async function submitUrlsToIndexNow(
  rawUrls: string[]
): Promise<IndexNowResult> {
  const canonicalBase = new URL(siteConfig.url);
  const key = process.env.INDEXNOW_KEY?.trim() || DEFAULT_INDEXNOW_KEY;
  const keyLocation = `${canonicalBase.origin}/${key}.txt`;

  const normalized = Array.from(
    new Set(
      rawUrls
        .map((entry) => entry.trim())
        .filter(Boolean)
        .flatMap((entry) => {
          try {
            const parsed = entry.startsWith("http")
              ? new URL(entry)
              : new URL(entry.startsWith("/") ? entry : `/${entry}`, canonicalBase);
            if (parsed.hostname !== canonicalBase.hostname) {
              return [];
            }
            return [parsed.toString()];
          } catch {
            return [];
          }
        })
    )
  ).slice(0, 10000);

  if (normalized.length === 0) {
    return {
      ok: false,
      status: 400,
      submittedCount: 0,
      urls: [],
      error: "No valid canonical URLs provided for IndexNow submission.",
    };
  }

  try {
    const response = await fetch(INDEXNOW_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
      },
      body: JSON.stringify({
        host: canonicalBase.hostname,
        key,
        keyLocation,
        urlList: normalized,
      }),
    });

    return {
      ok: response.ok,
      status: response.status,
      submittedCount: normalized.length,
      urls: normalized,
      ...(!response.ok ? { error: `IndexNow responded with HTTP ${response.status}` } : {}),
    };
  } catch (err) {
    return {
      ok: false,
      status: 502,
      submittedCount: 0,
      urls: normalized,
      error: err instanceof Error ? err.message : "Failed to reach IndexNow.",
    };
  }
}
