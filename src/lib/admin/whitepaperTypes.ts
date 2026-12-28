import type { ContentStatus } from "@/lib/content/types";
import { browserTranslateStringArray } from "@/lib/admin/caseStudyTypes";

export type WhitepaperLocale = "en" | "fr" | "es" | "ar";
export type WhitepaperTheme = "navy" | "paper" | "crimson" | "slate";

export interface WhitepaperHighlightDraft {
  id: string;
  label: string;
  value: string;
}

export interface WhitepaperChapterDraft {
  id: string;
  num: string;
  title: string;
  summary: string;
  paragraphs: string[];
  checklist: string[];
}

export interface WhitepaperLocaleDraft {
  locale: WhitepaperLocale;
  category: string;
  title: string;
  subtitle: string;
  pages: string;
  readTime: string;
  edition: string;
  abstract: string;
  audience: string[];
  highlights: WhitepaperHighlightDraft[];
  chapters: WhitepaperChapterDraft[];
  tags: string[];
}

export interface InitialWhitepaperRecord {
  id: string | null;
  status: ContentStatus;
  slug: string;
  code: string;
  theme: WhitepaperTheme;
  coverImageKey: string;
  pdfFileKey: string;
  byLocale: Record<WhitepaperLocale, WhitepaperLocaleDraft>;
  translatedFlag: Record<WhitepaperLocale, boolean>;
}

export function makeWpId(prefix = "wp"): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function createStarterWhitepaperLocaleDraft(
  locale: WhitepaperLocale = "en"
): WhitepaperLocaleDraft {
  if (locale !== "en") {
    return {
      locale,
      category: "",
      title: "",
      subtitle: "",
      pages: "",
      readTime: "",
      edition: "",
      abstract: "",
      audience: [],
      highlights: [
        { id: makeWpId("hl"), label: "", value: "" },
        { id: makeWpId("hl"), label: "", value: "" },
        { id: makeWpId("hl"), label: "", value: "" },
      ],
      chapters: [
        {
          id: makeWpId("ch"),
          num: "01",
          title: "",
          summary: "",
          paragraphs: [""],
          checklist: [""],
        },
      ],
      tags: [],
    };
  }

  return {
    locale: "en",
    category: "System Architecture",
    title: "",
    subtitle: "",
    pages: "18 pages",
    readTime: "15 min read",
    edition: "2026 Edition",
    abstract: "",
    audience: ["CTOs & Engineering VPs", "Solution Architects", "Security Leaders"],
    highlights: [
      { id: makeWpId("hl"), label: "Target Architecture", value: "Production Grade" },
      { id: makeWpId("hl"), label: "Security Standard", value: "Zero-Trust Ready" },
      { id: makeWpId("hl"), label: "Deployment Scope", value: "VPC & Cloud-Native" },
    ],
    chapters: [
      {
        id: makeWpId("ch"),
        num: "01",
        title: "",
        summary: "",
        paragraphs: [""],
        checklist: [""],
      },
      {
        id: makeWpId("ch"),
        num: "02",
        title: "",
        summary: "",
        paragraphs: [""],
        checklist: [""],
      },
    ],
    tags: [],
  };
}

export function draftToWhitepaperBody(
  draft: WhitepaperLocaleDraft
): Record<string, unknown> {
  return {
    category: draft.category.trim(),
    pages: draft.pages.trim(),
    readTime: draft.readTime.trim(),
    edition: draft.edition.trim(),
    abstract: draft.abstract.trim(),
    audience: draft.audience.map((a) => a.trim()).filter(Boolean),
    highlights: draft.highlights
      .map((h) => ({ label: h.label.trim(), value: h.value.trim() }))
      .filter((h) => h.label || h.value),
    chapters: draft.chapters
      .map((c, idx) => ({
        num: c.num.trim() || String(idx + 1).padStart(2, "0"),
        title: c.title.trim(),
        summary: c.summary.trim(),
        paragraphs: c.paragraphs.map((p) => p.trim()).filter(Boolean),
        checklist: c.checklist.map((k) => k.trim()).filter(Boolean),
      }))
      .filter((c) => c.title || c.summary || c.paragraphs.length > 0),
    tags: draft.tags.map((t) => t.trim()).filter(Boolean),
  };
}

export async function browserTranslateWhitepaper(
  source: WhitepaperLocaleDraft,
  target: "fr" | "es" | "ar"
): Promise<WhitepaperLocaleDraft> {
  const strings: string[] = [];
  const pushStr = (v: string) => {
    const idx = strings.length;
    strings.push(v);
    return idx;
  };

  const catIdx = pushStr(source.category);
  const titleIdx = pushStr(source.title);
  const subIdx = pushStr(source.subtitle);
  const pagesIdx = pushStr(source.pages);
  const readIdx = pushStr(source.readTime);
  const edIdx = pushStr(source.edition);
  const absIdx = pushStr(source.abstract);
  const audIdx = source.audience.map(pushStr);
  const hlPlans = source.highlights.map((h) => ({
    id: h.id,
    labelIdx: pushStr(h.label),
    valueIdx: pushStr(h.value),
  }));
  const chPlans = source.chapters.map((c) => ({
    id: c.id,
    num: c.num,
    titleIdx: pushStr(c.title),
    sumIdx: pushStr(c.summary),
    paraIdx: c.paragraphs.map(pushStr),
    chkIdx: c.checklist.map(pushStr),
  }));
  const tagIdx = source.tags.map((t) => pushStr(t.replace(/-/g, " ")));

  const out = await browserTranslateStringArray(strings, target);

  return {
    locale: target,
    category: out[catIdx] || source.category,
    title: out[titleIdx] || source.title,
    subtitle: out[subIdx] || source.subtitle,
    pages: out[pagesIdx] || source.pages,
    readTime: out[readIdx] || source.readTime,
    edition: out[edIdx] || source.edition,
    abstract: out[absIdx] || source.abstract,
    audience: audIdx.map((i) => out[i] ?? ""),
    highlights: hlPlans.map((h) => ({
      id: h.id,
      label: out[h.labelIdx] ?? "",
      value: out[h.valueIdx] ?? "",
    })),
    chapters: chPlans.map((c) => ({
      id: c.id,
      num: c.num,
      title: out[c.titleIdx] ?? "",
      summary: out[c.sumIdx] ?? "",
      paragraphs: c.paraIdx.map((i) => out[i] ?? ""),
      checklist: c.chkIdx.map((i) => out[i] ?? ""),
    })),
    tags: tagIdx.map((i, k) => out[i] || source.tags[k]).filter(Boolean),
  };
}
