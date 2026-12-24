import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin/auth";
import {
  getGoogleOauthClientConfig,
  OAUTH_STATE_COOKIE,
  resolveRequestOrigin,
} from "@/lib/admin/googleAuth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.redirect(new URL("/admin/login", resolveRequestOrigin(req)));
  }

  const oauthClient = getGoogleOauthClientConfig();
  const origin = resolveRequestOrigin(req);

  if (!oauthClient) {
    return NextResponse.redirect(
      new URL("/admin/analytics?tab=setup&oauth_error=missing_client", origin)
    );
  }

  const state = crypto.randomBytes(24).toString("hex");
  const redirectUri = `${origin}/api/admin/google/callback`;

  const params = new URLSearchParams({
    client_id: oauthClient.clientId,
    redirect_uri: redirectUri,
    response_type: "code",
    access_type: "offline",
    prompt: "consent",
    include_granted_scopes: "true",
    scope: [
      "https://www.googleapis.com/auth/analytics.readonly",
      "https://www.googleapis.com/auth/webmasters.readonly",
      "https://www.googleapis.com/auth/userinfo.email",
    ].join(" "),
    state,
  });

  const res = NextResponse.redirect(
    `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`
  );
  res.cookies.set(OAUTH_STATE_COOKIE, state, {
    httpOnly: true,
    sameSite: "lax",
    secure: origin.startsWith("https://"),
    path: "/",
    maxAge: 600,
  });
  return res;
}
