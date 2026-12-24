import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin/auth";
import { clearGoogleOauthToken } from "@/lib/admin/googleAuth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await clearGoogleOauthToken();
  return NextResponse.json({ ok: true });
}
