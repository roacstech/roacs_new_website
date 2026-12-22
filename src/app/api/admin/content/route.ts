import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { query } from "@/lib/db";
import { getAdminSession } from "@/lib/admin/auth";
import type { ContentLocale, ContentStatus, ContentType } from "@/lib/content/types";

export const runtime = "nodejs";

const VALID_TYPES = new Set<ContentType>([
  "BLOG",
  "INSIGHT",
  "CASE_STUDY",
  "WHITEPAPER",
]);
const VALID_STATUSES = new Set<ContentStatus>(["DRAFT", "PUBLISHED", "ARCHIVED"]);
const VALID_LOCALES = new Set<ContentLocale>(["en", "fr", "es", "ar"]);

export async function GET(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const typeParam = searchParams.get("type")?.toUpperCase() as ContentType | undefined;
    const search = searchParams.get("search")?.trim() ?? "";

    const conditions: string[] = [];
    const params: unknown[] = [];

    if (typeParam && VALID_TYPES.has(typeParam)) {
      params.push(typeParam);
      conditions.push(`ci.type = $${params.length}`);
    }

    if (search) {
      params.push(`%${search}%`);
      conditions.push(
        `(ci.slug ILIKE $${params.length} OR ci.category ILIKE $${params.length} OR COALESCE(en_tr.title, '') ILIKE $${params.length})`
      );
    }

    const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

    const result = await query(
      `SELECT
        ci.id, ci.type, ci.slug, ci.status, ci.category, ci.tags,
        ci.author, ci.author_role, ci.read_time,
        ci.cover_image_key, ci.banner_image_key, ci.pdf_file_key,
        ci.metadata, ci.published_at, ci.created_at, ci.updated_at,
        COALESCE(en_tr.title, ci.slug) AS title,
        COALESCE(en_tr.excerpt, '') AS excerpt,
        (
          SELECT COALESCE(array_agg(ct.locale ORDER BY ct.locale), '{}')
          FROM content_translations ct
          WHERE ct.content_id = ci.id
        ) AS locales
      FROM content_items ci
      LEFT JOIN content_translations en_tr
        ON en_tr.content_id = ci.id AND en_tr.locale = 'en'
      ${where}
      ORDER BY COALESCE(ci.published_at, ci.created_at) DESC, ci.created_at DESC`,
      params
    );

    return NextResponse.json({ items: result.rows });
  } catch (err) {
    console.error("GET /api/admin/content error:", err);
    return NextResponse.json(
      { error: "Failed to load content items" },
      { status: 500 }
    );
  }
}

interface CreateContentPayload {
  type?: ContentType;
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

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const payload = (await req.json()) as CreateContentPayload;
    const type = payload.type;
    const slug = payload.slug?.trim().toLowerCase().replace(/\s+/g, "-") ?? "";
    const status = payload.status ?? "DRAFT";

    if (!type || !VALID_TYPES.has(type)) {
      return NextResponse.json({ error: "Invalid content type" }, { status: 400 });
    }
    if (!slug) {
      return NextResponse.json({ error: "Slug is required" }, { status: 400 });
    }
    if (!VALID_STATUSES.has(status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }

    const publishedAt =
      status === "PUBLISHED"
        ? payload.published_at || new Date().toISOString()
        : payload.published_at || null;

    const inserted = await query<{ id: string }>(
      `INSERT INTO content_items (
        type, slug, status, category, tags, author, author_role, read_time,
        cover_image_key, banner_image_key, pdf_file_key, metadata, published_at
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7, $8,
        $9, $10, $11, $12::jsonb, $13
      )
      RETURNING id`,
      [
        type,
        slug,
        status,
        payload.category?.trim() ?? "",
        Array.isArray(payload.tags) ? payload.tags : [],
        payload.author?.trim() || "Roacs Team",
        payload.author_role?.trim() ?? "",
        payload.read_time?.trim() ?? "",
        payload.cover_image_key || null,
        payload.banner_image_key || payload.cover_image_key || null,
        payload.pdf_file_key || null,
        JSON.stringify(payload.metadata ?? {}),
        publishedAt,
      ]
    );

    const contentId = inserted.rows[0].id;

    if (Array.isArray(payload.translations)) {
      for (const tr of payload.translations) {
        if (!tr || !VALID_LOCALES.has(tr.locale) || !tr.title?.trim()) continue;
        await query(
          `INSERT INTO content_translations (
            content_id, locale, title, subtitle, excerpt, body
          ) VALUES ($1, $2, $3, $4, $5, $6::jsonb)
          ON CONFLICT (content_id, locale) DO UPDATE SET
            title = EXCLUDED.title,
            subtitle = EXCLUDED.subtitle,
            excerpt = EXCLUDED.excerpt,
            body = EXCLUDED.body,
            updated_at = NOW()`,
          [
            contentId,
            tr.locale,
            tr.title.trim(),
            tr.subtitle?.trim() ?? "",
            tr.excerpt?.trim() ?? "",
            JSON.stringify(tr.body ?? {}),
          ]
        );
      }
    }

    revalidatePath("/blog");
    revalidatePath(`/blog/${slug}`);
    revalidatePath("/sitemap.xml");
    return NextResponse.json({ ok: true, id: contentId }, { status: 201 });
  } catch (err) {
    const pgErr = err as { code?: string; message?: string };
    if (pgErr.code === "23505") {
      return NextResponse.json(
        { error: "A post with this slug already exists in this category." },
        { status: 409 }
      );
    }
    console.error("POST /api/admin/content error:", err);
    return NextResponse.json(
      { error: "Failed to create content item" },
      { status: 500 }
    );
  }
}
