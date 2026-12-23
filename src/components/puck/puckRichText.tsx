"use client";

import React, { useEffect, useRef, useState } from "react";
import { Mark } from "@tiptap/core";
import { RichTextMenu, type RichtextField } from "@puckeditor/core";
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  Check,
  ChevronDown,
  Highlighter,
  Link2,
  List,
  ListOrdered,
  MoreHorizontal,
  Palette,
  Pilcrow,
  Quote,
  RemoveFormatting,
  Subscript,
  Superscript,
  Type,
  Unlink,
  X,
} from "lucide-react";

type PuckRteProps = Parameters<NonNullable<RichtextField["renderMenu"]>>[0];
type PuckEditor = NonNullable<PuckRteProps["editor"]>;

export const FONT_SIZE_OPTIONS = [
  { label: "Default", value: "" },
  { label: "12 px", value: "12px" },
  { label: "13 px", value: "13px" },
  { label: "14 px", value: "14px" },
  { label: "16 px", value: "16px" },
  { label: "18 px", value: "18px" },
  { label: "20 px", value: "20px" },
  { label: "24 px", value: "24px" },
  { label: "28 px", value: "28px" },
  { label: "32 px", value: "32px" },
  { label: "36 px", value: "36px" },
  { label: "44 px", value: "44px" },
] as const;

export const FONT_FAMILY_OPTIONS = [
  { label: "Default Font", value: "" },
  { label: "Editorial Serif", value: "var(--font-bona-nova), Georgia, serif" },
  {
    label: "Clean Sans",
    value: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  },
  {
    label: "Monospace",
    value: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
  },
] as const;

export const TEXT_COLOR_SWATCHES = [
  { label: "Default", value: "" },
  { label: "Navy", value: "#0b1528" },
  { label: "Slate", value: "#334155" },
  { label: "Muted", value: "#64748b" },
  { label: "Crimson", value: "#a81010" },
  { label: "Blue", value: "#0158ad" },
  { label: "Emerald", value: "#166534" },
  { label: "Amber", value: "#b45309" },
  { label: "Gold", value: "#9a7349" },
  { label: "White", value: "#ffffff" },
] as const;

export const HIGHLIGHT_SWATCHES = [
  { label: "None", value: "" },
  { label: "Yellow", value: "#fef08a" },
  { label: "Sky", value: "#dbeafe" },
  { label: "Mint", value: "#dcfce7" },
  { label: "Rose", value: "#fce7f3" },
  { label: "Sand", value: "#fde68a" },
  { label: "Dark Navy", value: "#101d35" },
] as const;

const RoacsFontSize = Mark.create({
  name: "roacsFontSize",
  addAttributes() {
    return {
      fontSize: {
        default: null,
        parseHTML: (el) => (el as HTMLElement).style.fontSize || null,
        renderHTML: (attrs) =>
          attrs.fontSize ? { style: `font-size: ${attrs.fontSize}` } : {},
      },
    };
  },
  parseHTML() {
    return [
      {
        tag: "span",
        getAttrs: (el) => ((el as HTMLElement).style.fontSize ? {} : false),
      },
    ];
  },
  renderHTML({ HTMLAttributes }) {
    return ["span", HTMLAttributes, 0];
  },
});

const RoacsTextColor = Mark.create({
  name: "roacsTextColor",
  addAttributes() {
    return {
      color: {
        default: null,
        parseHTML: (el) => (el as HTMLElement).style.color || null,
        renderHTML: (attrs) =>
          attrs.color ? { style: `color: ${attrs.color}` } : {},
      },
    };
  },
  parseHTML() {
    return [
      {
        tag: "span",
        getAttrs: (el) => ((el as HTMLElement).style.color ? {} : false),
      },
    ];
  },
  renderHTML({ HTMLAttributes }) {
    return ["span", HTMLAttributes, 0];
  },
});

const RoacsHighlight = Mark.create({
  name: "roacsHighlight",
  addAttributes() {
    return {
      color: {
        default: null,
        parseHTML: (el) => (el as HTMLElement).style.backgroundColor || null,
        renderHTML: (attrs) =>
          attrs.color
            ? {
                style: `background-color: ${attrs.color}; padding: 0 2px; border-radius: 2px;`,
              }
            : {},
      },
    };
  },
  parseHTML() {
    return [
      { tag: "mark" },
      {
        tag: "span",
        getAttrs: (el) =>
          (el as HTMLElement).style.backgroundColor ? {} : false,
      },
    ];
  },
  renderHTML({ HTMLAttributes }) {
    return ["mark", HTMLAttributes, 0];
  },
});

const RoacsFontFamily = Mark.create({
  name: "roacsFontFamily",
  addAttributes() {
    return {
      fontFamily: {
        default: null,
        parseHTML: (el) => (el as HTMLElement).style.fontFamily || null,
        renderHTML: (attrs) =>
          attrs.fontFamily ? { style: `font-family: ${attrs.fontFamily}` } : {},
      },
    };
  },
  parseHTML() {
    return [
      {
        tag: "span",
        getAttrs: (el) => ((el as HTMLElement).style.fontFamily ? {} : false),
      },
    ];
  },
  renderHTML({ HTMLAttributes }) {
    return ["span", HTMLAttributes, 0];
  },
});

const RoacsSubscript = Mark.create({
  name: "roacsSubscript",
  excludes: "roacsSuperscript",
  parseHTML() {
    return [{ tag: "sub" }];
  },
  renderHTML() {
    return ["sub", 0];
  },
});

const RoacsSuperscript = Mark.create({
  name: "roacsSuperscript",
  excludes: "roacsSubscript",
  parseHTML() {
    return [{ tag: "sup" }];
  },
  renderHTML() {
    return ["sup", 0];
  },
});

export const ROACS_TIPTAP_EXTENSIONS = [
  RoacsFontSize,
  RoacsTextColor,
  RoacsHighlight,
  RoacsFontFamily,
  RoacsSubscript,
  RoacsSuperscript,
];

function roacsRichTextSelector(
  ctx: { editor: PuckEditor | null },
  readOnly: boolean
): Partial<Record<string, boolean>> {
  const editor = ctx.editor;
  if (!editor || editor.isDestroyed) return {};
  const size = String(editor.getAttributes("roacsFontSize")?.fontSize || "");
  const color = String(editor.getAttributes("roacsTextColor")?.color || "");
  const hl = String(editor.getAttributes("roacsHighlight")?.color || "");
  const ff = String(editor.getAttributes("roacsFontFamily")?.fontFamily || "");

  const out: Record<string, boolean> = {
    canEditMarks: !readOnly,
    isSubscript: editor.isActive("roacsSubscript"),
    isSuperscript: editor.isActive("roacsSuperscript"),
    isLink: editor.isActive("link"),
    hasFontSize: Boolean(size),
    hasTextColor: Boolean(color),
    hasHighlight: Boolean(hl),
    hasFontFamily: Boolean(ff),
  };

  for (const opt of FONT_SIZE_OPTIONS) {
    if (opt.value) out[`sz_${opt.value}`] = size === opt.value;
  }
  return out;
}

function useCloseOnOutside(
  open: boolean,
  onClose: () => void,
  ref: React.RefObject<HTMLDivElement | null>
) {
  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    };
    const targetDoc = ref.current?.ownerDocument ?? document;
    const targetWin = targetDoc.defaultView ?? window;
    const handleBlur = () => onClose();
    targetDoc.addEventListener("pointerdown", handlePointerDown);
    targetWin.addEventListener("blur", handleBlur);
    return () => {
      targetDoc.removeEventListener("pointerdown", handlePointerDown);
      targetWin.removeEventListener("blur", handleBlur);
    };
  }, [open, onClose, ref]);
}

function InlineHeadingControl({
  editor,
  readOnly,
}: {
  editor: PuckEditor | null;
  readOnly: boolean;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  useCloseOnOutside(open, () => setOpen(false), wrapRef);

  const activeLevel =
    editor && !editor.isDestroyed
      ? ([2, 3, 4] as const).find((lvl) =>
          editor.isActive("heading", { level: lvl })
        )
      : undefined;

  return (
    <div
      ref={wrapRef}
      className="roacs-rte-pop-wrap is-inline"
      data-puck-rte-menu="true"
    >
      <button
        type="button"
        disabled={readOnly || !editor}
        onMouseDown={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        className={`roacs-rte-trigger ${activeLevel ? "is-active" : ""}`}
        title="Heading / Paragraph Style"
      >
        <span>{activeLevel ? `H${activeLevel}` : "Text"}</span>
        <ChevronDown size={11} />
      </button>

      {open ? (
        <div
          className="roacs-rte-popover is-list"
          data-puck-rte-menu="true"
          onMouseDown={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
        >
          <button
            type="button"
            className={`roacs-rte-opt ${!activeLevel ? "is-selected" : ""}`}
            onClick={() => {
              editor?.chain().focus().setParagraph().run();
              setOpen(false);
            }}
          >
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <Pilcrow size={12} /> Normal Text
            </span>
            {!activeLevel ? <Check size={12} /> : null}
          </button>
          {([2, 3, 4] as const).map((lvl) => {
            const selected = activeLevel === lvl;
            return (
              <button
                key={lvl}
                type="button"
                className={`roacs-rte-opt ${selected ? "is-selected" : ""}`}
                onClick={() => {
                  editor?.chain().focus().toggleHeading({ level: lvl }).run();
                  setOpen(false);
                }}
              >
                <span style={{ fontWeight: 700 }}>Heading {lvl}</span>
                {selected ? <Check size={12} /> : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

function InlineListControl({
  editor,
  readOnly,
}: {
  editor: PuckEditor | null;
  readOnly: boolean;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  useCloseOnOutside(open, () => setOpen(false), wrapRef);

  const isBullet = Boolean(
    editor && !editor.isDestroyed && editor.isActive("bulletList")
  );
  const isOrdered = Boolean(
    editor && !editor.isDestroyed && editor.isActive("orderedList")
  );

  return (
    <div
      ref={wrapRef}
      className="roacs-rte-pop-wrap is-inline"
      data-puck-rte-menu="true"
    >
      <button
        type="button"
        disabled={readOnly || !editor}
        onMouseDown={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        className={`roacs-rte-trigger ${isBullet || isOrdered ? "is-active" : ""}`}
        title="Bullets or Numbered List"
      >
        {isOrdered ? <ListOrdered size={13} /> : <List size={13} />}
        <ChevronDown size={10} />
      </button>

      {open ? (
        <div
          className="roacs-rte-popover is-list"
          data-puck-rte-menu="true"
          onMouseDown={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
        >
          <button
            type="button"
            className={`roacs-rte-opt ${isBullet ? "is-selected" : ""}`}
            onClick={() => {
              editor?.chain().focus().toggleBulletList().run();
              setOpen(false);
            }}
          >
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <List size={13} /> Bullet List
            </span>
            {isBullet ? <Check size={12} /> : null}
          </button>
          <button
            type="button"
            className={`roacs-rte-opt ${isOrdered ? "is-selected" : ""}`}
            onClick={() => {
              editor?.chain().focus().toggleOrderedList().run();
              setOpen(false);
            }}
          >
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <ListOrdered size={13} /> Numbered List
            </span>
            {isOrdered ? <Check size={12} /> : null}
          </button>
        </div>
      ) : null}
    </div>
  );
}

function InlineAlignControl({
  editor,
  readOnly,
}: {
  editor: PuckEditor | null;
  readOnly: boolean;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  useCloseOnOutside(open, () => setOpen(false), wrapRef);

  const activeAlign =
    editor && !editor.isDestroyed
      ? editor.isActive({ textAlign: "center" })
        ? "center"
        : editor.isActive({ textAlign: "right" })
          ? "right"
          : editor.isActive({ textAlign: "justify" })
            ? "justify"
            : "left"
      : "left";

  const ActiveIcon =
    activeAlign === "center"
      ? AlignCenter
      : activeAlign === "right"
        ? AlignRight
        : activeAlign === "justify"
          ? AlignJustify
          : AlignLeft;

  return (
    <div
      ref={wrapRef}
      className="roacs-rte-pop-wrap is-inline"
      data-puck-rte-menu="true"
    >
      <button
        type="button"
        disabled={readOnly || !editor}
        onMouseDown={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        className={`roacs-rte-trigger ${activeAlign !== "left" ? "is-active" : ""}`}
        title="Text Alignment"
      >
        <ActiveIcon size={13} />
        <ChevronDown size={10} />
      </button>

      {open ? (
        <div
          className="roacs-rte-popover is-list"
          style={{ left: "auto", right: 0 }}
          data-puck-rte-menu="true"
          onMouseDown={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
        >
          {(
            [
              { val: "left", label: "Align Left", Icon: AlignLeft },
              { val: "center", label: "Align Center", Icon: AlignCenter },
              { val: "right", label: "Align Right", Icon: AlignRight },
              { val: "justify", label: "Justify", Icon: AlignJustify },
            ] as const
          ).map(({ val, label, Icon }) => {
            const selected = activeAlign === val;
            return (
              <button
                key={val}
                type="button"
                className={`roacs-rte-opt ${selected ? "is-selected" : ""}`}
                onClick={() => {
                  editor?.chain().focus().setTextAlign(val).run();
                  setOpen(false);
                }}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <Icon size={13} /> {label}
                </span>
                {selected ? <Check size={12} /> : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

function FontSizeControl({
  editor,
  inline,
  readOnly,
}: {
  editor: PuckEditor | null;
  inline?: boolean;
  readOnly: boolean;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  useCloseOnOutside(open, () => setOpen(false), wrapRef);

  const activeSize =
    editor && !editor.isDestroyed
      ? String(editor.getAttributes("roacsFontSize")?.fontSize || "")
      : "";
  const shortLabel = activeSize ? activeSize.replace("px", "") : "Size";

  return (
    <div
      ref={wrapRef}
      className={`roacs-rte-pop-wrap ${inline ? "is-inline" : ""}`}
      data-puck-rte-menu="true"
    >
      <button
        type="button"
        disabled={readOnly || !editor}
        onMouseDown={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        className={`roacs-rte-trigger ${activeSize ? "is-active" : ""}`}
        title="Font Size (selected text)"
      >
        <span>{shortLabel}</span>
        <ChevronDown size={11} />
      </button>

      {open ? (
        <div
          className="roacs-rte-popover is-list"
          data-puck-rte-menu="true"
          onMouseDown={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
        >
          {FONT_SIZE_OPTIONS.map((opt) => {
            const selected = activeSize === opt.value;
            return (
              <button
                key={opt.label}
                type="button"
                className={`roacs-rte-opt ${selected ? "is-selected" : ""}`}
                onClick={() => {
                  if (!editor) return;
                  if (!opt.value) {
                    editor.chain().focus().unsetMark("roacsFontSize").run();
                  } else {
                    editor
                      .chain()
                      .focus()
                      .setMark("roacsFontSize", { fontSize: opt.value })
                      .run();
                  }
                  setOpen(false);
                }}
              >
                <span
                  style={
                    opt.value
                      ? {
                          fontSize:
                            Math.min(18, Math.max(11, parseInt(opt.value, 10))) +
                            "px",
                        }
                      : undefined
                  }
                >
                  {opt.label}
                </span>
                {selected ? <Check size={12} /> : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

function FontFamilyControl({
  editor,
  inline,
  readOnly,
}: {
  editor: PuckEditor | null;
  inline?: boolean;
  readOnly: boolean;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  useCloseOnOutside(open, () => setOpen(false), wrapRef);

  const activeFont =
    editor && !editor.isDestroyed
      ? String(editor.getAttributes("roacsFontFamily")?.fontFamily || "")
      : "";
  const activeOpt =
    FONT_FAMILY_OPTIONS.find((f) => f.value === activeFont) ??
    FONT_FAMILY_OPTIONS[0];

  return (
    <div
      ref={wrapRef}
      className={`roacs-rte-pop-wrap ${inline ? "is-inline" : ""}`}
      data-puck-rte-menu="true"
    >
      <button
        type="button"
        disabled={readOnly || !editor}
        onMouseDown={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        className={`roacs-rte-trigger ${activeFont ? "is-active" : ""}`}
        title={`Font Family: ${activeOpt.label}`}
      >
        <Type size={13} />
        {!inline ? (
          <span style={{ maxWidth: 68, overflow: "hidden", textOverflow: "ellipsis" }}>
            {activeFont ? activeOpt.label.split(" ")[0] : "Font"}
          </span>
        ) : null}
        <ChevronDown size={11} />
      </button>

      {open ? (
        <div
          className="roacs-rte-popover is-list"
          data-puck-rte-menu="true"
          onMouseDown={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
        >
          {FONT_FAMILY_OPTIONS.map((opt) => {
            const selected = activeFont === opt.value;
            return (
              <button
                key={opt.label}
                type="button"
                className={`roacs-rte-opt ${selected ? "is-selected" : ""}`}
                style={opt.value ? { fontFamily: opt.value } : undefined}
                onClick={() => {
                  if (!editor) return;
                  if (!opt.value) {
                    editor.chain().focus().unsetMark("roacsFontFamily").run();
                  } else {
                    editor
                      .chain()
                      .focus()
                      .setMark("roacsFontFamily", { fontFamily: opt.value })
                      .run();
                  }
                  setOpen(false);
                }}
              >
                <span>{opt.label}</span>
                {selected ? <Check size={12} /> : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

function ColorSwatchControl({
  editor,
  mode,
  inline,
  readOnly,
}: {
  editor: PuckEditor | null;
  mode: "color" | "highlight";
  inline?: boolean;
  readOnly: boolean;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  useCloseOnOutside(open, () => setOpen(false), wrapRef);

  const markName = mode === "color" ? "roacsTextColor" : "roacsHighlight";
  const currentVal =
    editor && !editor.isDestroyed
      ? String(editor.getAttributes(markName)?.color || "")
      : "";
  const swatches = mode === "color" ? TEXT_COLOR_SWATCHES : HIGHLIGHT_SWATCHES;

  function applyColor(val: string) {
    if (!editor) return;
    if (!val) {
      editor.chain().focus().unsetMark(markName).run();
    } else {
      editor.chain().focus().setMark(markName, { color: val }).run();
    }
    setOpen(false);
  }

  return (
    <div
      ref={wrapRef}
      className={`roacs-rte-pop-wrap ${inline ? "is-inline" : ""}`}
      data-puck-rte-menu="true"
    >
      <button
        type="button"
        disabled={readOnly || !editor}
        onMouseDown={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        className={`roacs-rte-trigger ${currentVal ? "is-active" : ""}`}
        title={mode === "color" ? "Text Color" : "Highlight Color"}
      >
        <span className="roacs-rte-color-icon">
          {mode === "color" ? <Palette size={13} /> : <Highlighter size={13} />}
          <span
            className="roacs-rte-color-bar"
            style={{
              background:
                currentVal || (mode === "color" ? "#0b1528" : "#fef08a"),
            }}
          />
        </span>
        <ChevronDown size={10} />
      </button>

      {open ? (
        <div
          className="roacs-rte-popover is-palette"
          data-puck-rte-menu="true"
          onMouseDown={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
        >
          <div className="roacs-rte-palette-title">
            {mode === "color" ? "Text Color" : "Highlight"}
          </div>
          <div className="roacs-rte-swatches">
            {swatches.map((sw) => {
              const selected =
                currentVal.toLowerCase() === sw.value.toLowerCase();
              return (
                <button
                  key={sw.label}
                  type="button"
                  title={sw.label}
                  className={`roacs-rte-swatch ${selected ? "is-selected" : ""} ${
                    !sw.value ? "is-none" : ""
                  }`}
                  style={sw.value ? { background: sw.value } : undefined}
                  onClick={() => applyColor(sw.value)}
                >
                  {!sw.value ? <X size={11} /> : null}
                </button>
              );
            })}
          </div>
          <label className="roacs-rte-custom-color" data-puck-rte-menu="true">
            <span>Custom:</span>
            <input
              type="color"
              value={currentVal || (mode === "color" ? "#0b1528" : "#fef08a")}
              onChange={(e) => {
                if (!editor) return;
                editor
                  .chain()
                  .focus()
                  .setMark(markName, { color: e.target.value })
                  .run();
              }}
            />
          </label>
        </div>
      ) : null}
    </div>
  );
}

function LinkPopoverControl({
  editor,
  inline,
  readOnly,
}: {
  editor: PuckEditor | null;
  inline?: boolean;
  readOnly: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [url, setUrl] = useState("");
  const savedSelRef = useRef<{ from: number; to: number } | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  useCloseOnOutside(open, () => setOpen(false), wrapRef);

  const isLink = Boolean(editor && !editor.isDestroyed && editor.isActive("link"));

  function openLinkBox() {
    if (!editor) return;
    const { from, to } = editor.state.selection;
    savedSelRef.current = { from, to };
    const existing = String(editor.getAttributes("link")?.href || "");
    setUrl(existing || "https://");
    setOpen((v) => !v);
  }

  function applyLink() {
    if (!editor) return;
    const trimmed = url.trim();
    const sel = savedSelRef.current;
    const chain = editor.chain().focus();
    if (sel) chain.setTextSelection(sel);
    if (!trimmed || trimmed === "https://") {
      chain.extendMarkRange("link").unsetLink().run();
    } else {
      chain.extendMarkRange("link").setLink({ href: trimmed }).run();
    }
    setOpen(false);
  }

  return (
    <div
      ref={wrapRef}
      className={`roacs-rte-pop-wrap ${inline ? "is-inline" : ""}`}
      data-puck-rte-menu="true"
    >
      <button
        type="button"
        disabled={readOnly || !editor}
        onMouseDown={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
        onClick={(e) => {
          e.stopPropagation();
          openLinkBox();
        }}
        className={`roacs-rte-trigger ${isLink ? "is-active" : ""}`}
        title="Insert / Edit Link"
      >
        <Link2 size={13} />
      </button>

      {open ? (
        <div
          className="roacs-rte-popover is-linkbox"
          data-puck-rte-menu="true"
          onClick={(e) => e.stopPropagation()}
        >
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => {
              e.stopPropagation();
              if (e.key === "Enter") {
                e.preventDefault();
                applyLink();
              } else if (e.key === "Escape") {
                setOpen(false);
              }
            }}
            placeholder="https://example.com"
            autoFocus
            className="roacs-rte-link-input"
          />
          <button
            type="button"
            className="roacs-rte-link-apply"
            onClick={applyLink}
          >
            Apply
          </button>
          {isLink ? (
            <button
              type="button"
              className="roacs-rte-link-clear"
              title="Remove Link"
              onClick={() => {
                if (!editor) return;
                const sel = savedSelRef.current;
                const chain = editor.chain().focus();
                if (sel) chain.setTextSelection(sel);
                chain.extendMarkRange("link").unsetLink().run();
                setOpen(false);
              }}
            >
              <Unlink size={12} />
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function SubSupAndClearControls({
  editor,
  readOnly,
}: {
  editor: PuckEditor | null;
  readOnly: boolean;
}) {
  const isSub = Boolean(
    editor && !editor.isDestroyed && editor.isActive("roacsSubscript")
  );
  const isSup = Boolean(
    editor && !editor.isDestroyed && editor.isActive("roacsSuperscript")
  );

  return (
    <>
      <RichTextMenu.Control
        icon={<Subscript size={14} />}
        active={isSub}
        disabled={readOnly || !editor}
        title="Subscript"
        onClick={(e) => {
          e.stopPropagation();
          editor?.chain().focus().toggleMark("roacsSubscript").run();
        }}
      />
      <RichTextMenu.Control
        icon={<Superscript size={14} />}
        active={isSup}
        disabled={readOnly || !editor}
        title="Superscript"
        onClick={(e) => {
          e.stopPropagation();
          editor?.chain().focus().toggleMark("roacsSuperscript").run();
        }}
      />
      <RichTextMenu.Control
        icon={<RemoveFormatting size={14} />}
        active={false}
        disabled={readOnly || !editor}
        title="Clear Formatting"
        onClick={(e) => {
          e.stopPropagation();
          editor?.chain().focus().unsetAllMarks().clearNodes().run();
        }}
      />
    </>
  );
}

function MoreInlineFormatControl({
  editor,
  readOnly,
}: {
  editor: PuckEditor | null;
  readOnly: boolean;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  useCloseOnOutside(open, () => setOpen(false), wrapRef);

  const isQuote = Boolean(
    editor && !editor.isDestroyed && editor.isActive("blockquote")
  );
  const isSub = Boolean(
    editor && !editor.isDestroyed && editor.isActive("roacsSubscript")
  );
  const isSup = Boolean(
    editor && !editor.isDestroyed && editor.isActive("roacsSuperscript")
  );

  return (
    <div
      ref={wrapRef}
      className="roacs-rte-pop-wrap is-inline"
      data-puck-rte-menu="true"
    >
      <button
        type="button"
        disabled={readOnly || !editor}
        onMouseDown={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        className={`roacs-rte-trigger ${isQuote || isSub || isSup ? "is-active" : ""}`}
        title="More Formatting (Quote, Subscript, Superscript, Clear)"
      >
        <MoreHorizontal size={13} />
      </button>

      {open ? (
        <div
          className="roacs-rte-popover is-list"
          style={{ left: "auto", right: 0 }}
          data-puck-rte-menu="true"
          onMouseDown={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
        >
          <button
            type="button"
            className={`roacs-rte-opt ${isQuote ? "is-selected" : ""}`}
            onClick={() => {
              editor?.chain().focus().toggleBlockquote().run();
              setOpen(false);
            }}
          >
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <Quote size={13} /> Blockquote
            </span>
            {isQuote ? <Check size={12} /> : null}
          </button>
          <button
            type="button"
            className={`roacs-rte-opt ${isSub ? "is-selected" : ""}`}
            onClick={() => {
              editor?.chain().focus().toggleMark("roacsSubscript").run();
              setOpen(false);
            }}
          >
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <Subscript size={13} /> Subscript
            </span>
            {isSub ? <Check size={12} /> : null}
          </button>
          <button
            type="button"
            className={`roacs-rte-opt ${isSup ? "is-selected" : ""}`}
            onClick={() => {
              editor?.chain().focus().toggleMark("roacsSuperscript").run();
              setOpen(false);
            }}
          >
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <Superscript size={13} /> Superscript
            </span>
            {isSup ? <Check size={12} /> : null}
          </button>
          <button
            type="button"
            className="roacs-rte-opt"
            onClick={() => {
              editor?.chain().focus().unsetAllMarks().clearNodes().run();
              setOpen(false);
            }}
          >
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <RemoveFormatting size={13} /> Clear Formatting
            </span>
          </button>
        </div>
      ) : null}
    </div>
  );
}

export const roacsRichTextConfig: Omit<
  RichtextField<typeof roacsRichTextSelector>,
  "type" | "label"
> = {
  contentEditable: true,
  initialHeight: 200,
  options: {
    link: {
      openOnClick: false,
      autolink: true,
    },
  },
  tiptap: {
    extensions: ROACS_TIPTAP_EXTENSIONS,
    selector: roacsRichTextSelector,
  },
  renderInlineMenu: ({ editor, readOnly }) => (
    <RichTextMenu>
      <div className="roacs-rte-inline-wrap" data-puck-rte-menu="true">
        <RichTextMenu.Group>
          <InlineHeadingControl editor={editor} readOnly={readOnly} />
          <FontSizeControl editor={editor} inline readOnly={readOnly} />
          <FontFamilyControl editor={editor} inline readOnly={readOnly} />
        </RichTextMenu.Group>
        <RichTextMenu.Group>
          <RichTextMenu.Bold />
          <RichTextMenu.Italic />
          <RichTextMenu.Underline />
          <RichTextMenu.Strikethrough />
        </RichTextMenu.Group>
        <RichTextMenu.Group>
          <ColorSwatchControl
            editor={editor}
            mode="color"
            inline
            readOnly={readOnly}
          />
          <ColorSwatchControl
            editor={editor}
            mode="highlight"
            inline
            readOnly={readOnly}
          />
        </RichTextMenu.Group>
        <RichTextMenu.Group>
          <InlineListControl editor={editor} readOnly={readOnly} />
          <InlineAlignControl editor={editor} readOnly={readOnly} />
          <LinkPopoverControl editor={editor} inline readOnly={readOnly} />
          <MoreInlineFormatControl editor={editor} readOnly={readOnly} />
        </RichTextMenu.Group>
      </div>
    </RichTextMenu>
  ),
  renderMenu: ({ editor, readOnly }) => (
    <RichTextMenu>
      <div className="roacs-rte-sidebar-wrap" data-puck-rte-menu="true">
        <RichTextMenu.Group>
          <RichTextMenu.HeadingSelect />
          <FontSizeControl editor={editor} readOnly={readOnly} />
          <FontFamilyControl editor={editor} readOnly={readOnly} />
        </RichTextMenu.Group>
        <RichTextMenu.Group>
          <RichTextMenu.Bold />
          <RichTextMenu.Italic />
          <RichTextMenu.Underline />
          <RichTextMenu.Strikethrough />
          <RichTextMenu.InlineCode />
          <SubSupAndClearControls editor={editor} readOnly={readOnly} />
        </RichTextMenu.Group>
        <RichTextMenu.Group>
          <ColorSwatchControl editor={editor} mode="color" readOnly={readOnly} />
          <ColorSwatchControl
            editor={editor}
            mode="highlight"
            readOnly={readOnly}
          />
          <LinkPopoverControl editor={editor} readOnly={readOnly} />
          <RichTextMenu.BulletList />
          <RichTextMenu.OrderedList />
          <RichTextMenu.Blockquote />
          <RichTextMenu.HorizontalRule />
          <RichTextMenu.AlignSelect />
        </RichTextMenu.Group>
      </div>
    </RichTextMenu>
  ),
};
