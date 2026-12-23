"use client";

import React, { useEffect, useRef, useState } from "react";
import { registerOverlayPortal, type RichText } from "@puckeditor/core";
import { Check, Copy, ImagePlus, Loader2, Upload } from "lucide-react";

export interface CanvasImageUploadContextValue {
  uploadBlockImage?: (
    componentId: string,
    propPath: string,
    file: File
  ) => Promise<void>;
  uploadRootImage?: (propPath: string, file: File) => Promise<void>;
  patchBlockProps?: (
    componentId: string,
    updater: (prev: Record<string, unknown>) => Record<string, unknown>
  ) => void;
}

export const CanvasImageUploadContext =
  React.createContext<CanvasImageUploadContextValue>({});

export function useRegisterPortalEl<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return registerOverlayPortal(el, { disableDragOnFocus: true });
  }, []);
  return ref;
}

export function InlineCanvasInput({
  value,
  placeholder,
  multiline = false,
  onCommit,
  className = "",
  style,
  dir,
}: {
  value: string;
  placeholder?: string;
  multiline?: boolean;
  onCommit: (next: string) => void;
  className?: string;
  style?: React.CSSProperties;
  dir?: "ltr" | "rtl";
}) {
  const inputRef = useRegisterPortalEl<HTMLInputElement>();
  const areaRef = useRegisterPortalEl<HTMLTextAreaElement>();
  const [draftState, setDraftState] = useState<{ base: string; text: string }>({
    base: value,
    text: value,
  });
  const draft = draftState.base === value ? draftState.text : value;

  function commitIfChanged(nextVal: string) {
    if (nextVal !== value) {
      onCommit(nextVal);
    }
  }

  if (multiline) {
    return (
      <textarea
        ref={areaRef}
        value={draft}
        dir={dir}
        placeholder={placeholder}
        rows={Math.max(2, Math.min(10, draft.split("\n").length))}
        onChange={(e) =>
          setDraftState({ base: value, text: e.target.value })
        }
        onBlur={() => commitIfChanged(draft)}
        onClick={(e) => e.stopPropagation()}
        onDoubleClick={(e) => {
          e.stopPropagation();
          areaRef.current?.focus();
        }}
        className={`roacs-canvas-inline-textarea ${className}`}
        style={style}
      />
    );
  }

  return (
    <input
      ref={inputRef}
      type="text"
      value={draft}
      dir={dir}
      placeholder={placeholder}
      onChange={(e) => setDraftState({ base: value, text: e.target.value })}
      onBlur={() => commitIfChanged(draft)}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          commitIfChanged(draft);
          inputRef.current?.blur();
        }
      }}
      onClick={(e) => e.stopPropagation()}
      onDoubleClick={(e) => {
        e.stopPropagation();
        inputRef.current?.focus();
      }}
      className={`roacs-canvas-inline-input ${className}`}
      style={style}
    />
  );
}

export function CanvasActionButton({
  children,
  onClick,
  className = "roacs-canvas-mini-btn",
  title,
}: {
  children: React.ReactNode;
  onClick: () => void;
  className?: string;
  title?: string;
}) {
  const ref = useRegisterPortalEl<HTMLButtonElement>();
  return (
    <button
      ref={ref}
      type="button"
      title={title}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onClick();
      }}
    >
      {children}
    </button>
  );
}

export function toVideoEmbedUrl(raw: string): string | null {
  const url = (raw || "").trim();
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
  );
  if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}`;
  const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch) return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
  return null;
}

export function resolveImageSrc(raw: string | undefined): string {
  const val = (raw || "").trim();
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

export function CanvasImageFrame({
  src,
  alt,
  className = "bav-block-img",
  style,
  isEditing,
  componentId,
  propPath,
  isRoot = false,
  emptyTitle = "Upload Photo",
  emptyHint = "Click here or drag & drop an image (JPG, PNG, WebP)",
}: {
  src?: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  isEditing?: boolean;
  componentId?: string;
  propPath: string;
  isRoot?: boolean;
  emptyTitle?: string;
  emptyHint?: string;
}) {
  const { uploadBlockImage, uploadRootImage } = React.useContext(
    CanvasImageUploadContext
  );
  const fileInputRef = useRef<HTMLInputElement>(null);
  const portalRef = useRegisterPortalEl<HTMLDivElement>();
  const btnPortalRef = useRegisterPortalEl<HTMLButtonElement>();
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [brokenSrc, setBrokenSrc] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const resolvedSrc = resolveImageSrc(src);
  const imgBroken = Boolean(resolvedSrc && brokenSrc === resolvedSrc);
  const canUpload = Boolean(
    isEditing && ((isRoot && uploadRootImage) || (componentId && uploadBlockImage))
  );

  async function processFile(file: File | undefined) {
    if (!file || !canUpload) return;
    setErrorMsg("");
    setUploading(true);
    try {
      if (isRoot && uploadRootImage) {
        await uploadRootImage(propPath, file);
      } else if (componentId && uploadBlockImage) {
        await uploadBlockImage(componentId, propPath, file);
      }
      setBrokenSrc(null);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  function handleDrop(e: React.DragEvent) {
    if (!canUpload) return;
    const file = e.dataTransfer?.files?.[0];
    if (file && file.type.startsWith("image/")) {
      e.preventDefault();
      e.stopPropagation();
      setDragOver(false);
      void processFile(file);
    }
  }

  const showPlaceholder = !resolvedSrc || imgBroken;

  if (showPlaceholder && !canUpload) {
    return null;
  }

  if (showPlaceholder && canUpload) {
    return (
      <div
        ref={portalRef}
        onClick={(e) => {
          e.stopPropagation();
          fileInputRef.current?.click();
        }}
        onDragOver={(e) => {
          if (e.dataTransfer?.types?.includes("Files")) {
            e.preventDefault();
            setDragOver(true);
          }
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          padding: "28px 18px",
          minHeight: 140,
          background: dragOver ? "rgba(16, 29, 53, 0.06)" : "#f8fafc",
          border: `1.5px dashed ${dragOver ? "#101d35" : "#cbd5e1"}`,
          borderRadius: 6,
          color: "#475569",
          textAlign: "center",
          cursor: uploading ? "wait" : "pointer",
          transition: "all 150ms ease",
          ...style,
        }}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".webp,.png,.jpg,.jpeg,.avif,.gif"
          onChange={(e) => void processFile(e.target.files?.[0])}
          style={{ display: "none" }}
        />
        {uploading ? (
          <Loader2 size={24} className="animate-spin" style={{ color: "#101d35" }} />
        ) : (
          <ImagePlus size={24} style={{ color: "#101d35" }} />
        )}
        <div style={{ fontSize: 13, fontWeight: 700, color: "#101d35" }}>
          {uploading ? "Uploading to storage..." : emptyTitle}
        </div>
        <div style={{ fontSize: 11.5, color: "#64748b", maxWidth: 260 }}>
          {errorMsg || emptyHint}
        </div>
      </div>
    );
  }

  return (
    <div
      style={{ position: "relative" }}
      onDragOver={(e) => {
        if (canUpload && e.dataTransfer?.types?.includes("Files")) {
          e.preventDefault();
          setDragOver(true);
        }
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={resolvedSrc}
        alt={alt}
        className={className}
        style={{
          ...style,
          ...(dragOver ? { outline: "2px solid #101d35", opacity: 0.7 } : {}),
        }}
        onError={() => setBrokenSrc(resolvedSrc)}
      />

      {canUpload ? (
        <>
          <input
            ref={fileInputRef}
            type="file"
            accept=".webp,.png,.jpg,.jpeg,.avif,.gif"
            onChange={(e) => void processFile(e.target.files?.[0])}
            style={{ display: "none" }}
          />
          <button
            ref={btnPortalRef}
            type="button"
            disabled={uploading}
            onClick={(e) => {
              e.stopPropagation();
              fileInputRef.current?.click();
            }}
            style={{
              position: "absolute",
              top: 10,
              left: 10,
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
              padding: "5px 10px",
              fontSize: 11.5,
              fontWeight: 600,
              background: "rgba(16, 29, 53, 0.88)",
              color: "#ffffff",
              border: "1px solid rgba(255,255,255,0.22)",
              borderRadius: 4,
              cursor: uploading ? "wait" : "pointer",
              backdropFilter: "blur(4px)",
            }}
          >
            {uploading ? (
              <Loader2 size={12} className="animate-spin" />
            ) : (
              <Upload size={12} />
            )}
            <span>{uploading ? "Uploading..." : "Change Photo"}</span>
          </button>
        </>
      ) : null}
    </div>
  );
}

export function RichBody({
  content,
  className = "bav-p",
  style,
}: {
  content: RichText;
  className?: string;
  style?: React.CSSProperties;
}) {
  if (typeof content === "string") {
    return (
      <div
        className={className}
        style={style}
        dangerouslySetInnerHTML={{ __html: content }}
      />
    );
  }
  return (
    <div className={className} style={style}>
      {content}
    </div>
  );
}

export function PuckCopyCodeBlock({
  label,
  code,
}: {
  label: string;
  code: string;
}) {
  const [copied, setCopied] = useState(false);

  return (
    <div className="bav-code-block" dir="ltr">
      <div className="bav-code-header">
        <span className="bav-code-label">{label || "Code"}</span>
        <button
          type="button"
          className="bav-code-copy"
          onClick={() => {
            navigator.clipboard?.writeText(code || "").catch(() => {});
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
          }}
        >
          {copied ? <Check size={12} /> : <Copy size={12} />}
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function AutoTocNav({ title }: { title: React.ReactNode }) {
  const navRef = useRef<HTMLDivElement>(null);
  const [headings, setHeadings] = useState<{ id: string; text: string }[]>([]);

  useEffect(() => {
    const el = navRef.current;
    if (!el) return;
    const doc = el.ownerDocument;
    if (!doc) return;

    const scan = () => {
      const nodes = doc.querySelectorAll(
        "#bav-puck-main h2, #bav-puck-main h3, #bav-puck-main .bav-h2, #bav-puck-main .bav-h3"
      );
      const found: { id: string; text: string }[] = [];
      const seen = new Set<string>();
      nodes.forEach((node, idx) => {
        const text = (node.textContent || "").trim();
        if (!text) return;
        let id = node.getAttribute("id");
        if (!id) {
          id = `puck-sec-${idx}`;
          node.setAttribute("id", id);
        }
        if (seen.has(id)) return;
        seen.add(id);
        found.push({ id, text });
      });
      setHeadings((prev) =>
        prev.length === found.length &&
        prev.every((p, i) => p.id === found[i].id && p.text === found[i].text)
          ? prev
          : found
      );
    };

    scan();
    const container = doc.getElementById("bav-puck-main");
    if (!container) return;
    const observer = new MutationObserver(scan);
    observer.observe(container, {
      childList: true,
      subtree: true,
      characterData: true,
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={navRef} className="bav-sb-card">
      <h4 className="bav-side-title">{title || "On This Page"}</h4>
      {headings.length > 0 ? (
        <ul className="bav-sb-toc">
          {headings.map((h) => (
            <li key={h.id}>
              <a href={`#${h.id}`}>{h.text}</a>
            </li>
          ))}
        </ul>
      ) : (
        <div style={{ fontSize: 12.5, color: "#64748b", lineHeight: 1.5 }}>
          Headings added on the canvas will appear here automatically.
        </div>
      )}
    </div>
  );
}
