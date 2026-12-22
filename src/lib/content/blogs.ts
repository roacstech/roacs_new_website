import { query } from "@/lib/db";
import { getMediaPublicUrl } from "@/lib/storage";
import type { BlogPost, BlogSection } from "@/data/blogs";
import type { ContentLocale } from "@/lib/content/types";

export interface LocalizedBlogFields {
  category: string;
  title: string;
  subtitle: string;
  excerpt: string;
  readTime: string;
  date: string;
  author: string;
  authorRole: string;
  tags: string[];
  keyTakeaways: string[];
  sections: BlogSection[];
}

export interface DbBlogPost extends BlogPost {
  publishedAtIso?: string;
  updatedAtIso?: string;
  translations: Partial<Record<ContentLocale, LocalizedBlogFields>>;
}

interface BlogDbRow {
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
      keyTakeaways?: string[];
      sections?: BlogSection[];
    } | null;
  }[];
}

function formatDisplayDate(iso: string | null, fallback?: string): string {
  if (fallback && fallback.trim()) return fallback.trim();
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

function normalizeSections(raw: unknown): BlogSection[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((sec) => {
      const s = sec as Record<string, unknown>;
      const paragraphs = Array.isArray(s.paragraphs)
        ? s.paragraphs.map((p) => String(p)).filter(Boolean)
        : [];
      const bullets = Array.isArray(s.bullets)
        ? s.bullets.map((b) => String(b)).filter(Boolean)
        : undefined;
      const codeRaw = s.codeSnippet as
        | { label?: unknown; code?: unknown }
        | undefined;
      const codeSnippet =
        codeRaw && String(codeRaw.code ?? "").trim()
          ? {
              label: String(codeRaw.label ?? "Code"),
              code: String(codeRaw.code ?? ""),
            }
          : undefined;
      const callout = s.callout ? String(s.callout).trim() : undefined;
      const image = s.image ? getMediaPublicUrl(String(s.image).trim()) : undefined;
      const html = s.html ? String(s.html).trim() : undefined;

      return {
        heading: String(s.heading ?? ""),
        ...(image ? { image } : {}),
        ...(html ? { html } : {}),
        paragraphs,
        ...(bullets && bullets.length > 0 ? { bullets } : {}),
        ...(codeSnippet ? { codeSnippet } : {}),
        ...(callout ? { callout } : {}),
      };
    })
    .filter((s) => s.heading || s.html || s.image || s.paragraphs.length > 0);
}

function mapRowToDbBlogPost(row: BlogDbRow, idx: number): DbBlogPost {
  const meta = row.metadata ?? {};
  const trMap: Partial<Record<ContentLocale, LocalizedBlogFields>> = {};

  for (const tr of row.translations ?? []) {
    const body = tr.body ?? {};
    const resolvedCategory = body.category?.trim() || row.category;
    const resolvedSubtitle = tr.subtitle?.trim() || "";
    const resolvedReadTime = body.readTime?.trim() || row.read_time;
    const resolvedDate =
      body.displayDate?.trim() ||
      formatDisplayDate(row.published_at, String(meta.displayDate ?? ""));
    const resolvedAuthor = body.author?.trim() || row.author;
    const resolvedAuthorRole = body.authorRole?.trim() || row.author_role;
    const resolvedTags =
      Array.isArray(body.tags) && body.tags.length > 0
        ? body.tags.map((t) => String(t).trim()).filter(Boolean)
        : Array.isArray(row.tags)
          ? row.tags
          : [];

    trMap[tr.locale] = {
      category: resolvedCategory,
      title: tr.title || row.slug,
      subtitle: resolvedSubtitle,
      excerpt: tr.excerpt || "",
      readTime: resolvedReadTime,
      date: resolvedDate,
      author: resolvedAuthor,
      authorRole: resolvedAuthorRole,
      tags: resolvedTags,
      keyTakeaways: Array.isArray(body.keyTakeaways)
        ? body.keyTakeaways.map((k) => String(k)).filter(Boolean)
        : [],
      sections: normalizeSections(body.sections),
    };
  }

  const en = trMap.en ?? Object.values(trMap)[0];
  const displayDate = formatDisplayDate(
    row.published_at,
    String(meta.displayDate ?? en?.date ?? "")
  );

  return {
    id: row.id,
    num: String(meta.num ?? String(idx + 1).padStart(2, "0")),
    slug: row.slug,
    category: en?.category || row.category,
    title: en?.title || row.slug,
    subtitle: en?.subtitle || "",
    excerpt: en?.excerpt || "",
    readTime: en?.readTime || row.read_time,
    date: displayDate,
    author: en?.author || row.author,
    authorRole: en?.authorRole || row.author_role,
    image: getMediaPublicUrl(row.cover_image_key),
    tags: en?.tags ?? (Array.isArray(row.tags) ? row.tags : []),
    keyTakeaways: en?.keyTakeaways ?? [],
    sections: en?.sections ?? [],
    publishedAtIso: row.published_at ?? undefined,
    updatedAtIso: row.updated_at ?? undefined,
    translations: trMap,
  };
}

export async function getPublishedBlogs(): Promise<DbBlogPost[]> {
  try {
    const res = await query<BlogDbRow>(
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
      WHERE ci.type = 'BLOG' AND ci.status = 'PUBLISHED'
      ORDER BY COALESCE(ci.published_at, ci.created_at) DESC, ci.created_at DESC`
    );

    return res.rows.map((row, idx) => mapRowToDbBlogPost(row, idx));
  } catch (err) {
    console.error("Failed to fetch blogs from DB:", err);
    return [];
  }
}

export async function getPublishedBlogBySlug(
  slug: string
): Promise<{
  post: DbBlogPost | null;
  prevPost: DbBlogPost | null;
  nextPost: DbBlogPost | null;
}> {
  const all = await getPublishedBlogs();
  const index = all.findIndex((p) => p.slug === slug);
  if (index === -1) {
    return { post: null, prevPost: null, nextPost: null };
  }
  return {
    post: all[index],
    prevPost: all[(index - 1 + all.length) % all.length],
    nextPost: all[(index + 1) % all.length],
  };
}
