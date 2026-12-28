import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import { getAdminSession } from "@/lib/admin/auth";
import { revalidateContentPaths } from "@/lib/content/revalidate";
import { deleteStoredFile, sanitizeStorageKey } from "@/lib/storage";
import type { ContentLocale, ContentStatus } from "@/lib/content/types";

export const runtime = "nodejs";

const VALID_STATUSES = new Set<ContentStatus>(["DRAFT", "PUBLISHED", "ARCHIVED"]);
const VALID_LOCALES = new Set<ContentLocale>(["en", "fr", "es", "ar"]);
const UPLOAD_FOLDERS = new Set([
  "blogs",
  "insights",
  "case-studies",
  "whitepapers",
]);

function extractLocalUploadKey(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return null;
  }
  const stripped = trimmed.startsWith("/api/media/")
    ? trimmed.slice("/api/media/".length)
    : trimmed.startsWith("/")
      ? ""
      : trimmed;
  if (!stripped) return null;
  try {
    const clean = sanitizeStorageKey(stripped);
    const topFolder = clean.split("/")[0];
    return UPLOAD_FOLDERS.has(topFolder) ? clean : null;
  } catch {
    return null;
  }
}

function collectMediaKeys(
  fields: (string | null | undefined)[],
  translations?: { body?: Record<string, unknown> | null }[]
): Set<string> {
  const keys = new Set<string>();
  for (const val of fields) {
    const k = extractLocalUploadKey(val);
    if (k) keys.add(k);
  }
  if (Array.isArray(translations)) {
    for (const tr of translations) {
      const b = tr?.body;
      if (!b || typeof b !== "object") continue;
      const detailImg = extractLocalUploadKey(
        (b as Record<string, unknown>).detailImage
      );
      if (detailImg) keys.add(detailImg);
    }
  }
  return keys;
}

async function cleanupOrphanedUploads(
  excludeContentId: string,
  oldKeys: Set<string>,
  keepKeys: Set<string>
) {
  for (const key of oldKeys) {
    if (keepKeys.has(key)) continue;
    try {
      const refRes = await query<{ exists: boolean }>(
        `SELECT EXISTS (
          SELECT 1 FROM content_items
          WHERE id <> $1
            AND (
              cover_image_key = $2
              OR banner_image_key = $2
              OR pdf_file_key = $2
            )
          UNION ALL
          SELECT 1 FROM content_translations
          WHERE content_id <> $1
            AND (
              body->>'detailImage' = $2
              OR body->>'detailImage' = $3
            )
        ) AS exists`,
        [excludeContentId, key, `/api/media/${key}`]
      );
      if (!refRes.rows[0]?.exists) {
        await deleteStoredFile(key);
      }
    } catch {
      // ignore missing/locked file during cleanup
    }
  }
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const itemRes = await query(
      `SELECT * FROM content_items WHERE id = $1 LIMIT 1`,
      [id]
    );

    if (itemRes.rows.length === 0) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    const trRes = await query(
      `SELECT locale, title, subtitle, excerpt, body
       FROM content_translations
       WHERE content_id = $1
       ORDER BY locale`,
      [id]
    );

    return NextResponse.json({
      item: itemRes.rows[0],
      translations: trRes.rows,
    });
  } catch (err) {
    console.error("GET /api/admin/content/[id] error:", err);
    return NextResponse.json(
      { error: "Failed to load content item" },
      { status: 500 }
    );
  }
}

interface UpdateContentPayload {
  slug?: string;
  status?: ContentStatus;
  category?: string;
  tags?: string[];
  author?: string;
  author_role?: string;
  read_time?: string;
  cover_image_key?: string | null;
  banner_image_key?: string | null;
  pdf_file_key?: string | null;
  metadata?: Record<string, unknown>;
  published_at?: string | null;
  translations?: {
    locale: ContentLocale;
    title: string;
    subtitle?: string;
    excerpt?: string;
    body?: Record<string, unknown>;
  }[];
}

export async function PUT(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const payload = (await req.json()) as UpdateContentPayload;

    const status = payload.status ?? "DRAFT";
    if (!VALID_STATUSES.has(status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }

    const slug = payload.slug?.trim().toLowerCase().replace(/\s+/g, "-") ?? "";
    if (!slug) {
      return NextResponse.json({ error: "Slug is required" }, { status: 400 });
    }

    const prevItemRes = await query<{
      cover_image_key: string | null;
      banner_image_key: string | null;
      pdf_file_key: string | null;
    }>(
      `SELECT cover_image_key, banner_image_key, pdf_file_key FROM content_items WHERE id = $1 LIMIT 1`,
      [id]
    );
    const prevTrRes = await query<{ body: Record<string, unknown> | null }>(
      `SELECT body FROM content_translations WHERE content_id = $1`,
      [id]
    );
    const prevItem = prevItemRes.rows[0];
    const oldKeys = prevItem
      ? collectMediaKeys(
          [
            prevItem.cover_image_key,
            prevItem.banner_image_key,
            prevItem.pdf_file_key,
          ],
          prevTrRes.rows
        )
      : new Set<string>();

    const updated = await query<{ id: string; type: string }>(
      `UPDATE content_items SET
        slug = $1,
        status = $2,
        category = $3,
        tags = $4,
        author = $5,
        author_role = $6,
        read_time = $7,
        cover_image_key = $8,
        banner_image_key = $9,
        pdf_file_key = $10,
        metadata = $11::jsonb,
        published_at = COALESCE($12, CASE WHEN $2 = 'PUBLISHED' AND status <> 'PUBLISHED' THEN NOW() WHEN $2 = 'PUBLISHED' THEN COALESCE(published_at, NOW()) ELSE published_at END),
        updated_at = NOW()
      WHERE id = $13
      RETURNING id, type`,
      [
        slug,
        status,
        payload.category?.trim() ?? "",
        Array.isArray(payload.tags) ? payload.tags : [],
        payload.author?.trim() || "Roacs Team",
        payload.author_role?.trim() ?? "",
        payload.read_time?.trim() ?? "",
        payload.cover_image_key || null,
        payload.banner_image_key || null,
        payload.pdf_file_key || null,
        JSON.stringify(payload.metadata ?? {}),
        payload.published_at || null,
        id,
      ]
    );

    if (updated.rows.length === 0) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    const updatedType = updated.rows[0].type;

    if (Array.isArray(payload.translations)) {
      for (const tr of payload.translations) {
        if (!tr || !VALID_LOCALES.has(tr.locale) || !tr.title?.trim()) continue;
        await query(
          `INSERT INTO content_translations (
            content_id, locale, title, subtitle, excerpt, body, updated_at
          ) VALUES ($1, $2, $3, $4, $5, $6::jsonb, NOW())
          ON CONFLICT (content_id, locale) DO UPDATE SET
            title = EXCLUDED.title,
            subtitle = EXCLUDED.subtitle,
            excerpt = EXCLUDED.excerpt,
            body = EXCLUDED.body,
            updated_at = NOW()`,
          [
            id,
            tr.locale,
            tr.title.trim(),
            tr.subtitle?.trim() ?? "",
            tr.excerpt?.trim() ?? "",
            JSON.stringify(tr.body ?? {}),
          ]
        );
      }
    }

    const nextKeys = collectMediaKeys(
      [
        payload.cover_image_key,
        payload.banner_image_key,
        payload.pdf_file_key,
      ],
      payload.translations
    );
    await cleanupOrphanedUploads(id, oldKeys, nextKeys);

    revalidateContentPaths(updatedType, slug);
    return NextResponse.json({ ok: true, id });
  } catch (err) {
    const pgErr = err as { code?: string };
    if (pgErr.code === "23505") {
      return NextResponse.json(
        { error: "Another item already uses this slug." },
        { status: 409 }
      );
    }
    console.error("PUT /api/admin/content/[id] error:", err);
    return NextResponse.json(
      { error: "Failed to update content item" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const prevItemRes = await query<{
      cover_image_key: string | null;
      banner_image_key: string | null;
      pdf_file_key: string | null;
    }>(
      `SELECT cover_image_key, banner_image_key, pdf_file_key FROM content_items WHERE id = $1 LIMIT 1`,
      [id]
    );
    const prevTrRes = await query<{ body: Record<string, unknown> | null }>(
      `SELECT body FROM content_translations WHERE content_id = $1`,
      [id]
    );
    const prevItem = prevItemRes.rows[0];
    const oldKeys = prevItem
      ? collectMediaKeys(
          [
            prevItem.cover_image_key,
            prevItem.banner_image_key,
            prevItem.pdf_file_key,
          ],
          prevTrRes.rows
        )
      : new Set<string>();

    const deleted = await query<{ id: string; type: string; slug: string }>(
      `DELETE FROM content_items WHERE id = $1 RETURNING id, type, slug`,
      [id]
    );

    if (deleted.rows.length === 0) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    await cleanupOrphanedUploads(id, oldKeys, new Set<string>());
    revalidateContentPaths(deleted.rows[0].type, deleted.rows[0].slug);
    return NextResponse.json({ ok: true, id });
  } catch (err) {
    console.error("DELETE /api/admin/content/[id] error:", err);
    return NextResponse.json(
      { error: "Failed to delete content item" },
      { status: 500 }
    );
  }
}
