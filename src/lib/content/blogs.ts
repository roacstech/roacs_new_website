import type { Data } from "@puckeditor/core";
import { query } from "@/lib/db";
import { getMediaPublicUrl } from "@/lib/storage";
import type {
  BlogBlock,
  BlogLayoutTemplate,
  BlogPost,
  BlogSection,
  BlogSidebarBlock,
} from "@/data/blogs";
import type { ContentLocale } from "@/lib/content/types";
import { localizeBlogCategory } from "@/lib/translations/blogsPage";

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
  layout?: BlogLayoutTemplate;
  keyTakeaways: string[];
  sections: BlogSection[];
  blocks?: BlogBlock[];
  sidebarBlocks?: BlogSidebarBlock[];
  puckData?: Data;
}

export interface DbBlogPost extends BlogPost {
  publishedAtIso?: string;
  updatedAtIso?: string;
  layout?: BlogLayoutTemplate;
  coverWidth?: number;
  coverAlign?: "left" | "center" | "right";
  blocks?: BlogBlock[];
  sidebarBlocks?: BlogSidebarBlock[];
  puckData?: Data;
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
      layout?: BlogLayoutTemplate;
      keyTakeaways?: string[];
      sections?: BlogSection[];
      blocks?: unknown[];
      sidebarBlocks?: unknown[];
      puck?: unknown;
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

function normalizeLayout(raw: unknown): BlogLayoutTemplate {
  if (
    raw === "classic" ||
    raw === "left-sidebar" ||
    raw === "wide" ||
    raw === "minimal" ||
    raw === "split-hero"
  ) {
    return raw;
  }
  return "classic";
}

function normalizeSidebarBlocks(raw: unknown): BlogSidebarBlock[] | undefined {
  if (!Array.isArray(raw) || raw.length === 0) return undefined;
  const out: BlogSidebarBlock[] = [];
  raw.forEach((item, idx) => {
    const b = item as Record<string, unknown>;
    const id = String(b.id ?? `sb-${idx}`);
    const type = String(b.type ?? "");
    if (type === "toc") {
      out.push({ id, type: "toc", title: String(b.title ?? "In This Article") });
    } else if (type === "note") {
      out.push({
        id,
        type: "note",
        ...(b.title ? { title: String(b.title) } : {}),
        html: String(b.html ?? ""),
      });
    } else if (type === "image") {
      const img = b.image ? getMediaPublicUrl(String(b.image).trim()) : "";
      if (img) {
        out.push({
          id,
          type: "image",
          image: img,
          ...(b.caption ? { caption: String(b.caption) } : {}),
          ...(b.linkHref ? { linkHref: String(b.linkHref) } : {}),
        });
      }
    } else if (type === "links") {
      const items = Array.isArray(b.items)
        ? b.items
            .map((it) => {
              const r = it as Record<string, unknown>;
              return { label: String(r.label ?? ""), href: String(r.href ?? "") };
            })
            .filter((x) => x.label || x.href)
        : [];
      if (items.length > 0) {
        out.push({ id, type: "links", title: String(b.title ?? "Resources"), items });
      }
    } else if (type === "cta") {
      out.push({
        id,
        type: "cta",
        title: String(b.title ?? ""),
        ...(b.description ? { description: String(b.description) } : {}),
        buttonText: String(b.buttonText ?? "Learn More"),
        buttonHref: String(b.buttonHref ?? "/contact"),
      });
    } else if (type === "stats") {
      const items = Array.isArray(b.items)
        ? b.items
            .map((it) => {
              const r = it as Record<string, unknown>;
              return { value: String(r.value ?? ""), label: String(r.label ?? "") };
            })
            .filter((x) => x.value || x.label)
        : [];
      if (items.length > 0) {
        out.push({
          id,
          type: "stats",
          ...(b.title ? { title: String(b.title) } : {}),
          items,
        });
      }
    }
  });
  return out.length > 0 ? out : undefined;
}

function normalizeBlockSizing(b: Record<string, unknown>): {
  blockWidth?: number;
  blockAlign?: "left" | "center" | "right";
} {
  const w =
    typeof b.blockWidth === "number" &&
    Number.isFinite(b.blockWidth) &&
    b.blockWidth >= 20 &&
    b.blockWidth < 100
      ? Math.round(b.blockWidth)
      : undefined;
  const a =
    b.blockAlign === "center" || b.blockAlign === "right" || b.blockAlign === "left"
      ? b.blockAlign
      : undefined;
  return {
    ...(w !== undefined ? { blockWidth: w } : {}),
    ...(w !== undefined && a ? { blockAlign: a } : {}),
  };
}

function normalizeBlocks(raw: unknown): BlogBlock[] | undefined {
  if (!Array.isArray(raw) || raw.length === 0) return undefined;
  const out: BlogBlock[] = [];
  raw.forEach((item, idx) => {
    const b = item as Record<string, unknown>;
    const id = String(b.id ?? `blk-${idx}`);
    const type = String(b.type ?? "");
    const sizing = normalizeBlockSizing(b);
    if (type === "section") {
      const cs = b.codeSnippet as { label?: unknown; code?: unknown } | undefined;
      out.push({
        id,
        type: "section",
        heading: String(b.heading ?? ""),
        headingLevel: b.headingLevel === "h3" ? "h3" : "h2",
        ...(b.image ? { image: getMediaPublicUrl(String(b.image).trim()) } : {}),
        html: String(b.html ?? ""),
        ...(cs && String(cs.code ?? "").trim()
          ? { codeSnippet: { label: String(cs.label ?? "Code"), code: String(cs.code ?? "") } }
          : {}),
        ...sizing,
      });
    } else if (type === "image") {
      const img = b.image ? getMediaPublicUrl(String(b.image).trim()) : "";
      if (img) {
        out.push({
          id,
          type: "image",
          image: img,
          ...(b.caption ? { caption: String(b.caption) } : {}),
          ...(b.linkHref ? { linkHref: String(b.linkHref) } : {}),
          width: b.width === "wide" ? "wide" : "contained",
          ...sizing,
        });
      }
    } else if (type === "gallery") {
      const images = Array.isArray(b.images)
        ? b.images
            .map((it) => {
              const r = it as Record<string, unknown>;
              const img = r.image ? getMediaPublicUrl(String(r.image).trim()) : "";
              return img
                ? { image: img, ...(r.caption ? { caption: String(r.caption) } : {}) }
                : null;
            })
            .filter((x): x is { image: string; caption?: string } => x !== null)
        : [];
      if (images.length > 0) {
        out.push({
          id,
          type: "gallery",
          ...(b.heading ? { heading: String(b.heading) } : {}),
          columns: b.columns === 3 ? 3 : 2,
          images,
          ...sizing,
        });
      }
    } else if (type === "video") {
      if (b.url) {
        out.push({
          id,
          type: "video",
          ...(b.title ? { title: String(b.title) } : {}),
          url: String(b.url).trim(),
          ...(b.caption ? { caption: String(b.caption) } : {}),
          ...sizing,
        });
      }
    } else if (type === "split") {
      const mw =
        typeof b.mediaWidth === "number" &&
        Number.isFinite(b.mediaWidth) &&
        b.mediaWidth >= 25 &&
        b.mediaWidth <= 75
          ? Math.round(b.mediaWidth)
          : undefined;
      out.push({
        id,
        type: "split",
        ...(b.heading ? { heading: String(b.heading) } : {}),
        image: b.image ? getMediaPublicUrl(String(b.image).trim()) : "",
        html: String(b.html ?? ""),
        imagePosition: b.imagePosition === "right" ? "right" : "left",
        ...(mw !== undefined ? { mediaWidth: mw } : {}),
        ...sizing,
      });
    } else if (type === "columns") {
      const colsHtml = Array.isArray(b.columnsHtml)
        ? b.columnsHtml.map((c) => String(c ?? ""))
        : undefined;
      const colsCnt =
        typeof b.columnsCount === "number" &&
        Number.isFinite(b.columnsCount) &&
        b.columnsCount >= 2 &&
        b.columnsCount <= 6
          ? Math.round(b.columnsCount)
          : undefined;
      out.push({
        id,
        type: "columns",
        ...(b.heading ? { heading: String(b.heading) } : {}),
        leftHtml: String(b.leftHtml ?? ""),
        rightHtml: String(b.rightHtml ?? ""),
        ...(colsHtml && colsHtml.length > 0 ? { columnsHtml: colsHtml } : {}),
        ...(colsCnt !== undefined ? { columnsCount: colsCnt } : {}),
        ...(b.layoutMode === "grid" || b.layoutMode === "columns"
          ? { layoutMode: b.layoutMode }
          : {}),
        ...(b.ratio ? { ratio: String(b.ratio) } : {}),
        ...(b.gap ? { gap: String(b.gap) } : {}),
        ...(b.boxStyle === "plain" ||
        b.boxStyle === "bordered" ||
        b.boxStyle === "tinted"
          ? { boxStyle: b.boxStyle }
          : {}),
        ...sizing,
      });
    } else if (type === "checklist") {
      const items = Array.isArray(b.items)
        ? b.items.map((x) => String(x)).filter((x) => x.trim())
        : [];
      if (items.length > 0) {
        out.push({
          id,
          type: "checklist",
          ...(b.heading ? { heading: String(b.heading) } : {}),
          style: b.style === "numbered" ? "numbered" : "check",
          items,
          ...sizing,
        });
      }
    } else if (type === "table") {
      const headers = Array.isArray(b.headers) ? b.headers.map((h) => String(h)) : [];
      const rows = Array.isArray(b.rows)
        ? b.rows.map((r) => (Array.isArray(r) ? r.map((c) => String(c)) : []))
        : [];
      if (headers.length > 0 || rows.length > 0) {
        out.push({
          id,
          type: "table",
          ...(b.heading ? { heading: String(b.heading) } : {}),
          headers,
          rows,
          ...sizing,
        });
      }
    } else if (type === "accordion") {
      const items = Array.isArray(b.items)
        ? b.items
            .map((it) => {
              const r = it as Record<string, unknown>;
              return { question: String(r.question ?? ""), answer: String(r.answer ?? "") };
            })
            .filter((x) => x.question || x.answer)
        : [];
      if (items.length > 0) {
        out.push({
          id,
          type: "accordion",
          ...(b.heading ? { heading: String(b.heading) } : {}),
          items,
          ...sizing,
        });
      }
    } else if (type === "callout") {
      out.push({
        id,
        type: "callout",
        ...(b.title ? { title: String(b.title) } : {}),
        text: String(b.text ?? ""),
        variant:
          b.variant === "quote" || b.variant === "warning" ? b.variant : "note",
        ...sizing,
      });
    } else if (type === "code") {
      out.push({
        id,
        type: "code",
        label: String(b.label ?? "Code"),
        code: String(b.code ?? ""),
        ...sizing,
      });
    } else if (type === "stats") {
      const items = Array.isArray(b.items)
        ? b.items
            .map((it) => {
              const row = it as Record<string, unknown>;
              return {
                value: String(row.value ?? ""),
                label: String(row.label ?? ""),
              };
            })
            .filter((it) => it.value || it.label)
        : [];
      if (items.length > 0) {
        out.push({
          id,
          type: "stats",
          ...(b.heading ? { heading: String(b.heading) } : {}),
          items,
          ...sizing,
        });
      }
    } else if (type === "cta") {
      out.push({
        id,
        type: "cta",
        title: String(b.title ?? ""),
        ...(b.description ? { description: String(b.description) } : {}),
        buttonText: String(b.buttonText ?? "Learn More"),
        buttonHref: String(b.buttonHref ?? "/contact"),
        theme:
          b.theme === "crimson" || b.theme === "cream" ? b.theme : "navy",
        ...sizing,
      });
    } else if (type === "buttons") {
      const items = Array.isArray(b.items)
        ? b.items
            .map((it) => {
              const r = it as Record<string, unknown>;
              return {
                label: String(r.label ?? ""),
                href: String(r.href ?? "/contact"),
                variant: (r.variant === "secondary" ? "secondary" : "primary") as
                  | "primary"
                  | "secondary",
              };
            })
            .filter((x) => x.label)
        : [];
      if (items.length > 0) {
        out.push({
          id,
          type: "buttons",
          align:
            b.align === "center"
              ? "center"
              : b.align === "right"
                ? "right"
                : "left",
          items,
          ...sizing,
        });
      }
    } else if (type === "divider") {
      out.push({ id, type: "divider" });
    }
  });
  return out.length > 0 ? out : undefined;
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
    const rawPuck =
      body.puck &&
      typeof body.puck === "object" &&
      Array.isArray((body.puck as Data).content)
        ? (body.puck as Data)
        : undefined;
    const puckRoot = (rawPuck?.root?.props ?? {}) as Record<string, unknown>;
    const puckCategory =
      typeof puckRoot.category === "string" ? puckRoot.category.trim() : "";
    const puckReadTime =
      typeof puckRoot.readTime === "string" ? puckRoot.readTime.trim() : "";
    const puckDate =
      typeof puckRoot.date === "string" ? puckRoot.date.trim() : "";
    const puckAuthor =
      typeof puckRoot.author === "string" ? puckRoot.author.trim() : "";
    const puckAuthorRole =
      typeof puckRoot.authorRole === "string" ? puckRoot.authorRole.trim() : "";
    const puckTags =
      typeof puckRoot.tagsCsv === "string" && puckRoot.tagsCsv.trim()
        ? puckRoot.tagsCsv
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean)
        : [];

    const resolvedCategory = localizeBlogCategory(
      body.category?.trim() || puckCategory || row.category,
      tr.locale,
      row.category
    );
    const resolvedSubtitle = tr.subtitle?.trim() || "";
    const resolvedReadTime =
      body.readTime?.trim() || puckReadTime || row.read_time;
    const resolvedDate =
      body.displayDate?.trim() ||
      puckDate ||
      formatDisplayDate(row.published_at, String(meta.displayDate ?? ""));
    const resolvedAuthor = body.author?.trim() || puckAuthor || row.author;
    const resolvedAuthorRole =
      body.authorRole?.trim() || puckAuthorRole || row.author_role;
    const resolvedTags =
      Array.isArray(body.tags) && body.tags.length > 0
        ? body.tags.map((t) => String(t).trim()).filter(Boolean)
        : puckTags.length > 0
          ? puckTags
          : Array.isArray(row.tags)
            ? row.tags
            : [];

    const normalizedBlocks = normalizeBlocks(body.blocks);
    const normalizedSidebar = normalizeSidebarBlocks(body.sidebarBlocks);
    const layout = normalizeLayout(body.layout);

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
      layout,
      keyTakeaways: Array.isArray(body.keyTakeaways)
        ? body.keyTakeaways.map((k) => String(k)).filter(Boolean)
        : [],
      sections: normalizeSections(body.sections),
      ...(normalizedBlocks ? { blocks: normalizedBlocks } : {}),
      ...(normalizedSidebar ? { sidebarBlocks: normalizedSidebar } : {}),
      ...(rawPuck ? { puckData: rawPuck } : {}),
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
    layout: en?.layout ?? "classic",
    ...(typeof meta.coverWidth === "number" &&
    Number.isFinite(meta.coverWidth) &&
    meta.coverWidth >= 30 &&
    meta.coverWidth < 100
      ? { coverWidth: Math.round(meta.coverWidth) }
      : {}),
    ...(meta.coverAlign === "center" ||
    meta.coverAlign === "right" ||
    meta.coverAlign === "left"
      ? { coverAlign: meta.coverAlign }
      : {}),
    ...(en?.blocks ? { blocks: en.blocks } : {}),
    ...(en?.sidebarBlocks ? { sidebarBlocks: en.sidebarBlocks } : {}),
    ...(en?.puckData ? { puckData: en.puckData } : {}),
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
