import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin/auth";
import type { WhitepaperLocaleDraft } from "@/lib/admin/whitepaperTypes";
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
      source?: WhitepaperLocaleDraft;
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
    const titleIdx = pushStr(source.title);
    const subIdx = pushStr(source.subtitle);
    const pagesIdx = pushStr(source.pages);
    const readIdx = pushStr(source.readTime);
    const edIdx = pushStr(source.edition);
    const absIdx = pushStr(source.abstract);

    const audience = Array.isArray(source.audience) ? source.audience : [];
    const audIdx = audience.map(pushStr);

    const highlights = Array.isArray(source.highlights) ? source.highlights : [];
    const hlPlans = highlights.map((h) => ({
      id: h.id,
      labelIdx: pushStr(h.label),
      valueIdx: pushStr(h.value),
    }));

    const chapters = Array.isArray(source.chapters) ? source.chapters : [];
    const chPlans = chapters.map((c) => ({
      id: c.id,
      num: c.num,
      titleIdx: pushStr(c.title),
      sumIdx: pushStr(c.summary),
      paraIdx: (Array.isArray(c.paragraphs) ? c.paragraphs : []).map(pushStr),
      chkIdx: (Array.isArray(c.checklist) ? c.checklist : []).map(pushStr),
    }));

    const tags = Array.isArray(source.tags) ? source.tags : [];
    const tagIdx = tags.map((t) => pushStr(String(t ?? "").replace(/-/g, " ")));

    const out = await translateStringArrayWithFallback(strings, target);

    const translation: WhitepaperLocaleDraft = {
      locale: target,
      category: fixBrandText(out[catIdx] || source.category),
      title: fixBrandText(out[titleIdx] || source.title),
      subtitle: fixBrandText(out[subIdx] || source.subtitle),
      pages: fixBrandText(out[pagesIdx] || source.pages),
      readTime: fixBrandText(out[readIdx] || source.readTime),
      edition: fixBrandText(out[edIdx] || source.edition),
      abstract: fixBrandText(out[absIdx] || source.abstract),
      audience: audIdx.map((i) => fixBrandText(out[i] ?? "")),
      highlights: hlPlans.map((h) => ({
        id: h.id,
        label: fixBrandText(out[h.labelIdx] ?? ""),
        value: fixBrandText(out[h.valueIdx] ?? ""),
      })),
      chapters: chPlans.map((c) => ({
        id: c.id,
        num: c.num,
        title: fixBrandText(out[c.titleIdx] ?? ""),
        summary: fixBrandText(out[c.sumIdx] ?? ""),
        paragraphs: c.paraIdx.map((i) => fixBrandText(out[i] ?? "")),
        checklist: c.chkIdx.map((i) => fixBrandText(out[i] ?? "")),
      })),
      tags: tagIdx
        .map((i, k) => fixBrandText(out[i] || tags[k] || ""))
        .filter(Boolean),
    };

    return NextResponse.json({ ok: true, translation });
  } catch (err) {
    console.error("POST /api/admin/whitepapers/translate error:", err);
    return NextResponse.json(
      { error: "Translation service is busy. Try again or edit manually." },
      { status: 503 }
    );
  }
}
