import type { ContentType } from "@/lib/content/types";

export interface ContentSeoChecks {
  hasGoodTitle: boolean;
  hasSummary: boolean;
  hasCoverImage: boolean;
  hasTags: boolean;
  allLanguagesReady: boolean;
}

export interface ComputedContentSeo {
  seoScore: number;
  titleLen: number;
  excerptLen: number;
  missingLocales: string[];
  issues: string[];
  checks: ContentSeoChecks;
}

export type SeoFixKey = "summary" | "title" | "cover" | "tags" | "langs";

export const CONTENT_TYPE_LABEL: Record<ContentType, string> = {
  BLOG: "Blog",
  INSIGHT: "Insight",
  CASE_STUDY: "Case Study",
  WHITEPAPER: "Whitepaper",
};

export function computeItemSeoScore(input: {
  title: string;
  excerpt: string;
  coverImageKey: string | null;
  tagsCount: number;
  locales: string[];
}): ComputedContentSeo {
  const titleLen = input.title.trim().length;
  const excerptLen = input.excerpt.trim().length;
  const hasGoodTitle = titleLen >= 20 && titleLen <= 68;
  const hasSummary = excerptLen >= 70 && excerptLen <= 175;
  const hasCoverImage = Boolean(input.coverImageKey?.trim());
  const hasTags = input.tagsCount >= 2;
  const missingLocales = (["en", "fr", "es", "ar"] as const).filter(
    (l) => !input.locales.includes(l)
  );
  const allLanguagesReady = missingLocales.length === 0;

  let score = 0;
  const issues: string[] = [];

  if (hasGoodTitle) {
    score += 25;
  } else if (titleLen > 0) {
    score += 14;
    issues.push(
      titleLen < 20
        ? `Title is ${titleLen} chars — aim for 20–68 chars`
        : `Title is ${titleLen} chars — shorten under 68 chars`
    );
  } else {
    issues.push("Missing English title");
  }

  if (hasSummary) {
    score += 30;
  } else if (excerptLen > 0) {
    score += 15;
    issues.push(
      excerptLen < 70
        ? `2-line summary is ${excerptLen} chars — aim for 70–175 chars`
        : `2-line summary is ${excerptLen} chars — shorten under 175 chars`
    );
  } else {
    issues.push("Missing 2-line Google summary");
  }

  if (hasCoverImage) {
    score += 20;
  } else {
    issues.push("Missing cover image for Google & social sharing");
  }

  if (hasTags) {
    score += 10;
  } else if (input.tagsCount === 1) {
    score += 5;
    issues.push("Add at least 2–3 topic tags");
  } else {
    issues.push("No topic tags added");
  }

  const localeCount = input.locales.length;
  if (allLanguagesReady) {
    score += 15;
  } else {
    score += Math.min(12, localeCount * 3);
    if (missingLocales.length > 0) {
      issues.push(
        `Missing translations: ${missingLocales.join(", ").toUpperCase()}`
      );
    }
  }

  return {
    seoScore: Math.min(100, Math.max(0, score)),
    titleLen,
    excerptLen,
    missingLocales: [...missingLocales],
    issues,
    checks: {
      hasGoodTitle,
      hasSummary,
      hasCoverImage,
      hasTags,
      allLanguagesReady,
    },
  };
}

export function getPrimaryFixKey(checks: ContentSeoChecks): SeoFixKey | null {
  if (!checks.hasSummary) return "summary";
  if (!checks.hasGoodTitle) return "title";
  if (!checks.hasCoverImage) return "cover";
  if (!checks.allLanguagesReady) return "langs";
  if (!checks.hasTags) return "tags";
  return null;
}

export function suggestTrimmedTitle(rawTitle: string): string | null {
  const title = rawTitle.trim();
  if (title.length <= 68) return null;

  for (const sep of [": ", " — ", " - ", " | "]) {
    const idx = title.indexOf(sep);
    if (idx >= 20 && idx <= 65) {
      const part = title.slice(0, idx).trim();
      if (part.length >= 20 && part.length <= 68) return part;
    }
  }

  const cut = title.slice(0, 65);
  const lastSpace = cut.lastIndexOf(" ");
  const clean = (lastSpace >= 20 ? cut.slice(0, lastSpace) : cut)
    .replace(/[\s,;:\-—|]+$/, "")
    .trim();
  return clean.length >= 20 && clean.length <= 68 && clean !== title ? clean : null;
}

export function suggestTrimmedSummary(rawSummary: string): string | null {
  const summary = rawSummary.trim();
  if (summary.length <= 175) return null;

  const sentenceWindow = summary.slice(0, 173);
  const periodIdx = sentenceWindow.lastIndexOf(".");
  if (periodIdx >= 70) {
    return sentenceWindow.slice(0, periodIdx + 1).trim();
  }

  const cut = summary.slice(0, 168);
  const lastSpace = cut.lastIndexOf(" ");
  const base = (lastSpace >= 70 ? cut.slice(0, lastSpace) : cut)
    .replace(/[\s,;:\-—]+$/, "")
    .trim();
  if (base.length < 70) return null;
  return base.endsWith(".") ? base : `${base}.`;
}

export function inspectArticleHeadings(content: unknown): {
  duplicateH1Count: number;
  headingCount: number;
} {
  if (!Array.isArray(content)) {
    return { duplicateH1Count: 0, headingCount: 0 };
  }

  let duplicateH1Count = 0;
  let headingCount = 0;

  for (const block of content) {
    if (!block || typeof block !== "object") continue;
    const rec = block as { type?: string; props?: Record<string, unknown> };
    const props = rec.props ?? {};
    if (rec.type === "Heading") {
      headingCount++;
      if (String(props.level ?? "").toLowerCase() === "h1") {
        duplicateH1Count++;
      }
    } else if (rec.type === "HeadingAndText") {
      if (String(props.heading ?? "").trim()) {
        headingCount++;
      }
      if (String(props.headingLevel ?? "").toLowerCase() === "h1") {
        duplicateH1Count++;
      }
    }
  }

  return { duplicateH1Count, headingCount };
}
