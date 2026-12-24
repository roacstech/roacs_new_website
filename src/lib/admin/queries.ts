import { query } from "@/lib/db";
import type { ContentStatus, ContentType } from "@/lib/content/types";
import { computeItemSeoScore } from "@/lib/admin/seoAudit";

export interface AdminContentRow {
  id: string;
  type: ContentType;
  slug: string;
  status: ContentStatus;
  category: string;
  title: string;
  cover_image_key: string | null;
  published_at: string | null;
  updated_at: string;
  locales: string[];
  seoScore: number;
  seoIssues: string[];
}

interface AdminContentQueryRow {
  id: string;
  type: ContentType;
  slug: string;
  status: ContentStatus;
  category: string;
  tags: string[] | null;
  cover_image_key: string | null;
  published_at: string | null;
  updated_at: string;
  title: string;
  en_excerpt: string;
  locales: string[];
}

export async function listAdminContent(
  type?: ContentType
): Promise<AdminContentRow[]> {
  const params: unknown[] = [];
  const where = type ? `WHERE ci.type = $1` : "";
  if (type) params.push(type);

  const result = await query<AdminContentQueryRow>(
    `SELECT
      ci.id, ci.type, ci.slug, ci.status, ci.category, ci.tags,
      ci.cover_image_key, ci.published_at::text AS published_at,
      ci.updated_at::text AS updated_at,
      COALESCE(en_tr.title, ci.slug) AS title,
      COALESCE(en_tr.excerpt, '') AS en_excerpt,
      (
        SELECT COALESCE(array_agg(ct.locale ORDER BY ct.locale), '{}')
        FROM content_translations ct
        WHERE ct.content_id = ci.id
          AND LENGTH(TRIM(COALESCE(ct.title, ''))) > 0
      ) AS locales
    FROM content_items ci
    LEFT JOIN content_translations en_tr
      ON en_tr.content_id = ci.id AND en_tr.locale = 'en'
    ${where}
    ORDER BY COALESCE(ci.published_at, ci.created_at) DESC, ci.created_at DESC`,
    params
  );

  return result.rows.map((row) => {
    const computed = computeItemSeoScore({
      title: row.title ?? row.slug,
      excerpt: row.en_excerpt ?? "",
      coverImageKey: row.cover_image_key,
      tagsCount: Array.isArray(row.tags) ? row.tags.length : 0,
      locales: Array.isArray(row.locales) ? row.locales : [],
    });

    return {
      id: row.id,
      type: row.type,
      slug: row.slug,
      status: row.status,
      category: row.category,
      title: row.title,
      cover_image_key: row.cover_image_key,
      published_at: row.published_at,
      updated_at: row.updated_at,
      locales: row.locales,
      seoScore: computed.seoScore,
      seoIssues: computed.issues,
    };
  });
}

export async function getAdminContentCounts(): Promise<
  Record<ContentType, number>
> {
  const res = await query<{ type: ContentType; count: string }>(
    `SELECT type, COUNT(*)::text AS count FROM content_items GROUP BY type`
  );

  const counts: Record<ContentType, number> = {
    BLOG: 0,
    INSIGHT: 0,
    CASE_STUDY: 0,
    WHITEPAPER: 0,
  };

  for (const row of res.rows) {
    counts[row.type] = Number(row.count);
  }
  return counts;
}
