import crypto from "node:crypto";
import { query } from "@/lib/db";

export interface GoogleConnectionStatus {
  ga4Configured: boolean;
  gscConfigured: boolean;
  hasServiceAccountEmail: boolean;
  hasServiceAccountKey: boolean;
  hasGa4PropertyId: boolean;
  hasGscSiteUrl: boolean;
  hasOauthClient: boolean;
  oauthConnected: boolean;
  oauthEmail: string | null;
  authMode: "oauth" | "service_account" | "none";
  ga4PropertyIdMasked: string | null;
  gscSiteUrl: string | null;
  serviceAccountEmailMasked: string | null;
}

interface CachedToken {
  accessToken: string;
  expiresAtMs: number;
}

const tokenCache = new Map<string, CachedToken>();

function normalizePrivateKey(raw: string | undefined): string {
  if (!raw) return "";
  let key = raw.trim();
  if (
    (key.startsWith('"') && key.endsWith('"')) ||
    (key.startsWith("'") && key.endsWith("'"))
  ) {
    key = key.slice(1, -1);
  }
  return key.replace(/\\n/g, "\n").trim();
}

function getServiceAccountCredentials(): {
  clientEmail: string;
  privateKey: string;
} | null {
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim() ?? "";
  const privateKey = normalizePrivateKey(
    process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY
  );

  if (!clientEmail || !privateKey || !privateKey.includes("PRIVATE KEY")) {
    return null;
  }
  return { clientEmail, privateKey };
}

export const OAUTH_STATE_COOKIE = "roacs_google_oauth_state";

export function resolveRequestOrigin(req: Request): string {
  const fwdHost = req.headers.get("x-forwarded-host")?.trim();
  const host = fwdHost || req.headers.get("host")?.trim();
  if (host) {
    const fwdProto = req.headers.get("x-forwarded-proto")?.trim();
    const isLocal =
      host.startsWith("localhost") || host.startsWith("127.0.0.1");
    const proto = fwdProto || (isLocal ? "http" : "https");
    return `${proto}://${host}`;
  }
  return new URL(req.url).origin;
}

export function getGoogleOauthClientConfig(): {
  clientId: string;
  clientSecret: string;
} | null {
  const clientId = process.env.GOOGLE_OAUTH_CLIENT_ID?.trim() ?? "";
  const clientSecret = process.env.GOOGLE_OAUTH_CLIENT_SECRET?.trim() ?? "";
  if (!clientId || !clientSecret) return null;
  return { clientId, clientSecret };
}

async function ensureOauthTable(): Promise<void> {
  await query(
    `CREATE TABLE IF NOT EXISTS admin_google_oauth (
      id              TEXT PRIMARY KEY DEFAULT 'default',
      connected_email TEXT NOT NULL DEFAULT '',
      refresh_token   TEXT NOT NULL,
      scope           TEXT NOT NULL DEFAULT '',
      updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )`
  );
}

export async function saveGoogleOauthToken(input: {
  connectedEmail: string;
  refreshToken: string;
  scope: string;
}): Promise<void> {
  await ensureOauthTable();
  await query(
    `INSERT INTO admin_google_oauth (id, connected_email, refresh_token, scope, updated_at)
     VALUES ('default', $1, $2, $3, NOW())
     ON CONFLICT (id) DO UPDATE SET
       connected_email = EXCLUDED.connected_email,
       refresh_token = EXCLUDED.refresh_token,
       scope = EXCLUDED.scope,
       updated_at = NOW()`,
    [input.connectedEmail, input.refreshToken, input.scope]
  );
  tokenCache.clear();
}

export async function clearGoogleOauthToken(): Promise<void> {
  try {
    await ensureOauthTable();
    await query(`DELETE FROM admin_google_oauth WHERE id = 'default'`);
  } catch {
    // ignore if table doesn't exist
  }
  tokenCache.clear();
}

export async function getStoredGoogleOauthToken(): Promise<{
  connectedEmail: string;
  refreshToken: string;
} | null> {
  const envRefresh = process.env.GOOGLE_OAUTH_REFRESH_TOKEN?.trim() ?? "";
  try {
    await ensureOauthTable();
    const res = await query<{
      connected_email: string;
      refresh_token: string;
    }>(
      `SELECT connected_email, refresh_token FROM admin_google_oauth WHERE id = 'default' LIMIT 1`
    );
    if (res.rows[0]?.refresh_token) {
      return {
        connectedEmail: res.rows[0].connected_email || "Google Account",
        refreshToken: res.rows[0].refresh_token,
      };
    }
  } catch {
    // fall back to env token if DB temporarily unavailable
  }

  if (envRefresh) {
    return {
      connectedEmail: "Google Account (.env)",
      refreshToken: envRefresh,
    };
  }
  return null;
}

export function getGa4PropertyId(): string | null {
  const raw = process.env.GA4_PROPERTY_ID?.trim() ?? "";
  if (!raw) return null;
  const clean = raw.replace(/^properties\//i, "").trim();
  return /^\d+$/.test(clean) ? clean : null;
}

export function getGscSiteUrl(): string | null {
  const raw = process.env.GSC_SITE_URL?.trim() ?? "";
  return raw || null;
}

function maskEmail(email: string): string {
  const at = email.indexOf("@");
  if (at <= 2) return "***";
  return `${email.slice(0, 3)}***${email.slice(at)}`;
}

export async function getGoogleConnectionStatus(): Promise<GoogleConnectionStatus> {
  const creds = getServiceAccountCredentials();
  const oauthClient = getGoogleOauthClientConfig();
  const storedOauth = oauthClient ? await getStoredGoogleOauthToken() : null;
  const ga4Id = getGa4PropertyId();
  const gscUrl = getGscSiteUrl();

  const hasAuth = Boolean((oauthClient && storedOauth) || creds);
  const authMode: GoogleConnectionStatus["authMode"] =
    oauthClient && storedOauth
      ? "oauth"
      : creds
        ? "service_account"
        : "none";

  return {
    ga4Configured: Boolean(hasAuth && ga4Id),
    gscConfigured: Boolean(hasAuth && gscUrl),
    hasServiceAccountEmail: Boolean(
      process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim()
    ),
    hasServiceAccountKey: Boolean(creds?.privateKey),
    hasGa4PropertyId: Boolean(ga4Id),
    hasGscSiteUrl: Boolean(gscUrl),
    hasOauthClient: Boolean(oauthClient),
    oauthConnected: Boolean(oauthClient && storedOauth),
    oauthEmail: storedOauth?.connectedEmail ?? null,
    authMode,
    ga4PropertyIdMasked: ga4Id
      ? ga4Id.length > 4
        ? `${"*".repeat(ga4Id.length - 4)}${ga4Id.slice(-4)}`
        : ga4Id
      : null,
    gscSiteUrl: gscUrl,
    serviceAccountEmailMasked: creds ? maskEmail(creds.clientEmail) : null,
  };
}

function base64UrlEncode(input: string | Buffer): string {
  return Buffer.from(input).toString("base64url");
}

async function getOauthAccessToken(): Promise<string | null> {
  const oauthClient = getGoogleOauthClientConfig();
  if (!oauthClient) return null;

  const stored = await getStoredGoogleOauthToken();
  if (!stored) return null;

  const cacheKey = `oauth::${oauthClient.clientId}::${stored.connectedEmail}`;
  const cached = tokenCache.get(cacheKey);
  if (cached && cached.expiresAtMs > Date.now() + 60_000) {
    return cached.accessToken;
  }

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: oauthClient.clientId,
      client_secret: oauthClient.clientSecret,
      refresh_token: stored.refreshToken,
      grant_type: "refresh_token",
    }).toString(),
    cache: "no-store",
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(
      `Google OAuth refresh failed (${res.status}): ${errText.slice(0, 200)}`
    );
  }

  const json = (await res.json()) as {
    access_token?: string;
    expires_in?: number;
  };
  if (!json.access_token) {
    throw new Error("Google OAuth refresh did not return an access token.");
  }

  const expiresIn = typeof json.expires_in === "number" ? json.expires_in : 3600;
  tokenCache.set(cacheKey, {
    accessToken: json.access_token,
    expiresAtMs: Date.now() + expiresIn * 1000,
  });

  return json.access_token;
}

export async function getGoogleAccessToken(
  scopes: string[]
): Promise<string | null> {
  // Prefer user OAuth token when connected (works immediately with owner account)
  const oauthToken = await getOauthAccessToken();
  if (oauthToken) {
    return oauthToken;
  }

  // Fallback to Service Account JWT
  const creds = getServiceAccountCredentials();
  if (!creds) return null;

  const sortedScopes = [...scopes].sort().join(" ");
  const cacheKey = `sa::${creds.clientEmail}::${sortedScopes}`;
  const cached = tokenCache.get(cacheKey);
  if (cached && cached.expiresAtMs > Date.now() + 60_000) {
    return cached.accessToken;
  }

  const nowSeconds = Math.floor(Date.now() / 1000);
  const header = base64UrlEncode(
    JSON.stringify({ alg: "RS256", typ: "JWT" })
  );
  const claimSet = base64UrlEncode(
    JSON.stringify({
      iss: creds.clientEmail,
      scope: sortedScopes,
      aud: "https://oauth2.googleapis.com/token",
      iat: nowSeconds,
      exp: nowSeconds + 3600,
    })
  );

  const signingInput = `${header}.${claimSet}`;
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(signingInput);
  signer.end();
  const signature = signer.sign(creds.privateKey, "base64url");
  const assertion = `${signingInput}.${signature}`;

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }).toString(),
    cache: "no-store",
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(
      `Google OAuth token exchange failed (${res.status}): ${errText.slice(0, 200)}`
    );
  }

  const json = (await res.json()) as {
    access_token?: string;
    expires_in?: number;
  };
  if (!json.access_token) {
    throw new Error("Google OAuth response did not include an access token.");
  }

  const expiresIn = typeof json.expires_in === "number" ? json.expires_in : 3600;
  tokenCache.set(cacheKey, {
    accessToken: json.access_token,
    expiresAtMs: Date.now() + expiresIn * 1000,
  });

  return json.access_token;
}
