"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpLeft,
  ArrowUpRight,
  ImagePlus,
  Link2,
  Loader2,
  Lock,
  Pencil,
  Plus,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import {
  OverwriteTranslationBanner,
  QuickSeoFixModal,
  StudioAutoTextarea,
  StudioToastBanner,
  VisualEditorTopBar,
  getStudioMediaPreviewUrl,
  useStudioIsClient,
  type SharedSeoDraft,
} from "@/components/admin/visualEditorShared";
import type { DbCaseStudy } from "@/lib/content/caseStudies";
import { CASE_STUDIES_TRANSLATIONS } from "@/lib/translations/caseStudiesPage";
import { computeItemSeoScore } from "@/lib/admin/seoScore";
import {
  browserTranslateCaseStudy,
  createStarterCaseStudyLocaleDraft,
  draftToCaseStudyBody,
  type CaseStudyLocale,
  type CaseStudyLocaleDraft,
  type InitialCaseStudyRecord,
} from "@/lib/admin/caseStudyTypes";
import type { ContentStatus } from "@/lib/content/types";
import "@/components/puck/puckStudio.css";
import "@/components/projects/CaseStudyDetailView.css";
import "@/components/admin/InsightVisualEditor.css";
import "@/components/admin/VisualEditorsExtra.css";

const LOCALES: CaseStudyLocale[] = ["en", "fr", "es", "ar"];

function getNowMs(): number {
  return Date.now();
}

interface EditorSnapshot {
  byLocale: Record<CaseStudyLocale, CaseStudyLocaleDraft>;
  coverImageKey: string;
  num: string;
  slug: string;
}

export function CaseStudyVisualEditorClient({
  initialRecord,
  publishedStudies,
  initialFix = null,
  userName,
  userEmail,
}: {
  initialRecord: InitialCaseStudyRecord;
  publishedStudies: DbCaseStudy[];
  initialFix?: string | null;
  userName: string;
  userEmail: string;
}) {
  const router = useRouter();
  const isClient = useStudioIsClient();

  const [contentId, setContentId] = useState<string | null>(initialRecord.id);
  const [itemStatus, setItemStatus] = useState<ContentStatus>(initialRecord.status);
  const [slug, setSlug] = useState<string>(initialRecord.slug);
  const [num, setNum] = useState<string>(initialRecord.num);
  const [coverImageKey, setCoverImageKey] = useState<string>(
    initialRecord.coverImageKey
  );
  const [byLocale, setByLocale] = useState<
    Record<CaseStudyLocale, CaseStudyLocaleDraft>
  >(initialRecord.byLocale);
  const [editedLocales, setEditedLocales] = useState<
    Record<CaseStudyLocale, boolean>
  >(initialRecord.translatedFlag);

  const [activeLocale, setActiveLocale] = useState<CaseStudyLocale>("en");
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  const [undoStack, setUndoStack] = useState<EditorSnapshot[]>([]);
  const [redoStack, setRedoStack] = useState<EditorSnapshot[]>([]);
  const lastEditGroupRef = useRef<{ group: string; ts: number }>({
    group: "",
    ts: 0,
  });

  const [uploadingCover, setUploadingCover] = useState(false);
  const [coverImgBroken, setCoverImgBroken] = useState(false);
  const [showCoverUrlBox, setShowCoverUrlBox] = useState(false);
  const [editingSlugInline, setEditingSlugInline] = useState(false);
  const [newTagInput, setNewTagInput] = useState("");

  const [showMetaModal, setShowMetaModal] = useState(false);
  const [showSeoModal, setShowSeoModal] = useState(Boolean(initialFix));
  const [seoDraft, setSeoDraft] = useState<SharedSeoDraft>(() => ({
    title: initialRecord.byLocale.en.title,
    subtitle: initialRecord.byLocale.en.subtitle,
    excerpt: initialRecord.byLocale.en.description,
    tagsCsv: initialRecord.byLocale.en.tags.join(", "),
    coverImageKey: initialRecord.coverImageKey,
  }));
  const [seoUndoStack, setSeoUndoStack] = useState<SharedSeoDraft[]>([]);
  const [seoRedoStack, setSeoRedoStack] = useState<SharedSeoDraft[]>([]);
  const lastSeoEditRef = useRef<{ field: string; ts: number }>({
    field: "",
    ts: 0,
  });

  const [saving, setSaving] = useState(false);
  const [translating, setTranslating] = useState(false);
  const [overwritePrompt, setOverwritePrompt] = useState(false);
  const [statusBanner, setStatusBanner] = useState<{
    kind: "success" | "error";
    text: string;
  } | null>(null);

  const coverFileInputRef = useRef<HTMLInputElement>(null);

  const currentDraft = byLocale[activeLocale];
  const isRtl = activeLocale === "ar";
  const t = CASE_STUDIES_TRANSLATIONS[activeLocale];

  function notify(kind: "success" | "error", text: string) {
    setStatusBanner({ kind, text });
  }

  useEffect(() => {
    if (!statusBanner) return;
    const timer = window.setTimeout(() => setStatusBanner(null), 4200);
    return () => window.clearTimeout(timer);
  }, [statusBanner]);

  function pushSnapshot(group: string, force = false) {
    const now = getNowMs();
    const shouldPush =
      force ||
      lastEditGroupRef.current.group !== group ||
      now - lastEditGroupRef.current.ts > 650;
    if (shouldPush) {
      setUndoStack((prev) => [
        ...prev.slice(-34),
        { byLocale, coverImageKey, num, slug },
      ]);
      setRedoStack([]);
    }
    lastEditGroupRef.current = { group, ts: now };
  }

  function handleUndo() {
    if (undoStack.length === 0) return;
    const previous = undoStack[undoStack.length - 1];
    setRedoStack((prev) => [
      ...prev,
      { byLocale, coverImageKey, num, slug },
    ]);
    setUndoStack((prev) => prev.slice(0, -1));
    setByLocale(previous.byLocale);
    setCoverImageKey(previous.coverImageKey);
    setNum(previous.num);
    setSlug(previous.slug);
    lastEditGroupRef.current = { group: "", ts: 0 };
  }

  function handleRedo() {
    if (redoStack.length === 0) return;
    const next = redoStack[redoStack.length - 1];
    setUndoStack((prev) => [
      ...prev,
      { byLocale, coverImageKey, num, slug },
    ]);
    setRedoStack((prev) => prev.slice(0, -1));
    setByLocale(next.byLocale);
    setCoverImageKey(next.coverImageKey);
    setNum(next.num);
    setSlug(next.slug);
    lastEditGroupRef.current = { group: "", ts: 0 };
  }

  function updateCurrentDraft(
    updater: (prev: CaseStudyLocaleDraft) => CaseStudyLocaleDraft,
    group: string,
    forceSnapshot = false
  ) {
    pushSnapshot(group, forceSnapshot);
    setByLocale((prev) => ({
      ...prev,
      [activeLocale]: updater(prev[activeLocale]),
    }));
    setEditedLocales((prev) => ({ ...prev, [activeLocale]: true }));
  }

  function updateListField(
    field: "challengePoints" | "solutionPoints" | "capabilitiesPoints" | "results",
    idx: number,
    val: string
  ) {
    updateCurrentDraft(
      (d) => ({
        ...d,
        [field]: d[field].map((item, i) => (i === idx ? val : item)),
      }),
      `${field}-${idx}`
    );
  }

  function addListItem(
    field: "challengePoints" | "solutionPoints" | "capabilitiesPoints" | "results"
  ) {
    updateCurrentDraft(
      (d) => ({ ...d, [field]: [...d[field], ""] }),
      `add-${field}`,
      true
    );
  }

  function removeListItem(
    field: "challengePoints" | "solutionPoints" | "capabilitiesPoints" | "results",
    idx: number
  ) {
    updateCurrentDraft(
      (d) => ({ ...d, [field]: d[field].filter((_, i) => i !== idx) }),
      `del-${field}`,
      true
    );
  }

  function moveOutcomeRow(idx: number, dir: -1 | 1) {
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= currentDraft.results.length) return;
    updateCurrentDraft(
      (d) => {
        const list = [...d.results];
        const [item] = list.splice(idx, 1);
        list.splice(nextIdx, 0, item);
        return { ...d, results: list };
      },
      "move-outcome",
      true
    );
  }

  function addTagFromInput(raw: string) {
    const clean = raw.replace(/,/g, "").trim();
    if (!clean) return;
    if (currentDraft.tags.some((tg) => tg.toLowerCase() === clean.toLowerCase())) {
      setNewTagInput("");
      return;
    }
    updateCurrentDraft(
      (d) => ({ ...d, tags: [...d.tags, clean] }),
      "add-tag",
      true
    );
    setNewTagInput("");
  }

  async function uploadCoverPhoto(file: File, forSeoModal = false) {
    setUploadingCover(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "case-studies");
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const json = (await res.json()) as {
        ok?: boolean;
        key?: string;
        error?: string;
      };
      if (!res.ok || !json.key) {
        notify("error", json.error || "Upload failed");
        return;
      }
      setCoverImgBroken(false);
      if (forSeoModal) {
        updateSeoDraft({ coverImageKey: json.key }, "cover", true);
      } else {
        pushSnapshot("upload-cover", true);
        setCoverImageKey(json.key);
        setSeoDraft((prev) => ({ ...prev, coverImageKey: json.key! }));
        notify("success", "Cover image uploaded.");
      }
    } catch {
      notify("error", "Network error uploading cover photo.");
    } finally {
      setUploadingCover(false);
    }
  }

  function applyTemplate(templateKey: string) {
    pushSnapshot("template", true);
    if (templateKey === "blank") {
      setByLocale((prev) => ({
        ...prev,
        [activeLocale]: createStarterCaseStudyLocaleDraft(activeLocale),
      }));
      notify("success", "Blank Case Study template loaded.");
      return;
    }

    setByLocale((prev) => ({
      ...prev,
      [activeLocale]: {
        locale: activeLocale,
        category: "Enterprise AI",
        industry: "Logistics & Supply Chain",
        title: "Real-Time Fleet Dispatch & Document Automation Platform",
        subtitle: "Production Case Study",
        description:
          "Automated order intake, live GPS dispatch, and OCR verification across 40+ regional depots with sub-second visibility.",
        challenge:
          "Manual PDF document entry and fragmented spreadsheet dispatch created 4-hour billing delays and missing proof-of-delivery handoffs across hubs.",
        solution:
          "Engineered an event-driven dispatch control tower with mobile offline sync, automated document extraction pipelines, and live ERP integration.",
        challengePoints: [
          "Disconnected branch spreadsheets delaying invoicing cycles",
          "No live tracking of driver status and gate arrival milestones",
          "High error rate re-keying customs and manifest paperwork",
          "Legacy monolith failing under seasonal order spikes",
        ],
        solutionPoints: [
          "Unified REST/event orchestration syncing CRM, warehouse & billing",
          "AI-assisted OCR pipeline extracting manifest fields with confidence checks",
          "Offline-ready mobile driver app capturing geo-stamped photos",
          "Automated alerts for delayed dispatches and SLA risk",
        ],
        capabilitiesText:
          "Built with decoupled Next.js operator consoles, fault-tolerant background workers, and real-time telemetry dashboards.",
        capabilitiesPoints: [
          "Real-Time GPS Telemetry & Queue Orchestration",
          "Automated OCR Document Extraction",
          "Role-Based Multi-Tenant Access & Audit Trails",
          "Sub-200ms Operational Search & Reporting",
        ],
        results: [
          "68% faster dispatch-to-invoice cycle across regional depots",
          "Zero lost proof-of-delivery records with offline photo verification",
          "99.98% platform uptime during peak quarterly freight volume",
        ],
        tags: ["Logistics", "Automation", "Cloud Architecture"],
      },
    }));
    setEditedLocales((prev) => ({ ...prev, [activeLocale]: true }));
    notify("success", "Starter Case Study loaded.");
  }

  // SEO Status
  const enDraft = byLocale.en;
  const readyLocales = LOCALES.filter((code) =>
    code === "en"
      ? Boolean(enDraft.title.trim())
      : Boolean(editedLocales[code] && byLocale[code].title.trim())
  );
  const hasLocaleContent = useMemo(
    () => ({
      en: Boolean(byLocale.en.title.trim()),
      fr: Boolean(byLocale.fr.title.trim()),
      es: Boolean(byLocale.es.title.trim()),
      ar: Boolean(byLocale.ar.title.trim()),
    }),
    [byLocale]
  );

  const seoStatus = computeItemSeoScore({
    title: enDraft.title,
    excerpt: enDraft.description,
    coverImageKey: coverImageKey || null,
    tagsCount: enDraft.tags.length,
    locales: readyLocales,
  });

  function openSeoModal() {
    setSeoDraft({
      title: byLocale.en.title,
      subtitle: byLocale.en.subtitle,
      excerpt: byLocale.en.description,
      tagsCsv: byLocale.en.tags.join(", "),
      coverImageKey,
    });
    setSeoUndoStack([]);
    setSeoRedoStack([]);
    lastSeoEditRef.current = { field: "", ts: 0 };
    setShowSeoModal(true);
  }

  function updateSeoDraft(
    patch: Partial<SharedSeoDraft>,
    fieldKey: string,
    forceSnapshot = false
  ) {
    const now = getNowMs();
    const shouldPush =
      forceSnapshot ||
      lastSeoEditRef.current.field !== fieldKey ||
      now - lastSeoEditRef.current.ts > 400;
    if (shouldPush) {
      setSeoUndoStack((u) => [...u.slice(-39), seoDraft]);
      setSeoRedoStack([]);
    }
    lastSeoEditRef.current = { field: fieldKey, ts: now };
    setSeoDraft((prev) => ({ ...prev, ...patch }));
  }

  function applySeoModalToEditor() {
    pushSnapshot("seo-modal-apply", true);
    const parsedTags = seoDraft.tagsCsv
      .split(",")
      .map((x) => x.trim())
      .filter(Boolean);
    const nextByLocale: Record<CaseStudyLocale, CaseStudyLocaleDraft> = {
      ...byLocale,
      en: {
        ...byLocale.en,
        title: seoDraft.title,
        subtitle: seoDraft.subtitle,
        description: seoDraft.excerpt,
        tags: parsedTags,
      },
    };
    setByLocale(nextByLocale);
    setCoverImageKey(seoDraft.coverImageKey);
    setEditedLocales((prev) => ({ ...prev, en: true }));
    setShowSeoModal(false);
    return nextByLocale;
  }

  async function translateLocaleFromEn(
    sourceEn: CaseStudyLocaleDraft,
    target: "fr" | "es" | "ar"
  ): Promise<CaseStudyLocaleDraft | null> {
    try {
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 24000);
      try {
        const res = await fetch("/api/admin/case-studies/translate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({ targetLocale: target, source: sourceEn }),
        });
        if (res.ok) {
          const json = (await res.json()) as {
            translation?: CaseStudyLocaleDraft;
          };
          if (json.translation) return json.translation;
        }
      } finally {
        window.clearTimeout(timeout);
      }
    } catch {
      // fall through
    }
    try {
      return await browserTranslateCaseStudy(sourceEn, target);
    } catch {
      return null;
    }
  }

  async function runTranslate(forceOverwrite = false) {
    if (activeLocale === "en") return;
    if (!byLocale.en.title.trim()) {
      notify("error", "Write the English (EN) title first before translating.");
      return;
    }
    const existingHasContent =
      Boolean(editedLocales[activeLocale]) &&
      Boolean(byLocale[activeLocale].title.trim());
    if (existingHasContent && !forceOverwrite) {
      setOverwritePrompt(true);
      return;
    }

    setOverwritePrompt(false);
    setTranslating(true);
    setStatusBanner(null);

    try {
      const translated = await translateLocaleFromEn(byLocale.en, activeLocale);
      if (!translated) {
        notify("error", "Translation failed. You can retry or edit manually.");
        return;
      }
      pushSnapshot(`translate-${activeLocale}`, true);
      setByLocale((prev) => ({ ...prev, [activeLocale]: translated }));
      setEditedLocales((prev) => ({ ...prev, [activeLocale]: true }));
      notify("success", `Translated Case Study to ${activeLocale.toUpperCase()}.`);
    } finally {
      setTranslating(false);
    }
  }

  async function handleSave(
    targetStatus: ContentStatus,
    overrideByLocale?: Record<CaseStudyLocale, CaseStudyLocaleDraft>,
    overrideCoverKey?: string
  ) {
    const workingMap = { ...(overrideByLocale ?? byLocale) };
    const workingCover = overrideCoverKey ?? coverImageKey;
    const en = workingMap.en;

    if (!en.title.trim()) {
      notify("error", "English (EN) headline is required before saving.");
      setActiveLocale("en");
      return;
    }

    setSaving(true);
    setStatusBanner(null);

    try {
      const nextEdited = { ...editedLocales, en: true };

      if (targetStatus === "PUBLISHED") {
        const missing = (["fr", "es", "ar"] as const).filter(
          (loc) => !nextEdited[loc] || !workingMap[loc].title.trim()
        );
        if (missing.length > 0) {
          const resList = await Promise.all(
            missing.map(async (loc) => ({
              loc,
              tr: await translateLocaleFromEn(en, loc),
            }))
          );
          for (const entry of resList) {
            if (entry.tr && entry.tr.title.trim()) {
              workingMap[entry.loc] = entry.tr;
              nextEdited[entry.loc] = true;
            }
          }
          setByLocale(workingMap);
          setEditedLocales(nextEdited);
        }
      }

      const titleSlug = en.title
        .toLowerCase()
        .replace(/[^a-z0-9\s-]+/g, "")
        .trim()
        .replace(/\s+/g, "-")
        .slice(0, 80);

      const cleanSlug =
        slug
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9-]+/g, "-")
          .replace(/^-+|-+$/g, "") ||
        titleSlug ||
        `case-study-${Date.now().toString(36)}`;

      const translationsPayload = LOCALES.filter(
        (code) => code === "en" || (nextEdited[code] && workingMap[code].title.trim())
      ).map((code) => {
        const d = workingMap[code];
        return {
          locale: code,
          title: d.title.trim(),
          subtitle: (d.subtitle || d.industry).trim(),
          excerpt: d.description.trim(),
          body: draftToCaseStudyBody(d),
        };
      });

      const normalizedCover = workingCover.trim().replace(/^\/api\/media\//, "");

      const payload = {
        type: "CASE_STUDY",
        slug: cleanSlug,
        status: targetStatus,
        category: en.category.trim() || "Case Study",
        tags: en.tags.map((x) => x.trim()).filter(Boolean),
        author: "Roacs Team",
        author_role: "Engineering Practice",
        read_time: "",
        cover_image_key: normalizedCover || null,
        banner_image_key: normalizedCover || null,
        metadata: {
          num: num.trim() || "01",
          industry: en.industry.trim() || "Enterprise",
          caseStudyVisualEditor: true,
        },
        translations: translationsPayload,
      };

      const url = contentId
        ? `/api/admin/content/${contentId}`
        : "/api/admin/content";
      const method = contentId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as { id?: string; error?: string };

      if (!res.ok) {
        notify(
          "error",
          json.error ||
            (targetStatus === "PUBLISHED"
              ? "Failed to publish case study."
              : "Failed to save draft.")
        );
        return;
      }

      setSlug(cleanSlug);
      setItemStatus(targetStatus);
      if (json.id && !contentId) {
        setContentId(json.id);
        window.history.replaceState(
          null,
          "",
          `/admin/case-studies/editor?id=${json.id}`
        );
      }

      if (targetStatus === "PUBLISHED") {
        notify("success", "Case Study published! Redirecting...");
        router.push("/admin/case-studies?saved=1");
        router.refresh();
        return;
      }

      router.refresh();
      notify("success", "Case Study draft saved.");
    } catch {
      notify("error", "Network error while saving case study.");
    } finally {
      setSaving(false);
    }
  }

  const previewCoverSrc = getStudioMediaPreviewUrl(coverImageKey);
  const nextTeaserStudy = useMemo(
    () => publishedStudies.find((s) => s.slug !== slug) ?? publishedStudies[0],
    [publishedStudies, slug]
  );

  const resolvedShareSlug =
    slug.trim() ||
    enDraft.title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]+/g, "")
      .trim()
      .replace(/\s+/g, "-");
  const shareUrl = isClient
    ? `${window.location.origin}${resolvedShareSlug ? `/case-studies/${resolvedShareSlug}` : "/case-studies"}`
    : `https://www.roacs.com${resolvedShareSlug ? `/case-studies/${resolvedShareSlug}` : "/case-studies"}`;

  function scrollToSection(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="roacs-insight-studio">
      <AdminSidebar
        userName={userName}
        userEmail={userEmail}
        collapsible
        defaultCollapsed
      />

      <div className="roacs-insight-workspace">
        <VisualEditorTopBar
          backHref="/admin/case-studies"
          backLabel="Case Studies"
          editorTitle="Case Study Editor"
          contentId={contentId}
          itemStatus={itemStatus}
          canUndo={undoStack.length > 0}
          canRedo={redoStack.length > 0}
          onUndo={handleUndo}
          onRedo={handleRedo}
          activeLocale={activeLocale}
          onSelectLocale={(loc) => {
            setActiveLocale(loc as CaseStudyLocale);
            setOverwritePrompt(false);
          }}
          hasLocaleContent={hasLocaleContent}
          translating={translating}
          onTranslate={() => void runTranslate(false)}
          seoScore={seoStatus.seoScore}
          onOpenSeo={openSeoModal}
          onOpenInfo={() => setShowMetaModal(true)}
          infoLabel="Case Info"
          isPreviewMode={isPreviewMode}
          onTogglePreview={() => setIsPreviewMode((v) => !v)}
          shareTitle={currentDraft.title || "Untitled Case Study"}
          shareSummary={currentDraft.description || ""}
          shareLiveHref={resolvedShareSlug ? `/case-studies/${resolvedShareSlug}` : undefined}
          shareUrl={shareUrl}
          saving={saving}
          onSaveDraft={() => void handleSave("DRAFT")}
          onPublish={() => void handleSave("PUBLISHED")}
          templateOptions={[
            { value: "enterprise", label: "Enterprise AI Case Study" },
            { value: "blank", label: "Blank Case Study" },
          ]}
          onApplyTemplate={applyTemplate}
        />

        {overwritePrompt ? (
          <OverwriteTranslationBanner
            locale={activeLocale}
            onOverwrite={() => void runTranslate(true)}
            onKeep={() => setOverwritePrompt(false)}
          />
        ) : null}

        <input
          ref={coverFileInputRef}
          type="file"
          accept=".webp,.png,.jpg,.jpeg,.avif,.gif"
          style={{ display: "none" }}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) void uploadCoverPhoto(file, false);
            e.target.value = "";
          }}
        />

        <div className="roacs-insight-canvas-scroll">
          <div className={`roacs-insight-canvas ${isPreviewMode ? "is-preview" : ""}`}>
            <div className="csd-page" dir={isRtl ? "rtl" : "ltr"} lang={activeLocale}>
              <div className="csd-wrap">
                <header className="csd-hero">
                  <div className="csd-hero-top">
                    <span className="csd-back">
                      {isRtl ? (
                        <ArrowRight size={15} aria-hidden="true" />
                      ) : (
                        <ArrowLeft size={15} aria-hidden="true" />
                      )}
                      <span>{t.detail.backToAll}</span>
                    </span>

                    {!isPreviewMode ? (
                      <div className="roacs-in-slug-pill">
                        <span>URL: /case-studies/</span>
                        {editingSlugInline ? (
                          <input
                            type="text"
                            dir="ltr"
                            value={slug}
                            onChange={(e) => {
                              pushSnapshot("slug");
                              setSlug(e.target.value);
                            }}
                            onBlur={() => setEditingSlugInline(false)}
                            placeholder="auto-generated-from-title"
                            style={{
                              border: "1px solid #cbd5e1",
                              borderRadius: 4,
                              padding: "1px 6px",
                              fontSize: 11.5,
                              minWidth: 180,
                              color: "#0b1528",
                              background: "#fff",
                            }}
                            autoFocus
                          />
                        ) : (
                          <button
                            type="button"
                            onClick={() => setEditingSlugInline(true)}
                            style={{
                              border: "none",
                              background: "transparent",
                              color: "#1e3a8a",
                              fontWeight: 600,
                              cursor: "pointer",
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 4,
                              padding: 0,
                              fontSize: 11.5,
                            }}
                          >
                            <span>{resolvedShareSlug || "auto-from-title"}</span>
                            <Pencil size={11} />
                          </button>
                        )}
                      </div>
                    ) : null}
                  </div>

                  <div className="csd-hero-grid">
                    <div>
                      <div className="csd-hero-kicker">
                        {!isPreviewMode ? (
                          <input
                            type="text"
                            value={num}
                            onChange={(e) => {
                              pushSnapshot("num");
                              setNum(e.target.value);
                            }}
                            aria-label="Case Number"
                            className="roacs-in-inline-input csd-hero-num"
                            style={{ width: 68 }}
                          />
                        ) : (
                          <span className="csd-hero-num">{num}</span>
                        )}
                        <span className="csd-cat-line" aria-hidden="true" />
                        {!isPreviewMode ? (
                          <input
                            type="text"
                            value={currentDraft.category}
                            onChange={(e) =>
                              updateCurrentDraft(
                                (d) => ({ ...d, category: e.target.value }),
                                "category"
                              )
                            }
                            placeholder="CATEGORY (E.G. ENTERPRISE AI)"
                            aria-label="Category"
                            className="roacs-in-inline-input csd-cat"
                            style={{ minWidth: 210 }}
                          />
                        ) : (
                          <span className="csd-cat">{currentDraft.category}</span>
                        )}
                      </div>

                      {!isPreviewMode ? (
                        <StudioAutoTextarea
                          value={currentDraft.title}
                          onChange={(val) =>
                            updateCurrentDraft((d) => ({ ...d, title: val }), "title")
                          }
                          placeholder="Write your Case Study headline (20–68 chars)..."
                          ariaLabel="Case Study Title"
                          className="csd-title"
                          minRows={2}
                        />
                      ) : (
                        <h1 className="csd-title">
                          {currentDraft.title || "Untitled Case Study"}
                        </h1>
                      )}

                      {!isPreviewMode ? (
                        <StudioAutoTextarea
                          value={currentDraft.description}
                          onChange={(val) =>
                            updateCurrentDraft(
                              (d) => ({ ...d, description: val }),
                              "description"
                            )
                          }
                          placeholder="Write a crisp 2-line project overview & SEO summary (70–175 chars)..."
                          ariaLabel="Case Study Overview"
                          className="csd-lead"
                          minRows={2}
                        />
                      ) : (
                        <p className="csd-lead">{currentDraft.description}</p>
                      )}
                    </div>

                    {/* Right Overview Ledger */}
                    <div className="csd-hero-ledger">
                      <div className="csd-ledger-row">
                        <p className="csd-ledger-label">{t.detail.industryLabel}</p>
                        {!isPreviewMode ? (
                          <input
                            type="text"
                            value={currentDraft.industry}
                            onChange={(e) =>
                              updateCurrentDraft(
                                (d) => ({ ...d, industry: e.target.value }),
                                "industry"
                              )
                            }
                            placeholder="Industry"
                            aria-label="Industry"
                            className="roacs-in-inline-input csd-ledger-val"
                            style={{ maxWidth: 220 }}
                          />
                        ) : (
                          <p className="csd-ledger-val">{currentDraft.industry}</p>
                        )}
                      </div>

                      <div className="csd-ledger-row">
                        <p className="csd-ledger-label">{t.detail.categoryLabel}</p>
                        <p className="csd-ledger-val">
                          {currentDraft.category || "Category"}
                        </p>
                      </div>

                      <div className="csd-ledger-row">
                        <p className="csd-ledger-label">{t.detail.scopeLabel}</p>
                        <p className="csd-ledger-val">{t.detail.scopeValue}</p>
                      </div>

                      <div className="csd-ledger-row">
                        <p className="csd-ledger-label">{t.detail.statusLabel}</p>
                        <p className="csd-ledger-val">{t.detail.statusValue}</p>
                      </div>
                    </div>
                  </div>
                </header>

                {/* Cover Image */}
                <div
                  className="csd-cover"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    if (isPreviewMode) return;
                    e.preventDefault();
                    const file = e.dataTransfer.files?.[0];
                    if (file) void uploadCoverPhoto(file, false);
                  }}
                >
                  {previewCoverSrc && !coverImgBroken ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={previewCoverSrc}
                      alt={currentDraft.title || "Case study cover"}
                      onError={() => setCoverImgBroken(true)}
                      style={{ transform: "none" }}
                    />
                  ) : !isPreviewMode ? (
                    <div className="roacs-in-media-empty">
                      <ImagePlus size={28} style={{ color: "#1e3a8a" }} />
                      <div style={{ fontWeight: 700, fontSize: 14 }}>
                        {previewCoverSrc && coverImgBroken
                          ? "Cover Photo Not Found — Upload a Replacement"
                          : "Upload Case Study Cover Image (16:9)"}
                      </div>
                      <button
                        type="button"
                        disabled={uploadingCover}
                        onClick={() => coverFileInputRef.current?.click()}
                        className="roacs-in-add-section-primary"
                      >
                        {uploadingCover ? (
                          <Loader2 size={14} className="animate-spin" />
                        ) : (
                          <Upload size={14} />
                        )}
                        <span>
                          {uploadingCover ? "Uploading..." : "Choose Cover Photo"}
                        </span>
                      </button>
                    </div>
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src="/images/case-studies/cs-housing.jpg"
                      alt={currentDraft.title || "Case study"}
                      style={{ transform: "none" }}
                    />
                  )}

                  {!isPreviewMode ? (
                    <div className="roacs-in-media-toolbar">
                      <button
                        type="button"
                        disabled={uploadingCover}
                        onClick={() => coverFileInputRef.current?.click()}
                        className="roacs-in-media-pill"
                      >
                        {uploadingCover ? (
                          <Loader2 size={12} className="animate-spin" />
                        ) : (
                          <Upload size={12} />
                        )}
                        <span>{previewCoverSrc ? "Replace Photo" : "Upload Photo"}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowCoverUrlBox((v) => !v)}
                        className="roacs-in-media-pill"
                      >
                        <Link2 size={12} />
                        <span>URL</span>
                      </button>
                      {coverImageKey ? (
                        <button
                          type="button"
                          onClick={() => {
                            pushSnapshot("clear-cover", true);
                            setCoverImageKey("");
                            setCoverImgBroken(false);
                          }}
                          className="roacs-in-media-pill is-danger"
                          title="Remove photo"
                        >
                          <Trash2 size={12} />
                        </button>
                      ) : null}
                    </div>
                  ) : null}
                </div>

                {!isPreviewMode && showCoverUrlBox ? (
                  <div
                    style={{
                      marginTop: 8,
                      display: "flex",
                      gap: 8,
                      alignItems: "center",
                      fontFamily: "Inter, system-ui, sans-serif",
                    }}
                  >
                    <input
                      type="text"
                      dir="ltr"
                      value={coverImageKey}
                      onChange={(e) => {
                        pushSnapshot("cover-url");
                        setCoverImgBroken(false);
                        setCoverImageKey(e.target.value);
                      }}
                      placeholder="/images/case-studies/cs-housing.jpg"
                      style={{
                        flex: 1,
                        padding: "7px 10px",
                        fontSize: 12.5,
                        border: "1px solid #cbd5e1",
                        borderRadius: 6,
                        background: "#ffffff",
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowCoverUrlBox(false)}
                      className="roacs-in-mini-btn"
                    >
                      Done
                    </button>
                  </div>
                ) : null}

                {/* Story: Static Left Rail + Editable Right Chapters */}
                <section className="csd-story" aria-label="Case study details">
                  <div>
                    {!isPreviewMode ? (
                      <div className="roacs-in-static-badge">
                        <Lock size={11} />
                        <span>Static Chapter Rail</span>
                      </div>
                    ) : null}
                    <nav className="csd-rail" aria-label="Chapters">
                      <button
                        type="button"
                        onClick={() => scrollToSection("cs-ed-challenge")}
                        className="csd-rail-item is-active"
                      >
                        <span>01</span>
                        {t.detail.chapters[0] ?? "Challenge"}
                      </button>
                      <button
                        type="button"
                        onClick={() => scrollToSection("cs-ed-solution")}
                        className="csd-rail-item"
                      >
                        <span>02</span>
                        {t.detail.chapters[1] ?? "Architecture"}
                      </button>
                      <button
                        type="button"
                        onClick={() => scrollToSection("cs-ed-stack")}
                        className="csd-rail-item"
                      >
                        <span>03</span>
                        {t.detail.chapters[2] ?? "Capabilities"}
                      </button>
                    </nav>
                  </div>

                  <div className="csd-chapters">
                    {/* Chapter 01: Challenge */}
                    <div id="cs-ed-challenge" className="csd-chapter">
                      <p className="csd-chapter-eyebrow">
                        01 / {t.detail.challengeTitle}
                      </p>
                      <h2 className="csd-h2">{t.detail.challengeTitle}</h2>

                      {!isPreviewMode ? (
                        <StudioAutoTextarea
                          value={currentDraft.challenge}
                          onChange={(val) =>
                            updateCurrentDraft(
                              (d) => ({ ...d, challenge: val }),
                              "challenge"
                            )
                          }
                          placeholder="Describe the core client problem & engineering bottleneck..."
                          ariaLabel="Challenge description"
                          className="csd-text"
                          minRows={3}
                        />
                      ) : (
                        <p className="csd-text">{currentDraft.challenge}</p>
                      )}

                      {!isPreviewMode ? (
                        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 12 }}>
                          {currentDraft.challengePoints.map((pt, idx) => (
                            <div key={idx} className="roacs-csd-point-row">
                              <span className="roacs-csd-point-dot" aria-hidden />
                              <StudioAutoTextarea
                                value={pt}
                                onChange={(val) =>
                                  updateListField("challengePoints", idx, val)
                                }
                                placeholder={`Challenge point #${idx + 1}...`}
                                ariaLabel={`Challenge point ${idx + 1}`}
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  removeListItem("challengePoints", idx)
                                }
                                className="roacs-in-mini-btn is-danger"
                                title="Remove point"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          ))}
                          <div>
                            <button
                              type="button"
                              onClick={() => addListItem("challengePoints")}
                              className="roacs-in-add-btn"
                            >
                              <Plus size={13} />
                              <span>Add Challenge Point</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        <ul className="csd-points">
                          {currentDraft.challengePoints
                            .filter((x) => x.trim())
                            .map((pt, idx) => (
                              <li key={idx}>{pt}</li>
                            ))}
                        </ul>
                      )}
                    </div>

                    {/* Chapter 02: Architecture / Solution */}
                    <div id="cs-ed-solution" className="csd-chapter">
                      <p className="csd-chapter-eyebrow">
                        02 / {t.detail.solutionTitle}
                      </p>
                      <h2 className="csd-h2">{t.detail.solutionTitle}</h2>

                      {!isPreviewMode ? (
                        <StudioAutoTextarea
                          value={currentDraft.solution}
                          onChange={(val) =>
                            updateCurrentDraft(
                              (d) => ({ ...d, solution: val }),
                              "solution"
                            )
                          }
                          placeholder="Describe the delivered platform, architecture, and system design..."
                          ariaLabel="Solution description"
                          className="csd-text"
                          minRows={3}
                        />
                      ) : (
                        <p className="csd-text">{currentDraft.solution}</p>
                      )}

                      {!isPreviewMode ? (
                        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 12 }}>
                          {currentDraft.solutionPoints.map((pt, idx) => (
                            <div key={idx} className="roacs-csd-point-row">
                              <span className="roacs-csd-point-dot" aria-hidden />
                              <StudioAutoTextarea
                                value={pt}
                                onChange={(val) =>
                                  updateListField("solutionPoints", idx, val)
                                }
                                placeholder={`Architecture detail #${idx + 1}...`}
                                ariaLabel={`Solution point ${idx + 1}`}
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  removeListItem("solutionPoints", idx)
                                }
                                className="roacs-in-mini-btn is-danger"
                                title="Remove point"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          ))}
                          <div>
                            <button
                              type="button"
                              onClick={() => addListItem("solutionPoints")}
                              className="roacs-in-add-btn"
                            >
                              <Plus size={13} />
                              <span>Add Architecture Point</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        <ul className="csd-points">
                          {currentDraft.solutionPoints
                            .filter((x) => x.trim())
                            .map((pt, idx) => (
                              <li key={idx}>{pt}</li>
                            ))}
                        </ul>
                      )}
                    </div>

                    {/* Chapter 03: Capabilities & Tags */}
                    <div id="cs-ed-stack" className="csd-chapter">
                      <p className="csd-chapter-eyebrow">
                        03 / {t.detail.techLabel}
                      </p>
                      <h2 className="csd-h2">{t.detail.techLabel}</h2>

                      {!isPreviewMode ? (
                        <StudioAutoTextarea
                          value={currentDraft.capabilitiesText}
                          onChange={(val) =>
                            updateCurrentDraft(
                              (d) => ({ ...d, capabilitiesText: val }),
                              "cap-text"
                            )
                          }
                          placeholder="Architecture capabilities summary..."
                          ariaLabel="Capabilities description"
                          className="csd-text"
                          minRows={2}
                        />
                      ) : (
                        <p className="csd-text">
                          {currentDraft.capabilitiesText}
                        </p>
                      )}

                      {!isPreviewMode ? (
                        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 12 }}>
                          {currentDraft.capabilitiesPoints.map((pt, idx) => (
                            <div key={idx} className="roacs-csd-point-row">
                              <span className="roacs-csd-point-dot" aria-hidden />
                              <StudioAutoTextarea
                                value={pt}
                                onChange={(val) =>
                                  updateListField("capabilitiesPoints", idx, val)
                                }
                                placeholder={`Capability #${idx + 1}...`}
                                ariaLabel={`Capability ${idx + 1}`}
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  removeListItem("capabilitiesPoints", idx)
                                }
                                className="roacs-in-mini-btn is-danger"
                                title="Remove capability"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          ))}
                          <div>
                            <button
                              type="button"
                              onClick={() => addListItem("capabilitiesPoints")}
                              className="roacs-in-add-btn"
                            >
                              <Plus size={13} />
                              <span>Add Capability Bullet</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        <ul className="csd-points">
                          {currentDraft.capabilitiesPoints
                            .filter((x) => x.trim())
                            .map((pt, idx) => (
                              <li key={idx}>{pt}</li>
                            ))}
                        </ul>
                      )}

                      <div className="csd-tags">
                        {!isPreviewMode ? (
                          <>
                            {currentDraft.tags.map((tag, idx) => (
                              <span key={`${tag}-${idx}`} className="csd-tag" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                                <span>{tag}</span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateCurrentDraft(
                                      (d) => ({
                                        ...d,
                                        tags: d.tags.filter((_, i) => i !== idx),
                                      }),
                                      "del-tag",
                                      true
                                    )
                                  }
                                  className="roacs-in-tag-remove"
                                  aria-label={`Remove ${tag}`}
                                >
                                  <X size={12} />
                                </button>
                              </span>
                            ))}
                            <input
                              type="text"
                              value={newTagInput}
                              onChange={(e) => {
                                if (e.target.value.includes(",")) {
                                  addTagFromInput(e.target.value);
                                } else {
                                  setNewTagInput(e.target.value);
                                }
                              }}
                              onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                  e.preventDefault();
                                  addTagFromInput(newTagInput);
                                }
                              }}
                              placeholder="+ Add tag (Enter)"
                              aria-label="Add topic tag"
                              style={{
                                border: "1px dashed #94a3b8",
                                padding: "0.35rem 0.7rem",
                                fontSize: "0.8rem",
                                minWidth: 130,
                                background: "#ffffff",
                                fontFamily: "Inter, system-ui, sans-serif",
                              }}
                            />
                          </>
                        ) : (
                          currentDraft.tags.map((tag) => (
                            <span key={tag} className="csd-tag">
                              {tag}
                            </span>
                          ))
                        )}
                      </div>
                    </div>
                  </div>
                </section>
              </div>

              {/* Measurable Results / Outcomes Band */}
              <section className="csd-impact" aria-label="Measurable results">
                <div className="csd-wrap">
                  <div className="csd-impact-head">
                    <div>
                      <p className="csd-impact-eyebrow">{t.detail.resultsTitle}</p>
                      <h2 className="csd-impact-title">{t.detail.resultsTitle}</h2>
                    </div>

                    <span className="csd-impact-cta">
                      <span>{t.detail.ctaButton}</span>
                      {isRtl ? (
                        <ArrowUpLeft size={15} aria-hidden="true" />
                      ) : (
                        <ArrowUpRight size={15} aria-hidden="true" />
                      )}
                    </span>
                  </div>

                  <div className="csd-outcomes-list" style={{ paddingBottom: "2.5rem" }}>
                    {currentDraft.results.map((item, idx) => (
                      <div key={idx} className="csd-outcome-row">
                        <span
                          className="csd-outcome-progress"
                          style={{ transform: "scaleX(1)" }}
                          aria-hidden="true"
                        />
                        <p className="csd-outcome-num">
                          {String(idx + 1).padStart(2, "0")}
                        </p>
                        {!isPreviewMode ? (
                          <StudioAutoTextarea
                            value={item}
                            onChange={(val) =>
                              updateListField("results", idx, val)
                            }
                            placeholder={`Measured business outcome #${idx + 1}...`}
                            ariaLabel={`Outcome ${idx + 1}`}
                            className="csd-outcome-text"
                          />
                        ) : (
                          <p className="csd-outcome-text">{item}</p>
                        )}
                        {!isPreviewMode ? (
                          <div style={{ display: "inline-flex", gap: 4 }}>
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() => moveOutcomeRow(idx, -1)}
                              className="roacs-in-mini-btn"
                              title="Move up"
                            >
                              <ArrowUp size={12} />
                            </button>
                            <button
                              type="button"
                              disabled={idx === currentDraft.results.length - 1}
                              onClick={() => moveOutcomeRow(idx, 1)}
                              className="roacs-in-mini-btn"
                              title="Move down"
                            >
                              <ArrowDown size={12} />
                            </button>
                            <button
                              type="button"
                              onClick={() => removeListItem("results", idx)}
                              className="roacs-in-mini-btn is-danger"
                              title="Remove outcome"
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                        ) : (
                          <span className="csd-outcome-mark" aria-hidden="true">
                            <ArrowUpRight size={16} />
                          </span>
                        )}
                      </div>
                    ))}

                    {!isPreviewMode ? (
                      <div style={{ paddingTop: "1rem" }}>
                        <button
                          type="button"
                          onClick={() => addListItem("results")}
                          className="roacs-in-add-section-primary"
                        >
                          <Plus size={14} />
                          <span>Add Result / Outcome Row</span>
                        </button>
                      </div>
                    ) : null}
                  </div>
                </div>
              </section>

              {/* Static Next Case Study Teaser Preview */}
              {nextTeaserStudy ? (() => {
                const locNext = nextTeaserStudy.translations?.[activeLocale];
                const nextTitle = locNext?.title || nextTeaserStudy.title;
                const nextDesc = locNext?.description || nextTeaserStudy.description;
                return (
                  <section className="csd-next-section" aria-label="Next case study preview">
                    <div className="csd-wrap">
                      <div className="csd-next-card" style={{ cursor: "default" }}>
                        <div>
                          <p className="csd-next-label">
                            <span>{t.detail.nextStudy} (Auto Preview)</span>
                            {isRtl ? (
                              <ArrowLeft size={15} aria-hidden="true" />
                            ) : (
                              <ArrowRight size={15} aria-hidden="true" />
                            )}
                          </p>
                          <h2 className="csd-next-title">{nextTitle}</h2>
                          <p className="csd-text">{nextDesc}</p>
                        </div>
                        <div className="csd-next-media">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={nextTeaserStudy.image || "/images/case-studies/cs-housing.jpg"}
                            alt={nextTitle}
                          />
                        </div>
                      </div>
                    </div>
                  </section>
                );
              })() : null}
            </div>
          </div>
        </div>
      </div>

      {/* Case Info Modal */}
      {showMetaModal ? (
        <div
          className="roacs-insight-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Case Info"
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(16, 29, 53, 0.55)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 90,
            padding: 16,
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: 540,
              background: "#fff",
              borderRadius: 10,
              padding: 20,
              boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
              display: "flex",
              flexDirection: "column",
              gap: 12,
              maxHeight: "88vh",
              overflowY: "auto",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <strong style={{ fontSize: 14, color: "#101d35" }}>
                Case Study Settings ({activeLocale.toUpperCase()})
              </strong>
              <button
                type="button"
                onClick={() => setShowMetaModal(false)}
                style={{ border: "none", background: "transparent", cursor: "pointer", color: "#64748b" }}
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>

            <div className="roacs-in-modal-grid-2">
              <label className="roacs-admin-field">
                <span className="roacs-admin-label">URL Slug (Shared)</span>
                <input
                  className="roacs-admin-input"
                  dir="ltr"
                  value={slug}
                  onChange={(e) => {
                    pushSnapshot("modal-slug");
                    setSlug(e.target.value);
                  }}
                />
              </label>

              <label className="roacs-admin-field">
                <span className="roacs-admin-label">Status</span>
                <select
                  className="roacs-admin-select"
                  value={itemStatus}
                  onChange={(e) => setItemStatus(e.target.value as ContentStatus)}
                >
                  <option value="DRAFT">Draft</option>
                  <option value="PUBLISHED">Published</option>
                  <option value="ARCHIVED">Archived</option>
                </select>
              </label>
            </div>

            <div className="roacs-in-modal-grid-3">
              <label className="roacs-admin-field">
                <span className="roacs-admin-label">Case #</span>
                <input
                  className="roacs-admin-input"
                  value={num}
                  onChange={(e) => setNum(e.target.value)}
                />
              </label>
              <label className="roacs-admin-field">
                <span className="roacs-admin-label">Category</span>
                <input
                  className="roacs-admin-input"
                  value={currentDraft.category}
                  onChange={(e) =>
                    updateCurrentDraft(
                      (d) => ({ ...d, category: e.target.value }),
                      "modal-cat"
                    )
                  }
                />
              </label>
              <label className="roacs-admin-field">
                <span className="roacs-admin-label">Industry</span>
                <input
                  className="roacs-admin-input"
                  value={currentDraft.industry}
                  onChange={(e) =>
                    updateCurrentDraft(
                      (d) => ({ ...d, industry: e.target.value }),
                      "modal-ind"
                    )
                  }
                />
              </label>
            </div>

            <label className="roacs-admin-field">
              <span className="roacs-admin-label">Tags (comma separated)</span>
              <input
                className="roacs-admin-input"
                value={currentDraft.tags.join(", ")}
                onChange={(e) =>
                  updateCurrentDraft(
                    (d) => ({
                      ...d,
                      tags: e.target.value
                        .split(",")
                        .map((x) => x.trim())
                        .filter(Boolean),
                    }),
                    "modal-tags"
                  )
                }
              />
            </label>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
              <button
                type="button"
                onClick={() => setShowMetaModal(false)}
                className="roacs-admin-btn roacs-admin-btn-primary roacs-admin-btn-sm"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {showSeoModal ? (
        <QuickSeoFixModal
          draft={seoDraft}
          readyLocales={readyLocales}
          summaryFieldLabel="2. Case Overview Summary (70–175 chars)"
          uploadingCover={uploadingCover}
          saving={saving}
          canUndo={seoUndoStack.length > 0}
          canRedo={seoRedoStack.length > 0}
          onUndo={() => {
            if (seoUndoStack.length === 0) return;
            const prev = seoUndoStack[seoUndoStack.length - 1];
            setSeoRedoStack((r) => [...r, seoDraft]);
            setSeoUndoStack((u) => u.slice(0, -1));
            setSeoDraft(prev);
          }}
          onRedo={() => {
            if (seoRedoStack.length === 0) return;
            const next = seoRedoStack[seoRedoStack.length - 1];
            setSeoUndoStack((u) => [...u, seoDraft]);
            setSeoRedoStack((r) => r.slice(0, -1));
            setSeoDraft(next);
          }}
          onChangeDraft={updateSeoDraft}
          onUploadCover={(file) => void uploadCoverPhoto(file, true)}
          onClose={() => setShowSeoModal(false)}
          onApply={applySeoModalToEditor}
          onApplyAndPublish={() => {
            const updatedMap = applySeoModalToEditor();
            void handleSave("PUBLISHED", updatedMap, seoDraft.coverImageKey);
          }}
        />
      ) : null}

      <StudioToastBanner
        banner={statusBanner}
        onDismiss={() => setStatusBanner(null)}
      />
    </div>
  );
}
