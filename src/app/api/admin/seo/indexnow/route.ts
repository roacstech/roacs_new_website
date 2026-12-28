import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin/auth";
import { submitUrlsToIndexNow } from "@/lib/indexnow";

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      url?: unknown;
      urls?: unknown;
    };

    const rawList: string[] = Array.isArray(body.urls)
      ? body.urls.filter((u): u is string => typeof u === "string")
      : typeof body.url === "string"
        ? [body.url]
        : [];

    const result = await submitUrlsToIndexNow(rawList);
    return NextResponse.json(result, { status: result.ok ? 200 : result.status });
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload. Expected { url } or { urls: [] }." },
      { status: 400 }
    );
  }
}
