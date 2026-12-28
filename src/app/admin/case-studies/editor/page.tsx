import React from "react";
import { notFound, redirect } from "next/navigation";
import { getAdminSession } from "@/lib/admin/auth";
import { query } from "@/lib/db";
import { getPublishedCaseStudies } from "@/lib/content/caseStudies";
import { ANONYMOUS_CASE_STUDIES } from "@/data/caseStudiesMeta";
import { CASE_STUDIES_TRANSLATIONS } from "@/lib/translations/caseStudiesPage";
import {
  createStarterCaseStudyLocaleDraft,
  type CaseStudyLocale,
  type CaseStudyLocaleDraft,
  type InitialCaseStudyRecord,
} from "@/lib/admin/caseStudyTypes";
import { CaseStudyVisualEditorClient } from "@/components/admin/CaseStudyVisualEditorClient";
import type { ContentItemRecord } from "@/lib/content/types";

export const dynamic = "force-dynamic";

const LOCALES: CaseStudyLocale[] = ["en", "fr", "es", "ar"];

interface TranslationDbRow {
  locale: CaseStudyLocale;
  title: string;
  subtitle: string;
  excerpt: string;
  body: Record<string, unknown>;
}

export default async function AdminCaseStudyVisualEditorPage({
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

  const publishedStudies = await getPublishedCaseStudies();
  const nextNum = String(publishedStudies.length + 1).padStart(2, "0");

  let initialRecord: InitialCaseStudyRecord = {
    id: null,
    status: "DRAFT",
    slug: "",
    num: nextNum,
    coverImageKey: "",
    byLocale: {
      en: createStarterCaseStudyLocaleDraft("en"),
      fr: createStarterCaseStudyLocaleDraft("fr"),
      es: createStarterCaseStudyLocaleDraft("es"),
      ar: createStarterCaseStudyLocaleDraft("ar"),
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
    if (item.type !== "CASE_STUDY") {
      const fixQs = initialFix ? `?fix=${encodeURIComponent(initialFix)}` : "";
      redirect(`/admin/edit/${item.id}${fixQs}`);
    }

    const trRes = await query<TranslationDbRow>(
      `SELECT locale, title, subtitle, excerpt, body
       FROM content_translations
       WHERE content_id = $1`,
      [item.id]
    );

    const byDbLocale = new Map<CaseStudyLocale, TranslationDbRow>();
    for (const row of trRes.rows) {
      byDbLocale.set(row.locale, row);
    }

    const meta = (item.metadata ?? {}) as Record<string, unknown>;
    const staticStudy = ANONYMOUS_CASE_STUDIES.find((c) => c.slug === item.slug);
    const itemNum = String(meta.num ?? staticStudy?.num ?? "01");

    const byLocale = {} as Record<CaseStudyLocale, CaseStudyLocaleDraft>;
    const translatedFlag = {} as Record<CaseStudyLocale, boolean>;

    for (const loc of LOCALES) {
      const row = byDbLocale.get(loc);
      const body = (row?.body ?? {}) as Record<string, unknown>;
      const isTranslated = Boolean(row && row.title?.trim());
      translatedFlag[loc] = loc === "en" ? true : isTranslated;

      const tLoc = CASE_STUDIES_TRANSLATIONS[loc];
      const staticStudyLoc = tLoc.studies[item.slug];

      const rawResults = Array.isArray(body.results)
        ? body.results.map((r) => String(r ?? "")).filter(Boolean)
        : loc === "en" || isTranslated
          ? staticStudyLoc?.results ?? staticStudy?.results ?? [""]
          : [""];

      const rawTags = Array.isArray(body.tags)
        ? body.tags.map((x) => String(x ?? "").trim()).filter(Boolean)
        : loc === "en"
          ? staticStudyLoc?.tags ?? item.tags ?? []
          : [];

      const rawChalPts = Array.isArray(body.challengePoints)
        ? body.challengePoints.map((x) => String(x ?? "")).filter(Boolean)
        : loc === "en" || isTranslated
          ? tLoc.detail.challengePoints
          : [];
      const rawSolPts = Array.isArray(body.solutionPoints)
        ? body.solutionPoints.map((x) => String(x ?? "")).filter(Boolean)
        : loc === "en" || isTranslated
          ? tLoc.detail.solutionPoints
          : [];
      const rawCapPts = Array.isArray(body.capabilitiesPoints)
        ? body.capabilitiesPoints.map((x) => String(x ?? "")).filter(Boolean)
        : loc === "en" || isTranslated
          ? tLoc.detail.capabilitiesPoints
          : [];

      byLocale[loc] = {
        locale: loc,
        category:
          typeof body.category === "string" && body.category.trim()
            ? body.category.trim()
            : loc === "en"
              ? item.category || staticStudy?.category || ""
              : staticStudyLoc?.category || "",
        industry:
          typeof body.industry === "string" && body.industry.trim()
            ? body.industry.trim()
            : loc === "en"
              ? String(meta.industry ?? staticStudy?.industry ?? "")
              : staticStudyLoc?.industry || "",
        title:
          row?.title?.trim() ||
          (loc === "en" ? staticStudy?.title || item.slug : ""),
        subtitle: row?.subtitle ?? "",
        description:
          row?.excerpt?.trim() ||
          (loc === "en" ? staticStudy?.description || "" : ""),
        challenge:
          typeof body.challenge === "string" && body.challenge.trim()
            ? body.challenge.trim()
            : loc === "en" || isTranslated
              ? staticStudyLoc?.challenge || staticStudy?.challenge || ""
              : "",
        solution:
          typeof body.solution === "string" && body.solution.trim()
            ? body.solution.trim()
            : loc === "en" || isTranslated
              ? staticStudyLoc?.solution || staticStudy?.solution || ""
              : "",
        challengePoints: rawChalPts,
        solutionPoints: rawSolPts,
        capabilitiesText:
          typeof body.capabilitiesText === "string" && body.capabilitiesText.trim()
            ? body.capabilitiesText.trim()
            : loc === "en" || isTranslated
              ? tLoc.detail.capabilitiesText
              : "",
        capabilitiesPoints: rawCapPts,
        results: rawResults.length > 0 ? rawResults : [""],
        tags: rawTags,
      };
    }

    initialRecord = {
      id: item.id,
      status: item.status,
      slug: item.slug,
      num: itemNum,
      coverImageKey: item.cover_image_key ?? "",
      byLocale,
      translatedFlag,
    };
  }

  return (
    <CaseStudyVisualEditorClient
      initialRecord={initialRecord}
      publishedStudies={publishedStudies}
      initialFix={initialFix}
      userName={session.name || "Admin"}
      userEmail={session.email || "admin@roacs.com"}
    />
  );
}
