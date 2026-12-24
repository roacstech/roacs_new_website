import { query } from "@/lib/db";
import { getMediaPublicUrl } from "@/lib/storage";
import { insightsData, type InsightItem } from "@/data/insights";
import { getArticleDetails, type ArticleDetails } from "@/components/insights/articleContent";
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
      sections?: { title?: string; heading?: string; paragraphs?: unknown[] }[];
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

function parseDetailsFromBody(
  body: InsightDbRow["translations"][number]["body"],
  fallback: ArticleDetails
): ArticleDetails {
  if (!body || typeof body !== "object") return fallback;

  const bullets = Array.isArray(body.bullets)
    ? body.bullets.map((b) => String(b)).filter(Boolean)
    : Array.isArray(body.keyTakeaways)
      ? body.keyTakeaways.map((b) => String(b)).filter(Boolean)
      : fallback.bullets;

  const sections = Array.isArray(body.sections)
    ? body.sections
        .map((s) => ({
          title: String(s.title ?? s.heading ?? "").trim(),
          paragraphs: Array.isArray(s.paragraphs)
            ? s.paragraphs.map((p) => String(p)).filter(Boolean)
            : [],
        }))
        .filter((s) => s.title || s.paragraphs.length > 0)
    : fallback.sections;

  const detailImg = body.detailImage
    ? getMediaPublicUrl(String(body.detailImage).trim())
    : fallback.detailImage;

  return {
    detailImage: detailImg || fallback.detailImage,
    imageCaption: body.imageCaption?.trim() || fallback.imageCaption,
    bullets: bullets.length > 0 ? bullets : fallback.bullets,
    sections: sections.length > 0 ? sections : fallback.sections,
    takeawayTitle: body.takeawayTitle?.trim() || fallback.takeawayTitle,
    takeawayText: body.takeawayText?.trim() || fallback.takeawayText,
  };
}

export async function getPublishedInsights(): Promise<DbInsightItem[]> {
  const staticBySlug = new Map<string, InsightItem>(
    insightsData.map((it) => [it.slug, it])
  );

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

    if (res.rows.length === 0) {
      return insightsData;
    }

    const dbSlugs = new Set<string>();
    const dbItems: DbInsightItem[] = res.rows.map((row) => {
      dbSlugs.add(row.slug);
      const staticItem = staticBySlug.get(row.slug);
      const fallbackDetails = getArticleDetails(row.slug);
      const meta = row.metadata ?? {};
      const resolvedImage =
        (row.cover_image_key ? getMediaPublicUrl(row.cover_image_key) : "") ||
        staticItem?.image ||
        "/images/services/web-app-development.jpg";

      const trMap: Partial<Record<ContentLocale, LocalizedInsightFields>> = {};
      for (const tr of row.translations ?? []) {
        const b = tr.body ?? {};
        trMap[tr.locale] = {
          title: tr.title?.trim() || staticItem?.title || row.slug,
          excerpt: tr.excerpt?.trim() || staticItem?.excerpt || "",
          category: b.category?.trim() || row.category || staticItem?.category || "",
          readTime: b.readTime?.trim() || row.read_time || staticItem?.readTime || "5 min read",
          publishedDate:
            b.displayDate?.trim() ||
            formatDate(row.published_at, String(meta.displayDate ?? staticItem?.publishedDate ?? "")),
          author: b.author?.trim() || row.author || staticItem?.author || "Roacs Team",
          authorRole: b.authorRole?.trim() || row.author_role || staticItem?.authorRole || "",
          tags:
            Array.isArray(b.tags) && b.tags.length > 0
              ? b.tags.map((t) => String(t).trim()).filter(Boolean)
              : Array.isArray(row.tags) && row.tags.length > 0
                ? row.tags
                : staticItem?.tags ?? [],
          details: parseDetailsFromBody(b, fallbackDetails),
        };
      }

      const en = trMap.en ?? Object.values(trMap)[0];
      return {
        id: row.id,
        slug: row.slug,
        title: en?.title || staticItem?.title || row.slug,
        excerpt: en?.excerpt || staticItem?.excerpt || "",
        category: en?.category || row.category || staticItem?.category || "Insights",
        readTime: en?.readTime || row.read_time || staticItem?.readTime || "5 min read",
        publishedDate:
          en?.publishedDate ||
          formatDate(row.published_at, staticItem?.publishedDate),
        author: en?.author || row.author || staticItem?.author || "Roacs Team",
        authorRole: en?.authorRole || row.author_role || staticItem?.authorRole || "",
        image: resolvedImage,
        heroImage: resolvedImage,
        tags: en?.tags ?? staticItem?.tags ?? [],
        kind: "insight",
        updatedAtIso: row.updated_at ?? undefined,
        translations: trMap,
      };
    });

    // Keep any static fallback slugs that were not yet imported into DB
    const remainingStatic = insightsData.filter((s) => !dbSlugs.has(s.slug));
    return [...dbItems, ...remainingStatic];
  } catch (err) {
    console.error("Failed to fetch insights from DB:", err);
    return insightsData;
  }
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
