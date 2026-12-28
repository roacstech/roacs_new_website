import { notFound, redirect } from "next/navigation";
import { query } from "@/lib/db";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  ContentEditorClient,
  type EditorInitialData,
} from "@/components/admin/ContentEditorClient";
import type { ContentItemRecord, ContentLocale } from "@/lib/content/types";

export const dynamic = "force-dynamic";

interface TranslationDbRow {
  locale: ContentLocale;
  title: string;
  subtitle: string;
  excerpt: string;
  body: Record<string, unknown>;
}

export default async function AdminEditContentPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ fix?: string }>;
}) {
  const { id } = await params;
  const sp = await searchParams;
  const initialFix = sp.fix?.trim() || null;

  const itemRes = await query<ContentItemRecord>(
    `SELECT * FROM content_items WHERE id = $1 LIMIT 1`,
    [id]
  );

  const item = itemRes.rows[0];
  if (!item) {
    notFound();
  }

  const trRes = await query<TranslationDbRow>(
    `SELECT locale, title, subtitle, excerpt, body
     FROM content_translations
     WHERE content_id = $1`,
    [id]
  );

  if (item.type === "BLOG") {
    const fixQs = initialFix ? `&fix=${encodeURIComponent(initialFix)}` : "";
    redirect(`/admin/puck-test?id=${item.id}${fixQs}`);
  }
  if (item.type === "INSIGHT") {
    const fixQs = initialFix ? `&fix=${encodeURIComponent(initialFix)}` : "";
    redirect(`/admin/insights/editor?id=${item.id}${fixQs}`);
  }
  if (item.type === "CASE_STUDY") {
    const fixQs = initialFix ? `&fix=${encodeURIComponent(initialFix)}` : "";
    redirect(`/admin/case-studies/editor?id=${item.id}${fixQs}`);
  }
  if (item.type === "WHITEPAPER") {
    const fixQs = initialFix ? `&fix=${encodeURIComponent(initialFix)}` : "";
    redirect(`/admin/whitepapers/editor?id=${item.id}${fixQs}`);
  }

  const byLocale = new Map<ContentLocale, TranslationDbRow>();
  for (const row of trRes.rows) {
    byLocale.set(row.locale, row);
  }

  const defaultDisplayDate = (() => {
    const metaDate = (item.metadata as Record<string, unknown> | null)?.displayDate;
    if (metaDate && String(metaDate).trim()) return String(metaDate).trim();
    return new Date().toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
  })();

  const buildTr = (locale: ContentLocale) => {
    const row = byLocale.get(locale);
    const body = (row?.body ?? {}) as Record<string, unknown>;
    const bodyTags = Array.isArray(body.tags)
      ? body.tags.map((t) => String(t)).filter(Boolean)
      : [];

    return {
      locale,
      title: row?.title ?? "",
      subtitle: row?.subtitle ?? "",
      excerpt: row?.excerpt ?? "",
      category:
        typeof body.category === "string" && body.category.trim()
          ? body.category
          : locale === "en"
            ? item.category
            : "",
      displayDate:
        typeof body.displayDate === "string" && body.displayDate.trim()
          ? body.displayDate
          : locale === "en"
            ? defaultDisplayDate
            : "",
      readTime:
        typeof body.readTime === "string" && body.readTime.trim()
          ? body.readTime
          : locale === "en"
            ? item.read_time
            : "",
      author:
        typeof body.author === "string" && body.author.trim()
          ? body.author
          : locale === "en"
            ? item.author
            : "",
      authorRole:
        typeof body.authorRole === "string" && body.authorRole.trim()
          ? body.authorRole
          : locale === "en"
            ? item.author_role
            : "",
      tagsInput:
        bodyTags.length > 0
          ? bodyTags.join(", ")
          : locale === "en"
            ? (item.tags ?? []).join(", ")
            : "",
      bodyText: JSON.stringify(row?.body ?? {}, null, 2),
    };
  };

  const initial: EditorInitialData = {
    id: item.id,
    type: item.type,
    slug: item.slug,
    status: item.status,
    category: item.category,
    tags: item.tags ?? [],
    author: item.author,
    author_role: item.author_role,
    read_time: item.read_time,
    cover_image_key: item.cover_image_key ?? "",
    banner_image_key: item.banner_image_key ?? "",
    pdf_file_key: item.pdf_file_key ?? "",
    metadataText: JSON.stringify(item.metadata ?? {}, null, 2),
    translations: {
      en: buildTr("en"),
      fr: buildTr("fr"),
      es: buildTr("es"),
      ar: buildTr("ar"),
    },
  };

  return (
    <AdminShell>
      <ContentEditorClient mode="edit" initial={initial} initialFix={initialFix} />
    </AdminShell>
  );
}
