import { query } from "@/lib/db";
import {
  whitepapersData,
  type WhitepaperChapter,
  type WhitepaperItem,
} from "@/data/whitepapers";
import type { ContentLocale } from "@/lib/content/types";

export interface LocalizedWhitepaperFields {
  category: string;
  title: string;
  subtitle: string;
  pages: string;
  readTime: string;
  edition: string;
  abstract: string;
  audience: string[];
  highlights: { label: string; value: string }[];
  chapters: WhitepaperChapter[];
}

export interface DbWhitepaperItem extends WhitepaperItem {
  updatedAtIso?: string;
  translations?: Partial<Record<ContentLocale, LocalizedWhitepaperFields>>;
}

interface WhitepaperDbRow {
  id: string;
  slug: string;
  category: string;
  read_time: string;
  metadata: Record<string, unknown> | null;
  updated_at: string | null;
  translations: {
    locale: ContentLocale;
    title: string;
    subtitle: string;
    excerpt: string;
    body: {
      category?: string;
      code?: string;
      pages?: string;
      edition?: string;
      readTime?: string;
      theme?: WhitepaperItem["theme"];
      abstract?: string;
      audience?: unknown[];
      highlights?: { label?: string; value?: string }[];
      chapters?: {
        num?: string;
        title?: string;
        summary?: string;
        paragraphs?: unknown[];
        checklist?: unknown[];
      }[];
    } | null;
  }[];
}

export async function getPublishedWhitepapers(): Promise<DbWhitepaperItem[]> {
  const staticBySlug = new Map<string, WhitepaperItem>(
    whitepapersData.map((w) => [w.slug, w])
  );

  try {
    const res = await query<WhitepaperDbRow>(
      `SELECT
        ci.id, ci.slug, ci.category, ci.read_time, ci.metadata,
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
      WHERE ci.type = 'WHITEPAPER' AND ci.status = 'PUBLISHED'
      ORDER BY COALESCE(ci.published_at, ci.created_at) ASC, ci.created_at ASC`
    );

    if (res.rows.length === 0) {
      return whitepapersData;
    }

    const dbSlugs = new Set<string>();
    const dbItems: DbWhitepaperItem[] = res.rows.map((row, idx) => {
      dbSlugs.add(row.slug);
      const st = staticBySlug.get(row.slug);
      const meta = row.metadata ?? {};
      const code = String(meta.code ?? st?.code ?? `WP-0${idx + 1}`);
      const rawTheme = String(meta.theme ?? st?.theme ?? "navy");
      const theme: WhitepaperItem["theme"] =
        rawTheme === "paper" || rawTheme === "crimson" || rawTheme === "slate"
          ? rawTheme
          : "navy";

      const trMap: Partial<Record<ContentLocale, LocalizedWhitepaperFields>> = {};
      for (const tr of row.translations ?? []) {
        const b = tr.body ?? {};
        const chapters: WhitepaperChapter[] = Array.isArray(b.chapters)
          ? b.chapters.map((ch, cIdx) => ({
              num: String(ch.num ?? `0${cIdx + 1}`),
              title: String(ch.title ?? "").trim(),
              summary: String(ch.summary ?? "").trim(),
              paragraphs: Array.isArray(ch.paragraphs)
                ? ch.paragraphs.map((p) => String(p)).filter(Boolean)
                : [],
              checklist: Array.isArray(ch.checklist)
                ? ch.checklist.map((c) => String(c)).filter(Boolean)
                : [],
            }))
          : st?.chapters ?? [];

        const highlights = Array.isArray(b.highlights)
          ? b.highlights
              .map((hl) => ({
                label: String(hl.label ?? "").trim(),
                value: String(hl.value ?? "").trim(),
              }))
              .filter((hl) => hl.label || hl.value)
          : st?.highlights ?? [];

        const audience = Array.isArray(b.audience)
          ? b.audience.map((a) => String(a)).filter(Boolean)
          : st?.audience ?? [];

        trMap[tr.locale] = {
          category: b.category?.trim() || row.category || st?.category || "Whitepaper",
          title: tr.title?.trim() || st?.title || row.slug,
          subtitle: tr.subtitle?.trim() || st?.subtitle || "",
          pages: b.pages?.trim() || String(meta.pages ?? st?.pages ?? "20 pages"),
          readTime: b.readTime?.trim() || row.read_time || st?.readTime || "15 min read",
          edition: b.edition?.trim() || String(meta.edition ?? st?.edition ?? "2026 Edition"),
          abstract: tr.excerpt?.trim() || b.abstract?.trim() || st?.abstract || "",
          audience,
          highlights,
          chapters,
        };
      }

      const en = trMap.en ?? Object.values(trMap)[0];
      return {
        code,
        slug: row.slug,
        category: en?.category || row.category || st?.category || "Whitepaper",
        title: en?.title || st?.title || row.slug,
        subtitle: en?.subtitle || st?.subtitle || "",
        pages: en?.pages || st?.pages || "20 pages",
        readTime: en?.readTime || row.read_time || st?.readTime || "15 min read",
        edition: en?.edition || st?.edition || "2026 Edition",
        theme,
        abstract: en?.abstract || st?.abstract || "",
        audience: en?.audience ?? st?.audience ?? [],
        highlights: en?.highlights ?? st?.highlights ?? [],
        chapters: en?.chapters ?? st?.chapters ?? [],
        updatedAtIso: row.updated_at ?? undefined,
        translations: trMap,
      };
    });

    const remainingStatic = whitepapersData.filter((w) => !dbSlugs.has(w.slug));
    return [...dbItems, ...remainingStatic];
  } catch (err) {
    console.error("Failed to fetch whitepapers from DB:", err);
    return whitepapersData;
  }
}

export async function getPublishedWhitepaperBySlug(slug: string): Promise<{
  paper: DbWhitepaperItem | null;
  nextPaper: DbWhitepaperItem | null;
}> {
  const all = await getPublishedWhitepapers();
  const index = all.findIndex((w) => w.slug === slug);
  if (index === -1) {
    return { paper: null, nextPaper: null };
  }
  return {
    paper: all[index],
    nextPaper: all[(index + 1) % all.length],
  };
}
