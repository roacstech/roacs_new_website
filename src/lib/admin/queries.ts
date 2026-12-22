import { query } from "@/lib/db";
import type { ContentType } from "@/lib/content/types";
import type { AdminContentRow } from "@/components/admin/ContentListClient";

export async function listAdminContent(
  type?: ContentType
): Promise<AdminContentRow[]> {
  const params: unknown[] = [];
  const where = type ? `WHERE ci.type = $1` : "";
  if (type) params.push(type);

  const result = await query<AdminContentRow>(
    `SELECT
      ci.id, ci.type, ci.slug, ci.status, ci.category,
      ci.cover_image_key, ci.published_at::text AS published_at,
      ci.updated_at::text AS updated_at,
      COALESCE(en_tr.title, ci.slug) AS title,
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

  return result.rows;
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
