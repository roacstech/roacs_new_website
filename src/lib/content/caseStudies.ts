import { query } from "@/lib/db";
import { getMediaPublicUrl } from "@/lib/storage";
import {
  ANONYMOUS_CASE_STUDIES,
  type AnonymousCaseStudy,
} from "@/data/caseStudiesMeta";
import type { ContentLocale } from "@/lib/content/types";

export interface LocalizedCaseStudyFields {
  category: string;
  industry: string;
  title: string;
  description: string;
  challenge: string;
  solution: string;
  challengePoints?: string[];
  solutionPoints?: string[];
  capabilitiesText?: string;
  capabilitiesPoints?: string[];
  results: string[];
  outcome: string;
  tags: string[];
}

export interface DbCaseStudy extends AnonymousCaseStudy {
  outcome: string;
  challengePoints?: string[];
  solutionPoints?: string[];
  capabilitiesText?: string;
  capabilitiesPoints?: string[];
  updatedAtIso?: string;
  translations?: Partial<Record<ContentLocale, LocalizedCaseStudyFields>>;
}

interface CaseStudyDbRow {
  id: string;
  slug: string;
  category: string;
  tags: string[];
  cover_image_key: string | null;
  banner_image_key: string | null;
  metadata: Record<string, unknown> | null;
  updated_at: string | null;
  translations: {
    locale: ContentLocale;
    title: string;
    subtitle: string;
    excerpt: string;
    body: {
      category?: string;
      industry?: string;
      challenge?: string;
      solution?: string;
      challengePoints?: unknown[];
      solutionPoints?: unknown[];
      capabilitiesText?: string;
      capabilitiesPoints?: unknown[];
      results?: unknown[];
      outcome?: string;
      tags?: string[];
    } | null;
  }[];
}

export async function getPublishedCaseStudies(): Promise<DbCaseStudy[]> {
  const staticBySlug = new Map<string, AnonymousCaseStudy>(
    ANONYMOUS_CASE_STUDIES.map((cs) => [cs.slug, cs])
  );

  try {
    const res = await query<CaseStudyDbRow>(
      `SELECT
        ci.id, ci.slug, ci.category, ci.tags,
        ci.cover_image_key, ci.banner_image_key, ci.metadata,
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
      WHERE ci.type = 'CASE_STUDY' AND ci.status = 'PUBLISHED'
      ORDER BY COALESCE(ci.published_at, ci.created_at) ASC, ci.created_at ASC`
    );

    return res.rows.map((row, idx) => {
      const st = staticBySlug.get(row.slug);
      const meta = row.metadata ?? {};
      const num = String(meta.num ?? st?.num ?? String(idx + 1).padStart(2, "0"));
      const resolvedImage =
        (row.cover_image_key ? getMediaPublicUrl(row.cover_image_key) : "") ||
        st?.image ||
        "/images/case-studies/cs-housing.jpg";
      const resolvedBanner =
        (row.banner_image_key ? getMediaPublicUrl(row.banner_image_key) : "") ||
        resolvedImage ||
        st?.bannerImage ||
        resolvedImage;

      const trMap: Partial<Record<ContentLocale, LocalizedCaseStudyFields>> = {};
      for (const tr of row.translations ?? []) {
        const b = tr.body ?? {};
        const results = Array.isArray(b.results)
          ? b.results.map((r) => String(r)).filter(Boolean)
          : st?.results ?? [];
        const challengePoints = Array.isArray(b.challengePoints)
          ? b.challengePoints.map((x) => String(x)).filter(Boolean)
          : undefined;
        const solutionPoints = Array.isArray(b.solutionPoints)
          ? b.solutionPoints.map((x) => String(x)).filter(Boolean)
          : undefined;
        const capabilitiesPoints = Array.isArray(b.capabilitiesPoints)
          ? b.capabilitiesPoints.map((x) => String(x)).filter(Boolean)
          : undefined;
        const capabilitiesText =
          typeof b.capabilitiesText === "string" && b.capabilitiesText.trim()
            ? b.capabilitiesText.trim()
            : undefined;

        trMap[tr.locale] = {
          category: b.category?.trim() || row.category || st?.category || "Case Study",
          industry: b.industry?.trim() || String(meta.industry ?? "") || st?.industry || row.category || "Enterprise",
          title: tr.title?.trim() || st?.title || row.slug,
          description: tr.excerpt?.trim() || st?.description || "",
          challenge: b.challenge?.trim() || st?.challenge || "",
          solution: b.solution?.trim() || st?.solution || "",
          ...(challengePoints ? { challengePoints } : {}),
          ...(solutionPoints ? { solutionPoints } : {}),
          ...(capabilitiesText ? { capabilitiesText } : {}),
          ...(capabilitiesPoints ? { capabilitiesPoints } : {}),
          results,
          outcome: b.outcome?.trim() || results[0] || tr.excerpt?.trim() || st?.description || "",
          tags:
            Array.isArray(b.tags) && b.tags.length > 0
              ? b.tags.map((t) => String(t).trim()).filter(Boolean)
              : Array.isArray(row.tags) && row.tags.length > 0
                ? row.tags
                : st?.tags ?? [],
        };
      }

      const en = trMap.en ?? Object.values(trMap)[0];
      return {
        slug: row.slug,
        num,
        category: en?.category || row.category || st?.category || "Case Study",
        industry: en?.industry || st?.industry || row.category || "Enterprise",
        title: en?.title || st?.title || row.slug,
        description: en?.description || st?.description || "",
        challenge: en?.challenge || st?.challenge || "",
        solution: en?.solution || st?.solution || "",
        ...(en?.challengePoints ? { challengePoints: en.challengePoints } : {}),
        ...(en?.solutionPoints ? { solutionPoints: en.solutionPoints } : {}),
        ...(en?.capabilitiesText ? { capabilitiesText: en.capabilitiesText } : {}),
        ...(en?.capabilitiesPoints ? { capabilitiesPoints: en.capabilitiesPoints } : {}),
        results: en?.results ?? st?.results ?? [],
        outcome: en?.outcome || en?.results?.[0] || en?.description || "",
        tags: en?.tags ?? st?.tags ?? [],
        image: resolvedImage,
        bannerImage: resolvedBanner,
        updatedAtIso: row.updated_at ?? undefined,
        translations: trMap,
      };
    });
  } catch (err) {
    console.error("Failed to fetch case studies from DB:", err);
    return [];
  }
}

export async function getPublishedCaseStudyBySlug(slug: string): Promise<{
  study: DbCaseStudy | null;
  prevStudy: DbCaseStudy | null;
  nextStudy: DbCaseStudy | null;
}> {
  const all = await getPublishedCaseStudies();
  const index = all.findIndex((s) => s.slug === slug);
  if (index === -1) {
    return { study: null, prevStudy: null, nextStudy: null };
  }
  return {
    study: all[index],
    prevStudy: all[(index - 1 + all.length) % all.length],
    nextStudy: all[(index + 1) % all.length],
  };
}
