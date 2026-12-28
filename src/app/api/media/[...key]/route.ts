import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import {
  getContentTypeFromKey,
  resolveStoragePath,
  sanitizeStorageKey,
} from "@/lib/storage";

export const runtime = "nodejs";

const PUBLIC_IMAGE_SUBDIRS = [
  "case-studies",
  "industries",
  "services",
  "services/genai",
  "services/rag",
  "about",
  "blog/hero",
  "blog",
  "products",
] as const;

async function readFallbackPublicImage(cleanKey: string): Promise<Buffer | null> {
  const imagesRoot = path.resolve(process.cwd(), "public", "images");
  const fileName = path.basename(cleanKey);

  const candidates = [
    path.resolve(imagesRoot, cleanKey),
    ...PUBLIC_IMAGE_SUBDIRS.map((dir) => path.resolve(imagesRoot, dir, fileName)),
  ];

  for (const candidate of candidates) {
    if (!candidate.startsWith(imagesRoot + path.sep)) continue;
    try {
      return await fs.readFile(candidate);
    } catch {
      // try next candidate
    }
  }
  return null;
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ key: string[] }> }
) {
  try {
    const { key } = await context.params;
    const rawKey = key.map((part) => decodeURIComponent(part)).join("/");
    const cleanKey = sanitizeStorageKey(rawKey);
    const fullPath = resolveStoragePath(cleanKey);
    const contentType = getContentTypeFromKey(cleanKey);

    try {
      const data = await fs.readFile(fullPath);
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
        const fallback = await readFallbackPublicImage(cleanKey);
        if (fallback) {
          return new NextResponse(new Uint8Array(fallback), {
            status: 200,
            headers: {
              "Content-Type": contentType,
              "Cache-Control": "public, max-age=31536000, immutable",
            },
          });
        }
        return NextResponse.json({ error: "File not found" }, { status: 404 });
      }
      throw err;
    }
  } catch {
    return NextResponse.json({ error: "Invalid file path" }, { status: 400 });
  }
}
