import path from "node:path";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin/auth";
import { saveUploadedFile } from "@/lib/storage";

export const runtime = "nodejs";

const ALLOWED_FOLDERS = new Set([
  "blogs",
  "insights",
  "case-studies",
  "whitepapers",
]);

const ALLOWED_EXTS = new Set([
  ".webp",
  ".png",
  ".jpg",
  ".jpeg",
  ".avif",
  ".gif",
  ".pdf",
]);

const MAX_BYTES = 15 * 1024 * 1024; // 15 MB

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const folderRaw = String(formData.get("folder") ?? "blogs").toLowerCase();
    const folder = ALLOWED_FOLDERS.has(folderRaw) ? folderRaw : "blogs";

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    if (file.size === 0 || file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "File must be between 1 byte and 15 MB." },
        { status: 400 }
      );
    }

    const ext = path.extname(file.name).toLowerCase();
    if (!ALLOWED_EXTS.has(ext)) {
      return NextResponse.json(
        { error: "Allowed file types: jpg, png, webp, avif, gif, pdf." },
        { status: 400 }
      );
    }

    const baseName = path
      .basename(file.name, ext)
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60);

    const uniqueName = `${Date.now()}-${baseName || "file"}${ext}`;
    const key = `${folder}/${uniqueName}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    const saved = await saveUploadedFile({ key, body: buffer });

    return NextResponse.json({
      ok: true,
      key: saved.key,
      url: saved.url,
    });
  } catch (err) {
    console.error("POST /api/admin/upload error:", err);
    return NextResponse.json(
      { error: "Upload failed. Check server logs." },
      { status: 500 }
    );
  }
}
