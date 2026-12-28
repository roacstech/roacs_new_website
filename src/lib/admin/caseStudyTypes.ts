import type { ContentStatus } from "@/lib/content/types";

export type CaseStudyLocale = "en" | "fr" | "es" | "ar";

export interface CaseStudyLocaleDraft {
  locale: CaseStudyLocale;
  category: string;
  industry: string;
  title: string;
  subtitle: string;
  description: string;
  challenge: string;
  solution: string;
  challengePoints: string[];
  solutionPoints: string[];
  capabilitiesText: string;
  capabilitiesPoints: string[];
  results: string[];
  tags: string[];
}

export interface InitialCaseStudyRecord {
  id: string | null;
  status: ContentStatus;
  slug: string;
  num: string;
  coverImageKey: string;
  byLocale: Record<CaseStudyLocale, CaseStudyLocaleDraft>;
  translatedFlag: Record<CaseStudyLocale, boolean>;
}

const DEFAULT_CHALLENGE_POINTS = [
  "Legacy workflows creating manual handoffs and slow visibility",
  "Disconnected data sources limiting real-time decisions",
  "Strict security, governance, and reliability requirements",
  "Need for scalable multi-region architecture",
];

const DEFAULT_SOLUTION_POINTS = [
  "Clean API-first service layer with strongly typed contracts",
  "Automated observability, logging, and resilient cloud pipelines",
  "Role-based access controls and encrypted audit trails",
  "Low-latency user workflows tailored to daily operations",
];

const DEFAULT_CAPABILITIES_TEXT =
  "Engineered for high availability, predictable scaling, and maintainable enterprise operations across cloud and data layers.";

const DEFAULT_CAPABILITIES_POINTS = [
  "Cloud-Native Architecture & API Orchestration",
  "Automated Testing & Zero-Downtime CI/CD",
  "Telemetry, Auditing & Role-Based Governance",
  "Global Multi-Language & Edge Performance",
];

export function createStarterCaseStudyLocaleDraft(
  locale: CaseStudyLocale = "en"
): CaseStudyLocaleDraft {
  if (locale !== "en") {
    return {
      locale,
      category: "",
      industry: "",
      title: "",
      subtitle: "",
      description: "",
      challenge: "",
      solution: "",
      challengePoints: [],
      solutionPoints: [],
      capabilitiesText: "",
      capabilitiesPoints: [],
      results: [""],
      tags: [],
    };
  }

  return {
    locale: "en",
    category: "Enterprise Platform",
    industry: "Global Technology",
    title: "",
    subtitle: "",
    description: "",
    challenge: "",
    solution: "",
    challengePoints: [...DEFAULT_CHALLENGE_POINTS],
    solutionPoints: [...DEFAULT_SOLUTION_POINTS],
    capabilitiesText: DEFAULT_CAPABILITIES_TEXT,
    capabilitiesPoints: [...DEFAULT_CAPABILITIES_POINTS],
    results: ["", ""],
    tags: [],
  };
}

export function draftToCaseStudyBody(
  draft: CaseStudyLocaleDraft
): Record<string, unknown> {
  const cleanResults = draft.results.map((r) => r.trim()).filter(Boolean);
  return {
    category: draft.category.trim(),
    industry: draft.industry.trim(),
    outcome: cleanResults[0] || draft.description.trim(),
    challenge: draft.challenge.trim(),
    solution: draft.solution.trim(),
    challengePoints: draft.challengePoints.map((x) => x.trim()).filter(Boolean),
    solutionPoints: draft.solutionPoints.map((x) => x.trim()).filter(Boolean),
    capabilitiesText: draft.capabilitiesText.trim(),
    capabilitiesPoints: draft.capabilitiesPoints
      .map((x) => x.trim())
      .filter(Boolean),
    results: cleanResults,
    tags: draft.tags.map((t) => t.trim()).filter(Boolean),
  };
}

const BRAND_REGEX = /\b(ROACS|Roacs|roacs)\b/g;
const ARABIC_ROACS_REGEX = /روكس/g;

function protectBrand(text: string): { masked: string; tokens: string[] } {
  const tokens: string[] = [];
  const masked = text.replace(BRAND_REGEX, (m) => {
    const idx = tokens.length;
    tokens.push(m);
    return `ZXROACS${idx}XZ`;
  });
  return { masked, tokens };
}

function restoreBrand(text: string, tokens: string[]): string {
  return text
    .replace(/ZXROACS(\d+)XZ/gi, (_m, idx) => tokens[Number(idx)] ?? "Roacs")
    .replace(ARABIC_ROACS_REGEX, "Roacs");
}

async function googleBrowserOne(
  text: string,
  target: "fr" | "es" | "ar"
): Promise<string> {
  if (!text.trim()) return "";
  const { masked, tokens } = protectBrand(text);
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${target}&dt=t&q=${encodeURIComponent(masked)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = (await res.json()) as unknown[];
  const segs = Array.isArray(data[0]) ? (data[0] as unknown[][]) : [];
  return restoreBrand(
    segs.map((s) => String(s[0] ?? "")).join(""),
    tokens
  );
}

export async function browserTranslateStringArray(
  strings: string[],
  target: "fr" | "es" | "ar"
): Promise<string[]> {
  const out = new Array<string>(strings.length).fill("");
  const nonEmpty = strings
    .map((text, idx) => ({ idx, text: text.trim() }))
    .filter((x) => x.text.length > 0);

  const chunks: typeof nonEmpty[] = [];
  let current: typeof nonEmpty = [];
  let len = 0;
  for (const item of nonEmpty) {
    if (current.length > 0 && len + item.text.length > 900) {
      chunks.push(current);
      current = [];
      len = 0;
    }
    current.push(item);
    len += item.text.length + 12;
  }
  if (current.length > 0) chunks.push(current);

  const SEP = "\nXQZ9911\n";
  for (const chunk of chunks) {
    const joined = chunk.map((c) => c.text).join(SEP);
    let translatedChunk: string[] | null = null;
    try {
      const combined = await googleBrowserOne(joined, target);
      const split = combined.split(/\s*XQZ9911\s*/i);
      if (split.length === chunk.length) {
        translatedChunk = split.map((s) => s.trim());
      }
    } catch {
      // fallback per item
    }
    if (!translatedChunk) {
      translatedChunk = [];
      for (const item of chunk) {
        translatedChunk.push(await googleBrowserOne(item.text, target));
      }
    }
    for (let j = 0; j < chunk.length; j++) {
      out[chunk[j].idx] = translatedChunk[j];
    }
  }
  return out;
}

export async function browserTranslateCaseStudy(
  source: CaseStudyLocaleDraft,
  target: "fr" | "es" | "ar"
): Promise<CaseStudyLocaleDraft> {
  const strings: string[] = [];
  const pushStr = (v: string) => {
    const idx = strings.length;
    strings.push(v);
    return idx;
  };

  const catIdx = pushStr(source.category);
  const indIdx = pushStr(source.industry);
  const titleIdx = pushStr(source.title);
  const subIdx = pushStr(source.subtitle);
  const descIdx = pushStr(source.description);
  const chalIdx = pushStr(source.challenge);
  const solIdx = pushStr(source.solution);
  const capTextIdx = pushStr(source.capabilitiesText);
  const chalPtsIdx = source.challengePoints.map(pushStr);
  const solPtsIdx = source.solutionPoints.map(pushStr);
  const capPtsIdx = source.capabilitiesPoints.map(pushStr);
  const resIdx = source.results.map(pushStr);
  const tagIdx = source.tags.map((t) => pushStr(t.replace(/-/g, " ")));

  const out = await browserTranslateStringArray(strings, target);

  return {
    locale: target,
    category: out[catIdx] || source.category,
    industry: out[indIdx] || source.industry,
    title: out[titleIdx] || source.title,
    subtitle: out[subIdx] || source.subtitle,
    description: out[descIdx] || source.description,
    challenge: out[chalIdx] || source.challenge,
    solution: out[solIdx] || source.solution,
    capabilitiesText: out[capTextIdx] || source.capabilitiesText,
    challengePoints: chalPtsIdx.map((i) => out[i] ?? ""),
    solutionPoints: solPtsIdx.map((i) => out[i] ?? ""),
    capabilitiesPoints: capPtsIdx.map((i) => out[i] ?? ""),
    results: resIdx.map((i) => out[i] ?? ""),
    tags: tagIdx.map((i, k) => out[i] || source.tags[k]).filter(Boolean),
  };
}
