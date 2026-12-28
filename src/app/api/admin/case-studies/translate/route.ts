import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin/auth";
import type { CaseStudyLocaleDraft } from "@/lib/admin/caseStudyTypes";
import {
  fixBrandText,
  translateStringArrayWithFallback,
  type StudioTargetLocale,
} from "@/lib/admin/translateCommon";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as {
      targetLocale?: StudioTargetLocale;
      source?: CaseStudyLocaleDraft;
    };

    const target = body.targetLocale;
    if (target !== "fr" && target !== "es" && target !== "ar") {
      return NextResponse.json(
        { error: "Target language must be fr, es, or ar." },
        { status: 400 }
      );
    }

    const source = body.source;
    if (!source || !source.title?.trim()) {
      return NextResponse.json(
        { error: "English title is required before translating." },
        { status: 400 }
      );
    }

    const strings: string[] = [];
    const pushStr = (v: string | undefined) => {
      const idx = strings.length;
      strings.push(v ?? "");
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

    const chalPts = Array.isArray(source.challengePoints) ? source.challengePoints : [];
    const solPts = Array.isArray(source.solutionPoints) ? source.solutionPoints : [];
    const capPts = Array.isArray(source.capabilitiesPoints) ? source.capabilitiesPoints : [];
    const results = Array.isArray(source.results) ? source.results : [];
    const tags = Array.isArray(source.tags) ? source.tags : [];

    const chalPtsIdx = chalPts.map(pushStr);
    const solPtsIdx = solPts.map(pushStr);
    const capPtsIdx = capPts.map(pushStr);
    const resIdx = results.map(pushStr);
    const tagIdx = tags.map((t) => pushStr(String(t ?? "").replace(/-/g, " ")));

    const out = await translateStringArrayWithFallback(strings, target);

    const translation: CaseStudyLocaleDraft = {
      locale: target,
      category: fixBrandText(out[catIdx] || source.category),
      industry: fixBrandText(out[indIdx] || source.industry),
      title: fixBrandText(out[titleIdx] || source.title),
      subtitle: fixBrandText(out[subIdx] || source.subtitle),
      description: fixBrandText(out[descIdx] || source.description),
      challenge: fixBrandText(out[chalIdx] || source.challenge),
      solution: fixBrandText(out[solIdx] || source.solution),
      capabilitiesText: fixBrandText(out[capTextIdx] || source.capabilitiesText),
      challengePoints: chalPtsIdx.map((i) => fixBrandText(out[i] ?? "")),
      solutionPoints: solPtsIdx.map((i) => fixBrandText(out[i] ?? "")),
      capabilitiesPoints: capPtsIdx.map((i) => fixBrandText(out[i] ?? "")),
      results: resIdx.map((i) => fixBrandText(out[i] ?? "")),
      tags: tagIdx
        .map((i, k) => fixBrandText(out[i] || tags[k] || ""))
        .filter(Boolean),
    };

    return NextResponse.json({ ok: true, translation });
  } catch (err) {
    console.error("POST /api/admin/case-studies/translate error:", err);
    return NextResponse.json(
      { error: "Translation service is busy. Try again or edit manually." },
      { status: 503 }
    );
  }
}
