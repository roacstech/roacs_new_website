import { query } from "@/lib/db";
import type { ContentStatus, ContentType } from "@/lib/content/types";
import { computeItemSeoScore, type ContentSeoChecks } from "@/lib/admin/seoScore";

export { computeItemSeoScore };

export interface ContentSeoItem {
  id: string;
  type: ContentType;
  slug: string;
  status: ContentStatus;
  title: string;
  excerpt: string;
  titleLen: number;
  excerptLen: number;
  missingLocales: string[];
  coverImageKey: string | null;
  tagsCount: number;
  locales: string[];
  seoScore: number;
  issues: string[];
  checks: ContentSeoChecks;
}

export interface SeoFixAction {
  id: string;
  severity: "warning" | "info";
  message: string;
  count: number;
  href: string;
}

export interface SiteSeoAuditSummary {
  overallScore: number;
  totalItems: number;
  publishedItems: number;
  sitemapHealthy: boolean;
  robotsHealthy: boolean;
  items: ContentSeoItem[];
  fixes: SeoFixAction[];
}

interface AuditDbRow {
  id: string;
  type: ContentType;
  slug: string;
  status: ContentStatus;
  cover_image_key: string | null;
  tags: string[] | null;
  en_title: string | null;
  en_excerpt: string | null;
  locales: string[] | null;
}

export async function runSiteSeoAudit(): Promise<SiteSeoAuditSummary> {
  try {
    const res = await query<AuditDbRow>(
      `SELECT
        ci.id,
        ci.type,
        ci.slug,
        ci.status,
        ci.cover_image_key,
        ci.tags,
        COALESCE(en_tr.title, '') AS en_title,
        COALESCE(en_tr.excerpt, '') AS en_excerpt,
        (
          SELECT COALESCE(array_agg(ct.locale ORDER BY ct.locale), '{}')
          FROM content_translations ct
          WHERE ct.content_id = ci.id
            AND LENGTH(TRIM(COALESCE(ct.title, ''))) > 0
        ) AS locales
      FROM content_items ci
      LEFT JOIN content_translations en_tr
        ON en_tr.content_id = ci.id AND en_tr.locale = 'en'
      ORDER BY COALESCE(ci.published_at, ci.created_at) DESC, ci.created_at DESC`
    );

    const items: ContentSeoItem[] = res.rows.map((row) => {
      const title = row.en_title?.trim() || row.slug;
      const excerpt = row.en_excerpt?.trim() || "";
      const tagsCount = Array.isArray(row.tags) ? row.tags.length : 0;
      const locales = Array.isArray(row.locales) ? row.locales : [];

      const computed = computeItemSeoScore({
        title,
        excerpt,
        coverImageKey: row.cover_image_key,
        tagsCount,
        locales,
      });

      return {
        id: row.id,
        type: row.type,
        slug: row.slug,
        status: row.status,
        title,
        excerpt,
        titleLen: computed.titleLen,
        excerptLen: computed.excerptLen,
        missingLocales: computed.missingLocales,
        coverImageKey: row.cover_image_key,
        tagsCount,
        locales,
        seoScore: computed.seoScore,
        issues: computed.issues,
        checks: computed.checks,
      };
    });

    const totalItems = items.length;
    const publishedItems = items.filter((i) => i.status === "PUBLISHED").length;
    const overallScore =
      totalItems > 0
        ? Math.round(
            items.reduce((sum, item) => sum + item.seoScore, 0) / totalItems
          )
        : 100;

    const missingSummary = items.filter((i) => !i.checks.hasSummary);
    const missingCover = items.filter((i) => !i.checks.hasCoverImage);
    const weakTitles = items.filter((i) => !i.checks.hasGoodTitle);
    const missingLangs = items.filter((i) => !i.checks.allLanguagesReady);

    const fixes: SeoFixAction[] = [];

    if (missingSummary.length > 0) {
      fixes.push({
        id: "missing-summary",
        severity: "warning",
        message: `${missingSummary.length} ${missingSummary.length === 1 ? "article needs" : "articles need"} a clearer 2-line Google summary`,
        count: missingSummary.length,
        href: "/admin/analytics?tab=audit&issue=summary",
      });
    }

    if (weakTitles.length > 0) {
      fixes.push({
        id: "weak-titles",
        severity: "warning",
        message: `${weakTitles.length} ${weakTitles.length === 1 ? "page title" : "page titles"} too short or too long for Google`,
        count: weakTitles.length,
        href: "/admin/analytics?tab=audit&issue=title",
      });
    }

    if (missingCover.length > 0) {
      fixes.push({
        id: "missing-cover",
        severity: "warning",
        message: `${missingCover.length} ${missingCover.length === 1 ? "item missing" : "items missing"} a cover photo`,
        count: missingCover.length,
        href: "/admin/analytics?tab=audit&issue=cover",
      });
    }

    if (missingLangs.length > 0 && fixes.length < 3) {
      fixes.push({
        id: "missing-langs",
        severity: "info",
        message: `${missingLangs.length} ${missingLangs.length === 1 ? "item missing" : "items missing"} FR / ES / AR translations`,
        count: missingLangs.length,
        href: "/admin/analytics?tab=audit&issue=langs",
      });
    }

    return {
      overallScore,
      totalItems,
      publishedItems,
      sitemapHealthy: true,
      robotsHealthy: true,
      items,
      fixes: fixes.slice(0, 3),
    };
  } catch {
    return {
      overallScore: 0,
      totalItems: 0,
      publishedItems: 0,
      sitemapHealthy: true,
      robotsHealthy: true,
      items: [],
      fixes: [],
    };
  }
}
