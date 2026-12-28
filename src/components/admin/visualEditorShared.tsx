"use client";

import React, { useEffect, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Eye,
  Globe,
  Languages,
  Loader2,
  Redo2,
  Save,
  SlidersHorizontal,
  Sparkles,
  Undo2,
  Upload,
  X,
} from "lucide-react";
import { BlogShareMenu } from "@/components/blog/BlogShareMenu";
import {
  computeItemSeoScore,
  suggestTrimmedSummary,
  suggestTrimmedTitle,
} from "@/lib/admin/seoScore";
import type { ContentLocale, ContentStatus } from "@/lib/content/types";

export const STUDIO_LOCALES: {
  code: ContentLocale;
  label: string;
  rtl?: boolean;
}[] = [
  { code: "en", label: "EN" },
  { code: "fr", label: "FR" },
  { code: "es", label: "ES" },
  { code: "ar", label: "AR", rtl: true },
];

const emptySubscribe = () => () => {};
export function useStudioIsClient(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export function getStudioMediaPreviewUrl(key: string): string {
  const val = key.trim();
  if (!val) return "";
  if (
    val.startsWith("http://") ||
    val.startsWith("https://") ||
    val.startsWith("/") ||
    val.startsWith("data:")
  ) {
    return val;
  }
  return `/api/media/${val.replace(/^\/+/, "")}`;
}

export function StudioAutoTextarea({
  value,
  onChange,
  placeholder,
  className = "",
  dir,
  disabled = false,
  minRows = 1,
  id,
  ariaLabel,
}: {
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
  className?: string;
  dir?: "ltr" | "rtl";
  disabled?: boolean;
  minRows?: number;
  id?: string;
  ariaLabel?: string;
}) {
  const ref = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [value, minRows]);

  return (
    <textarea
      ref={ref}
      id={id}
      rows={minRows}
      dir={dir}
      value={value}
      disabled={disabled}
      aria-label={ariaLabel}
      placeholder={placeholder}
      onChange={(e) => {
        onChange(e.target.value);
        e.currentTarget.style.height = "auto";
        e.currentTarget.style.height = `${e.currentTarget.scrollHeight}px`;
      }}
      className={`roacs-in-inline-area ${className}`}
    />
  );
}

export function VisualEditorTopBar({
  backHref,
  backLabel,
  editorTitle,
  contentId,
  itemStatus,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  activeLocale,
  onSelectLocale,
  hasLocaleContent,
  translating,
  onTranslate,
  seoScore,
  onOpenSeo,
  onOpenInfo,
  infoLabel = "Settings",
  isPreviewMode,
  onTogglePreview,
  shareTitle,
  shareSummary,
  shareLiveHref,
  shareUrl,
  saving,
  onSaveDraft,
  onPublish,
  templateOptions,
  onApplyTemplate,
}: {
  backHref: string;
  backLabel: string;
  editorTitle: string;
  contentId: string | null;
  itemStatus: ContentStatus;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  activeLocale: ContentLocale;
  onSelectLocale: (loc: ContentLocale) => void;
  hasLocaleContent: Record<ContentLocale, boolean>;
  translating: boolean;
  onTranslate: () => void;
  seoScore: number;
  onOpenSeo: () => void;
  onOpenInfo: () => void;
  infoLabel?: string;
  isPreviewMode: boolean;
  onTogglePreview: () => void;
  shareTitle: string;
  shareSummary: string;
  shareLiveHref?: string;
  shareUrl: string;
  saving: boolean;
  onSaveDraft: () => void;
  onPublish: () => void;
  templateOptions?: { value: string; label: string }[];
  onApplyTemplate?: (value: string) => void;
}) {
  return (
    <div className="roacs-puck-topbar">
      <div className="roacs-puck-topbar-left">
        <Link href={backHref} className="roacs-puck-tool-btn" title={`Back to ${backLabel}`}>
          <ArrowLeft size={13} />
          <span>{backLabel}</span>
        </Link>

        <strong className="roacs-puck-topbar-title">{editorTitle}</strong>

        <span className={`roacs-puck-status-dot ${contentId ? "is-saved" : ""}`}>
          {!contentId
            ? "New Draft"
            : itemStatus === "PUBLISHED"
              ? "Published"
              : itemStatus === "ARCHIVED"
                ? "Archived"
                : "Saved Draft"}
        </span>

        <span className="roacs-puck-topbar-sep" aria-hidden="true" />

        {templateOptions && onApplyTemplate ? (
          <select
            aria-label="Choose a starter layout"
            value=""
            className="roacs-puck-select"
            onChange={(e) => {
              if (e.target.value) onApplyTemplate(e.target.value);
            }}
          >
            <option value="">Templates...</option>
            {templateOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        ) : null}

        <button
          type="button"
          disabled={!canUndo}
          onClick={onUndo}
          className="roacs-puck-vc-btn"
          title="Undo"
          aria-label="Undo"
        >
          <Undo2 size={14} />
        </button>
        <button
          type="button"
          disabled={!canRedo}
          onClick={onRedo}
          className="roacs-puck-vc-btn"
          title="Redo"
          aria-label="Redo"
        >
          <Redo2 size={14} />
        </button>
      </div>

      <div className="roacs-puck-topbar-right">
        <div
          className="roacs-puck-lang-tabs"
          role="tablist"
          aria-label="Content Language"
        >
          {STUDIO_LOCALES.map((loc) => {
            const active = loc.code === activeLocale;
            const ready = hasLocaleContent[loc.code];
            return (
              <button
                key={loc.code}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectLocale(loc.code)}
                className={`roacs-puck-lang-btn ${active ? "active" : ""}`}
                title={
                  ready ? `${loc.label} ready` : `${loc.label} not translated yet`
                }
              >
                {loc.label}
                {ready ? (
                  <span className="roacs-in-lang-dot" aria-hidden="true" />
                ) : null}
              </button>
            );
          })}
        </div>

        {activeLocale !== "en" ? (
          <button
            type="button"
            disabled={translating}
            onClick={onTranslate}
            className="roacs-puck-tool-btn is-accent"
          >
            {translating ? (
              <Loader2 size={12} className="animate-spin" />
            ) : (
              <Languages size={12} />
            )}
            <span>{translating ? "Translating..." : "Translate"}</span>
          </button>
        ) : null}

        <span className="roacs-puck-topbar-sep" aria-hidden="true" />

        <button
          type="button"
          onClick={onOpenSeo}
          className="roacs-puck-tool-btn"
          style={{
            borderColor: seoScore < 100 ? "#f59e0b" : "#16a34a",
            color: seoScore < 100 ? "#92400e" : "#166534",
            background: seoScore < 100 ? "#fffbeb" : "#f0fdf4",
            fontWeight: 700,
          }}
          title="Open SEO field guide & quick fix"
        >
          <span>SEO {seoScore}/100</span>
        </button>

        <button
          type="button"
          onClick={onOpenInfo}
          className="roacs-puck-tool-btn"
          title="Edit slug, tags & settings"
        >
          <SlidersHorizontal size={12} />
          <span>{infoLabel}</span>
        </button>

        <button
          type="button"
          onClick={onTogglePreview}
          className="roacs-puck-tool-btn"
          style={
            isPreviewMode
              ? {
                  background: "#101d35",
                  color: "#ffffff",
                  borderColor: "#101d35",
                }
              : undefined
          }
          title="Toggle clean public preview mode"
        >
          <Eye size={12} />
          <span>{isPreviewMode ? "Back to Edit" : "Preview"}</span>
        </button>

        <BlogShareMenu
          variant="editor"
          buttonLabel="Share"
          title={shareTitle || "Untitled"}
          summary={shareSummary || ""}
          isDraft={itemStatus !== "PUBLISHED"}
          liveHref={shareLiveHref}
          url={shareUrl}
        />

        <button
          type="button"
          disabled={saving}
          onClick={onSaveDraft}
          className="roacs-puck-tool-btn"
        >
          {saving ? (
            <Loader2 size={12} className="animate-spin" />
          ) : (
            <Save size={12} />
          )}
          <span>{saving ? "Saving..." : "Save Draft"}</span>
        </button>

        <button
          type="button"
          disabled={saving}
          onClick={onPublish}
          className="roacs-puck-tool-btn is-primary"
        >
          {saving ? (
            <Loader2 size={12} className="animate-spin" />
          ) : (
            <Globe size={12} />
          )}
          <span>{saving ? "Publishing..." : "Publish"}</span>
        </button>
      </div>
    </div>
  );
}

export function OverwriteTranslationBanner({
  locale,
  onOverwrite,
  onKeep,
}: {
  locale: ContentLocale;
  onOverwrite: () => void;
  onKeep: () => void;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 8,
        padding: "6px 14px",
        background: "#fffbeb",
        borderBottom: "1px solid #fde68a",
        fontSize: 12,
        color: "#92400e",
        fontFamily: "Inter, system-ui, sans-serif",
      }}
    >
      <span>
        {locale.toUpperCase()} already has content. Overwrite with a fresh translation from EN?
      </span>
      <div style={{ display: "flex", gap: 6 }}>
        <button
          type="button"
          onClick={onOverwrite}
          style={{
            padding: "4px 10px",
            fontSize: 11.5,
            fontWeight: 600,
            background: "#a81010",
            color: "#fff",
            border: "none",
            borderRadius: 4,
            cursor: "pointer",
          }}
        >
          Yes, Translate &amp; Overwrite
        </button>
        <button
          type="button"
          onClick={onKeep}
          style={{
            padding: "4px 10px",
            fontSize: 11.5,
            background: "#fff",
            border: "1px solid #cbd5e1",
            borderRadius: 4,
            cursor: "pointer",
          }}
        >
          Keep Manual Edits
        </button>
      </div>
    </div>
  );
}

export function StudioToastBanner({
  banner,
  onDismiss,
}: {
  banner: { kind: "success" | "error"; text: string } | null;
  onDismiss: () => void;
}) {
  if (!banner) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className={`roacs-puck-toast ${
        banner.kind === "success" ? "is-success" : "is-error"
      }`}
    >
      {banner.kind === "success" ? (
        <CheckCircle2 size={15} className="roacs-puck-toast-icon" />
      ) : (
        <AlertCircle size={15} className="roacs-puck-toast-icon" />
      )}
      <span className="roacs-puck-toast-text">{banner.text}</span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="roacs-puck-toast-close"
      >
        <X size={13} />
      </button>
    </div>
  );
}

export interface SharedSeoDraft {
  title: string;
  subtitle: string;
  excerpt: string;
  tagsCsv: string;
  coverImageKey: string;
}

export function QuickSeoFixModal({
  draft,
  readyLocales,
  summaryFieldLabel = "2. 2-Line Summary (Excerpt)",
  uploadingCover,
  saving,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onChangeDraft,
  onUploadCover,
  onClose,
  onApply,
  onApplyAndPublish,
}: {
  draft: SharedSeoDraft;
  readyLocales: ContentLocale[];
  summaryFieldLabel?: string;
  uploadingCover: boolean;
  saving: boolean;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onChangeDraft: (patch: Partial<SharedSeoDraft>, key: string, force?: boolean) => void;
  onUploadCover: (file: File) => void;
  onClose: () => void;
  onApply: () => void;
  onApplyAndPublish: () => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const tagList = draft.tagsCsv
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean);
  const seo = computeItemSeoScore({
    title: draft.title,
    excerpt: draft.excerpt,
    coverImageKey: draft.coverImageKey || null,
    tagsCount: tagList.length,
    locales: readyLocales,
  });

  const suggestedTitleFix = !seo.checks.hasGoodTitle
    ? suggestTrimmedTitle(draft.title)
    : null;
  const suggestedSummaryFix = !seo.checks.hasSummary
    ? suggestTrimmedSummary(draft.excerpt)
    : null;

  return (
    <div
      className="roacs-insight-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Quick SEO Fix"
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(16, 29, 53, 0.52)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 92,
        padding: 16,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 640,
          background: "#ffffff",
          borderRadius: 14,
          padding: 22,
          boxShadow: "0 24px 60px rgba(0,0,0,0.28)",
          display: "flex",
          flexDirection: "column",
          gap: 14,
          maxHeight: "90vh",
          overflowY: "auto",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 12,
          }}
        >
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                flexWrap: "wrap",
              }}
            >
              <strong style={{ fontSize: 15.5, color: "#101d35" }}>
                Quick SEO Fix — Score: {seo.seoScore}/100
              </strong>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  padding: "2px 8px",
                  borderRadius: 999,
                  background: seo.seoScore === 100 ? "#f0fdf4" : "#fffbeb",
                  color: seo.seoScore === 100 ? "#15803d" : "#b45309",
                  border: `1px solid ${seo.seoScore === 100 ? "#bbf7d0" : "#fde68a"}`,
                }}
              >
                {seo.issues.length === 0
                  ? "All Checks Pass"
                  : `${seo.issues.length} issue${seo.issues.length === 1 ? "" : "s"}`}
              </span>
            </div>
            <div style={{ fontSize: 12, color: "#64748b", marginTop: 3 }}>
              Optimize Google Headline, 2-Line Summary, Cover Photo, Tags &amp; Languages cleanly.
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <button
              type="button"
              disabled={!canUndo}
              onClick={onUndo}
              className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
              style={{ padding: "5px 8px", opacity: !canUndo ? 0.45 : 1 }}
              aria-label="Undo"
            >
              <Undo2 size={14} />
            </button>
            <button
              type="button"
              disabled={!canRedo}
              onClick={onRedo}
              className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
              style={{ padding: "5px 8px", opacity: !canRedo ? 0.45 : 1 }}
              aria-label="Redo"
            >
              <Redo2 size={14} />
            </button>
            <button
              type="button"
              onClick={onClose}
              style={{
                border: "none",
                background: "transparent",
                cursor: "pointer",
                color: "#64748b",
                padding: 6,
              }}
              aria-label="Close"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {seo.issues.length > 0 ? (
          <div
            style={{
              padding: "10px 12px",
              borderRadius: 10,
              background: "#fffbeb",
              border: "1px solid #fde68a",
              display: "flex",
              flexDirection: "column",
              gap: 5,
            }}
          >
            <div
              style={{
                fontSize: 11.5,
                fontWeight: 700,
                color: "#92400e",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <AlertCircle size={14} />
              <span>Detected SEO Checks ({seo.issues.length})</span>
            </div>
            <ul
              style={{
                margin: 0,
                paddingLeft: 18,
                fontSize: 12,
                color: "#78350f",
                display: "flex",
                flexDirection: "column",
                gap: 3,
              }}
            >
              {seo.issues.map((txt, idx) => (
                <li key={idx}>{txt}</li>
              ))}
            </ul>
          </div>
        ) : (
          <div
            style={{
              padding: "10px 12px",
              borderRadius: 10,
              background: "#f0fdf4",
              border: "1px solid #bbf7d0",
              fontSize: 12,
              fontWeight: 600,
              color: "#15803d",
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <CheckCircle2 size={15} />
            <span>
              All Google Title, Summary, Cover Photo, Tags &amp; Language checks pass cleanly.
            </span>
          </div>
        )}

        <label className="roacs-admin-field">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span className="roacs-admin-label">1. Headline (Google H1 Title)</span>
            <span
              style={{
                fontSize: 11.5,
                fontWeight: 700,
                color: seo.checks.hasGoodTitle ? "#15803d" : "#b45309",
              }}
            >
              {seo.titleLen} / 20–68 chars {seo.checks.hasGoodTitle ? "✓" : "— adjust"}
            </span>
          </div>
          <input
            className="roacs-admin-input"
            value={draft.title}
            onChange={(e) => onChangeDraft({ title: e.target.value }, "title")}
            placeholder="Write a clear headline..."
          />
          {suggestedTitleFix ? (
            <button
              type="button"
              onClick={() =>
                onChangeDraft({ title: suggestedTitleFix }, "title", true)
              }
              style={{
                marginTop: 4,
                alignSelf: "flex-start",
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                padding: "4px 9px",
                fontSize: 11.5,
                fontWeight: 600,
                borderRadius: 6,
                border: "1px solid #fde68a",
                background: "#fffbeb",
                color: "#92400e",
                cursor: "pointer",
              }}
            >
              <Sparkles size={12} />
              <span>Auto-trim to {suggestedTitleFix.length} chars</span>
            </button>
          ) : null}
        </label>

        <label className="roacs-admin-field">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span className="roacs-admin-label">{summaryFieldLabel}</span>
            <span
              style={{
                fontSize: 11.5,
                fontWeight: 700,
                color: seo.checks.hasSummary ? "#15803d" : "#b45309",
              }}
            >
              {seo.excerptLen} / 70–175 chars{" "}
              {seo.checks.hasSummary ? "✓" : "— adjust"}
            </span>
          </div>
          <textarea
            rows={3}
            className="roacs-admin-textarea"
            value={draft.excerpt}
            onChange={(e) => onChangeDraft({ excerpt: e.target.value }, "excerpt")}
            placeholder="Concise 70–175 char Google & overview summary..."
          />
          {suggestedSummaryFix ? (
            <button
              type="button"
              onClick={() =>
                onChangeDraft({ excerpt: suggestedSummaryFix }, "excerpt", true)
              }
              style={{
                marginTop: 4,
                alignSelf: "flex-start",
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                padding: "4px 9px",
                fontSize: 11.5,
                fontWeight: 600,
                borderRadius: 6,
                border: "1px solid #fde68a",
                background: "#fffbeb",
                color: "#92400e",
                cursor: "pointer",
              }}
            >
              <Sparkles size={12} />
              <span>Auto-trim to {suggestedSummaryFix.length} chars</span>
            </button>
          ) : null}
        </label>

        <div className="roacs-admin-field">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span className="roacs-admin-label">3. Cover Image</span>
            <button
              type="button"
              disabled={uploadingCover}
              onClick={() => fileRef.current?.click()}
              className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
            >
              {uploadingCover ? (
                <Loader2 size={12} className="animate-spin" />
              ) : (
                <Upload size={12} />
              )}
              <span>{uploadingCover ? "Uploading..." : "Upload Photo"}</span>
            </button>
          </div>
          <input
            ref={fileRef}
            type="file"
            accept=".webp,.png,.jpg,.jpeg,.avif,.gif"
            style={{ display: "none" }}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) onUploadCover(file);
              e.target.value = "";
            }}
          />
          <input
            className="roacs-admin-input"
            dir="ltr"
            value={draft.coverImageKey}
            onChange={(e) =>
              onChangeDraft({ coverImageKey: e.target.value }, "cover")
            }
            placeholder="/images/... or cover.webp"
          />
        </div>

        <label className="roacs-admin-field">
          <span className="roacs-admin-label">4. Topic Tags (comma separated)</span>
          <input
            className="roacs-admin-input"
            value={draft.tagsCsv}
            onChange={(e) => onChangeDraft({ tagsCsv: e.target.value }, "tags")}
            placeholder="ai, cloud, software"
          />
        </label>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 8,
            marginTop: 4,
            flexWrap: "wrap",
          }}
        >
          <button
            type="button"
            onClick={onApply}
            className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
          >
            Apply to Editor
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={onApplyAndPublish}
            className="roacs-admin-btn roacs-admin-btn-primary roacs-admin-btn-sm"
          >
            {saving ? (
              <Loader2 size={13} className="animate-spin" />
            ) : (
              <Globe size={13} />
            )}
            <span>Save &amp; Publish All 4 Languages</span>
          </button>
        </div>
      </div>
    </div>
  );
}
