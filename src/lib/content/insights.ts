import { query } from "@/lib/db";
import { getMediaPublicUrl } from "@/lib/storage";
import type { InsightItem } from "@/data/insights";
import { CONTENT_PLAN_ARTICLES } from "@/data/contentPlanArticles";
import type { ArticleDetails } from "@/components/insights/articleContent";
import type { ContentLocale } from "@/lib/content/types";

export interface LocalizedInsightFields {
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedDate: string;
  author: string;
  authorRole: string;
  tags: string[];
  details?: ArticleDetails;
}

export interface DbInsightItem extends InsightItem {
  updatedAtIso?: string;
  translations?: Partial<Record<ContentLocale, LocalizedInsightFields>>;
}

interface InsightDbRow {
  id: string;
  slug: string;
  category: string;
  tags: string[];
  author: string;
  author_role: string;
  read_time: string;
  cover_image_key: string | null;
  metadata: Record<string, unknown> | null;
  published_at: string | null;
  updated_at: string | null;
  translations: {
    locale: ContentLocale;
    title: string;
    subtitle: string;
    excerpt: string;
    body: {
      category?: string;
      readTime?: string;
      displayDate?: string;
      author?: string;
      authorRole?: string;
      tags?: string[];
      detailImage?: string;
      imageCaption?: string;
      bullets?: unknown[];
      keyTakeaways?: unknown[];
      sections?: {
        title?: string;
        heading?: string;
        paragraphs?: unknown[];
        html?: string;
      }[];
      takeawayTitle?: string;
      takeawayText?: string;
    } | null;
  }[];
}

function formatDate(iso: string | null, fallback?: string): string {
  if (fallback && fallback.trim()) return fallback.trim();
  if (!iso) return "";
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return "";
  return dt.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function htmlToPlainParagraphs(html: string): string[] {
  const cleaned = html.trim();
  if (!cleaned) return [];
  const blockMatches = Array.from(
    cleaned.matchAll(/<(?:p|li|blockquote)[^>]*>([\s\S]*?)<\/(?:p|li|blockquote)>/gi)
  )
    .map((m) => m[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim())
    .filter(Boolean);
  if (blockMatches.length > 0) return blockMatches;
  const stripped = cleaned.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  return stripped ? [stripped] : [];
}

function parseDetailsFromBody(
  body: InsightDbRow["translations"][number]["body"]
): ArticleDetails {
  if (!body || typeof body !== "object") {
    return {
      detailImage: "",
      imageCaption: "",
      bullets: [],
      sections: [],
      takeawayTitle: "",
      takeawayText: "",
    };
  }

  const parsedBullets = Array.isArray(body.bullets)
    ? body.bullets.map((b) => String(b)).filter(Boolean)
    : Array.isArray(body.keyTakeaways)
      ? body.keyTakeaways.map((b) => String(b)).filter(Boolean)
      : [];

  const parsedSections = Array.isArray(body.sections)
    ? body.sections
        .map((s) => {
          const explicitParas = Array.isArray(s.paragraphs)
            ? s.paragraphs.map((p) => String(p)).filter(Boolean)
            : [];
          const paras =
            explicitParas.length > 0
              ? explicitParas
              : typeof s.html === "string"
                ? htmlToPlainParagraphs(s.html)
                : [];
          return {
            title: String(s.title ?? s.heading ?? "").trim(),
            paragraphs: paras,
          };
        })
        .filter((s) => s.title || s.paragraphs.length > 0)
    : [];

  const rawDetailImg =
    typeof body.detailImage === "string" ? body.detailImage.trim() : "";

  return {
    detailImage: rawDetailImg ? getMediaPublicUrl(rawDetailImg) : "",
    imageCaption: String(body.imageCaption ?? "").trim(),
    bullets: parsedBullets,
    sections: parsedSections,
    takeawayTitle: String(body.takeawayTitle ?? "").trim(),
    takeawayText: String(body.takeawayText ?? "").trim(),
  };
}

export async function getPublishedInsights(): Promise<DbInsightItem[]> {
  try {
    const res = await query<InsightDbRow>(
      `SELECT
        ci.id, ci.slug, ci.category, ci.tags, ci.author, ci.author_role,
        ci.read_time, ci.cover_image_key, ci.metadata,
        ci.published_at::text AS published_at,
        ci.updated_at::text AS updated_at,
        COALESCE(
          (
            SELECT json_agg(
              json_build_object(
                'locale', ct.locale,
                'title', ct.title,
                'subtitle', ct.subtitle,
                'excerpt', ct.excerpt,
                'body', ct.body
              )
            )
            FROM content_translations ct
            WHERE ct.content_id = ci.id
          ),
          '[]'::json
        ) AS translations
      FROM content_items ci
      WHERE ci.type = 'INSIGHT' AND ci.status = 'PUBLISHED'
      ORDER BY COALESCE(ci.published_at, ci.created_at) DESC, ci.created_at DESC`
    );

    const dbItems: DbInsightItem[] = res.rows.map((row) => {
      const meta = row.metadata ?? {};
      const resolvedImage =
        (row.cover_image_key ? getMediaPublicUrl(row.cover_image_key) : "") ||
        "/images/services/web-app-development.jpg";

      const trMap: Partial<Record<ContentLocale, LocalizedInsightFields>> = {};
      for (const tr of row.translations ?? []) {
        const b = tr.body ?? {};
        trMap[tr.locale] = {
          title: tr.title?.trim() || row.slug,
          excerpt: tr.excerpt?.trim() || "",
          category: b.category?.trim() || row.category || "",
          readTime: b.readTime?.trim() || row.read_time || "5 min read",
          publishedDate:
            b.displayDate?.trim() ||
            formatDate(row.published_at, String(meta.displayDate ?? "")),
          author: b.author?.trim() || row.author || "Roacs Engineering Editorial",
          authorRole: b.authorRole?.trim() || row.author_role || "",
          tags:
            Array.isArray(b.tags) && b.tags.length > 0
              ? b.tags.map((t) => String(t).trim()).filter(Boolean)
              : Array.isArray(row.tags)
                ? row.tags
                : [],
          details: parseDetailsFromBody(b),
        };
      }

      const en = trMap.en ?? Object.values(trMap)[0];
      return {
        id: row.id,
        slug: row.slug,
        title: en?.title || row.slug,
        excerpt: en?.excerpt || "",
        category: en?.category || row.category || "Insights",
        readTime: en?.readTime || row.read_time || "5 min read",
        publishedDate: en?.publishedDate || formatDate(row.published_at),
        author: en?.author || row.author || "Roacs Engineering Editorial",
        authorRole: en?.authorRole || row.author_role || "",
        image: resolvedImage,
        heroImage: resolvedImage,
        tags: en?.tags ?? row.tags ?? [],
        kind: "insight",
        updatedAtIso: row.updated_at ?? undefined,
        translations: trMap,
      };
    });

    return mergeFallbackInsights(dbItems);
  } catch (err) {
    console.error("Failed to fetch insights from DB, serving static fallback:", err);
    return mergeFallbackInsights([]);
  }
}

function mergeFallbackInsights(dbItems: DbInsightItem[]): DbInsightItem[] {
  const seen = new Set(dbItems.map((i) => i.slug));
  const fallback: DbInsightItem[] = CONTENT_PLAN_ARTICLES.filter(
    (entry) => !seen.has(entry.meta.slug)
  ).map((entry) => ({
    ...entry.meta,
    kind: "insight",
    translations: {
      en: {
        title: entry.meta.title,
        excerpt: entry.meta.excerpt,
        category: entry.meta.category,
        readTime: entry.meta.readTime,
        publishedDate: entry.meta.publishedDate,
        author: entry.meta.author,
        authorRole: entry.meta.authorRole,
        tags: entry.meta.tags ?? [],
        details: entry.details,
      },
    },
  }));

  return [...dbItems, ...fallback];
}

export async function getPublishedInsightBySlug(slug: string): Promise<{
  item: DbInsightItem | null;
  recentPosts: DbInsightItem[];
  categories: { name: string; count: number }[];
}> {
  const all = await getPublishedInsights();
  const item = all.find((i) => i.slug === slug) ?? null;

  const categoryMap = new Map<string, number>();
  for (const post of all) {
    categoryMap.set(post.category, (categoryMap.get(post.category) || 0) + 1);
  }
  const categories = Array.from(categoryMap.entries()).map(([name, count]) => ({
    name,
    count,
  }));

  return { item, recentPosts: all, categories };
}
