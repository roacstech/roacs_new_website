import React from "react";
import { redirect } from "next/navigation";
import type { Data } from "@puckeditor/core";
import { getAdminSession } from "@/lib/admin/auth";
import { query } from "@/lib/db";
import type { ContentLocale, ContentStatus } from "@/lib/content/types";
import {
  createEmptyPuckData,
  createStarterPuckData,
  roacsBodyToPuckData,
} from "@/components/puck/puckDataAdapter";
import {
  PuckTestEditorClient,
  type ExistingBlogOption,
  type InitialPuckTestRecord,
} from "@/components/puck/PuckTestEditorClient";

export const dynamic = "force-dynamic";

const LOCALES: ContentLocale[] = ["en", "fr", "es", "ar"];

export default async function AdminPuckTestPage({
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
  const isNew = sp.new === "1";
  const initialFix = sp.fix?.trim() || null;

  let existingBlogs: ExistingBlogOption[] = [];
  let initialRecord: InitialPuckTestRecord = {
    id: null,
    status: "DRAFT",
    slug: isNew ? "" : `puck-test-${new Date().toISOString().slice(0, 10)}`,
    subtitle: isNew ? "" : "Visual Architecture Deep Dive",
    coverImageKey: isNew ? "" : "blogs/01-applied-ai.webp",
    byLocale: isNew
      ? {
          en: createEmptyPuckData({ locale: "en" }),
          fr: createEmptyPuckData({ locale: "fr" }),
          es: createEmptyPuckData({ locale: "es" }),
          ar: createEmptyPuckData({ locale: "ar" }),
        }
      : {
          en: createStarterPuckData({ locale: "en" }),
          fr: createStarterPuckData({ locale: "fr" }),
          es: createStarterPuckData({ locale: "es" }),
          ar: createStarterPuckData({ locale: "ar" }),
        },
    translatedFlag: {
      en: true,
      fr: false,
      es: false,
      ar: false,
    },
  };

  try {
    const listRes = await query<{
      id: string;
      slug: string;
      status: string;
      title: string;
    }>(
      `SELECT ci.id, ci.slug, ci.status, COALESCE(en_tr.title, ci.slug) AS title
       FROM content_items ci
       LEFT JOIN content_translations en_tr
         ON en_tr.content_id = ci.id AND en_tr.locale = 'en'
       WHERE ci.type = 'BLOG' AND ci.status = 'DRAFT'
       ORDER BY ci.updated_at DESC
       LIMIT 15`
    );
    existingBlogs = listRes.rows;

    const idToLoad = isNew
      ? null
      : requestedId ||
        listRes.rows.find(
          (r) => r.status === "DRAFT" && r.slug.startsWith("puck-test-")
        )?.id ||
        null;

    if (idToLoad) {
      const itemRes = await query<{
        id: string;
        slug: string;
        status: ContentStatus;
        category: string;
        tags: string[];
        author: string;
        author_role: string;
        read_time: string;
        cover_image_key: string | null;
        metadata: Record<string, unknown>;
      }>(`SELECT * FROM content_items WHERE id = $1 LIMIT 1`, [idToLoad]);

      if (itemRes.rows.length > 0) {
        const item = itemRes.rows[0];
        const trRes = await query<{
          locale: ContentLocale;
          title: string;
          subtitle: string;
          excerpt: string;
          body: Record<string, unknown>;
        }>(
          `SELECT locale, title, subtitle, excerpt, body
           FROM content_translations
           WHERE content_id = $1`,
          [item.id]
        );

        const enTr = trRes.rows.find((t) => t.locale === "en") ?? trRes.rows[0];
        const coverUrl = item.cover_image_key
          ? item.cover_image_key.startsWith("/") ||
            item.cover_image_key.startsWith("http")
            ? item.cover_image_key
            : `/api/media/${item.cover_image_key}`
          : "";
        const tagsCsv = Array.isArray(item.tags) ? item.tags.join(", ") : "";
        const displayDate =
          typeof item.metadata?.displayDate === "string"
            ? item.metadata.displayDate
            : "Dec 2026";

        const byLocale = {} as Record<ContentLocale, Data>;
        const translatedFlag = {} as Record<ContentLocale, boolean>;
        const subtitles = {} as Partial<Record<ContentLocale, string>>;

        for (const loc of LOCALES) {
          const found = trRes.rows.find((t) => t.locale === loc);
          translatedFlag[loc] = Boolean(found && found.title?.trim());
          subtitles[loc] = found?.subtitle ?? "";
          const source = found ?? enTr;
          const srcBody = (source?.body ?? {}) as Record<string, unknown>;
          const srcPuckRoot = (
            (
              srcBody.puck as
                | { root?: { props?: Record<string, unknown> } }
                | undefined
            )?.root?.props ?? {}
          ) as Record<string, unknown>;
          const pickLoc = (
            bodyKey: string,
            rootKey: string,
            fallback: string
          ) => {
            const bVal =
              typeof srcBody[bodyKey] === "string"
                ? String(srcBody[bodyKey]).trim()
                : "";
            if (bVal) return bVal;
            const pVal =
              typeof srcPuckRoot[rootKey] === "string"
                ? String(srcPuckRoot[rootKey]).trim()
                : "";
            return pVal || fallback;
          };
          const locTagsCsv =
            Array.isArray(srcBody.tags) && srcBody.tags.length > 0
              ? srcBody.tags
                  .map((t) => String(t).trim())
                  .filter(Boolean)
                  .join(", ")
              : typeof srcPuckRoot.tagsCsv === "string" &&
                  srcPuckRoot.tagsCsv.trim()
                ? srcPuckRoot.tagsCsv.trim()
                : tagsCsv;

          byLocale[loc] = roacsBodyToPuckData(source?.body ?? {}, {
            locale: loc,
            category: pickLoc(
              "category",
              "category",
              item.category || "Engineering"
            ),
            date: pickLoc("displayDate", "date", displayDate),
            readTime: pickLoc(
              "readTime",
              "readTime",
              item.read_time || "5 min read"
            ),
            author: pickLoc("author", "author", item.author || "Roacs Team"),
            authorRole: pickLoc(
              "authorRole",
              "authorRole",
              item.author_role || ""
            ),
            tagsCsv: locTagsCsv,
            coverImage: coverUrl,
            ...(typeof item.metadata?.coverWidth === "number"
              ? { coverWidth: item.metadata.coverWidth }
              : {}),
            ...(item.metadata?.coverAlign === "center" ||
            item.metadata?.coverAlign === "right" ||
            item.metadata?.coverAlign === "left"
              ? { coverAlign: item.metadata.coverAlign }
              : {}),
            title: source?.title || "Untitled",
            excerpt: source?.excerpt || "",
          });
        }

        initialRecord = {
          id: item.id,
          status: item.status,
          slug: item.slug,
          subtitle: enTr?.subtitle || "",
          subtitles,
          coverImageKey: item.cover_image_key || "",
          byLocale,
          translatedFlag,
        };
      }
    }
  } catch (err) {
    console.warn("AdminPuckTestPage DB load skipped:", err);
  }

  return (
    <PuckTestEditorClient
      initialRecord={initialRecord}
      existingBlogs={existingBlogs}
      initialFix={initialFix}
      userName={session.name || "Admin"}
      userEmail={session.email || "admin@roacs.com"}
    />
  );
}
