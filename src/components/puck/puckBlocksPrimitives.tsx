"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  FieldLabel,
  registerOverlayPortal,
  type CustomField,
  type RichText,
} from "@puckeditor/core";
import {
  Check,
  Copy,
  GripVertical,
  ImagePlus,
  Loader2,
  Plus,
  Upload,
} from "lucide-react";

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
  patchRootProps?: (
    updater: (prev: Record<string, unknown>) => Record<string, unknown>
  ) => void;
  insertIntoZone?: (
    componentId: string,
    slotProp: string,
    componentType: string
  ) => void;
}

interface ResizeSurfaceActions {
  startHorizontalDrag: (startX: number) => void;
}

const ResizeSurfaceContext = React.createContext<ResizeSurfaceActions | null>(
  null
);

export const CanvasImageUploadContext =
  React.createContext<CanvasImageUploadContextValue>({});

export interface BlogLiveChromeContextValue {
  topBackSlot?: React.ReactNode;
  shareSlot?: React.ReactNode;
  bottomNavSlot?: React.ReactNode;
  progressSlot?: React.ReactNode;
}

export const BlogLiveChromeContext =
  React.createContext<BlogLiveChromeContextValue>({});

export function useRegisterPortalEl<T extends HTMLElement>(disableDrag = false) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return registerOverlayPortal(
      el,
      disableDrag ? { disableDrag: true } : { disableDragOnFocus: true }
    );
  }, [disableDrag]);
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
  size,
}: {
  value: string;
  placeholder?: string;
  multiline?: boolean;
  onCommit: (next: string) => void;
  className?: string;
  style?: React.CSSProperties;
  dir?: "ltr" | "rtl";
  size?: number;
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
      size={size}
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
  const parentResize = React.useContext(ResizeSurfaceContext);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const portalRef = useRegisterPortalEl<HTMLDivElement>();
  const btnPortalRef = useRegisterPortalEl<HTMLButtonElement>();
  const imgSurfaceRef = useRegisterPortalEl<HTMLDivElement>(false);
  const startDragRef = useRef<((startX: number) => void) | undefined>(
    parentResize?.startHorizontalDrag
  );
  useEffect(() => {
    startDragRef.current = parentResize?.startHorizontalDrag;
  }, [parentResize?.startHorizontalDrag]);
  const lastTapRef = useRef<{ time: number; x: number; y: number } | null>(null);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [brokenSrc, setBrokenSrc] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const resolvedSrc = resolveImageSrc(src);
  const imgBroken = Boolean(resolvedSrc && brokenSrc === resolvedSrc);
  const canUpload = Boolean(
    isEditing && ((isRoot && uploadRootImage) || (componentId && uploadBlockImage))
  );
  const showPlaceholder = !resolvedSrc || imgBroken;

  useEffect(() => {
    const el = imgSurfaceRef.current;
    if (!el || !isEditing || showPlaceholder) return;

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      const tgt = e.target as Element | null;
      if (tgt?.closest("button, input, a")) return;
      const startFn = startDragRef.current;
      if (!startFn) return;

      const now = Date.now();
      const prev = lastTapRef.current;
      const isDoubleTap =
        e.detail >= 2 ||
        (prev !== null &&
          now - prev.time <= 420 &&
          Math.hypot(e.clientX - prev.x, e.clientY - prev.y) < 16);

      if (isDoubleTap) {
        lastTapRef.current = null;
        e.preventDefault();
        e.stopPropagation();
        startFn(e.clientX);
      } else {
        lastTapRef.current = { time: now, x: e.clientX, y: e.clientY };
      }
    };

    el.addEventListener("pointerdown", onPointerDown, { capture: true });
    return () => {
      el.removeEventListener("pointerdown", onPointerDown, { capture: true });
    };
  }, [imgSurfaceRef, isEditing, showPlaceholder]);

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
      ref={isEditing ? imgSurfaceRef : undefined}
      className={isEditing ? "roacs-img-resize-surface" : undefined}
      title={
        isEditing && parentResize
          ? "Drag edge/corner or double-tap & hold mouse left/right to resize"
          : undefined
      }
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
        draggable={isEditing ? false : undefined}
        className={className}
        style={{
          ...style,
          ...(isEditing ? { userSelect: "none" } : {}),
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

export function clampPct(val: unknown, min = 30, max = 100, fallback = 100): number {
  const n = typeof val === "number" ? val : Number(val);
  if (!Number.isFinite(n) || n <= 0) return fallback;
  return Math.max(min, Math.min(max, Math.round(n)));
}

export function parseRatioLeftPct(ratio: string | undefined, leftWidthPct?: number): number {
  if (typeof leftWidthPct === "number" && Number.isFinite(leftWidthPct)) {
    return Math.max(20, Math.min(80, Math.round(leftWidthPct)));
  }
  const raw = (ratio || "1fr 1fr").trim();
  const parts = raw.split(/\s+/);
  if (parts.length === 2) {
    const a = parseFloat(parts[0]);
    const b = parseFloat(parts[1]);
    if (Number.isFinite(a) && Number.isFinite(b) && a + b > 0) {
      return Math.max(20, Math.min(80, Math.round((a / (a + b)) * 100)));
    }
  }
  return 50;
}

function useWidthDragController({
  outerRef,
  committedWidth,
  minWidthPct,
  maxWidthPct = 100,
  blockAlign = "left",
  onCommit,
}: {
  outerRef: React.RefObject<HTMLDivElement | null>;
  committedWidth: number;
  minWidthPct: number;
  maxWidthPct?: number;
  blockAlign?: "left" | "center" | "right";
  onCommit: (nextPct: number) => void;
}) {
  const [dragState, setDragState] = useState<{
    active: boolean;
    pct: number;
  }>({ active: false, pct: committedWidth });

  const latestRef = useRef({
    committedWidth,
    minWidthPct,
    maxWidthPct,
    blockAlign,
    onCommit,
  });
  useEffect(() => {
    latestRef.current = {
      committedWidth,
      minWidthPct,
      maxWidthPct,
      blockAlign,
      onCommit,
    };
  });

  const cleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      cleanupRef.current?.();
    };
  }, []);

  const startHorizontalDrag = useCallback(
    (startX: number) => {
      const outer = outerRef.current;
      if (!outer) return;
      const doc = outer.ownerDocument;
      if (!doc) return;

      const { committedWidth: cw } = latestRef.current;
      const containerW = outer.getBoundingClientRect().width;
      if (containerW <= 0) return;

      const startWidthPx = (cw / 100) * containerW;
      let latestPct = cw;
      setDragState({ active: true, pct: cw });

      const prevCursor = doc.body.style.cursor;
      const prevUserSelect = doc.body.style.userSelect;
      doc.body.style.cursor = "ew-resize";
      doc.body.style.userSelect = "none";

      const suppressClick = (ce: MouseEvent) => {
        ce.preventDefault();
        ce.stopPropagation();
      };
      doc.addEventListener("click", suppressClick, { capture: true });

      const onMove = (me: PointerEvent) => {
        const cfg = latestRef.current;
        const isRtl =
          doc.defaultView?.getComputedStyle(outer).direction === "rtl";
        const deltaX = me.clientX - startX;
        const baseSigned = isRtl ? -deltaX : deltaX;
        const signedDelta = cfg.blockAlign === "right" ? -baseSigned : baseSigned;
        const factor = cfg.blockAlign === "center" ? 2 : 1;
        const nextPx = startWidthPx + signedDelta * factor;
        let pct = Math.round((nextPx / containerW) * 100);
        if (pct >= cfg.maxWidthPct - 2) pct = cfg.maxWidthPct;
        pct = Math.max(cfg.minWidthPct, Math.min(cfg.maxWidthPct, pct));
        latestPct = pct;
        setDragState({ active: true, pct });
      };

      const finish = (commit: boolean) => {
        doc.removeEventListener("pointermove", onMove, true);
        doc.removeEventListener("pointerup", onUp, true);
        doc.removeEventListener("pointercancel", onCancel, true);
        doc.body.style.cursor = prevCursor;
        doc.body.style.userSelect = prevUserSelect;
        window.setTimeout(() => {
          doc.removeEventListener("click", suppressClick, { capture: true });
        }, 120);
        cleanupRef.current = null;
        if (commit) {
          setDragState({ active: false, pct: latestPct });
          latestRef.current.onCommit(latestPct);
        } else {
          setDragState({ active: false, pct: latestRef.current.committedWidth });
        }
      };

      const onUp = () => finish(true);
      const onCancel = () => finish(false);

      doc.addEventListener("pointermove", onMove, true);
      doc.addEventListener("pointerup", onUp, true);
      doc.addEventListener("pointercancel", onCancel, true);
      cleanupRef.current = () => finish(false);
    },
    [outerRef]
  );

  const displayWidth = dragState.active
    ? dragState.pct
    : Math.max(minWidthPct, Math.min(maxWidthPct, committedWidth));

  return {
    isResizing: dragState.active,
    displayWidth,
    startHorizontalDrag,
  };
}

function useDirectDragHandle(
  startHorizontalDrag: (startX: number) => void,
  enabled?: boolean
) {
  const ref = useRegisterPortalEl<HTMLDivElement>(false);
  const startRef = useRef(startHorizontalDrag);
  useEffect(() => {
    startRef.current = startHorizontalDrag;
  }, [startHorizontalDrag]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      startRef.current(e.clientX);
    };

    el.addEventListener("pointerdown", onDown, { capture: true });
    return () => {
      el.removeEventListener("pointerdown", onDown, { capture: true });
    };
  }, [ref, enabled]);

  return ref;
}

export function ResizableBlockFrame({
  componentId,
  isEditing,
  blockWidth = 100,
  blockAlign = "left",
  marginBottom = 32,
  minWidthPct = 30,
  children,
}: {
  componentId: string;
  isEditing?: boolean;
  blockWidth?: number;
  blockAlign?: "left" | "center" | "right";
  marginBottom?: number;
  minWidthPct?: number;
  children: React.ReactNode;
}) {
  const { patchBlockProps } = React.useContext(CanvasImageUploadContext);
  const outerRef = useRef<HTMLDivElement>(null);

  const committedWidth = clampPct(blockWidth, minWidthPct, 100, 100);
  const { isResizing, displayWidth, startHorizontalDrag } =
    useWidthDragController({
      outerRef,
      committedWidth,
      minWidthPct,
      maxWidthPct: 100,
      blockAlign,
      onCommit: (nextPct) => {
        const clamped = clampPct(nextPct, minWidthPct, 100, 100);
        patchBlockProps?.(componentId, (prev) => ({
          ...prev,
          blockWidth: clamped,
        }));
      },
    });

  const rightHandleRef = useDirectDragHandle(startHorizontalDrag, isEditing);
  const cornerHandleRef = useDirectDragHandle(startHorizontalDrag, isEditing);
  const frameDragRef = useRegisterPortalEl<HTMLDivElement>(false);
  const lastFrameTapRef = useRef<{ time: number; x: number; y: number } | null>(
    null
  );

  useEffect(() => {
    const el = frameDragRef.current;
    if (!el || !isEditing) return;

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      const now = Date.now();
      const prev = lastFrameTapRef.current;
      const isDoubleTap =
        e.detail >= 2 ||
        (prev !== null &&
          now - prev.time <= 420 &&
          Math.hypot(e.clientX - prev.x, e.clientY - prev.y) < 16);

      if (isDoubleTap) {
        lastFrameTapRef.current = null;
        e.preventDefault();
        e.stopPropagation();
        startHorizontalDrag(e.clientX);
      } else {
        lastFrameTapRef.current = { time: now, x: e.clientX, y: e.clientY };
      }
    };

    el.addEventListener("pointerdown", onDown, { capture: true });
    return () => {
      el.removeEventListener("pointerdown", onDown, { capture: true });
    };
  }, [frameDragRef, isEditing, startHorizontalDrag]);

  const justifyContent =
    blockAlign === "center"
      ? "center"
      : blockAlign === "right"
        ? "flex-end"
        : "flex-start";

  const surfaceCtx = React.useMemo(
    () => ({ startHorizontalDrag }),
    [startHorizontalDrag]
  );

  return (
    <ResizeSurfaceContext.Provider value={surfaceCtx}>
      <div
        ref={outerRef}
        style={{
          display: "flex",
          justifyContent,
          width: "100%",
          marginBottom,
        }}
      >
        <div
          className={`roacs-resizable-box ${isEditing ? "is-editing" : ""} ${
            isResizing ? "is-resizing" : ""
          } ${blockAlign === "right" ? "is-align-end" : ""}`}
          style={{
            width: `${displayWidth}%`,
            maxWidth: "100%",
            minWidth: 0,
          }}
        >
          {isEditing ? (
            <div
              ref={frameDragRef}
              className="roacs-resize-top-grip"
              title="Double-tap & hold left/right to resize width"
            >
              <span className="roacs-resize-top-pill" />
            </div>
          ) : null}

          {children}

          {isEditing ? (
            <>
              <div
                ref={rightHandleRef}
                role="separator"
                aria-orientation="vertical"
                aria-label="Drag left or right to shrink or resize"
                title="Drag left or right to shrink / resize"
                className="roacs-resize-edge-right"
              >
                <span className="roacs-resize-pill" />
              </div>

              <div
                ref={cornerHandleRef}
                role="separator"
                aria-label="Drag corner left or right to resize"
                title="Drag left or right to resize"
                className="roacs-resize-corner-br"
              >
                <span className="roacs-resize-corner-mark" />
              </div>

              {isResizing ? (
                <div className="roacs-resize-live-badge">{displayWidth}%</div>
              ) : null}
            </>
          ) : null}
        </div>
      </div>
    </ResizeSurfaceContext.Provider>
  );
}

export function ResizableRootMediaFrame({
  isEditing,
  coverWidth = 100,
  coverAlign = "left",
  children,
}: {
  isEditing?: boolean;
  coverWidth?: number;
  coverAlign?: "left" | "center" | "right";
  children: React.ReactNode;
}) {
  const { patchRootProps } = React.useContext(CanvasImageUploadContext);
  const outerRef = useRef<HTMLDivElement>(null);
  const committedWidth = clampPct(coverWidth, 30, 100, 100);

  const { isResizing, displayWidth, startHorizontalDrag } =
    useWidthDragController({
      outerRef,
      committedWidth,
      minWidthPct: 30,
      maxWidthPct: 100,
      blockAlign: coverAlign,
      onCommit: (nextPct) => {
        const clamped = clampPct(nextPct, 30, 100, 100);
        patchRootProps?.((prev) => ({
          ...prev,
          coverWidth: clamped,
        }));
      },
    });

  const rightHandleRef = useDirectDragHandle(startHorizontalDrag, isEditing);
  const cornerHandleRef = useDirectDragHandle(startHorizontalDrag, isEditing);

  const justifyContent =
    coverAlign === "center"
      ? "center"
      : coverAlign === "right"
        ? "flex-end"
        : "flex-start";

  const surfaceCtx = React.useMemo(
    () => ({ startHorizontalDrag }),
    [startHorizontalDrag]
  );

  return (
    <ResizeSurfaceContext.Provider value={surfaceCtx}>
      <div
        ref={outerRef}
        style={{
          display: "flex",
          justifyContent,
          width: "100%",
        }}
      >
        <div
          className={`roacs-resizable-box ${isEditing ? "is-editing" : ""} ${
            isResizing ? "is-resizing" : ""
          } ${coverAlign === "right" ? "is-align-end" : ""}`}
          style={{
            width: `${displayWidth}%`,
            maxWidth: "100%",
            minWidth: 0,
          }}
        >
          {children}

          {isEditing ? (
            <>
              <div
                ref={rightHandleRef}
                role="separator"
                aria-orientation="vertical"
                aria-label="Drag to resize cover image width"
                title="Drag left or right (or double-tap photo & drag) to resize"
                className="roacs-resize-edge-right"
              >
                <span className="roacs-resize-pill" />
              </div>
              <div
                ref={cornerHandleRef}
                role="separator"
                aria-label="Drag corner to resize cover image width"
                title="Drag left or right to resize"
                className="roacs-resize-corner-br"
              >
                <span className="roacs-resize-corner-mark" />
              </div>
              {isResizing ? (
                <div className="roacs-resize-live-badge">{displayWidth}%</div>
              ) : null}
            </>
          ) : null}
        </div>
      </div>
    </ResizeSurfaceContext.Provider>
  );
}

export function ResizableSplitMediaBox({
  componentId,
  isEditing,
  mediaWidth = 50,
  imagePosition = "left",
  className = "bav-split-media",
  children,
}: {
  componentId: string;
  isEditing?: boolean;
  mediaWidth?: number;
  imagePosition?: "left" | "right";
  className?: string;
  children: React.ReactNode;
}) {
  const { patchBlockProps } = React.useContext(CanvasImageUploadContext);
  const boxRef = useRef<HTMLDivElement>(null);
  const committedWidth = clampPct(mediaWidth, 25, 75, 50);

  const [dragState, setDragState] = useState<{
    active: boolean;
    pct: number;
  }>({ active: false, pct: committedWidth });

  const latestRef = useRef({
    committedWidth,
    imagePosition,
    componentId,
    patchBlockProps,
  });
  useEffect(() => {
    latestRef.current = {
      committedWidth,
      imagePosition,
      componentId,
      patchBlockProps,
    };
  });

  const startMediaDrag = useCallback((startX: number) => {
    const box = boxRef.current;
    const parent = box?.parentElement;
    if (!box || !parent) return;
    const doc = box.ownerDocument;
    if (!doc) return;

    const { committedWidth: cw } = latestRef.current;
    const totalW = parent.getBoundingClientRect().width;
    if (totalW <= 0) return;

    const startPx = (cw / 100) * totalW;
    let latestPct = cw;
    setDragState({ active: true, pct: cw });

    const prevCursor = doc.body.style.cursor;
    const prevSelect = doc.body.style.userSelect;
    doc.body.style.cursor = "ew-resize";
    doc.body.style.userSelect = "none";

    const suppressClick = (ce: MouseEvent) => {
      ce.preventDefault();
      ce.stopPropagation();
    };
    doc.addEventListener("click", suppressClick, { capture: true });

    const onMove = (me: PointerEvent) => {
      const cfg = latestRef.current;
      const isRtl =
        doc.defaultView?.getComputedStyle(box).direction === "rtl";
      const dx = me.clientX - startX;
      const baseDx = isRtl ? -dx : dx;
      const signed = cfg.imagePosition === "right" ? -baseDx : baseDx;
      const pct = Math.max(
        25,
        Math.min(75, Math.round(((startPx + signed) / totalW) * 100))
      );
      latestPct = pct;
      setDragState({ active: true, pct });
    };

    const finish = (commit: boolean) => {
      doc.removeEventListener("pointermove", onMove, true);
      doc.removeEventListener("pointerup", onUp, true);
      doc.removeEventListener("pointercancel", onCancel, true);
      doc.body.style.cursor = prevCursor;
      doc.body.style.userSelect = prevSelect;
      window.setTimeout(() => {
        doc.removeEventListener("click", suppressClick, { capture: true });
      }, 120);
      if (commit) {
        setDragState({ active: false, pct: latestPct });
        latestRef.current.patchBlockProps?.(
          latestRef.current.componentId,
          (prev) => ({
            ...prev,
            mediaWidth: latestPct,
          })
        );
      } else {
        setDragState({ active: false, pct: latestRef.current.committedWidth });
      }
    };

    const onUp = () => finish(true);
    const onCancel = () => finish(false);

    doc.addEventListener("pointermove", onMove, true);
    doc.addEventListener("pointerup", onUp, true);
    doc.addEventListener("pointercancel", onCancel, true);
  }, []);

  const displayWidth = dragState.active ? dragState.pct : committedWidth;
  const edgeRef = useDirectDragHandle(startMediaDrag, isEditing);
  const surfaceCtx = React.useMemo(
    () => ({ startHorizontalDrag: startMediaDrag }),
    [startMediaDrag]
  );

  return (
    <ResizeSurfaceContext.Provider value={surfaceCtx}>
      <div
        ref={boxRef}
        className={`${className} roacs-resizable-box ${isEditing ? "is-editing" : ""} ${
          dragState.active ? "is-resizing" : ""
        }`}
        style={{ position: "relative" }}
      >
        {children}
        {isEditing ? (
          <>
            <div
              ref={edgeRef}
              role="separator"
              aria-orientation="vertical"
              aria-label="Drag to resize split image size"
              title="Drag left or right (or double-tap photo & drag) to resize image"
              className="roacs-resize-edge-right"
            >
              <span className="roacs-resize-pill" />
            </div>
            {dragState.active ? (
              <div className="roacs-resize-live-badge">{displayWidth}%</div>
            ) : null}
          </>
        ) : null}
      </div>
    </ResizeSurfaceContext.Provider>
  );
}

export function SlotQuickAddBar({
  componentId,
  slotProp,
  label,
  compact = false,
}: {
  componentId: string;
  slotProp: string;
  label?: string;
  compact?: boolean;
}) {
  const { insertIntoZone } = React.useContext(CanvasImageUploadContext);
  const barRef = useRegisterPortalEl<HTMLDivElement>(true);

  if (!insertIntoZone) return null;

  return (
    <div
      ref={barRef}
      dir="ltr"
      className={`roacs-slot-quick-add ${compact ? "is-compact" : ""}`}
      onClick={(e) => e.stopPropagation()}
    >
      {label ? <span className="roacs-slot-quick-label">{label}</span> : null}
      <button
        type="button"
        className="roacs-canvas-mini-btn"
        title="Add Text Paragraph"
        onClick={() => insertIntoZone(componentId, slotProp, "Paragraph")}
      >
        <Plus size={11} />
        <span>Text</span>
      </button>
      <button
        type="button"
        className="roacs-canvas-mini-btn"
        title="Add Heading"
        onClick={() => insertIntoZone(componentId, slotProp, "Heading")}
      >
        <Plus size={11} />
        <span>{compact ? "H" : "Heading"}</span>
      </button>
      <button
        type="button"
        className="roacs-canvas-mini-btn"
        title="Add Image"
        onClick={() => insertIntoZone(componentId, slotProp, "ImageBlock")}
      >
        <Plus size={11} />
        <span>{compact ? "Img" : "Image"}</span>
      </button>
    </div>
  );
}

export function TwoColumnsDraggableGrid({
  componentId,
  columnsCount = 2,
  ratio,
  gap,
  verticalAlign,
  boxStyle,
  isEditing,
  columnSlots,
  leftSlot,
  rightSlot,
}: {
  componentId: string;
  columnsCount?: number;
  ratio: string;
  gap: string;
  verticalAlign: "start" | "center";
  boxStyle: "plain" | "bordered" | "tinted";
  isEditing?: boolean;
  columnSlots?: Array<{ slotProp: string; label: string; node: React.ReactNode }>;
  leftSlot?: React.ReactNode;
  rightSlot?: React.ReactNode;
}) {
  const { patchBlockProps } = React.useContext(CanvasImageUploadContext);
  const gridRef = useRef<HTMLDivElement>(null);
  const splitterRef = useRegisterPortalEl<HTMLDivElement>(false);

  const committedLeft = parseRatioLeftPct(ratio);
  const [splitDrag, setSplitDrag] = useState<{
    active: boolean;
    leftPct: number;
  }>({ active: false, leftPct: committedLeft });
  const latestMetaRef = useRef({ committedLeft, componentId, patchBlockProps });
  useEffect(() => {
    latestMetaRef.current = { committedLeft, componentId, patchBlockProps };
  });

  useEffect(() => {
    const el = splitterRef.current;
    if (!el || !isEditing) return;

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 || !gridRef.current) return;
      const doc = el.ownerDocument;
      if (!doc) return;
      e.preventDefault();
      e.stopPropagation();

      let latestPct = latestMetaRef.current.committedLeft;
      setSplitDrag({ active: true, leftPct: latestPct });

      const prevCursor = doc.body.style.cursor;
      const prevSelect = doc.body.style.userSelect;
      doc.body.style.cursor = "col-resize";
      doc.body.style.userSelect = "none";

      const onMove = (me: PointerEvent) => {
        if (!gridRef.current) return;
        const rect = gridRef.current.getBoundingClientRect();
        if (rect.width <= 0) return;
        const isRtl =
          doc.defaultView?.getComputedStyle(gridRef.current).direction ===
          "rtl";
        let pct = isRtl
          ? Math.round(((rect.right - me.clientX) / rect.width) * 100)
          : Math.round(((me.clientX - rect.left) / rect.width) * 100);
        pct = Math.max(20, Math.min(80, pct));
        latestPct = pct;
        setSplitDrag({ active: true, leftPct: pct });
      };

      const finish = (commit: boolean) => {
        doc.removeEventListener("pointermove", onMove, true);
        doc.removeEventListener("pointerup", onUp, true);
        doc.removeEventListener("pointercancel", onCancel, true);
        doc.body.style.cursor = prevCursor;
        doc.body.style.userSelect = prevSelect;
        if (commit) {
          setSplitDrag({ active: false, leftPct: latestPct });
          latestMetaRef.current.patchBlockProps?.(
            latestMetaRef.current.componentId,
            (prev) => ({
              ...prev,
              ratio: `${latestPct}fr ${100 - latestPct}fr`,
            })
          );
        } else {
          setSplitDrag({
            active: false,
            leftPct: latestMetaRef.current.committedLeft,
          });
        }
      };

      const onUp = () => finish(true);
      const onCancel = () => finish(false);

      doc.addEventListener("pointermove", onMove, true);
      doc.addEventListener("pointerup", onUp, true);
      doc.addEventListener("pointercancel", onCancel, true);
    };

    el.addEventListener("pointerdown", onDown, { capture: true });
    return () => {
      el.removeEventListener("pointerdown", onDown, { capture: true });
    };
  }, [splitterRef, isEditing]);

  const activeCols = Math.max(2, Math.min(6, columnsCount));
  const activeLeft = splitDrag.active ? splitDrag.leftPct : committedLeft;
  const activeRight = 100 - activeLeft;
  const gapPx = parseInt(gap, 10) || 32;
  const effectiveGap = activeCols >= 4 && gapPx > 20 ? "16px" : gap;

  const colBoxStyle: React.CSSProperties =
    boxStyle === "bordered"
      ? {
          border: "1px solid rgba(16, 29, 53, 0.14)",
          background: "#ffffff",
          padding: activeCols >= 5 ? "12px" : "18px",
        }
      : boxStyle === "tinted"
        ? {
            background: "rgba(248, 250, 252, 0.9)",
            border: "1px solid rgba(16, 29, 53, 0.08)",
            padding: activeCols >= 5 ? "12px" : "18px",
          }
        : {
            padding: isEditing ? (activeCols >= 5 ? "6px" : "8px") : 0,
            border: isEditing ? "1px dashed rgba(16,29,53,0.14)" : "none",
            background: "transparent",
          };

  const renderedCols =
    columnSlots && columnSlots.length > 0
      ? columnSlots.slice(0, activeCols)
      : [
          { slotProp: "leftColumn", label: "Col 1:", node: leftSlot },
          { slotProp: "rightColumn", label: "Col 2:", node: rightSlot },
        ];

  const colTemplate =
    activeCols === 2
      ? `${activeLeft}fr ${activeRight}fr`
      : `repeat(${activeCols}, minmax(0, 1fr))`;

  return (
    <div
      ref={gridRef}
      className="bav-columns-grid bav-puck-two-col"
      style={
        {
          "--puck-col-ratio": colTemplate,
          gap: effectiveGap,
          alignItems: verticalAlign,
          position: "relative",
        } as React.CSSProperties
      }
    >
      {renderedCols.map((col) => (
        <div key={col.slotProp} className="bav-puck-col-box" style={colBoxStyle}>
          {col.node}
          {isEditing ? (
            <SlotQuickAddBar
              componentId={componentId}
              slotProp={col.slotProp}
              label={activeCols <= 3 ? col.label : undefined}
              compact={activeCols >= 4}
            />
          ) : null}
        </div>
      ))}

      {isEditing && activeCols === 2 ? (
        <div
          ref={splitterRef}
          role="separator"
          aria-orientation="vertical"
          aria-label="Drag to resize columns"
          title="Drag left or right to resize columns"
          className={`roacs-col-splitter ${splitDrag.active ? "is-dragging" : ""}`}
          style={{
            insetInlineStart: `calc(${activeLeft}% + ${((50 - activeLeft) * 0.01 * gapPx).toFixed(1)}px)`,
          }}
        >
          <span className="roacs-col-splitter-grip">
            <GripVertical size={12} />
          </span>
          {splitDrag.active ? (
            <span className="roacs-col-splitter-badge">
              {activeLeft}% / {activeRight}%
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export function GridDraggableCells({
  componentId,
  gridColumns = 3,
  gap = "24px",
  verticalAlign = "start",
  boxStyle = "bordered",
  isEditing,
  cells,
}: {
  componentId: string;
  gridColumns: number;
  gap: string;
  verticalAlign: "start" | "center";
  boxStyle: "plain" | "bordered" | "tinted";
  isEditing?: boolean;
  cells: Array<{ slotProp: string; label: string; node: React.ReactNode }>;
}) {
  const safeCols = Math.max(2, Math.min(6, gridColumns));
  const cellStyle: React.CSSProperties =
    boxStyle === "bordered"
      ? {
          border: "1px solid rgba(16, 29, 53, 0.14)",
          background: "#ffffff",
          padding: safeCols >= 5 ? "12px" : "16px",
        }
      : boxStyle === "tinted"
        ? {
            background: "rgba(248, 250, 252, 0.9)",
            border: "1px solid rgba(16, 29, 53, 0.08)",
            padding: safeCols >= 5 ? "12px" : "16px",
          }
        : {
            padding: isEditing ? "8px" : 0,
            border: isEditing ? "1px dashed rgba(16,29,53,0.14)" : "none",
            background: "transparent",
          };

  return (
    <div className="bav-puck-two-col-wrap">
      <div
        className="bav-columns-grid bav-puck-two-col"
        style={
          {
            "--puck-col-ratio": `repeat(${safeCols}, minmax(0, 1fr))`,
            gap,
            alignItems: verticalAlign,
          } as React.CSSProperties
        }
      >
        {cells.map((cell) => (
          <div key={cell.slotProp} className="bav-puck-col-box" style={cellStyle}>
            {cell.node}
            {isEditing ? (
              <SlotQuickAddBar
                componentId={componentId}
                slotProp={cell.slotProp}
                label={safeCols <= 3 ? cell.label : undefined}
                compact={safeCols >= 4}
              />
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

export function createWidthSliderField(
  label = "Box Width / Shrink",
  min = 30
): CustomField<number | undefined> {
  return {
    type: "custom",
    label,
    render: ({ field, value, onChange }) => {
      const current = clampPct(value, min, 100, 100);
      return (
        <FieldLabel label={field.label || label}>
          <div className="roacs-width-field">
            <div className="roacs-width-slider-row">
              <input
                type="range"
                min={min}
                max={100}
                value={current}
                onChange={(e) => onChange(Number(e.target.value))}
                className="roacs-width-range"
              />
              <span className="roacs-width-value">{current}%</span>
            </div>
            <div className="roacs-width-presets">
              {[50, 65, 80, 100].map((pct) => (
                <button
                  key={pct}
                  type="button"
                  onClick={() => onChange(pct)}
                  className={`roacs-width-preset-btn ${
                    current === pct ? "is-active" : ""
                  }`}
                >
                  {pct}%
                </button>
              ))}
            </div>
          </div>
        </FieldLabel>
      );
    },
  };
}

export function createColumnSplitField(
  label = "Column Width Split"
): CustomField<string> {
  return {
    type: "custom",
    label,
    render: ({ field, value, onChange }) => {
      const leftPct = parseRatioLeftPct(value);
      const rightPct = 100 - leftPct;
      return (
        <FieldLabel label={field.label || label}>
          <div className="roacs-width-field">
            <div className="roacs-width-slider-row">
              <input
                type="range"
                min={20}
                max={80}
                value={leftPct}
                onChange={(e) => {
                  const l = Number(e.target.value);
                  onChange(`${l}fr ${100 - l}fr`);
                }}
                className="roacs-width-range"
              />
              <span className="roacs-width-value">
                {leftPct}/{rightPct}
              </span>
            </div>
            <div className="roacs-width-presets">
              {[
                { label: "50/50", l: 50 },
                { label: "60/40", l: 60 },
                { label: "40/60", l: 40 },
                { label: "67/33", l: 67 },
              ].map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => onChange(`${p.l}fr ${100 - p.l}fr`)}
                  className={`roacs-width-preset-btn ${
                    Math.abs(leftPct - p.l) <= 1 ? "is-active" : ""
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </FieldLabel>
      );
    },
  };
}
