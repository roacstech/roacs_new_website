import { notFound } from "next/navigation";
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
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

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

  const byLocale = new Map<ContentLocale, TranslationDbRow>();
  for (const row of trRes.rows) {
    byLocale.set(row.locale, row);
  }

  const buildTr = (locale: ContentLocale) => {
    const row = byLocale.get(locale);
    return {
      locale,
      title: row?.title ?? "",
      subtitle: row?.subtitle ?? "",
      excerpt: row?.excerpt ?? "",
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
      <ContentEditorClient mode="edit" initial={initial} />
    </AdminShell>
  );
}
