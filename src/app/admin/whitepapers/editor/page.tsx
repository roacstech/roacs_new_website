import React from "react";
import { notFound, redirect } from "next/navigation";
import { getAdminSession } from "@/lib/admin/auth";
import { query } from "@/lib/db";
import { getPublishedWhitepapers } from "@/lib/content/whitepapers";
import { whitepapersData } from "@/data/whitepapers";
import { WHITEPAPERS_PAGE_TRANSLATIONS } from "@/lib/translations/whitepapersPage";
import {
  createStarterWhitepaperLocaleDraft,
  makeWpId,
  type InitialWhitepaperRecord,
  type WhitepaperLocale,
  type WhitepaperLocaleDraft,
  type WhitepaperTheme,
} from "@/lib/admin/whitepaperTypes";
import { WhitepaperVisualEditorClient } from "@/components/admin/WhitepaperVisualEditorClient";
import type { ContentItemRecord } from "@/lib/content/types";

export const dynamic = "force-dynamic";

const LOCALES: WhitepaperLocale[] = ["en", "fr", "es", "ar"];

interface TranslationDbRow {
  locale: WhitepaperLocale;
  title: string;
  subtitle: string;
  excerpt: string;
  body: Record<string, unknown>;
}

export default async function AdminWhitepaperVisualEditorPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string; new?: string; fix?: string }>;
}) {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const sp = await searchParams;
  const requestedId = sp.id?.trim() || null;
  const isNew = sp.new === "1" || !requestedId;
  const initialFix = sp.fix?.trim() || null;

  const publishedWhitepapers = await getPublishedWhitepapers();
  const nextCode = `WP-${String(publishedWhitepapers.length + 1).padStart(2, "0")}`;

  let initialRecord: InitialWhitepaperRecord = {
    id: null,
    status: "DRAFT",
    slug: "",
    code: nextCode,
    theme: "navy",
    coverImageKey: "",
    pdfFileKey: "",
    byLocale: {
      en: createStarterWhitepaperLocaleDraft("en"),
      fr: createStarterWhitepaperLocaleDraft("fr"),
      es: createStarterWhitepaperLocaleDraft("es"),
      ar: createStarterWhitepaperLocaleDraft("ar"),
    },
    translatedFlag: {
      en: true,
      fr: false,
      es: false,
      ar: false,
    },
  };

  if (!isNew && requestedId) {
    const itemRes = await query<ContentItemRecord>(
      `SELECT * FROM content_items WHERE id = $1 LIMIT 1`,
      [requestedId]
    );
    const item = itemRes.rows[0];
    if (!item) {
      notFound();
    }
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

    const trRes = await query<TranslationDbRow>(
      `SELECT locale, title, subtitle, excerpt, body
       FROM content_translations
       WHERE content_id = $1`,
      [item.id]
    );

    const byDbLocale = new Map<WhitepaperLocale, TranslationDbRow>();
    for (const row of trRes.rows) {
      byDbLocale.set(row.locale, row);
    }

    const meta = (item.metadata ?? {}) as Record<string, unknown>;
    const staticWp = whitepapersData.find((w) => w.slug === item.slug);
    const itemCode = String(meta.code ?? staticWp?.code ?? "WP-01");
    const rawTheme = String(meta.theme ?? staticWp?.theme ?? "navy");
    const itemTheme: WhitepaperTheme =
      rawTheme === "paper" || rawTheme === "crimson" || rawTheme === "slate"
        ? rawTheme
        : "navy";

    const byLocale = {} as Record<WhitepaperLocale, WhitepaperLocaleDraft>;
    const translatedFlag = {} as Record<WhitepaperLocale, boolean>;

    for (const loc of LOCALES) {
      const row = byDbLocale.get(loc);
      const body = (row?.body ?? {}) as Record<string, unknown>;
      const isTranslated = Boolean(row && row.title?.trim());
      translatedFlag[loc] = loc === "en" ? true : isTranslated;

      const staticLoc = WHITEPAPERS_PAGE_TRANSLATIONS[loc].items[item.slug];

      const rawHighlights = Array.isArray(body.highlights) && body.highlights.length > 0
        ? (body.highlights as { label?: unknown; value?: unknown }[]).map((h, i) => ({
            id: makeWpId(`hl${i}`),
            label: String(h.label ?? ""),
            value: String(h.value ?? ""),
          }))
        : (loc === "en" || isTranslated
            ? (staticLoc?.highlights ?? staticWp?.highlights ?? [])
            : []
          ).map((h, i) => ({
            id: makeWpId(`hl${i}`),
            label: h.label,
            value: h.value,
          }));

      const rawChapters = Array.isArray(body.chapters) && body.chapters.length > 0
        ? (body.chapters as Record<string, unknown>[]).map((c, idx) => ({
            id: makeWpId(`ch${idx}`),
            num: String(c.num ?? String(idx + 1).padStart(2, "0")),
            title: String(c.title ?? ""),
            summary: String(c.summary ?? ""),
            paragraphs: Array.isArray(c.paragraphs)
              ? c.paragraphs.map((p) => String(p ?? "")).filter(Boolean)
              : [""],
            checklist: Array.isArray(c.checklist)
              ? c.checklist.map((k) => String(k ?? "")).filter(Boolean)
              : [""],
          }))
        : (loc === "en" || isTranslated
            ? (staticLoc?.chapters ?? staticWp?.chapters ?? [])
            : []
          ).map((c, idx) => ({
            id: makeWpId(`ch${idx}`),
            num: c.num,
            title: c.title,
            summary: c.summary,
            paragraphs: c.paragraphs.length > 0 ? [...c.paragraphs] : [""],
            checklist: c.checklist.length > 0 ? [...c.checklist] : [""],
          }));

      const rawAudience = Array.isArray(body.audience)
        ? body.audience.map((a) => String(a ?? "")).filter(Boolean)
        : loc === "en" || isTranslated
          ? staticLoc?.audience ?? staticWp?.audience ?? []
          : [];

      const rawTags = Array.isArray(body.tags)
        ? body.tags.map((x) => String(x ?? "").trim()).filter(Boolean)
        : loc === "en"
          ? item.tags ?? []
          : [];

      byLocale[loc] = {
        locale: loc,
        category:
          typeof body.category === "string" && body.category.trim()
            ? body.category.trim()
            : loc === "en"
              ? item.category || staticWp?.category || ""
              : staticLoc?.category || "",
        title:
          row?.title?.trim() ||
          (loc === "en" ? staticWp?.title || item.slug : ""),
        subtitle:
          row?.subtitle?.trim() ||
          (loc === "en" ? staticWp?.subtitle || "" : staticLoc?.subtitle || ""),
        pages:
          typeof body.pages === "string" && body.pages.trim()
            ? body.pages.trim()
            : loc === "en"
              ? String(meta.pages ?? staticWp?.pages ?? "18 pages")
              : staticLoc?.pages || "",
        readTime:
          typeof body.readTime === "string" && body.readTime.trim()
            ? body.readTime.trim()
            : loc === "en"
              ? item.read_time || staticWp?.readTime || "15 min read"
              : staticLoc?.readTime || "",
        edition:
          typeof body.edition === "string" && body.edition.trim()
            ? body.edition.trim()
            : loc === "en"
              ? String(meta.edition ?? staticWp?.edition ?? "2026 Edition")
              : staticLoc?.edition || "",
        abstract:
          row?.excerpt?.trim() ||
          (typeof body.abstract === "string" ? body.abstract.trim() : "") ||
          (loc === "en" ? staticWp?.abstract || "" : staticLoc?.abstract || ""),
        audience: rawAudience,
        highlights: rawHighlights,
        chapters:
          rawChapters.length > 0
            ? rawChapters
            : [
                {
                  id: makeWpId("ch"),
                  num: "01",
                  title: "",
                  summary: "",
                  paragraphs: [""],
                  checklist: [""],
                },
              ],
        tags: rawTags,
      };
    }

    initialRecord = {
      id: item.id,
      status: item.status,
      slug: item.slug,
      code: itemCode,
      theme: itemTheme,
      coverImageKey: item.cover_image_key ?? "",
      pdfFileKey: item.pdf_file_key ?? "",
      byLocale,
      translatedFlag,
    };
  }

  return (
    <WhitepaperVisualEditorClient
      initialRecord={initialRecord}
      publishedWhitepapers={publishedWhitepapers}
      initialFix={initialFix}
      userName={session.name || "Admin"}
      userEmail={session.email || "admin@roacs.com"}
    />
  );
}
