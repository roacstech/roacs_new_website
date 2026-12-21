import fs from "node:fs/promises";
import { NextResponse } from "next/server";
import {
  getContentTypeFromKey,
  resolveStoragePath,
  sanitizeStorageKey,
} from "@/lib/storage";

export const runtime = "nodejs";

export async function GET(
  _req: Request,
  context: { params: Promise<{ key: string[] }> }
) {
  try {
    const { key } = await context.params;
    const rawKey = key.map((part) => decodeURIComponent(part)).join("/");
    const cleanKey = sanitizeStorageKey(rawKey);
    const fullPath = resolveStoragePath(cleanKey);

    const data = await fs.readFile(fullPath);
    const contentType = getContentTypeFromKey(cleanKey);

    return new NextResponse(new Uint8Array(data), {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    if (code === "ENOENT") {
      return NextResponse.json({ error: "File not found" }, { status: 404 });
    }
    return NextResponse.json({ error: "Invalid file path" }, { status: 400 });
  }
}
