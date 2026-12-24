import crypto from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin/auth";
import {
  getGoogleOauthClientConfig,
  OAUTH_STATE_COOKIE,
  resolveRequestOrigin,
  saveGoogleOauthToken,
} from "@/lib/admin/googleAuth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const origin = resolveRequestOrigin(req);
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.redirect(new URL("/admin/login", origin));
  }

  const url = new URL(req.url);
  const errParam = url.searchParams.get("error");
  if (errParam) {
    return NextResponse.redirect(
      new URL(
        `/admin/analytics?tab=setup&oauth_error=${encodeURIComponent(errParam)}`,
        origin
      )
    );
  }

  const code = url.searchParams.get("code")?.trim();
  const state = url.searchParams.get("state")?.trim();
  const cookieStore = await cookies();
  const savedState = cookieStore.get(OAUTH_STATE_COOKIE)?.value;

  if (!code || !state || !savedState) {
    return NextResponse.redirect(
      new URL("/admin/analytics?tab=setup&oauth_error=invalid_state", origin)
    );
  }

  const a = Buffer.from(state, "utf8");
  const b = Buffer.from(savedState, "utf8");
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return NextResponse.redirect(
      new URL("/admin/analytics?tab=setup&oauth_error=state_mismatch", origin)
    );
  }

  const oauthClient = getGoogleOauthClientConfig();
  if (!oauthClient) {
    return NextResponse.redirect(
      new URL("/admin/analytics?tab=setup&oauth_error=missing_client", origin)
    );
  }

  try {
    const redirectUri = `${origin}/api/admin/google/callback`;
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: oauthClient.clientId,
        client_secret: oauthClient.clientSecret,
        redirect_uri: redirectUri,
        grant_type: "authorization_code",
      }).toString(),
      cache: "no-store",
    });

    const tokenData = (await tokenRes.json()) as {
      access_token?: string;
      refresh_token?: string;
      scope?: string;
      error?: string;
      error_description?: string;
    };

    if (!tokenRes.ok || !tokenData.access_token || !tokenData.refresh_token) {
      const msg =
        tokenData.error_description ||
        tokenData.error ||
        "Google did not return a refresh token.";
      return NextResponse.redirect(
        new URL(
          `/admin/analytics?tab=setup&oauth_error=${encodeURIComponent(msg)}`,
          origin
        )
      );
    }

    let connectedEmail = "Google Account";
    try {
      const userRes = await fetch(
        "https://www.googleapis.com/oauth2/v2/userinfo",
        {
          headers: { Authorization: `Bearer ${tokenData.access_token}` },
          cache: "no-store",
        }
      );
      if (userRes.ok) {
        const userInfo = (await userRes.json()) as { email?: string };
        if (userInfo.email) connectedEmail = userInfo.email;
      }
    } catch {
      // keep default email label
    }

    await saveGoogleOauthToken({
      connectedEmail,
      refreshToken: tokenData.refresh_token,
      scope: tokenData.scope ?? "",
    });

    const res = NextResponse.redirect(
      new URL("/admin/analytics?tab=visitors&connected=1", origin)
    );
    res.cookies.delete(OAUTH_STATE_COOKIE);
    return res;
  } catch (err) {
    const msg =
      err instanceof Error ? err.message : "Failed to complete Google sign-in";
    return NextResponse.redirect(
      new URL(
        `/admin/analytics?tab=setup&oauth_error=${encodeURIComponent(msg)}`,
        origin
      )
    );
  }
}
