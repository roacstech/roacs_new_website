"use client";

import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import {
  ActionBar,
  createUsePuck,
  Drawer,
  Puck,
  Render,
  useGetPuck,
  type Data,
  type Overrides,
  type Plugin,
  type Viewports,
} from "@puckeditor/core";
import {
  BlogLiveChromeContext,
  CanvasImageUploadContext,
} from "@/components/puck/puckBlocksPrimitives";
import {
  computeItemSeoScore,
  inspectArticleHeadings,
  suggestTrimmedSummary,
  suggestTrimmedTitle,
} from "@/lib/admin/seoScore";
import { BlogShareMenu } from "@/components/blog/BlogShareMenu";
import "@puckeditor/core/puck.css";
import "@/components/puck/puckStudio.css";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import {
  AlertCircle,
  AlignCenter,
  AlignLeft,
  AlignRight,
  CheckCircle2,
  Eye,
  Globe,
  GripVertical,
  Hammer,
  Languages,
  Layers,
  Loader2,
  PanelLeft,
  PanelRight,
  Redo2,
  Save,
  Search,
  SlidersHorizontal,
  Undo2,
  X,
} from "lucide-react";
import { roacsPuckConfig } from "@/components/puck/puckConfig";
import {
  createEmptyPuckData,
  createMinimalPuckData,
  createSplitHeroPuckData,
  createStarterPuckData,
  puckDataToRoacsBody,
  roacsBodyToPuckData,
} from "@/components/puck/puckDataAdapter";
import type { ContentLocale, ContentStatus } from "@/lib/content/types";

const LOCALES: { code: ContentLocale; label: string; rtl?: boolean }[] = [
  { code: "en", label: "EN" },
  { code: "fr", label: "FR" },
  { code: "es", label: "ES" },
  { code: "ar", label: "AR", rtl: true },
];

const VIEWPORTS: Viewports = [
  { width: "100%", height: "auto", label: "Fit Screen", icon: "Monitor" },
  { width: 1280, height: "auto", label: "Desktop", icon: "Monitor" },
  { width: 768, height: "auto", label: "Tablet", icon: "Tablet" },
  { width: 390, height: "auto", label: "Mobile", icon: "Smartphone" },
];

export interface ExistingBlogOption {
  id: string;
  slug: string;
  status: string;
  title: string;
}

export interface InitialPuckTestRecord {
  id: string | null;
  status?: ContentStatus;
  slug: string;
  subtitle: string;
  subtitles?: Partial<Record<ContentLocale, string>>;
  coverImageKey: string;
  byLocale: Record<ContentLocale, Data>;
  translatedFlag: Record<ContentLocale, boolean>;
}

const DrawerSearchContext = React.createContext<{
  query: string;
  setQuery: (q: string) => void;
}>({
  query: "",
  setQuery: () => {},
});

const IframeSyncContext = React.createContext<{
  locale: ContentLocale;
}>({
  locale: "en",
});

function SearchableDrawerWrapper({ children }: { children: React.ReactNode }) {
  const { query, setQuery } = React.useContext(DrawerSearchContext);
  const trimmed = query.trim().toLowerCase();

  const matches = useMemo(() => {
    if (!trimmed) return [];
    const categoryByComp: Record<string, string> = {};
    for (const [, cat] of Object.entries(roacsPuckConfig.categories || {})) {
      for (const compName of cat.components || []) {
        categoryByComp[String(compName)] = cat.title || "";
      }
    }

    return Object.entries(roacsPuckConfig.components)
      .filter(([key, comp]) => {
        const label = (comp.label || key).toLowerCase();
        const cat = (categoryByComp[key] || "").toLowerCase();
        return (
          label.includes(trimmed) ||
          key.toLowerCase().includes(trimmed) ||
          cat.includes(trimmed)
        );
      })
      .map(([key, comp]) => ({
        name: key,
        label: comp.label || key,
      }));
  }, [trimmed]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <div style={{ position: "relative" }}>
        <Search
          size={13}
          style={{
            position: "absolute",
            left: 9,
            top: "50%",
            transform: "translateY(-50%)",
            color: "#64748b",
            pointerEvents: "none",
          }}
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search blocks..."
          aria-label="Search blocks"
          style={{
            width: "100%",
            padding: "6px 26px 6px 28px",
            fontSize: 11.5,
            border: "1px solid #cbd5e1",
            borderRadius: 5,
            background: "#ffffff",
            color: "#101d35",
            boxSizing: "border-box",
          }}
        />
        {query ? (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            style={{
              position: "absolute",
              right: 8,
              top: "50%",
              transform: "translateY(-50%)",
              border: "none",
              background: "transparent",
              color: "#64748b",
              cursor: "pointer",
              padding: 2,
            }}
          >
            <X size={13} />
          </button>
        ) : null}
      </div>

      {trimmed ? (
        matches.length > 0 ? (
          <Drawer droppableId="roacs-drawer-search">
            {matches.map((item, idx) => (
              <Drawer.Item
                key={item.name}
                name={item.name}
                label={item.label}
                index={idx}
              />
            ))}
          </Drawer>
        ) : (
          <div style={{ fontSize: 11.5, color: "#64748b", padding: "8px 4px" }}>
            No blocks matching &ldquo;{query}&rdquo;.
          </div>
        )
      ) : (
        children
      )}
    </div>
  );
}

function RoacsDrawerItem({
  children,
  name,
}: {
  children: React.ReactNode;
  name: string;
}) {
  const compMap = roacsPuckConfig.components as Record<
    string,
    { label?: string }
  >;
  const label = compMap[name]?.label || name;
  return (
    <div className="roacs-puck-drawer-item" title={`Drag ${label} onto canvas`}>
      <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
        {label || children}
      </span>
      <GripVertical size={13} style={{ color: "#94a3b8", flexShrink: 0 }} />
    </div>
  );
}

function setPropByPath(
  props: Record<string, unknown>,
  path: string,
  val: string
): Record<string, unknown> {
  const arrMatch = path.match(/^([a-zA-Z0-9_]+)\[(\d+)\]\.([a-zA-Z0-9_]+)$/);
  if (arrMatch) {
    const [, arrKey, idxStr, subKey] = arrMatch;
    const idx = Number(idxStr);
    const list = Array.isArray(props[arrKey])
      ? [...(props[arrKey] as unknown[])]
      : [];
    const existing = (
      list[idx] && typeof list[idx] === "object" ? list[idx] : {}
    ) as Record<string, unknown>;
    list[idx] = { ...existing, [subKey]: val };
    return { ...props, [arrKey]: list };
  }
  return { ...props, [path]: val };
}

async function uploadMediaFile(file: File): Promise<string> {
  const fd = new FormData();
  fd.append("file", file);
  fd.append("folder", "blogs");
  const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
  const json = (await res.json()) as { url?: string; error?: string };
  if (!res.ok || !json.url) {
    throw new Error(json.error || "Upload failed");
  }
  return json.url;
}

function RoacsLeftTabbedSidebar() {
  const [tab, setTab] = useState<"blocks" | "outline">("blocks");
  return (
    <div className="roacs-puck-left-panel">
      <div
        className="roacs-puck-left-tabs"
        role="tablist"
        aria-label="Left sidebar mode"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === "blocks"}
          className={`roacs-puck-left-tab-btn ${tab === "blocks" ? "active" : ""}`}
          onClick={() => setTab("blocks")}
        >
          <Hammer size={12} />
          <span>Blocks</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "outline"}
          className={`roacs-puck-left-tab-btn ${tab === "outline" ? "active" : ""}`}
          onClick={() => setTab("outline")}
        >
          <Layers size={12} />
          <span>Outline</span>
        </button>
      </div>
      <div className="roacs-puck-left-body">
        {tab === "blocks" ? <Puck.Components /> : <Puck.Outline />}
      </div>
    </div>
  );
}

const ROACS_PLUGINS: Plugin[] = [
  {
    name: "legacy-side-bar",
    render: () => <RoacsLeftTabbedSidebar />,
  },
];

const useRoacsPuck = createUsePuck<typeof roacsPuckConfig>();

function RoacsActionBar({
  label,
  children,
  parentAction,
  dragHandle,
}: {
  label?: string;
  children: React.ReactNode;
  parentAction: React.ReactNode;
  dragHandle?: React.ReactNode;
}) {
  const selectedItem = useRoacsPuck((s) => s.selectedItem);
  const itemSelector = useRoacsPuck((s) => s.appState.ui.itemSelector);
  const getPuck = useGetPuck();

  const patchSelectedProps = (patch: Record<string, unknown>) => {
    if (!selectedItem) return;
    const puckApi = getPuck();
    const selId =
      typeof (selectedItem.props as { id?: unknown })?.id === "string"
        ? (selectedItem.props as { id: string }).id
        : undefined;
    const target =
      (selId ? puckApi.getSelectorForId(selId) : undefined) ?? itemSelector;
    if (!target || typeof target.zone !== "string") return;
    const nextProps = {
      ...(selectedItem.props as typeof selectedItem.props),
      ...patch,
    } as typeof selectedItem.props;
    puckApi.dispatch({
      type: "replace",
      destinationIndex: target.index,
      destinationZone: target.zone,
      data: {
        ...selectedItem,
        props: nextProps,
      },
    });
  };

  const itemProps = (selectedItem?.props ?? {}) as Record<string, unknown>;
  const itemType = selectedItem?.type;

  return (
    <ActionBar>
      <ActionBar.Group>
        {parentAction}
        {label && <ActionBar.Label label={label} />}
      </ActionBar.Group>

      {itemType === "Heading" ? (
        <ActionBar.Group>
          {(["h2", "h3", "h4"] as const).map((lvl) => (
            <ActionBar.Action
              key={lvl}
              label={`Heading ${lvl.toUpperCase()}`}
              active={(itemProps.level ?? "h2") === lvl}
              onClick={() => patchSelectedProps({ level: lvl })}
            >
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  lineHeight: 1,
                }}
              >
                {lvl.toUpperCase()}
              </span>
            </ActionBar.Action>
          ))}
          {(
            [
              { val: "left", label: "Align Left", Icon: AlignLeft },
              { val: "center", label: "Align Center", Icon: AlignCenter },
              { val: "right", label: "Align Right", Icon: AlignRight },
            ] as const
          ).map(({ val, label: btnLabel, Icon }) => {
            const cur = itemProps.align ?? "start";
            const isActive =
              cur === val || (val === "left" && cur === "start");
            return (
              <ActionBar.Action
                key={val}
                label={btnLabel}
                active={isActive}
                onClick={() => patchSelectedProps({ align: val })}
              >
                <Icon size={13} />
              </ActionBar.Action>
            );
          })}
        </ActionBar.Group>
      ) : null}

      {itemType === "TwoColumns" ? (
        <ActionBar.Group>
          {([2, 3, 4, 5, 6] as const).map((cnt) => (
            <ActionBar.Action
              key={cnt}
              label={`${cnt} Columns`}
              active={Number(itemProps.columnsCount ?? 2) === cnt}
              onClick={() => patchSelectedProps({ columnsCount: cnt })}
            >
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  lineHeight: 1,
                }}
              >
                {cnt}C
              </span>
            </ActionBar.Action>
          ))}
        </ActionBar.Group>
      ) : null}

      {itemType === "GridLayout" ? (
        <ActionBar.Group>
          {([2, 3, 4, 5, 6] as const).map((cnt) => (
            <ActionBar.Action
              key={cnt}
              label={`${cnt} Grid Columns`}
              active={Number(itemProps.gridColumns ?? 3) === cnt}
              onClick={() => patchSelectedProps({ gridColumns: cnt })}
            >
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  lineHeight: 1,
                }}
              >
                {cnt}×
              </span>
            </ActionBar.Action>
          ))}
        </ActionBar.Group>
      ) : null}

      <ActionBar.Group>{children}</ActionBar.Group>
      {dragHandle ? <ActionBar.Group>{dragHandle}</ActionBar.Group> : null}
    </ActionBar>
  );
}

function RoacsViewportExtraControls() {
  const getPuck = useGetPuck();
  const hasPast = useRoacsPuck((s) => s.history.hasPast);
  const hasFuture = useRoacsPuck((s) => s.history.hasFuture);
  const leftSideBarVisible = useRoacsPuck(
    (s) => s.appState.ui.leftSideBarVisible
  );
  const rightSideBarVisible = useRoacsPuck(
    (s) => s.appState.ui.rightSideBarVisible
  );
  const anchorRef = React.useRef<HTMLSpanElement>(null);
  const [portalTarget, setPortalTarget] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const puckRoot = anchorRef.current?.closest(".Puck");
    if (!puckRoot) return;

    const syncTarget = () => {
      const el = puckRoot.querySelector<HTMLElement>(
        '[data-puck-viewport-controls] [class*="ViewportControls-actionsInner"]'
      );
      setPortalTarget((prev) => (prev === el ? prev : el));
    };

    syncTarget();
    const observer = new MutationObserver(syncTarget);
    observer.observe(puckRoot, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const handleHostKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || !(e.ctrlKey || e.metaKey) || e.altKey) return;
      const key = e.key.toLowerCase();
      if (key !== "z" && key !== "y") return;
      const target = e.target as HTMLElement | null;
      if (target) {
        if (target.closest("[role='dialog']")) return;
        const tag = target.tagName;
        if (
          tag === "INPUT" ||
          tag === "TEXTAREA" ||
          tag === "SELECT" ||
          target.isContentEditable
        ) {
          return;
        }
      }
      const api = getPuck();
      if (key === "z" && !e.shiftKey) {
        if (api.history.hasPast) {
          e.preventDefault();
          api.history.back();
        }
      } else if (key === "y" || (key === "z" && e.shiftKey)) {
        if (api.history.hasFuture) {
          e.preventDefault();
          api.history.forward();
        }
      }
    };
    window.document.addEventListener("keydown", handleHostKeyDown);
    return () => window.document.removeEventListener("keydown", handleHostKeyDown);
  }, [getPuck]);

  function toggleSidebar(side: "left" | "right") {
    const api = getPuck();
    const widerViewport =
      typeof window !== "undefined" &&
      window.matchMedia("(min-width: 638px)").matches;
    const currentVisible =
      side === "left"
        ? api.appState.ui.leftSideBarVisible
        : api.appState.ui.rightSideBarVisible;
    const oppositeKey =
      side === "left" ? "rightSideBarVisible" : "leftSideBarVisible";
    api.dispatch({
      type: "setUi",
      ui: {
        [`${side}SideBarVisible`]: !currentVisible,
        ...(!widerViewport ? { [oppositeKey]: false } : {}),
      },
    });
  }

  return (
    <>
      <span ref={anchorRef} style={{ display: "none" }} />
      {portalTarget && portalTarget.isConnected
        ? createPortal(
            <>
              <div className="roacs-puck-vc-divider" />
              <button
                type="button"
                className="roacs-puck-vc-btn"
                disabled={!hasPast}
                onClick={() => getPuck().history.back()}
                title="Undo"
                aria-label="Undo"
              >
                <Undo2 size={14} />
              </button>
              <button
                type="button"
                className="roacs-puck-vc-btn"
                disabled={!hasFuture}
                onClick={() => getPuck().history.forward()}
                title="Redo"
                aria-label="Redo"
              >
                <Redo2 size={14} />
              </button>
              <div className="roacs-puck-vc-divider" />
              <button
                type="button"
                className={`roacs-puck-vc-btn ${leftSideBarVisible ? "is-active" : ""}`}
                onClick={() => toggleSidebar("left")}
                title={
                  leftSideBarVisible ? "Hide blocks panel" : "Show blocks panel"
                }
                aria-label={
                  leftSideBarVisible ? "Hide blocks panel" : "Show blocks panel"
                }
                aria-pressed={leftSideBarVisible}
              >
                <PanelLeft size={14} />
              </button>
              <button
                type="button"
                className={`roacs-puck-vc-btn ${rightSideBarVisible ? "is-active" : ""}`}
                onClick={() => toggleSidebar("right")}
                title={
                  rightSideBarVisible
                    ? "Hide settings panel"
                    : "Show settings panel"
                }
                aria-label={
                  rightSideBarVisible
                    ? "Hide settings panel"
                    : "Show settings panel"
                }
                aria-pressed={rightSideBarVisible}
              >
                <PanelRight size={14} />
              </button>
            </>,
            portalTarget
          )
        : null}
    </>
  );
}

const PuckHistoryContext = React.createContext<{
  undo: () => void;
  redo: () => void;
} | null>(null);

function RoacsPuckStoreBridge({ children }: { children: React.ReactNode }) {
  const getPuck = useGetPuck();

  const historyActions = useMemo(
    () => ({
      undo: () => {
        const api = getPuck();
        if (api.history.hasPast) api.history.back();
      },
      redo: () => {
        const api = getPuck();
        if (api.history.hasFuture) api.history.forward();
      },
    }),
    [getPuck]
  );

  const ctxValue = useMemo(
    () => ({
      patchBlockProps: (
        componentId: string,
        updater: (prev: Record<string, unknown>) => Record<string, unknown>
      ) => {
        const puckApi = getPuck();
        const selector = puckApi.getSelectorForId(componentId);
        const item = puckApi.getItemById(componentId);
        if (!selector || !item) return;
        const prevProps = (item.props ?? {}) as Record<string, unknown>;
        const nextProps = updater(prevProps);
        puckApi.dispatch({
          type: "replace",
          destinationZone: selector.zone,
          destinationIndex: selector.index,
          data: {
            ...item,
            props: {
              ...nextProps,
              id: String(nextProps.id ?? componentId),
            },
          },
        });
      },
      uploadBlockImage: async (
        componentId: string,
        propPath: string,
        file: File
      ) => {
        const url = await uploadMediaFile(file);
        const puckApi = getPuck();
        const selector = puckApi.getSelectorForId(componentId);
        const item = puckApi.getItemById(componentId);
        if (!selector || !item) return;
        const nextProps = setPropByPath(
          (item.props ?? {}) as Record<string, unknown>,
          propPath,
          url
        );
        puckApi.dispatch({
          type: "replace",
          destinationZone: selector.zone,
          destinationIndex: selector.index,
          data: {
            ...item,
            props: {
              ...nextProps,
              id: String(nextProps.id ?? componentId),
            },
          },
        });
      },
      uploadRootImage: async (propPath: string, file: File) => {
        const url = await uploadMediaFile(file);
        const puckApi = getPuck();
        const currentRoot = puckApi.appState.data.root;
        puckApi.dispatch({
          type: "replaceRoot",
          root: {
            ...currentRoot,
            props: {
              ...(currentRoot?.props ?? {}),
              [propPath]: url,
            },
          },
        });
      },
      patchRootProps: (
        updater: (prev: Record<string, unknown>) => Record<string, unknown>
      ) => {
        const puckApi = getPuck();
        const currentRoot = puckApi.appState.data.root;
        const prevProps = (currentRoot?.props ?? {}) as Record<string, unknown>;
        puckApi.dispatch({
          type: "replaceRoot",
          root: {
            ...currentRoot,
            props: updater(prevProps),
          },
        });
      },
      insertIntoZone: (
        componentId: string,
        slotProp: string,
        componentType: string
      ) => {
        const puckApi = getPuck();
        const item = puckApi.getItemById(componentId);
        const currentList =
          item &&
          Array.isArray((item.props as Record<string, unknown>)?.[slotProp])
            ? ((item.props as Record<string, unknown>)[slotProp] as unknown[])
            : [];
        puckApi.dispatch({
          type: "insert",
          componentType,
          destinationZone: `${componentId}:${slotProp}`,
          destinationIndex: currentList.length,
        });
      },
    }),
    [getPuck]
  );

  return (
    <PuckHistoryContext.Provider value={historyActions}>
      <CanvasImageUploadContext.Provider value={ctxValue}>
        {children}
        <RoacsViewportExtraControls />
      </CanvasImageUploadContext.Provider>
    </PuckHistoryContext.Provider>
  );
}

function RoacsIframeBridge({
  children,
}: {
  children: React.ReactNode;
  document?: Document;
}) {
  const { locale } = React.useContext(IframeSyncContext);
  const puckHistory = React.useContext(PuckHistoryContext);
  const anchorRef = React.useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const targetDoc = anchorRef.current?.ownerDocument;
    if (!targetDoc) return;
    const html = targetDoc.documentElement;
    html.setAttribute("lang", locale);
    html.setAttribute("dir", locale === "ar" ? "rtl" : "ltr");

    if (typeof window !== "undefined" && window.document?.documentElement) {
      html.setAttribute("class", window.document.documentElement.className);
    }

    const fontLinks = [
      "https://fonts.googleapis.com/css2?family=Bona+Nova:wght@400;700&display=swap",
      "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap",
      "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&text=0123456789&display=swap",
      "https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;500;600;700;800&display=swap",
    ];
    for (const href of fontLinks) {
      if (!targetDoc.head.querySelector(`link[href="${href}"]`)) {
        const link = targetDoc.createElement("link");
        link.rel = "stylesheet";
        link.href = href;
        targetDoc.head.appendChild(link);
      }
    }

    const handleIframeKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || !(e.ctrlKey || e.metaKey) || e.altKey) return;
      const key = e.key.toLowerCase();
      if (key !== "z" && key !== "y") return;
      const target = e.target as HTMLElement | null;
      if (target) {
        const tag = target.tagName;
        if (
          tag === "INPUT" ||
          tag === "TEXTAREA" ||
          tag === "SELECT" ||
          target.isContentEditable
        ) {
          return;
        }
      }
      if (!puckHistory) return;
      if (key === "z" && !e.shiftKey) {
        e.preventDefault();
        puckHistory.undo();
      } else if (key === "y" || (key === "z" && e.shiftKey)) {
        e.preventDefault();
        puckHistory.redo();
      }
    };
    targetDoc.addEventListener("keydown", handleIframeKeyDown);
    return () => targetDoc.removeEventListener("keydown", handleIframeKeyDown);
  }, [locale, puckHistory]);

  return (
    <>
      <span ref={anchorRef} style={{ display: "none" }} />
      {children}
    </>
  );
}

export function PuckTestEditorClient({
  initialRecord,
  existingBlogs,
  initialFix = null,
  userName = "Admin",
  userEmail = "admin@roacs.com",
}: {
  initialRecord: InitialPuckTestRecord;
  existingBlogs: ExistingBlogOption[];
  initialFix?: string | null;
  userName?: string;
  userEmail?: string;
}) {
  const router = useRouter();
  const [contentId, setContentId] = useState<string | null>(initialRecord.id);
  const [itemStatus, setItemStatus] = useState<ContentStatus>(
    initialRecord.status ?? "DRAFT"
  );
  const [slug, setSlug] = useState(initialRecord.slug);
  const [subtitlesByLocale, setSubtitlesByLocale] = useState<
    Record<ContentLocale, string>
  >({
    en: initialRecord.subtitles?.en ?? initialRecord.subtitle ?? "",
    fr: initialRecord.subtitles?.fr ?? "",
    es: initialRecord.subtitles?.es ?? "",
    ar: initialRecord.subtitles?.ar ?? "",
  });
  const [activeLocale, setActiveLocale] = useState<ContentLocale>("en");
  const [byLocale, setByLocale] = useState<Record<ContentLocale, Data>>(
    initialRecord.byLocale
  );
  const [editedLocales, setEditedLocales] = useState<
    Record<ContentLocale, boolean>
  >(initialRecord.translatedFlag);
  const [puckRevision, setPuckRevision] = useState(1);
  const [drawerQuery, setDrawerQuery] = useState("");
  const [saving, setSaving] = useState(false);
  const [loadingDraft, setLoadingDraft] = useState(false);
  const [translating, setTranslating] = useState(false);
  const [showMetaModal, setShowMetaModal] = useState(false);
  const [showSeoModal, setShowSeoModal] = useState(Boolean(initialFix));
  const [uploadingSeoCover, setUploadingSeoCover] = useState(false);

  interface PuckSeoDraft {
    title: string;
    subtitle: string;
    excerpt: string;
    tagsCsv: string;
    coverImage: string;
    convertBodyH1ToH2: boolean;
  }

  const buildCurrentSeoDraft = (
    dataOverride?: Data,
    subtitleOverride?: string
  ): PuckSeoDraft => {
    const props = ((dataOverride ?? byLocale.en)?.root?.props ?? {}) as Record<
      string,
      unknown
    >;
    return {
      title: String(props.title ?? ""),
      subtitle: subtitleOverride ?? subtitlesByLocale.en ?? "",
      excerpt: String(props.excerpt ?? ""),
      tagsCsv: String(props.tagsCsv ?? ""),
      coverImage: String(props.coverImage ?? ""),
      convertBodyH1ToH2: false,
    };
  };

  const [seoDraft, setSeoDraft] = useState<PuckSeoDraft>(() =>
    buildCurrentSeoDraft(
      initialRecord.byLocale.en,
      initialRecord.subtitles?.en ?? initialRecord.subtitle ?? ""
    )
  );
  const [seoUndoStack, setSeoUndoStack] = useState<PuckSeoDraft[]>([]);
  const [seoRedoStack, setSeoRedoStack] = useState<PuckSeoDraft[]>([]);
  const lastSeoEditRef = React.useRef<{ field: string; ts: number }>({
    field: "",
    ts: 0,
  });

  const [showRenderModal, setShowRenderModal] = useState(false);
  const [overwritePrompt, setOverwritePrompt] = useState(false);
  const [statusBanner, setStatusBanner] = useState<{
    id: number;
    kind: "success" | "error";
    text: string;
  } | null>(null);

  const draftOptions = useMemo(
    () => existingBlogs.filter((b) => b.status === "DRAFT"),
    [existingBlogs]
  );

  const currentData = byLocale[activeLocale];
  const currentRoot = (currentData.root?.props ?? {}) as Record<string, unknown>;

  const enProps = (byLocale.en?.root?.props ?? {}) as Record<string, unknown>;
  const enTitle = String(enProps.title ?? "");
  const enExcerpt = String(enProps.excerpt ?? "");
  const enCover = String(enProps.coverImage ?? "");
  const enTagsCsv = String(enProps.tagsCsv ?? "");
  const enCategory = String(enProps.category ?? "").trim();
  const enTagList = enTagsCsv
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
  const readyLocales = LOCALES.filter(({ code }) => {
    if (code === "en") return Boolean(enTitle.trim());
    const locTitle = String(
      (byLocale[code]?.root?.props as Record<string, unknown> | undefined)
        ?.title ?? ""
    ).trim();
    return Boolean(editedLocales[code] && locTitle);
  }).map(({ code }) => code);

  const seoStatus = computeItemSeoScore({
    title: enTitle,
    excerpt: enExcerpt,
    coverImageKey: enCover || null,
    tagsCount: enTagList.length,
    locales: readyLocales,
  });

  const modalTagList = seoDraft.tagsCsv
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
  const modalReadyLocales = LOCALES.filter(({ code }) => {
    if (code === "en") return Boolean(seoDraft.title.trim());
    const locTitle = String(
      (byLocale[code]?.root?.props as Record<string, unknown> | undefined)
        ?.title ?? ""
    ).trim();
    return Boolean(editedLocales[code] && locTitle);
  }).map(({ code }) => code);
  const modalSeoStatus = computeItemSeoScore({
    title: seoDraft.title,
    excerpt: seoDraft.excerpt,
    coverImageKey: seoDraft.coverImage || null,
    tagsCount: modalTagList.length,
    locales: modalReadyLocales,
  });
  const bodyHeadingAudit = useMemo(
    () => inspectArticleHeadings(byLocale.en?.content),
    [byLocale.en]
  );
  const modalDuplicateH1Count = seoDraft.convertBodyH1ToH2
    ? 0
    : bodyHeadingAudit.duplicateH1Count;
  const suggestedTitleFix = useMemo(
    () =>
      !modalSeoStatus.checks.hasGoodTitle
        ? suggestTrimmedTitle(seoDraft.title)
        : null,
    [modalSeoStatus.checks.hasGoodTitle, seoDraft.title]
  );
  const suggestedSummaryFix = useMemo(
    () =>
      !modalSeoStatus.checks.hasSummary
        ? suggestTrimmedSummary(seoDraft.excerpt)
        : null,
    [modalSeoStatus.checks.hasSummary, seoDraft.excerpt]
  );
  const modalAllIssues = useMemo(() => {
    const list: { key: string; text: string }[] = [];
    if (!modalSeoStatus.checks.hasGoodTitle) {
      list.push({
        key: "title",
        text:
          modalSeoStatus.titleLen === 0
            ? "Google Heading (H1 Title) is missing — write 20–68 characters."
            : modalSeoStatus.titleLen < 20
              ? `Google Heading is too short (${modalSeoStatus.titleLen} chars) — expand to 20–68 characters.`
              : `Google Heading is too long (${modalSeoStatus.titleLen} chars) — shorten under 68 characters so Google doesn't cut it off.`,
      });
    }
    if (!modalSeoStatus.checks.hasSummary) {
      list.push({
        key: "summary",
        text:
          modalSeoStatus.excerptLen === 0
            ? "2-Line Google Summary is missing — write 70–175 characters."
            : modalSeoStatus.excerptLen < 70
              ? `2-Line Summary is too short (${modalSeoStatus.excerptLen} chars) — aim for 70–175 characters.`
              : `2-Line Summary is too long (${modalSeoStatus.excerptLen} chars) — trim under 175 characters.`,
      });
    }
    if (modalDuplicateH1Count > 0) {
      list.push({
        key: "headings",
        text: `Article body has ${modalDuplicateH1Count} H1 heading${modalDuplicateH1Count === 1 ? "" : "s"} — keep only 1 main H1 (Headline) and convert body headings to H2.`,
      });
    } else if (bodyHeadingAudit.headingCount === 0) {
      list.push({
        key: "headings",
        text: "Article body has no H2/H3 section headings yet — adding 2+ clear subheadings helps Google rank your page.",
      });
    }
    if (seoDraft.subtitle.trim().length > 0 && seoDraft.subtitle.trim().length < 15) {
      list.push({
        key: "subtitle",
        text: `Hero Subtitle is very short (${seoDraft.subtitle.trim().length} chars) — make it a clear supporting phrase or leave blank.`,
      });
    }
    if (!modalSeoStatus.checks.hasTags) {
      list.push({
        key: "tags",
        text: `Topic Tags: ${modalTagList.length} added — add at least 2–3 relevant keywords.`,
      });
    }
    if (!modalSeoStatus.checks.hasCoverImage) {
      list.push({
        key: "cover",
        text: "Cover Photo is missing — upload a 16:9 image for Google & social sharing.",
      });
    }
    if (!modalSeoStatus.checks.allLanguagesReady) {
      list.push({
        key: "langs",
        text: `Languages: ${modalSeoStatus.missingLocales.map((l) => l.toUpperCase()).join(", ")} missing — clicking Save & Publish below auto-translates all 4 languages.`,
      });
    }
    return list;
  }, [
    bodyHeadingAudit.headingCount,
    modalDuplicateH1Count,
    modalSeoStatus,
    modalTagList.length,
    seoDraft.subtitle,
  ]);

  function openSeoModal() {
    setSeoDraft(buildCurrentSeoDraft());
    setSeoUndoStack([]);
    setSeoRedoStack([]);
    lastSeoEditRef.current = { field: "", ts: 0 };
    setShowSeoModal(true);
  }

  function updateSeoDraft(
    patch: Partial<PuckSeoDraft>,
    fieldKey: string,
    forceSnapshot = false
  ) {
    const now = Date.now();
    const shouldPushSnapshot =
      forceSnapshot ||
      lastSeoEditRef.current.field !== fieldKey ||
      now - lastSeoEditRef.current.ts > 400;

    if (shouldPushSnapshot) {
      setSeoUndoStack((u) => [...u.slice(-39), seoDraft]);
      setSeoRedoStack([]);
    }
    lastSeoEditRef.current = { field: fieldKey, ts: now };
    setSeoDraft((prev) => ({ ...prev, ...patch }));
  }

  function undoSeoDraft() {
    if (seoUndoStack.length === 0) return;
    const previous = seoUndoStack[seoUndoStack.length - 1];
    setSeoRedoStack((r) => [...r, seoDraft]);
    setSeoUndoStack((u) => u.slice(0, -1));
    setSeoDraft(previous);
    lastSeoEditRef.current = { field: "", ts: 0 };
  }

  function redoSeoDraft() {
    if (seoRedoStack.length === 0) return;
    const next = seoRedoStack[seoRedoStack.length - 1];
    setSeoUndoStack((u) => [...u, seoDraft]);
    setSeoRedoStack((r) => r.slice(0, -1));
    setSeoDraft(next);
    lastSeoEditRef.current = { field: "", ts: 0 };
  }

  function buildCommittedEnFromDraft(): {
    enData: Data;
    enSubtitle: string;
    changed: boolean;
  } {
    const currEn = byLocale.en;
    const currProps = (currEn.root?.props ?? {}) as Record<string, unknown>;
    const nextContent =
      seoDraft.convertBodyH1ToH2 && Array.isArray(currEn.content)
        ? currEn.content.map((block) => {
            if (!block || typeof block !== "object") return block;
            const b = block as { type?: string; props?: Record<string, unknown> };
            const p = b.props ?? {};
            if (b.type === "Heading" && String(p.level ?? "").toLowerCase() === "h1") {
              return { ...block, props: { ...p, level: "h2" } };
            }
            if (
              b.type === "HeadingAndText" &&
              String(p.headingLevel ?? "").toLowerCase() === "h1"
            ) {
              return { ...block, props: { ...p, headingLevel: "h2" } };
            }
            return block;
          })
        : currEn.content;

    const propsChanged =
      String(currProps.title ?? "") !== seoDraft.title ||
      String(currProps.excerpt ?? "") !== seoDraft.excerpt ||
      String(currProps.tagsCsv ?? "") !== seoDraft.tagsCsv ||
      String(currProps.coverImage ?? "") !== seoDraft.coverImage;
    const subtitleChanged =
      (subtitlesByLocale.en ?? "") !== seoDraft.subtitle;
    const changed = propsChanged || subtitleChanged || seoDraft.convertBodyH1ToH2;

    const enData: Data = {
      ...currEn,
      content: nextContent,
      root: {
        ...currEn.root,
        props: {
          ...currEn.root?.props,
          title: seoDraft.title,
          excerpt: seoDraft.excerpt,
          tagsCsv: seoDraft.tagsCsv,
          coverImage: seoDraft.coverImage,
        } as NonNullable<Data["root"]["props"]>,
      },
    };
    return { enData, enSubtitle: seoDraft.subtitle, changed };
  }

  function applySeoDraftToEditor(remountPuck: boolean) {
    const { enData, enSubtitle, changed } = buildCommittedEnFromDraft();
    if (!changed) return { enData, enSubtitle };

    setByLocale((prev) => ({
      ...prev,
      en: enData,
    }));
    setSubtitlesByLocale((prev) => ({
      ...prev,
      en: enSubtitle,
    }));
    setEditedLocales((prev) => ({ ...prev, en: true }));
    if (remountPuck) {
      setPuckRevision((r) => r + 1);
    }
    return { enData, enSubtitle };
  }

  useEffect(() => {
    if (!showSeoModal) return;
    const onModalKeyDown = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
      const key = e.key.toLowerCase();
      if (key === "z" && !e.shiftKey) {
        if (seoUndoStack.length > 0) {
          e.preventDefault();
          undoSeoDraft();
        }
      } else if (key === "y" || (key === "z" && e.shiftKey)) {
        if (seoRedoStack.length > 0) {
          e.preventDefault();
          redoSeoDraft();
        }
      }
    };
    window.addEventListener("keydown", onModalKeyDown);
    return () => window.removeEventListener("keydown", onModalKeyDown);
  });

  async function handleSeoCoverUpload(file: File | undefined) {
    if (!file) return;
    setUploadingSeoCover(true);
    try {
      const url = await uploadMediaFile(file);
      updateSeoDraft({ coverImage: url }, "coverImage", true);
      setStatus("success", "Cover photo uploaded.");
    } catch (err) {
      setStatus(
        "error",
        err instanceof Error ? err.message : "Failed to upload cover photo."
      );
    } finally {
      setUploadingSeoCover(false);
    }
  }

  function setStatus(kind: "success" | "error", text: string) {
    setStatusBanner({ id: Date.now(), kind, text });
  }

  useEffect(() => {
    if (!statusBanner) return;
    const timer = window.setTimeout(() => {
      setStatusBanner(null);
    }, 3500);
    return () => window.clearTimeout(timer);
  }, [statusBanner]);

  function applyTemplate(
    factory: (opts: { locale: ContentLocale }) => Data,
    label: string,
    defaultSubtitle = ""
  ) {
    setContentId(null);
    setItemStatus("DRAFT");
    setSlug("");
    setSubtitlesByLocale({
      en: defaultSubtitle,
      fr: defaultSubtitle,
      es: defaultSubtitle,
      ar: defaultSubtitle,
    });
    setOverwritePrompt(false);
    setByLocale({
      en: factory({ locale: "en" }),
      fr: factory({ locale: "fr" }),
      es: factory({ locale: "es" }),
      ar: factory({ locale: "ar" }),
    });
    setEditedLocales({ en: true, fr: false, es: false, ar: false });
    setActiveLocale("en");
    setPuckRevision((r) => r + 1);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", "/admin/puck-test");
    }
    setStatus("success", `Loaded ${label}.`);
  }

  function updateRootField(key: string, val: string) {
    setByLocale((prev) => {
      const curr = prev[activeLocale];
      return {
        ...prev,
        [activeLocale]: {
          ...curr,
          root: {
            ...curr.root,
            props: {
              ...curr.root?.props,
              [key]: val,
            },
          },
        },
      };
    });
    setEditedLocales((prev) => ({ ...prev, [activeLocale]: true }));
    setPuckRevision((r) => r + 1);
  }

  function handleLocaleSwitch(nextLocale: ContentLocale) {
    setOverwritePrompt(false);
    setActiveLocale(nextLocale);
    setPuckRevision((r) => r + 1);
  }

  function handlePuckChange(nextData: Data) {
    setByLocale((prev) => ({
      ...prev,
      [activeLocale]: nextData,
    }));
    setEditedLocales((prev) => ({ ...prev, [activeLocale]: true }));
  }

  async function handleSave(
    targetStatus: "DRAFT" | "PUBLISHED",
    explicitData?: Data,
    explicitEnData?: Data,
    explicitEnSubtitle?: string
  ) {
    setSaving(true);
    setStatusBanner(null);

    try {
      const latestMap: Record<ContentLocale, Data> = {
        ...byLocale,
        ...(explicitEnData ? { en: explicitEnData } : {}),
        ...(explicitData ? { [activeLocale]: explicitData } : {}),
      };
      const nextFlags: Record<ContentLocale, boolean> = { ...editedLocales };
      const nextSubtitles: Record<ContentLocale, string> = {
        ...subtitlesByLocale,
        ...(explicitEnSubtitle !== undefined ? { en: explicitEnSubtitle } : {}),
      };

      const enData = latestMap.en;
      const enProps = (enData.root?.props ?? {}) as Record<string, unknown>;
      const enCat = String(enProps.category ?? "").trim();
      const enSubtitle = String(nextSubtitles.en ?? "").trim();

      // When publishing, ensure FR / ES / AR hero & body translations are all populated cleanly
      if (targetStatus === "PUBLISHED") {
        const localesToSync = (["fr", "es", "ar"] as const).filter((loc) => {
          if (!nextFlags[loc]) return true;
          const locProps = (latestMap[loc]?.root?.props ?? {}) as Record<
            string,
            unknown
          >;
          const locCat = String(locProps.category ?? "").trim();
          const needCat = Boolean(
            enCat && (!locCat || locCat.toLowerCase() === enCat.toLowerCase())
          );
          const needSub = Boolean(
            enSubtitle && !String(nextSubtitles[loc] ?? "").trim()
          );
          return needCat || needSub;
        });

        if (localesToSync.length > 0) {
          const results = await Promise.all(
            localesToSync.map(async (loc) => {
              const wasEdited = Boolean(nextFlags[loc]);
              try {
                const trRes = await fetch("/api/admin/puck-test/translate", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    targetLocale: loc,
                    puckData: enData,
                    subtitle: enSubtitle,
                  }),
                });
                if (!trRes.ok) return null;
                const trJson = (await trRes.json()) as {
                  puckData?: Data;
                  subtitle?: string;
                };
                if (!trJson.puckData) return null;
                return { loc, wasEdited, ...trJson };
              } catch {
                return null;
              }
            })
          );

          for (const resItem of results) {
            if (!resItem || !resItem.puckData) continue;
            if (!resItem.wasEdited) {
              latestMap[resItem.loc] = resItem.puckData;
              nextFlags[resItem.loc] = true;
            } else {
              const trRoot = (resItem.puckData.root?.props ?? {}) as Record<
                string,
                unknown
              >;
              const prevLoc = latestMap[resItem.loc];
              const prevLocRoot = (prevLoc?.root?.props ?? {}) as Record<
                string,
                unknown
              >;
              latestMap[resItem.loc] = {
                ...prevLoc,
                root: {
                  ...prevLoc.root,
                  props: {
                    ...prevLocRoot,
                    ...(trRoot.category ? { category: trRoot.category } : {}),
                    ...(trRoot.readTime ? { readTime: trRoot.readTime } : {}),
                    ...(!prevLocRoot.tagsCsv && trRoot.tagsCsv
                      ? { tagsCsv: trRoot.tagsCsv }
                      : {}),
                  } as NonNullable<Data["root"]["props"]>,
                },
              };
            }
            if (resItem.subtitle) {
              nextSubtitles[resItem.loc] = resItem.subtitle;
            }
          }
          setEditedLocales(nextFlags);
          setSubtitlesByLocale(nextSubtitles);
        }
      }

      setByLocale(latestMap);

      const titleSlug = String(enProps.title ?? "")
        .toLowerCase()
        .replace(/[^a-z0-9\s-]+/g, "")
        .trim()
        .replace(/\s+/g, "-");
      const cleanSlug =
        (slug || "").trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-") ||
        (titleSlug && titleSlug !== "untitled-article"
          ? titleSlug
          : `article-${Date.now().toString(36)}`);
      const tags = String(enProps.tagsCsv ?? "")
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
      const coverKey = String(enProps.coverImage ?? "").replace(
        /^\/api\/media\//,
        ""
      );

      const translationsPayload = LOCALES.filter(
        ({ code }) => code === "en" || nextFlags[code]
      ).map(({ code }) => {
        const d = latestMap[code];
        const rp = (d.root?.props ?? {}) as Record<string, unknown>;
        return {
          locale: code,
          title: String(rp.title ?? "").trim() || "Untitled Article",
          subtitle: nextSubtitles[code] || enSubtitle || "",
          excerpt: String(rp.excerpt ?? ""),
          body: puckDataToRoacsBody(d) as unknown as Record<string, unknown>,
        };
      });

      const payload = {
        type: "BLOG",
        slug: cleanSlug,
        status: targetStatus,
        category: String(enProps.category ?? "Engineering"),
        tags,
        author: String(enProps.author ?? "Roacs Team"),
        author_role: String(enProps.authorRole ?? ""),
        read_time: String(enProps.readTime ?? "5 min read"),
        cover_image_key: coverKey || null,
        banner_image_key: coverKey || null,
        metadata: {
          displayDate: String(enProps.date ?? ""),
          isPuckTest: true,
          ...(typeof enProps.coverWidth === "number" && enProps.coverWidth < 100
            ? {
                coverWidth: enProps.coverWidth,
                coverAlign: String(enProps.coverAlign ?? "left"),
              }
            : {}),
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
      const json = (await res.json()) as {
        ok?: boolean;
        id?: string;
        error?: string;
      };

      if (!res.ok || !json.id) {
        setStatus(
          "error",
          json.error ||
            (targetStatus === "PUBLISHED"
              ? "Failed to publish article."
              : "Failed to save draft.")
        );
        return;
      }

      setSlug(cleanSlug);
      setItemStatus(targetStatus);
      if (!contentId) {
        setContentId(json.id);
        window.history.replaceState(null, "", `/admin/puck-test?id=${json.id}`);
      }
      if (targetStatus === "PUBLISHED") {
        setStatus("success", "Article published! Redirecting...");
        router.push("/admin/blogs?saved=1");
        router.refresh();
        return;
      }
      router.refresh();
      setStatus("success", "Draft saved.");
    } catch {
      setStatus("error", "Could not save article. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  async function handleOpenDraft(draftId: string) {
    if (!draftId) return;
    setLoadingDraft(true);
    setStatusBanner(null);
    try {
      const res = await fetch(`/api/admin/content/${draftId}`, {
        cache: "no-store",
      });
      const json = (await res.json()) as {
        item?: {
          id?: string;
          slug?: string;
          status?: ContentStatus;
          category?: string;
          tags?: string[];
          author?: string;
          author_role?: string;
          read_time?: string;
          cover_image_key?: string | null;
          metadata?: Record<string, unknown>;
        };
        translations?: Array<{
          locale: ContentLocale;
          title: string;
          subtitle: string;
          excerpt: string;
          body: Record<string, unknown>;
        }>;
      };
      if (!res.ok || !json.item) {
        setStatus("error", "Could not load selected draft.");
        return;
      }
      const item = json.item;
      const trs = json.translations || [];
      const enTr = trs.find((t) => t.locale === "en") ?? trs[0];
      const coverUrl = item.cover_image_key
        ? item.cover_image_key.startsWith("/") ||
          item.cover_image_key.startsWith("http")
          ? item.cover_image_key
          : `/api/media/${item.cover_image_key}`
        : "";
      const tagsCsv = Array.isArray(item.tags) ? item.tags.join(", ") : "";
      const displayDate =
        typeof item.metadata?.displayDate === "string"
          ? item.metadata.displayDate
          : "Dec 2026";

      const nextMap = {} as Record<ContentLocale, Data>;
      const nextFlags = {} as Record<ContentLocale, boolean>;
      const nextSubtitles = {} as Record<ContentLocale, string>;
      for (const { code } of LOCALES) {
        const found = trs.find((t) => t.locale === code);
        nextFlags[code] = Boolean(found);
        nextSubtitles[code] = found?.subtitle ?? "";
        const src = found ?? enTr;
        const srcBody = (src?.body ?? {}) as Record<string, unknown>;
        const srcPuckRoot = (
          (
            srcBody.puck as
              | { root?: { props?: Record<string, unknown> } }
              | undefined
          )?.root?.props ?? {}
        ) as Record<string, unknown>;
        const pickLoc = (
          bodyKey: string,
          rootKey: string,
          fallback: string
        ) => {
          const bVal =
            typeof srcBody[bodyKey] === "string"
              ? String(srcBody[bodyKey]).trim()
              : "";
          if (bVal) return bVal;
          const pVal =
            typeof srcPuckRoot[rootKey] === "string"
              ? String(srcPuckRoot[rootKey]).trim()
              : "";
          return pVal || fallback;
        };
        const locTagsCsv =
          Array.isArray(srcBody.tags) && srcBody.tags.length > 0
            ? srcBody.tags
                .map((t) => String(t).trim())
                .filter(Boolean)
                .join(", ")
            : typeof srcPuckRoot.tagsCsv === "string" &&
                srcPuckRoot.tagsCsv.trim()
              ? srcPuckRoot.tagsCsv.trim()
              : tagsCsv;

        nextMap[code] = roacsBodyToPuckData(src?.body ?? {}, {
          locale: code,
          category: pickLoc(
            "category",
            "category",
            item.category || "Engineering"
          ),
          date: pickLoc("displayDate", "date", displayDate),
          readTime: pickLoc(
            "readTime",
            "readTime",
            item.read_time || "5 min read"
          ),
          author: pickLoc("author", "author", item.author || "Roacs Team"),
          authorRole: pickLoc(
            "authorRole",
            "authorRole",
            item.author_role || ""
          ),
          tagsCsv: locTagsCsv,
          coverImage: coverUrl,
          ...(typeof item.metadata?.coverWidth === "number"
            ? { coverWidth: item.metadata.coverWidth }
            : {}),
          ...(item.metadata?.coverAlign === "center" ||
          item.metadata?.coverAlign === "right" ||
          item.metadata?.coverAlign === "left"
            ? { coverAlign: item.metadata.coverAlign }
            : {}),
          title: src?.title || "Untitled Article",
          excerpt: src?.excerpt || "",
        });
      }
      setContentId(item.id || draftId);
      setItemStatus(item.status ?? "DRAFT");
      setSlug(item.slug || `draft-${Date.now()}`);
      setSubtitlesByLocale(nextSubtitles);
      setByLocale(nextMap);
      setEditedLocales(nextFlags);
      setActiveLocale("en");
      setPuckRevision((r) => r + 1);
      window.history.replaceState(null, "", `/admin/puck-test?id=${draftId}`);
      setStatus("success", "Draft loaded.");
    } catch {
      setStatus("error", "Error loading saved draft.");
    } finally {
      setLoadingDraft(false);
    }
  }

  async function runTranslate(forceOverwrite = false) {
    if (activeLocale === "en") return;
    if (editedLocales[activeLocale] && !forceOverwrite) {
      setOverwritePrompt(true);
      return;
    }

    setOverwritePrompt(false);
    setTranslating(true);
    setStatusBanner(null);

    try {
      const res = await fetch("/api/admin/puck-test/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          targetLocale: activeLocale,
          puckData: byLocale.en,
          subtitle: subtitlesByLocale.en || "",
        }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        puckData?: Data;
        subtitle?: string;
        error?: string;
      };
      if (!res.ok || !json.puckData) {
        setStatus("error", json.error || "Translation failed.");
        return;
      }

      setByLocale((prev) => ({
        ...prev,
        [activeLocale]: json.puckData!,
      }));
      if (json.subtitle) {
        setSubtitlesByLocale((prev) => ({
          ...prev,
          [activeLocale]: json.subtitle!,
        }));
      }
      setEditedLocales((prev) => ({ ...prev, [activeLocale]: true }));
      setPuckRevision((r) => r + 1);
      setStatus("success", `Translated to ${activeLocale.toUpperCase()}.`);
    } catch {
      setStatus("error", "Translation request failed.");
    } finally {
      setTranslating(false);
    }
  }

  const overrides: Partial<Overrides> = useMemo(
    () => ({
      puck: RoacsPuckStoreBridge,
      drawer: SearchableDrawerWrapper,
      drawerItem: RoacsDrawerItem,
      iframe: RoacsIframeBridge,
      actionBar: RoacsActionBar,
      header: () => <></>,
      headerActions: () => <></>,
    }),
    []
  );

  return (
    <div className="roacs-puck-studio">
      <AdminSidebar
        userName={userName}
        userEmail={userEmail}
        collapsible
        defaultCollapsed
      />

      <div className="roacs-puck-workspace">
        {/* Clean Single Top Studio Bar */}
        <div className="roacs-puck-topbar">
          <div className="roacs-puck-topbar-left">
            <strong className="roacs-puck-topbar-title">
              Blog Editor
            </strong>
            <span className={`roacs-puck-status-dot ${contentId ? "is-saved" : ""}`}>
              {!contentId
                ? "Unsaved"
                : itemStatus === "PUBLISHED"
                  ? "Published"
                  : "Saved Draft"}
            </span>

            <span className="roacs-puck-topbar-sep" aria-hidden="true" />

            <select
              aria-label="Choose a template"
              value=""
              disabled={loadingDraft}
              className="roacs-puck-select"
              onChange={(e) => {
                const val = e.target.value;
                if (!val) return;
                if (val === "__blank__") {
                  applyTemplate(createEmptyPuckData, "New Blank Template");
                } else if (val === "__starter__") {
                  applyTemplate(
                    createStarterPuckData,
                    "Article with Sidebar",
                    "Visual Architecture Deep Dive"
                  );
                } else if (val === "__split__") {
                  applyTemplate(createSplitHeroPuckData, "Split Hero Feature");
                } else if (val === "__minimal__") {
                  applyTemplate(createMinimalPuckData, "Minimal Essay");
                } else {
                  void handleOpenDraft(val);
                }
              }}
            >
              <option value="">Templates...</option>
              <optgroup label="Templates">
                <option value="__blank__">New Blank Template</option>
                <option value="__starter__">Article with Sidebar</option>
                <option value="__split__">Split Hero Feature</option>
                <option value="__minimal__">Minimal Essay</option>
              </optgroup>
              {draftOptions.length > 0 ? (
                <optgroup label="Saved Drafts">
                  {draftOptions.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.title.length > 30 ? `${b.title.slice(0, 30)}...` : b.title}
                    </option>
                  ))}
                </optgroup>
              ) : null}
            </select>
          </div>

          <div className="roacs-puck-topbar-right">
            <div className="roacs-puck-lang-tabs">
              {LOCALES.map((loc) => {
                const active = loc.code === activeLocale;
                return (
                  <button
                    key={loc.code}
                    type="button"
                    onClick={() => handleLocaleSwitch(loc.code)}
                    className={`roacs-puck-lang-btn ${active ? "active" : ""}`}
                  >
                    {loc.label}
                  </button>
                );
              })}
            </div>

            {activeLocale !== "en" ? (
              <button
                type="button"
                disabled={translating}
                onClick={() => runTranslate(false)}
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
              onClick={openSeoModal}
              className="roacs-puck-tool-btn"
              style={{
                borderColor: seoStatus.seoScore < 100 ? "#f59e0b" : "#16a34a",
                color: seoStatus.seoScore < 100 ? "#92400e" : "#166534",
                background: seoStatus.seoScore < 100 ? "#fffbeb" : "#f0fdf4",
                fontWeight: 700,
              }}
              title="Open SEO field guide & quick fix"
            >
              <span>SEO {seoStatus.seoScore}/100</span>
            </button>

            <button
              type="button"
              onClick={() => setShowMetaModal(true)}
              className="roacs-puck-tool-btn"
              title="Edit URL slug, author, tags & SEO"
            >
              <SlidersHorizontal size={12} />
              <span>Article Info</span>
            </button>

            <button
              type="button"
              onClick={() => setShowRenderModal(true)}
              className="roacs-puck-tool-btn"
              title="Preview final blog view"
            >
              <Eye size={12} />
              <span>Preview</span>
            </button>

            <BlogShareMenu
              variant="editor"
              buttonLabel="Share"
              title={String(currentRoot.title ?? "Untitled Article")}
              summary={String(currentRoot.excerpt ?? "")}
              isDraft={itemStatus !== "PUBLISHED"}
              liveHref={
                slug ? `/blog/${slug}` : undefined
              }
              url={(() => {
                const resolvedSlug =
                  (slug || "").trim() ||
                  String(currentRoot.title ?? "")
                    .toLowerCase()
                    .replace(/[^a-z0-9\s-]+/g, "")
                    .trim()
                    .replace(/\s+/g, "-");
                const path = resolvedSlug
                  ? `/blog/${resolvedSlug}`
                  : "/blog";
                return typeof window !== "undefined"
                  ? `${window.location.origin}${path}`
                  : `https://roacs.com${path}`;
              })()}
            />

            <button
              type="button"
              disabled={saving}
              onClick={() => handleSave("DRAFT")}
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
              onClick={() => handleSave("PUBLISHED")}
              className="roacs-puck-tool-btn is-primary"
            >
              {saving ? (
                <Loader2 size={12} className="animate-spin" />
              ) : (
                <Globe size={12} />
              )}
              <span>
                {saving ? "Publishing..." : "Publish"}
              </span>
            </button>
          </div>
        </div>

      {/* Overwrite manual translation confirmation */}
      {overwritePrompt ? (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "6px 14px",
            background: "#fffbeb",
            borderBottom: "1px solid #fde68a",
            fontSize: 11.5,
            color: "#92400e",
          }}
        >
          <span>
            {activeLocale.toUpperCase()} already has content. Overwrite with a fresh Gemini
            translation from EN?
          </span>
          <div style={{ display: "flex", gap: 6 }}>
            <button
              type="button"
              onClick={() => runTranslate(true)}
              style={{
                padding: "4px 9px",
                fontSize: 11,
                fontWeight: 600,
                background: "#a81010",
                color: "#fff",
                border: "none",
                borderRadius: 4,
                cursor: "pointer",
              }}
            >
              Yes, Translate & Overwrite
            </button>
            <button
              type="button"
              onClick={() => setOverwritePrompt(false)}
              style={{
                padding: "4px 9px",
                fontSize: 11,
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
      ) : null}

      {/* Main 3-Panel Visual Editor Canvas */}
      <div style={{ flex: 1, minHeight: 0, position: "relative" }}>
        <DrawerSearchContext.Provider
          value={{ query: drawerQuery, setQuery: setDrawerQuery }}
        >
          <IframeSyncContext.Provider value={{ locale: activeLocale }}>
            <Puck
              key={`${activeLocale}-${puckRevision}`}
              config={roacsPuckConfig}
              data={currentData}
              plugins={ROACS_PLUGINS}
              height="100%"
              ui={{
                leftSideBarWidth: 232,
                rightSideBarWidth: 258,
                viewports: {
                  current: { width: "100%", height: "auto" },
                  controlsVisible: true,
                  options: VIEWPORTS,
                },
              }}
              viewports={VIEWPORTS}
              dnd={{ enableDragHandle: true }}
              iframe={{ enabled: true, syncHostStyles: true }}
              headerTitle=""
              headerPath=""
              onChange={handlePuckChange}
              onPublish={(d) => handleSave("PUBLISHED", d)}
              overrides={overrides}
            />
          </IframeSyncContext.Provider>
        </DrawerSearchContext.Provider>
      </div>

      {/* SEO & Metadata Modal */}
      {showMetaModal ? (
        <div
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
              borderRadius: 6,
              padding: 20,
              boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
              display: "flex",
              flexDirection: "column",
              gap: 12,
              maxHeight: "88vh",
              overflowY: "auto",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <strong style={{ fontSize: 13.5, color: "#101d35" }}>
                Article Info ({activeLocale.toUpperCase()})
              </strong>
              <button
                type="button"
                onClick={() => setShowMetaModal(false)}
                style={{
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  color: "#64748b",
                }}
              >
                <X size={16} />
              </button>
            </div>

            <label className="roacs-admin-field">
              <span className="roacs-admin-label">URL Slug (Shared)</span>
              <input
                className="roacs-admin-input"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
              />
            </label>

            <label className="roacs-admin-field">
              <span className="roacs-admin-label">Hero Subtitle (SEO)</span>
              <input
                className="roacs-admin-input"
                value={subtitlesByLocale[activeLocale] ?? ""}
                onChange={(e) => {
                  const val = e.target.value;
                  setSubtitlesByLocale((prev) => ({
                    ...prev,
                    [activeLocale]: val,
                  }));
                }}
                placeholder="Short eyebrow subtitle"
              />
            </label>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <label className="roacs-admin-field">
                <span className="roacs-admin-label">Category</span>
                <input
                  className="roacs-admin-input"
                  value={String(currentRoot.category ?? "")}
                  onChange={(e) => updateRootField("category", e.target.value)}
                />
              </label>
              <label className="roacs-admin-field">
                <span className="roacs-admin-label">Read Time</span>
                <input
                  className="roacs-admin-input"
                  value={String(currentRoot.readTime ?? "")}
                  onChange={(e) => updateRootField("readTime", e.target.value)}
                />
              </label>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <label className="roacs-admin-field">
                <span className="roacs-admin-label">Author</span>
                <input
                  className="roacs-admin-input"
                  value={String(currentRoot.author ?? "")}
                  onChange={(e) => updateRootField("author", e.target.value)}
                />
              </label>
              <label className="roacs-admin-field">
                <span className="roacs-admin-label">Author Role</span>
                <input
                  className="roacs-admin-input"
                  value={String(currentRoot.authorRole ?? "")}
                  onChange={(e) => updateRootField("authorRole", e.target.value)}
                />
              </label>
            </div>

            <label className="roacs-admin-field">
              <span className="roacs-admin-label">Tags (comma separated)</span>
              <input
                className="roacs-admin-input"
                value={String(currentRoot.tagsCsv ?? "")}
                onChange={(e) => updateRootField("tagsCsv", e.target.value)}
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

      {/* Quick SEO Fix Guide Modal */}
      {showSeoModal ? (
        <div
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
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                  <strong style={{ fontSize: 15.5, color: "#101d35" }}>
                    Quick SEO Fix — Score: {modalSeoStatus.seoScore}/100
                  </strong>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      padding: "2px 8px",
                      borderRadius: 999,
                      background: modalSeoStatus.seoScore === 100 ? "#f0fdf4" : "#fffbeb",
                      color: modalSeoStatus.seoScore === 100 ? "#15803d" : "#b45309",
                      border: `1px solid ${modalSeoStatus.seoScore === 100 ? "#bbf7d0" : "#fde68a"}`,
                    }}
                  >
                    {modalAllIssues.length === 0
                      ? "All Checks Pass"
                      : `${modalAllIssues.length} issue${modalAllIssues.length === 1 ? "" : "s"} to review`}
                  </span>
                </div>
                <div style={{ fontSize: 12, color: "#64748b", marginTop: 3 }}>
                  Fix all headings, summary, tags &amp; photo right here. Supports <strong>Ctrl+Z</strong> undo cleanly.
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <button
                  type="button"
                  disabled={seoUndoStack.length === 0}
                  onClick={undoSeoDraft}
                  title="Undo (Ctrl+Z)"
                  aria-label="Undo (Ctrl+Z)"
                  className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
                  style={{ padding: "5px 8px", opacity: seoUndoStack.length === 0 ? 0.45 : 1 }}
                >
                  <Undo2 size={14} />
                </button>
                <button
                  type="button"
                  disabled={seoRedoStack.length === 0}
                  onClick={redoSeoDraft}
                  title="Redo (Ctrl+Y)"
                  aria-label="Redo (Ctrl+Y)"
                  className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
                  style={{ padding: "5px 8px", opacity: seoRedoStack.length === 0 ? 0.45 : 1 }}
                >
                  <Redo2 size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => setShowSeoModal(false)}
                  style={{
                    border: "none",
                    background: "transparent",
                    cursor: "pointer",
                    color: "#64748b",
                    padding: 6,
                  }}
                  aria-label="Close SEO guide"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* All Issues Summary Box */}
            {modalAllIssues.length > 0 ? (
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
                <div style={{ fontSize: 11.5, fontWeight: 700, color: "#92400e", display: "flex", alignItems: "center", gap: 6 }}>
                  <AlertCircle size={14} />
                  <span>All Detected SEO &amp; Heading Issues ({modalAllIssues.length})</span>
                </div>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12, color: "#78350f", display: "flex", flexDirection: "column", gap: 3 }}>
                  {modalAllIssues.map((iss) => (
                    <li key={iss.key}>{iss.text}</li>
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
                <span>All Google Title, Summary, Heading Hierarchy, Photo &amp; Language checks pass cleanly.</span>
              </div>
            )}

            <label className="roacs-admin-field">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="roacs-admin-label">1. Headline (Google H1 Title)</span>
                <span
                  style={{
                    fontSize: 11.5,
                    fontWeight: 700,
                    color: modalSeoStatus.checks.hasGoodTitle ? "#15803d" : "#b45309",
                  }}
                >
                  {modalSeoStatus.titleLen} / 20–68 chars {modalSeoStatus.checks.hasGoodTitle ? "✓" : "— adjust length"}
                </span>
              </div>
              <input
                className="roacs-admin-input"
                style={{
                  borderColor: !modalSeoStatus.checks.hasGoodTitle ? "#d97706" : undefined,
                  background: !modalSeoStatus.checks.hasGoodTitle ? "#fffdf5" : undefined,
                }}
                value={seoDraft.title}
                onChange={(e) => updateSeoDraft({ title: e.target.value }, "title")}
                placeholder="Write a clear 20–68 character headline for Google"
              />
              {!modalSeoStatus.checks.hasGoodTitle ? (
                <div
                  style={{
                    marginTop: 6,
                    padding: "7px 10px",
                    borderRadius: 8,
                    background: "#f8fafc",
                    border: "1px solid #e2e8f0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 8,
                    fontSize: 11.5,
                  }}
                >
                  {suggestedTitleFix ? (
                    <>
                      <span style={{ color: "#334155" }}>
                        <strong>Suggested fix:</strong> &ldquo;{suggestedTitleFix}&rdquo; ({suggestedTitleFix.length} chars)
                      </span>
                      <button
                        type="button"
                        className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
                        style={{ flexShrink: 0, padding: "4px 9px", fontSize: 11 }}
                        onClick={() => updateSeoDraft({ title: suggestedTitleFix }, "title-suggest", true)}
                      >
                        Apply Suggestion
                      </button>
                    </>
                  ) : (
                    <span style={{ color: "#475569" }}>
                      <strong>Tip:</strong> Start with the main topic{enCategory ? ` (${enCategory})` : ""} + clear outcome in 20–68 characters.
                    </span>
                  )}
                </div>
              ) : null}
            </label>

            <label className="roacs-admin-field">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="roacs-admin-label">2. Hero Subtitle (Supporting Heading)</span>
                <span style={{ fontSize: 11.5, color: "#64748b" }}>
                  {seoDraft.subtitle.trim().length} chars
                </span>
              </div>
              <input
                className="roacs-admin-input"
                value={seoDraft.subtitle}
                onChange={(e) => updateSeoDraft({ subtitle: e.target.value }, "subtitle")}
                placeholder="Optional supporting line shown under the main headline"
              />
            </label>

            <label className="roacs-admin-field">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="roacs-admin-label">3. Short Summary (2-Line Google Summary)</span>
                <span
                  style={{
                    fontSize: 11.5,
                    fontWeight: 700,
                    color: modalSeoStatus.checks.hasSummary ? "#15803d" : "#b45309",
                  }}
                >
                  {modalSeoStatus.excerptLen} / 70–175 chars {modalSeoStatus.checks.hasSummary ? "✓" : modalSeoStatus.excerptLen > 175 ? "— shorten" : "— add more detail"}
                </span>
              </div>
              <textarea
                rows={3}
                className="roacs-admin-textarea"
                style={{
                  borderColor: !modalSeoStatus.checks.hasSummary ? "#d97706" : undefined,
                  background: !modalSeoStatus.checks.hasSummary ? "#fffdf5" : undefined,
                }}
                value={seoDraft.excerpt}
                onChange={(e) => updateSeoDraft({ excerpt: e.target.value }, "excerpt")}
                placeholder="Write a concise 2-line summary (70–175 characters)"
              />
              {!modalSeoStatus.checks.hasSummary ? (
                <div
                  style={{
                    marginTop: 6,
                    padding: "7px 10px",
                    borderRadius: 8,
                    background: "#f8fafc",
                    border: "1px solid #e2e8f0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 8,
                    fontSize: 11.5,
                  }}
                >
                  {suggestedSummaryFix ? (
                    <>
                      <span style={{ color: "#334155" }}>
                        <strong>Suggested fix:</strong> &ldquo;{suggestedSummaryFix}&rdquo; ({suggestedSummaryFix.length} chars)
                      </span>
                      <button
                        type="button"
                        className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
                        style={{ flexShrink: 0, padding: "4px 9px", fontSize: 11 }}
                        onClick={() => updateSeoDraft({ excerpt: suggestedSummaryFix }, "excerpt-suggest", true)}
                      >
                        Apply Suggestion
                      </button>
                    </>
                  ) : (
                    <span style={{ color: "#475569" }}>
                      <strong>Tip:</strong> Summarize the key problem solved, audience, and business value in 70–175 characters.
                    </span>
                  )}
                </div>
              ) : null}
            </label>

            {/* Body Headings Audit */}
            <div
              style={{
                padding: "9px 12px",
                borderRadius: 9,
                background: modalDuplicateH1Count > 0 ? "#fffbeb" : "#faf9f5",
                border: `1px solid ${modalDuplicateH1Count > 0 ? "#fde68a" : "rgba(16, 29, 53, 0.08)"}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 10,
                fontSize: 12,
              }}
            >
              <div>
                <strong style={{ color: modalDuplicateH1Count > 0 ? "#b45309" : "#15803d" }}>
                  4. Article Body Headings:{" "}
                  {modalDuplicateH1Count > 0
                    ? `${modalDuplicateH1Count} duplicate H1 found`
                    : bodyHeadingAudit.headingCount > 0
                      ? `Clean ✓ (${bodyHeadingAudit.headingCount} H2/H3 heading${bodyHeadingAudit.headingCount === 1 ? "" : "s"})`
                      : "0 body headings"}
                </strong>
                <div style={{ color: "#64748b", marginTop: 2 }}>
                  {modalDuplicateH1Count > 0
                    ? "Keep only 1 main H1 (your Headline above). Convert extra H1 blocks in the article body to H2."
                    : "Your article keeps 1 main H1 headline and clean H2/H3 subheadings for Google."}
                </div>
              </div>
              {bodyHeadingAudit.duplicateH1Count > 0 ? (
                <button
                  type="button"
                  className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
                  style={{ flexShrink: 0 }}
                  onClick={() =>
                    updateSeoDraft(
                      { convertBodyH1ToH2: !seoDraft.convertBodyH1ToH2 },
                      "headings-h1",
                      true
                    )
                  }
                >
                  {seoDraft.convertBodyH1ToH2
                    ? "H1 → H2 Queued ✓"
                    : `Convert H1 → H2`}
                </button>
              ) : null}
            </div>

            <label className="roacs-admin-field">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="roacs-admin-label">5. Topic Tags (comma separated)</span>
                <span
                  style={{
                    fontSize: 11.5,
                    fontWeight: 700,
                    color: modalSeoStatus.checks.hasTags ? "#15803d" : "#b45309",
                  }}
                >
                  {modalTagList.length} tags (min 2) {modalSeoStatus.checks.hasTags ? "✓" : ""}
                </span>
              </div>
              <input
                className="roacs-admin-input"
                style={{
                  borderColor: !modalSeoStatus.checks.hasTags ? "#d97706" : undefined,
                }}
                value={seoDraft.tagsCsv}
                onChange={(e) => updateSeoDraft({ tagsCsv: e.target.value }, "tagsCsv")}
                placeholder="ai, cloud, software engineering"
              />
              {!modalSeoStatus.checks.hasTags && enCategory ? (
                <div style={{ marginTop: 4, display: "flex", alignItems: "center", gap: 8, fontSize: 11.5, color: "#475569" }}>
                  <span>Quick suggestion:</span>
                  <button
                    type="button"
                    className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
                    style={{ padding: "3px 8px", fontSize: 11 }}
                    onClick={() => {
                      const nextTags = Array.from(
                        new Set([...modalTagList, enCategory, "Software Engineering"])
                      ).join(", ");
                      updateSeoDraft({ tagsCsv: nextTags }, "tags-suggest", true);
                    }}
                  >
                    + {enCategory}, Software Engineering
                  </button>
                </div>
              ) : null}
            </label>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 10,
                fontSize: 12,
                padding: 12,
                borderRadius: 10,
                background: "#faf9f5",
                border: "1px solid rgba(16, 29, 53, 0.08)",
              }}
            >
              <div>
                <strong style={{ color: modalSeoStatus.checks.hasCoverImage ? "#15803d" : "#b45309" }}>
                  6. Cover Photo: {modalSeoStatus.checks.hasCoverImage ? "Set ✓" : "Missing"}
                </strong>
                <div style={{ color: "#64748b", marginTop: 2 }}>
                  Used for Google Discover &amp; social sharing cards.
                </div>
                <label
                  className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
                  style={{ marginTop: 6, display: "inline-flex" }}
                >
                  {uploadingSeoCover ? "Uploading..." : modalSeoStatus.checks.hasCoverImage ? "Change Cover Photo" : "Upload Cover Photo"}
                  <input
                    type="file"
                    accept="image/*"
                    style={{ display: "none" }}
                    onChange={(e) => handleSeoCoverUpload(e.target.files?.[0])}
                  />
                </label>
              </div>
              <div>
                <strong style={{ color: modalSeoStatus.checks.allLanguagesReady ? "#15803d" : "#b45309" }}>
                  7. Languages: {modalReadyLocales.length}/4 Ready
                </strong>
                <div style={{ color: "#64748b", marginTop: 2 }}>
                  {modalSeoStatus.checks.allLanguagesReady
                    ? "EN, FR, ES & AR all translated."
                    : `Save & Publish auto-translates ${modalSeoStatus.missingLocales.map((l) => l.toUpperCase()).join(", ")}.`}
                </div>
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
              <button
                type="button"
                onClick={() => setShowSeoModal(false)}
                className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  applySeoDraftToEditor(true);
                  setShowSeoModal(false);
                }}
                className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
              >
                Apply to Editor
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => {
                  const { enData, enSubtitle } = applySeoDraftToEditor(false);
                  setShowSeoModal(false);
                  void handleSave(
                    itemStatus === "PUBLISHED" ? "PUBLISHED" : "DRAFT",
                    undefined,
                    enData,
                    enSubtitle
                  );
                }}
                className="roacs-admin-btn roacs-admin-btn-primary roacs-admin-btn-sm"
              >
                {saving ? "Saving..." : itemStatus === "PUBLISHED" ? "Save & Publish" : "Save Draft"}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Public <Render /> Preview Modal */}
      {showRenderModal ? (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(16, 29, 53, 0.6)",
            display: "flex",
            flexDirection: "column",
            zIndex: 95,
            padding: 20,
          }}
        >
          <div
            style={{
              flex: 1,
              background: "#ffffff",
              borderRadius: 6,
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              boxShadow: "0 24px 60px rgba(0,0,0,0.35)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "10px 18px",
                background: "#101d35",
                color: "#ffffff",
              }}
            >
              <strong style={{ fontSize: 12.5 }}>
                Article Preview ({activeLocale.toUpperCase()})
              </strong>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <BlogShareMenu
                  variant="dark"
                  buttonLabel="Share"
                  title={String(currentRoot.title ?? "Untitled Article")}
                  summary={String(currentRoot.excerpt ?? "")}
                  isDraft={itemStatus !== "PUBLISHED"}
                  liveHref={slug ? `/blog/${slug}` : undefined}
                  url={(() => {
                    const resolvedSlug =
                      (slug || "").trim() ||
                      String(currentRoot.title ?? "")
                        .toLowerCase()
                        .replace(/[^a-z0-9\s-]+/g, "")
                        .trim()
                        .replace(/\s+/g, "-");
                    const path = resolvedSlug
                      ? `/blog/${resolvedSlug}`
                      : "/blog";
                    return typeof window !== "undefined"
                      ? `${window.location.origin}${path}`
                      : `https://roacs.com${path}`;
                  })()}
                />
                <button
                  type="button"
                  onClick={() => setShowRenderModal(false)}
                  style={{
                    border: "none",
                    background: "transparent",
                    color: "#ffffff",
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 4,
                    fontSize: 12,
                  }}
                >
                  <X size={15} />
                  <span>Close</span>
                </button>
              </div>
            </div>
            <div style={{ flex: 1, overflowY: "auto" }}>
              <BlogLiveChromeContext.Provider
                value={{
                  shareSlot: (
                    <BlogShareMenu
                      buttonLabel="Share"
                      title={String(currentRoot.title ?? "Untitled Article")}
                      summary={String(currentRoot.excerpt ?? "")}
                      isDraft={itemStatus !== "PUBLISHED"}
                      liveHref={slug ? `/blog/${slug}` : undefined}
                      url={(() => {
                        const resolvedSlug =
                          (slug || "").trim() ||
                          String(currentRoot.title ?? "")
                            .toLowerCase()
                            .replace(/[^a-z0-9\s-]+/g, "")
                            .trim()
                            .replace(/\s+/g, "-");
                        const path = resolvedSlug
                          ? `/blog/${resolvedSlug}`
                          : "/blog";
                        return typeof window !== "undefined"
                          ? `${window.location.origin}${path}`
                          : `https://roacs.com${path}`;
                      })()}
                    />
                  ),
                }}
              >
                <Render config={roacsPuckConfig} data={currentData} />
              </BlogLiveChromeContext.Provider>
            </div>
          </div>
        </div>
      ) : null}

      {/* Bottom-right Auto-Closing Toast */}
      {statusBanner ? (
        <div
          role="status"
          aria-live="polite"
          className={`roacs-puck-toast ${
            statusBanner.kind === "success" ? "is-success" : "is-error"
          }`}
        >
          {statusBanner.kind === "success" ? (
            <CheckCircle2 size={15} className="roacs-puck-toast-icon" />
          ) : (
            <AlertCircle size={15} className="roacs-puck-toast-icon" />
          )}
          <span className="roacs-puck-toast-text">{statusBanner.text}</span>
          <button
            type="button"
            onClick={() => setStatusBanner(null)}
            className="roacs-puck-toast-close"
            aria-label="Dismiss notification"
          >
            <X size={13} />
          </button>
        </div>
      ) : null}
      </div>
    </div>
  );
}
