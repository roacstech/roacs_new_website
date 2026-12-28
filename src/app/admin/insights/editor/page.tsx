import React from "react";
import { notFound, redirect } from "next/navigation";
import { getAdminSession } from "@/lib/admin/auth";
import { query } from "@/lib/db";
import { getPublishedInsights } from "@/lib/content/insights";
import { insightsData } from "@/data/insights";
import { getArticleDetails } from "@/components/insights/articleContent";
import { INSIGHTS_PAGE_TRANSLATIONS } from "@/lib/translations/insightsPage";
import { INSIGHT_ARTICLES_BODY } from "@/lib/translations/insightArticlesBody";
import {
  createStarterInsightLocaleDraft,
  makeInsightId,
  type InitialInsightEditorRecord,
  type InsightLocale,
  type InsightLocaleDraft,
  type InsightSectionDraft,
} from "@/lib/admin/insightTypes";
import { InsightVisualEditorClient } from "@/components/admin/InsightVisualEditorClient";
import type { ContentItemRecord } from "@/lib/content/types";

export const dynamic = "force-dynamic";

const LOCALES: InsightLocale[] = ["en", "fr", "es", "ar"];

interface TranslationDbRow {
  locale: InsightLocale;
  title: string;
  subtitle: string;
  excerpt: string;
  body: Record<string, unknown>;
}

function htmlToPlainParagraphs(html: string): string[] {
  const cleaned = html.trim();
  if (!cleaned) return [];
  const matches = Array.from(
    cleaned.matchAll(/<(?:p|li|blockquote)[^>]*>([\s\S]*?)<\/(?:p|li|blockquote)>/gi)
  )
    .map((m) => m[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim())
    .filter(Boolean);
  if (matches.length > 0) return matches;
  const plain = cleaned.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  return plain ? [plain] : [];
}

function parseSectionsFromDb(
  rawSections: unknown,
  fallbackSections: { title: string; paragraphs: string[] }[]
): InsightSectionDraft[] {
  if (Array.isArray(rawSections) && rawSections.length > 0) {
    const parsed = rawSections
      .map((item, idx) => {
        const s = (item ?? {}) as Record<string, unknown>;
        const rawParas = Array.isArray(s.paragraphs)
          ? s.paragraphs.map((p) => String(p ?? "")).filter((p) => p.trim().length > 0)
          : [];
        const fallbackHtmlParas =
          rawParas.length === 0 && typeof s.html === "string"
            ? htmlToPlainParagraphs(s.html)
            : [];
        const paragraphs =
          rawParas.length > 0
            ? rawParas
            : fallbackHtmlParas.length > 0
              ? fallbackHtmlParas
              : [""];
        return {
          id: makeInsightId(`s${idx + 1}`),
          title: String(s.title ?? s.heading ?? ""),
          paragraphs,
        };
      })
      .filter((s) => s.title.trim() || s.paragraphs.some((p) => p.trim()));

    if (parsed.length > 0) return parsed;
  }

  if (fallbackSections.length > 0) {
    return fallbackSections.map((s, idx) => ({
      id: makeInsightId(`f${idx + 1}`),
      title: s.title,
      paragraphs: s.paragraphs.length > 0 ? [...s.paragraphs] : [""],
    }));
  }

  return [{ id: makeInsightId("sec"), title: "", paragraphs: [""] }];
}

export default async function AdminInsightVisualEditorPage({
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

  const allInsights = await getPublishedInsights();
  const categoryMap = new Map<string, number>();
  for (const post of allInsights) {
    categoryMap.set(post.category, (categoryMap.get(post.category) || 0) + 1);
  }
  const categories = Array.from(categoryMap.entries()).map(([name, count]) => ({
    name,
    count,
  }));

  let initialRecord: InitialInsightEditorRecord = {
    id: null,
    status: "DRAFT",
    slug: "",
    coverImageKey: "",
    pdfFileKey: "",
    byLocale: {
      en: createStarterInsightLocaleDraft("en", true),
      fr: createStarterInsightLocaleDraft("fr", true),
      es: createStarterInsightLocaleDraft("es", true),
      ar: createStarterInsightLocaleDraft("ar", true),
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
    if (item.type !== "INSIGHT") {
      const fixQs = initialFix ? `?fix=${encodeURIComponent(initialFix)}` : "";
      redirect(`/admin/edit/${item.id}${fixQs}`);
    }

    const trRes = await query<TranslationDbRow>(
      `SELECT locale, title, subtitle, excerpt, body
       FROM content_translations
       WHERE content_id = $1`,
      [item.id]
    );

    const byDbLocale = new Map<InsightLocale, TranslationDbRow>();
    for (const row of trRes.rows) {
      byDbLocale.set(row.locale, row);
    }

    const staticMeta = insightsData.find((x) => x.slug === item.slug);
    const staticDetails = staticMeta ? getArticleDetails(item.slug) : null;
    const defaultDisplayDate = (() => {
      const metaDate = (item.metadata as Record<string, unknown> | null)?.displayDate;
      if (metaDate && String(metaDate).trim()) return String(metaDate).trim();
      if (staticMeta?.publishedDate) return staticMeta.publishedDate;
      return new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
    })();

    const byLocale = {} as Record<InsightLocale, InsightLocaleDraft>;
    const translatedFlag = {} as Record<InsightLocale, boolean>;

    for (const loc of LOCALES) {
      const row = byDbLocale.get(loc);
      const body = (row?.body ?? {}) as Record<string, unknown>;
      const isTranslatedInDb = Boolean(row && row.title?.trim());
      translatedFlag[loc] = loc === "en" ? true : isTranslatedInDb;

      const staticLocMeta =
        loc !== "en" ? INSIGHTS_PAGE_TRANSLATIONS[loc].items[item.slug] : undefined;
      const staticLocBody =
        loc !== "en" ? INSIGHT_ARTICLES_BODY[item.slug]?.[loc] : undefined;

      const fallbackBullets =
        loc === "en"
          ? staticDetails?.bullets ?? []
          : staticLocBody?.bullets ?? staticDetails?.bullets ?? [];
      const fallbackSections =
        loc === "en"
          ? staticDetails?.sections ?? []
          : staticLocBody?.sections ?? staticDetails?.sections ?? [];

      const hasExplicitBullets =
        Array.isArray(body.bullets) || Array.isArray(body.keyTakeaways);
      const parsedBullets = Array.isArray(body.bullets)
        ? body.bullets.map((b) => String(b ?? "")).filter(Boolean)
        : Array.isArray(body.keyTakeaways)
          ? body.keyTakeaways.map((b) => String(b ?? "")).filter(Boolean)
          : fallbackBullets;

      const bodyTags = Array.isArray(body.tags)
        ? body.tags.map((t) => String(t ?? "").trim()).filter(Boolean)
        : [];

      const rawDetailImage =
        "detailImage" in body
          ? String(body.detailImage ?? "").trim()
          : staticDetails?.detailImage ?? "";
      const rawImageCaption =
        "imageCaption" in body
          ? String(body.imageCaption ?? "").trim()
          : loc === "en"
            ? staticDetails?.imageCaption ?? ""
            : staticLocBody?.imageCaption ?? staticDetails?.imageCaption ?? "";
      const rawTakeawayTitle =
        "takeawayTitle" in body
          ? String(body.takeawayTitle ?? "").trim()
          : loc === "en"
            ? staticDetails?.takeawayTitle ?? ""
            : staticLocBody?.takeawayTitle ?? staticDetails?.takeawayTitle ?? "";
      const rawTakeawayText =
        "takeawayText" in body
          ? String(body.takeawayText ?? "").trim()
          : loc === "en"
            ? staticDetails?.takeawayText ?? ""
            : staticLocBody?.takeawayText ?? staticDetails?.takeawayText ?? "";

      byLocale[loc] = {
        locale: loc,
        category:
          typeof body.category === "string" && body.category.trim()
            ? body.category.trim()
            : loc === "en"
              ? item.category || staticMeta?.category || ""
              : staticLocMeta?.category || "",
        title:
          row?.title?.trim() ||
          (loc === "en" ? staticMeta?.title || item.slug : ""),
        subtitle: row?.subtitle ?? "",
        excerpt:
          row?.excerpt?.trim() ||
          (loc === "en" ? staticMeta?.excerpt || "" : ""),
        author:
          typeof body.author === "string" && body.author.trim()
            ? body.author.trim()
            : loc === "en"
              ? item.author || "Roacs Team"
              : "Roacs Team",
        authorRole:
          typeof body.authorRole === "string" && body.authorRole.trim()
            ? body.authorRole.trim()
            : loc === "en"
              ? item.author_role || staticMeta?.authorRole || ""
              : "",
        displayDate:
          typeof body.displayDate === "string" && body.displayDate.trim()
            ? body.displayDate.trim()
            : loc === "en"
              ? defaultDisplayDate
              : staticLocMeta?.publishedDate || "",
        readTime:
          typeof body.readTime === "string" && body.readTime.trim()
            ? body.readTime.trim()
            : loc === "en"
              ? item.read_time || staticMeta?.readTime || "5 min read"
              : staticLocMeta?.readTime || "",
        tags:
          bodyTags.length > 0
            ? bodyTags
            : loc === "en"
              ? item.tags ?? []
              : [],
        bullets: hasExplicitBullets
          ? parsedBullets.length > 0
            ? parsedBullets
            : []
          : loc === "en" || isTranslatedInDb
            ? parsedBullets
            : [""],
        sections: parseSectionsFromDb(
          body.sections,
          loc === "en" || isTranslatedInDb ? fallbackSections : []
        ),
        detailImage: rawDetailImage,
        imageCaption: rawImageCaption,
        takeawayTitle: rawTakeawayTitle,
        takeawayText: rawTakeawayText,
      };
    }

    initialRecord = {
      id: item.id,
      status: item.status,
      slug: item.slug,
      coverImageKey: item.cover_image_key ?? "",
      pdfFileKey: item.pdf_file_key ?? "",
      byLocale,
      translatedFlag,
    };
  }

  return (
    <InsightVisualEditorClient
      initialRecord={initialRecord}
      recentPosts={allInsights}
      categories={categories}
      initialFix={initialFix}
      userName={session.name || "Admin"}
      userEmail={session.email || "admin@roacs.com"}
    />
  );
}
