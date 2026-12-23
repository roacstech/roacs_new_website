"use client";

import React from "react";
import type { Config, RichText, Slot } from "@puckeditor/core";
import { ArrowRight, Plus } from "lucide-react";
import "@/components/blog/BlogArticleView.css";
import "@/components/puck/puckCanvas.css";
import { createS3ImageField } from "@/components/puck/S3ImageField";
import {
  AutoTocNav,
  BlogLiveChromeContext,
  CanvasActionButton,
  CanvasImageFrame,
  CanvasImageUploadContext,
  GridDraggableCells,
  InlineCanvasInput,
  PuckCopyCodeBlock,
  ResizableBlockFrame,
  ResizableRootMediaFrame,
  ResizableSplitMediaBox,
  RichBody,
  SlotQuickAddBar,
  TwoColumnsDraggableGrid,
  createColumnSplitField,
  createWidthSliderField,
  toVideoEmbedUrl,
} from "@/components/puck/puckBlocksPrimitives";
import { roacsRichTextConfig } from "@/components/puck/puckRichText";

export type SpacingScale = "compact" | "normal" | "spacious";
export type TextAlign = "start" | "left" | "center" | "right";
export type HeadingColor =
  | "navy"
  | "crimson"
  | "slate"
  | "gold"
  | "white"
  | "inherit";
export type BlockAlign = "left" | "center" | "right";

const SPACING_PX: Record<SpacingScale, number> = {
  compact: 16,
  normal: 32,
  spacious: 52,
};

const HEADING_COLORS: Record<HeadingColor, string> = {
  navy: "#0b1528",
  crimson: "#a81010",
  slate: "#334155",
  gold: "#9a7349",
  white: "#ffffff",
  inherit: "inherit",
};

const RADIUS_PX: Record<"none" | "sm" | "md", string> = {
  none: "0px",
  sm: "6px",
  md: "12px",
};

function parsePipeRow(raw: string): string[] {
  return (raw || "").split("|").map((c) => c.trim());
}

const blockResizeFields = {
  blockWidth: createWidthSliderField("Box Width / Shrink", 30),
  blockAlign: {
    type: "radio" as const,
    label: "Box Alignment",
    options: [
      { label: "Left", value: "left" },
      { label: "Center", value: "center" },
      { label: "Right", value: "right" },
    ],
  },
};

export type RoacsPuckProps = {
  Heading: {
    text: string;
    level: "h2" | "h3" | "h4";
    align: TextAlign;
    color: HeadingColor;
    spacing: SpacingScale;
    blockWidth?: number;
    blockAlign?: BlockAlign;
  };
  Paragraph: {
    content: RichText;
    align: TextAlign;
    tone: "body" | "lead" | "muted";
    maxWidth: "contained" | "full";
    spacing: SpacingScale;
    blockWidth?: number;
    blockAlign?: BlockAlign;
  };
  HeadingAndText: {
    heading: string;
    headingLevel: "h2" | "h3";
    align: TextAlign;
    image: string;
    body: RichText;
    codeLabel: string;
    code: string;
    spacing: SpacingScale;
    blockWidth?: number;
    blockAlign?: BlockAlign;
  };
  TwoColumns: {
    heading: string;
    columnsCount?: 2 | 3 | 4 | 5 | 6;
    ratio: string;
    gap: "20px" | "32px" | "48px";
    verticalAlign: "start" | "center";
    boxStyle: "plain" | "bordered" | "tinted";
    leftColumn: Slot;
    rightColumn: Slot;
    col3?: Slot;
    col4?: Slot;
    col5?: Slot;
    col6?: Slot;
    spacing: SpacingScale;
    blockWidth?: number;
    blockAlign?: BlockAlign;
  };
  GridLayout: {
    heading: string;
    gridColumns: 2 | 3 | 4 | 5 | 6;
    gridRows: 1 | 2 | 3 | 4;
    gap: "16px" | "24px" | "32px";
    verticalAlign: "start" | "center";
    boxStyle: "plain" | "bordered" | "tinted";
    cell1: Slot;
    cell2: Slot;
    cell3: Slot;
    cell4: Slot;
    cell5: Slot;
    cell6: Slot;
    cell7?: Slot;
    cell8?: Slot;
    cell9?: Slot;
    cell10?: Slot;
    cell11?: Slot;
    cell12?: Slot;
    cell13?: Slot;
    cell14?: Slot;
    cell15?: Slot;
    cell16?: Slot;
    spacing: SpacingScale;
    blockWidth?: number;
    blockAlign?: BlockAlign;
  };
  SplitFeature: {
    heading: string;
    image: string;
    imagePosition: "left" | "right";
    mediaWidth?: number;
    imageRadius: "none" | "sm" | "md";
    verticalAlign: "start" | "center";
    body: RichText;
    spacing: SpacingScale;
    blockWidth?: number;
    blockAlign?: BlockAlign;
  };
  SectionBox: {
    label: string;
    background: "transparent" | "subtle" | "cream" | "navy";
    border: "none" | "subtle" | "accent";
    padding: "sm" | "md" | "lg";
    content: Slot;
    spacing: SpacingScale;
    blockWidth?: number;
    blockAlign?: BlockAlign;
  };
  Divider: {
    variant: "subtle" | "accent" | "dashed";
    spacing: SpacingScale;
  };
  ImageBlock: {
    image: string;
    alt: string;
    caption: string;
    width: "contained" | "wide";
    align: TextAlign;
    borderRadius: "none" | "sm" | "md";
    linkHref: string;
    spacing: SpacingScale;
    blockWidth?: number;
    blockAlign?: BlockAlign;
  };
  GalleryBlock: {
    heading: string;
    columns: 2 | 3;
    borderRadius: "none" | "sm" | "md";
    images: { image: string; caption: string }[];
    spacing: SpacingScale;
    blockWidth?: number;
    blockAlign?: BlockAlign;
  };
  VideoBlock: {
    title: string;
    url: string;
    caption: string;
    aspectRatio: "16/9" | "4/3";
    spacing: SpacingScale;
    blockWidth?: number;
    blockAlign?: BlockAlign;
  };
  ChecklistBlock: {
    heading: string;
    style: "check" | "numbered";
    items: { text: string }[];
    spacing: SpacingScale;
    blockWidth?: number;
    blockAlign?: BlockAlign;
  };
  TableBlock: {
    heading: string;
    headersText: string;
    striped: "yes" | "no";
    rows: { cells: string }[];
    spacing: SpacingScale;
    blockWidth?: number;
    blockAlign?: BlockAlign;
  };
  FaqAccordionBlock: {
    heading: string;
    items: { question: string; answer: string }[];
    spacing: SpacingScale;
    blockWidth?: number;
    blockAlign?: BlockAlign;
  };
  CalloutBlock: {
    variant: "note" | "quote" | "warning";
    title: string;
    text: string;
    accentColor: "gold" | "navy" | "crimson";
    spacing: SpacingScale;
    blockWidth?: number;
    blockAlign?: BlockAlign;
  };
  CodeBlock: {
    label: string;
    code: string;
    spacing: SpacingScale;
    blockWidth?: number;
    blockAlign?: BlockAlign;
  };
  MetricsGridBlock: {
    heading: string;
    columns: 2 | 3 | 4;
    valueColor: "navy" | "crimson";
    items: { value: string; label: string }[];
    spacing: SpacingScale;
    blockWidth?: number;
    blockAlign?: BlockAlign;
  };
  CtaBannerBlock: {
    title: string;
    description: string;
    buttonText: string;
    buttonHref: string;
    theme: "navy" | "crimson" | "cream";
    spacing: SpacingScale;
    blockWidth?: number;
    blockAlign?: BlockAlign;
  };
  ButtonGroupBlock: {
    align: TextAlign;
    items: { label: string; href: string; variant: "primary" | "secondary" }[];
    spacing: SpacingScale;
    blockWidth?: number;
    blockAlign?: BlockAlign;
  };
  SidebarTakeaways: {
    title: string;
    items: { text: string }[];
  };
  SidebarToc: {
    title: string;
  };
  SidebarNote: {
    title: string;
    html: RichText;
  };
  SidebarImage: {
    image: string;
    caption: string;
    linkHref: string;
  };
  SidebarLinks: {
    title: string;
    items: { label: string; href: string }[];
  };
  SidebarStats: {
    title: string;
    items: { value: string; label: string }[];
  };
  SidebarCta: {
    title: string;
    description: string;
    buttonText: string;
    buttonHref: string;
  };
};

export type RoacsRootProps = {
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  authorRole: string;
  tagsCsv: string;
  coverImage: string;
  coverWidth?: number;
  coverAlign?: BlockAlign;
  layout: "classic" | "left-sidebar" | "wide" | "minimal" | "split-hero";
  locale: "en" | "fr" | "es" | "ar";
  showHeroHeader: "yes" | "no";
  sidebar: Slot;
  afterSidebar?: Slot;
};

export type RoacsPuckConfig = Config<RoacsPuckProps, RoacsRootProps>;

const SIDEBAR_WIDGETS: Array<keyof RoacsPuckProps> = [
  "SidebarTakeaways",
  "SidebarToc",
  "SidebarNote",
  "SidebarImage",
  "SidebarLinks",
  "SidebarStats",
  "SidebarCta",
];

const richTextDefaults = {
  type: "richtext" as const,
  ...roacsRichTextConfig,
};

function usePatchBlock(componentId: string) {
  const { patchBlockProps } = React.useContext(CanvasImageUploadContext);
  return (updater: (prev: Record<string, unknown>) => Record<string, unknown>) => {
    patchBlockProps?.(componentId, updater);
  };
}

export const roacsPuckConfig: RoacsPuckConfig = {
  categories: {
    typography: {
      title: "Text & Headings",
      components: ["Heading", "Paragraph", "HeadingAndText"],
      defaultExpanded: true,
    },
    layout: {
      title: "Layout & Columns",
      components: ["TwoColumns", "GridLayout", "SplitFeature", "SectionBox", "Divider"],
      defaultExpanded: true,
    },
    media: {
      title: "Media",
      components: ["ImageBlock", "GalleryBlock", "VideoBlock"],
      defaultExpanded: true,
    },
    structured: {
      title: "Lists, Tables & Code",
      components: [
        "ChecklistBlock",
        "TableBlock",
        "FaqAccordionBlock",
        "CalloutBlock",
        "CodeBlock",
        "MetricsGridBlock",
      ],
      defaultExpanded: false,
    },
    conversion: {
      title: "Buttons & Banners",
      components: ["CtaBannerBlock", "ButtonGroupBlock"],
      defaultExpanded: false,
    },
    sidebar: {
      title: "Sidebar Widgets",
      components: SIDEBAR_WIDGETS,
      defaultExpanded: false,
    },
  },
  root: {
    fields: {
      layout: {
        type: "select",
        label: "Article Page Layout",
        options: [
          { label: "Right Sidebar", value: "classic" },
          { label: "Left Sidebar", value: "left-sidebar" },
          { label: "Full Width", value: "wide" },
          { label: "Focused Narrow", value: "minimal" },
          { label: "Split Hero", value: "split-hero" },
        ],
      },
      title: { type: "text", label: "Headline", contentEditable: true },
      excerpt: {
        type: "textarea",
        label: "Short Summary",
        contentEditable: true,
      },
      coverImage: createS3ImageField("Cover Photo"),
      coverWidth: createWidthSliderField("Cover Photo Width", 30),
      coverAlign: {
        type: "radio",
        label: "Cover Alignment",
        options: [
          { label: "Left", value: "left" },
          { label: "Center", value: "center" },
          { label: "Right", value: "right" },
        ],
      },
      category: { type: "text", label: "Category", contentEditable: true },
      date: { type: "text", label: "Publish Date" },
      readTime: { type: "text", label: "Read Time" },
      author: { type: "text", label: "Author Name" },
      authorRole: { type: "text", label: "Author Role" },
      tagsCsv: { type: "text", label: "Tags (comma separated)" },
      showHeroHeader: {
        type: "radio",
        label: "Header Visibility",
        options: [
          { label: "Show Header", value: "yes" },
          { label: "Hide Header", value: "no" },
        ],
      },
      locale: {
        type: "radio",
        label: "Reading Direction",
        options: [
          { label: "Left to Right", value: "en" },
          { label: "French", value: "fr" },
          { label: "Spanish", value: "es" },
          { label: "Arabic (RTL)", value: "ar" },
        ],
        visible: false,
      },
      /* Allow ANY block (Paragraph, Image, Stats, CTA, Heading, OR Sidebar widgets) inside Sidebar and Below-Sidebar */
      sidebar: {
        type: "slot",
        label: "Left / Right Sidebar Content",
      },
      afterSidebar: {
        type: "slot",
        label: "Full-Width Section Below Sidebar",
      },
    },
    defaultProps: {
      layout: "classic",
      locale: "en",
      showHeroHeader: "yes",
      category: "Applied AI",
      date: "Dec 2026",
      readTime: "6 min read",
      title: "Building a Private Enterprise RAG Copilot: Architecture & RBAC",
      excerpt:
        "How to design a private retrieval-augmented assistant that respects document permissions, avoids hallucinations, and cites verified internal sources.",
      author: "Roacs AI Practice",
      authorRole: "Applied AI & Systems Engineering",
      tagsCsv: "RAG, Private LLM, RBAC, pgvector",
      coverImage: "/images/blog/hero/01-applied-ai.webp",
      coverWidth: 100,
      coverAlign: "left",
      sidebar: [],
      afterSidebar: [],
    },
    render: ({
      children,
      layout,
      locale,
      showHeroHeader,
      category,
      date,
      readTime,
      title,
      excerpt,
      author,
      authorRole,
      tagsCsv,
      coverImage,
      coverWidth,
      coverAlign,
      sidebar: SidebarSlot,
      afterSidebar: AfterSidebarSlot,
      puck,
    }) => {
      const isRtl = locale === "ar";
      const isSplitHero = layout === "split-hero";
      const isSidebarLayout = layout === "classic" || layout === "left-sidebar";
      const isLeftSidebar = layout === "left-sidebar";
      const tags = (tagsCsv || "")
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);

      return (
        <BlogLiveChromeContext.Consumer>
          {(liveChrome) => (
            <article
              className={`bav-page bav-layout-${layout}`}
              dir={isRtl ? "rtl" : "ltr"}
              lang={locale || "en"}
              style={{
                minHeight: "100vh",
                paddingBottom: 56,
                paddingTop: puck?.isEditing && showHeroHeader === "no" ? 56 : undefined,
              }}
            >
              {!puck?.isEditing ? liveChrome.progressSlot : null}
              <div className="bav-wrap">
                {showHeroHeader !== "no" ? (
                  <div className={isSplitHero ? "bav-split-hero-wrap" : undefined}>
                    <header
                      className="bav-header"
                      style={
                        puck?.isEditing || !liveChrome.topBackSlot
                          ? { paddingTop: 48 }
                          : undefined
                      }
                    >
                      {!puck?.isEditing ? liveChrome.topBackSlot : null}

                      <div className="bav-meta-top">
                        <span className="bav-cat">{category}</span>
                        <span className="bav-dot" aria-hidden="true" />
                        <span className="bav-meta-item">{date}</span>
                        <span className="bav-dot" aria-hidden="true" />
                        <span className="bav-meta-item">{readTime}</span>
                      </div>

                      <h1 className="bav-title">{title}</h1>
                      <p className="bav-excerpt">{excerpt}</p>

                      <div className="bav-author-row">
                        <div>
                          <p className="bav-author-name">{author}</p>
                          <p className="bav-author-role">{authorRole}</p>
                        </div>
                        {tags.length > 0 || (!puck?.isEditing && liveChrome.shareSlot) ? (
                          <div className="bav-tags-share">
                            {tags.length > 0 ? (
                              <div className="bav-tags">
                                {tags.map((tag) => (
                                  <span
                                    key={tag}
                                    className="bav-tag"
                                    dir="ltr"
                                    style={{ unicodeBidi: "isolate" }}
                                  >
                                    #{tag}
                                  </span>
                                ))}
                              </div>
                            ) : null}
                            {!puck?.isEditing ? liveChrome.shareSlot : null}
                          </div>
                        ) : null}
                      </div>
                    </header>

                    {coverImage || puck?.isEditing ? (
                      <ResizableRootMediaFrame
                        isEditing={puck?.isEditing}
                        coverWidth={coverWidth}
                        coverAlign={coverAlign}
                      >
                        <div
                          className={`bav-hero-media ${!coverImage ? "is-empty" : ""}`}
                        >
                          <CanvasImageFrame
                            src={coverImage}
                            alt="Article cover"
                            isEditing={puck?.isEditing}
                            isRoot
                            propPath="coverImage"
                            emptyTitle="Upload Cover Photo"
                            emptyHint="Click or drag a 16:9 cover image here"
                            style={
                              coverImage
                                ? { width: "100%", height: "100%", objectFit: "cover" }
                                : { width: "100%", height: "auto", minHeight: 110 }
                            }
                          />
                        </div>
                      </ResizableRootMediaFrame>
                    ) : null}
                  </div>
                ) : !puck?.isEditing && liveChrome.topBackSlot ? (
                  <div style={{ paddingTop: 32 }}>{liveChrome.topBackSlot}</div>
                ) : null}

                <div
                  className={
                    isLeftSidebar
                      ? "bav-body-grid is-left-sidebar"
                      : isSidebarLayout
                        ? "bav-body-grid"
                        : "bav-body-single"
                  }
                >
                  <div id="bav-puck-main" className="bav-content">
                    {children}
                  </div>

                  {isSidebarLayout ? (
                    <aside className="bav-side" aria-label="Article Sidebar">
                      {puck?.isEditing ? (
                        <div className="bav-puck-slot-edit">
                          <span className="bav-puck-slot-badge">
                            {isLeftSidebar ? "Left Sidebar" : "Right Sidebar"} — Drop any block here
                          </span>
                          <SidebarSlot minEmptyHeight={150} />
                        </div>
                      ) : (
                        <SidebarSlot />
                      )}
                    </aside>
                  ) : null}
                </div>

                {AfterSidebarSlot ? (
                  <div className="bav-after-sidebar-wrap">
                    {puck?.isEditing ? (
                      <div className="bav-puck-slot-edit">
                        <span className="bav-puck-slot-badge">
                          Full-Width Below Sidebar — Drag columns, banners, galleries or text here
                        </span>
                        <AfterSidebarSlot minEmptyHeight={100} />
                      </div>
                    ) : (
                      <AfterSidebarSlot />
                    )}
                  </div>
                ) : null}

                {!puck?.isEditing ? liveChrome.bottomNavSlot : null}
              </div>
            </article>
          )}
        </BlogLiveChromeContext.Consumer>
      );
    },
  },
  components: {
    Heading: {
      label: "Heading",
      fields: {
        text: {
          type: "text",
          label: "Title Text",
          contentEditable: true,
        },
        level: {
          type: "select",
          label: "Heading Size",
          options: [
            { label: "H2 — Main Heading", value: "h2" },
            { label: "H3 — Subheading", value: "h3" },
            { label: "H4 — Small Heading", value: "h4" },
          ],
        },
        align: {
          type: "radio",
          label: "Text Alignment",
          options: [
            { label: "Auto", value: "start" },
            { label: "Left", value: "left" },
            { label: "Center", value: "center" },
            { label: "Right", value: "right" },
          ],
        },
        color: {
          type: "select",
          label: "Color",
          options: [
            { label: "Dark Navy", value: "navy" },
            { label: "Brand Red", value: "crimson" },
            { label: "Slate Gray", value: "slate" },
            { label: "Warm Gold", value: "gold" },
            { label: "White", value: "white" },
            { label: "Inherit Box Color", value: "inherit" },
          ],
        },
        spacing: {
          type: "select",
          label: "Bottom Gap",
          options: [
            { label: "Small (16px)", value: "compact" },
            { label: "Medium (32px)", value: "normal" },
            { label: "Large (52px)", value: "spacious" },
          ],
        },
        ...blockResizeFields,
      },
      defaultProps: {
        text: "Section Heading",
        level: "h2",
        align: "start",
        color: "navy",
        spacing: "compact",
        blockWidth: 100,
        blockAlign: "left",
      },
      render: ({
        id,
        text,
        level,
        align,
        color,
        spacing,
        blockWidth,
        blockAlign,
        puck,
      }) => {
        const Tag = level || "h2";
        const cls = level === "h3" ? "bav-h3" : "bav-h2";
        return (
          <ResizableBlockFrame
            componentId={id}
            isEditing={puck?.isEditing}
            blockWidth={blockWidth}
            blockAlign={blockAlign}
            marginBottom={SPACING_PX[spacing] ?? 16}
          >
            <Tag
              id={`blk-${id}`}
              className={cls}
              style={{
                textAlign: align,
                color: HEADING_COLORS[color] || HEADING_COLORS.navy,
                marginBottom: 0,
                ...(level === "h4"
                  ? { fontSize: "1.12rem", fontWeight: 700, marginTop: 8 }
                  : {}),
              }}
            >
              {text}
            </Tag>
          </ResizableBlockFrame>
        );
      },
    },

    Paragraph: {
      label: "Paragraph",
      fields: {
        content: { ...richTextDefaults, label: "Text Content" },
        align: {
          type: "radio",
          label: "Alignment",
          options: [
            { label: "Auto", value: "start" },
            { label: "Left", value: "left" },
            { label: "Center", value: "center" },
            { label: "Right", value: "right" },
          ],
        },
        tone: {
          type: "select",
          label: "Base Paragraph Style",
          options: [
            { label: "Normal", value: "body" },
            { label: "Large Intro", value: "lead" },
            { label: "Muted Note", value: "muted" },
          ],
        },
        maxWidth: {
          type: "radio",
          label: "Line Width",
          options: [
            { label: "Narrow", value: "contained" },
            { label: "Full", value: "full" },
          ],
        },
        spacing: {
          type: "select",
          label: "Bottom Gap",
          options: [
            { label: "Small (16px)", value: "compact" },
            { label: "Medium (32px)", value: "normal" },
            { label: "Large (52px)", value: "spacious" },
          ],
        },
        ...blockResizeFields,
      },
      defaultProps: {
        content:
          "<p>Click here to type your paragraph. Highlight any text to change font size, colors, highlights, alignment, links, or lists.</p>",
        align: "start",
        tone: "body",
        maxWidth: "full",
        spacing: "normal",
        blockWidth: 100,
        blockAlign: "left",
      },
      render: ({
        id,
        content,
        align,
        tone,
        maxWidth,
        spacing,
        blockWidth,
        blockAlign,
        puck,
      }) => (
        <ResizableBlockFrame
          componentId={id}
          isEditing={puck?.isEditing}
          blockWidth={blockWidth}
          blockAlign={blockAlign}
          marginBottom={SPACING_PX[spacing] ?? 32}
        >
          <RichBody
            content={content}
            className="bav-p"
            style={{
              textAlign: align,
              maxWidth: maxWidth === "contained" ? 680 : "none",
              marginBottom: 0,
              ...(tone === "lead"
                ? { fontSize: "1.18rem", lineHeight: 1.72, color: "#0b1528" }
                : tone === "muted"
                  ? { fontSize: "0.94rem", color: "#64748b" }
                  : {}),
            }}
          />
        </ResizableBlockFrame>
      ),
    },

    HeadingAndText: {
      label: "Text Section",
      fields: {
        heading: { type: "text", label: "Heading", contentEditable: true },
        headingLevel: {
          type: "radio",
          label: "Heading Size",
          options: [
            { label: "H2", value: "h2" },
            { label: "H3", value: "h3" },
          ],
        },
        align: {
          type: "radio",
          label: "Alignment",
          options: [
            { label: "Auto", value: "start" },
            { label: "Left", value: "left" },
            { label: "Center", value: "center" },
            { label: "Right", value: "right" },
          ],
        },
        image: createS3ImageField("Optional Section Photo"),
        body: { ...richTextDefaults, label: "Body Text" },
        codeLabel: { type: "text", label: "Optional Code Title" },
        code: { type: "textarea", label: "Optional Code" },
        spacing: {
          type: "select",
          label: "Bottom Gap",
          options: [
            { label: "Small", value: "compact" },
            { label: "Medium", value: "normal" },
            { label: "Large", value: "spacious" },
          ],
        },
        ...blockResizeFields,
      },
      defaultProps: {
        heading: "Section Heading",
        headingLevel: "h2",
        align: "start",
        image: "",
        body: "<p>Write detailed explanation text here.</p>",
        codeLabel: "",
        code: "",
        spacing: "normal",
        blockWidth: 100,
        blockAlign: "left",
      },
      render: ({
        id,
        heading,
        headingLevel,
        align,
        image,
        body,
        codeLabel,
        code,
        spacing,
        blockWidth,
        blockAlign,
        puck,
      }) => {
        const HeadingTag = headingLevel === "h3" ? "h3" : "h2";
        return (
          <ResizableBlockFrame
            componentId={id}
            isEditing={puck?.isEditing}
            blockWidth={blockWidth}
            blockAlign={blockAlign}
            marginBottom={SPACING_PX[spacing] ?? 32}
          >
            <section
              id={`blk-${id}`}
              className="bav-section"
              style={{
                textAlign: align,
                marginBottom: 0,
              }}
            >
              {heading || puck?.isEditing ? (
                <HeadingTag className={headingLevel === "h3" ? "bav-h3" : "bav-h2"}>
                  {heading}
                </HeadingTag>
              ) : null}
              {image ? (
                <div style={{ margin: "16px 0 20px" }}>
                  <CanvasImageFrame
                    src={image}
                    alt="Section photo"
                    isEditing={puck?.isEditing}
                    componentId={id}
                    propPath="image"
                  />
                </div>
              ) : null}
              <RichBody content={body} className="bav-p" />
              {code ? (
                <PuckCopyCodeBlock label={codeLabel || "Code"} code={code} />
              ) : null}
            </section>
          </ResizableBlockFrame>
        );
      },
    },

    TwoColumns: {
      label: "Columns (2-6)",
      resolveFields: (data, { fields }) => {
        const cnt = Number(data.props.columnsCount ?? 2);
        if (cnt !== 2) {
          const rest = { ...fields };
          delete (rest as Record<string, unknown>).ratio;
          return rest;
        }
        return fields;
      },
      fields: {
        heading: {
          type: "text",
          label: "Section Heading (Optional)",
          contentEditable: true,
        },
        columnsCount: {
          type: "select",
          label: "Number of Columns",
          options: [
            { label: "2 Columns", value: 2 },
            { label: "3 Columns", value: 3 },
            { label: "4 Columns", value: 4 },
            { label: "5 Columns", value: 5 },
            { label: "6 Columns", value: 6 },
          ],
        },
        ratio: createColumnSplitField("Column Width Split"),
        gap: {
          type: "select",
          label: "Gap Between Columns",
          options: [
            { label: "Tight (20px)", value: "20px" },
            { label: "Medium (32px)", value: "32px" },
            { label: "Wide (48px)", value: "48px" },
          ],
        },
        verticalAlign: {
          type: "radio",
          label: "Vertical Align",
          options: [
            { label: "Top", value: "start" },
            { label: "Middle", value: "center" },
          ],
        },
        boxStyle: {
          type: "radio",
          label: "Column Style",
          options: [
            { label: "Clean", value: "plain" },
            { label: "Bordered", value: "bordered" },
            { label: "Soft Fill", value: "tinted" },
          ],
        },
        leftColumn: { type: "slot", label: "Column 1" },
        rightColumn: { type: "slot", label: "Column 2" },
        col3: { type: "slot", label: "Column 3" },
        col4: { type: "slot", label: "Column 4" },
        col5: { type: "slot", label: "Column 5" },
        col6: { type: "slot", label: "Column 6" },
        spacing: {
          type: "select",
          label: "Bottom Gap",
          options: [
            { label: "Small", value: "compact" },
            { label: "Medium", value: "normal" },
            { label: "Large", value: "spacious" },
          ],
        },
        ...blockResizeFields,
      },
      defaultProps: {
        heading: "",
        columnsCount: 2,
        ratio: "50fr 50fr",
        gap: "32px",
        verticalAlign: "start",
        boxStyle: "bordered",
        leftColumn: [
          {
            type: "Heading",
            props: {
              text: "Column 1",
              level: "h3",
              align: "start",
              color: "navy",
              spacing: "compact",
              blockWidth: 100,
              blockAlign: "left",
            },
          },
          {
            type: "Paragraph",
            props: {
              content: "<p>Click here to edit text, or drag any block.</p>",
              align: "start",
              tone: "body",
              maxWidth: "full",
              spacing: "compact",
              blockWidth: 100,
              blockAlign: "left",
            },
          },
        ],
        rightColumn: [
          {
            type: "Heading",
            props: {
              text: "Column 2",
              level: "h3",
              align: "start",
              color: "navy",
              spacing: "compact",
              blockWidth: 100,
              blockAlign: "left",
            },
          },
          {
            type: "Paragraph",
            props: {
              content: "<p>Click here to edit text, or drag any block.</p>",
              align: "start",
              tone: "body",
              maxWidth: "full",
              spacing: "compact",
              blockWidth: 100,
              blockAlign: "left",
            },
          },
        ],
        col3: [
          {
            type: "Paragraph",
            props: {
              content: "<p><strong>Column 3</strong><br/>Edit or add blocks.</p>",
              align: "start",
              tone: "body",
              maxWidth: "full",
              spacing: "compact",
              blockWidth: 100,
              blockAlign: "left",
            },
          },
        ],
        col4: [
          {
            type: "Paragraph",
            props: {
              content: "<p><strong>Column 4</strong><br/>Edit or add blocks.</p>",
              align: "start",
              tone: "body",
              maxWidth: "full",
              spacing: "compact",
              blockWidth: 100,
              blockAlign: "left",
            },
          },
        ],
        col5: [
          {
            type: "Paragraph",
            props: {
              content: "<p><strong>Column 5</strong><br/>Edit or add blocks.</p>",
              align: "start",
              tone: "body",
              maxWidth: "full",
              spacing: "compact",
              blockWidth: 100,
              blockAlign: "left",
            },
          },
        ],
        col6: [
          {
            type: "Paragraph",
            props: {
              content: "<p><strong>Column 6</strong><br/>Edit or add blocks.</p>",
              align: "start",
              tone: "body",
              maxWidth: "full",
              spacing: "compact",
              blockWidth: 100,
              blockAlign: "left",
            },
          },
        ],
        spacing: "normal",
        blockWidth: 100,
        blockAlign: "left",
      },
      render: ({
        id,
        heading,
        columnsCount,
        ratio,
        gap,
        verticalAlign,
        boxStyle,
        leftColumn: LeftSlot,
        rightColumn: RightSlot,
        col3: Col3Slot,
        col4: Col4Slot,
        col5: Col5Slot,
        col6: Col6Slot,
        spacing,
        blockWidth,
        blockAlign,
        puck,
      }) => {
        const activeCols = Math.max(2, Math.min(6, Number(columnsCount ?? 2)));
        const columnSlots = [
          { slotProp: "leftColumn", label: "Col 1:", node: <LeftSlot minEmptyHeight={84} /> },
          { slotProp: "rightColumn", label: "Col 2:", node: <RightSlot minEmptyHeight={84} /> },
          ...(Col3Slot
            ? [{ slotProp: "col3", label: "Col 3:", node: <Col3Slot minEmptyHeight={84} /> }]
            : []),
          ...(Col4Slot
            ? [{ slotProp: "col4", label: "Col 4:", node: <Col4Slot minEmptyHeight={84} /> }]
            : []),
          ...(Col5Slot
            ? [{ slotProp: "col5", label: "Col 5:", node: <Col5Slot minEmptyHeight={84} /> }]
            : []),
          ...(Col6Slot
            ? [{ slotProp: "col6", label: "Col 6:", node: <Col6Slot minEmptyHeight={84} /> }]
            : []),
        ];
        return (
          <ResizableBlockFrame
            componentId={id}
            isEditing={puck?.isEditing}
            blockWidth={blockWidth}
            blockAlign={blockAlign}
            marginBottom={SPACING_PX[spacing] ?? 32}
            minWidthPct={activeCols >= 4 ? 60 : 40}
          >
            <section
              id={`blk-${id}`}
              className="bav-columns-wrap bav-puck-two-col-wrap"
              style={{ marginBottom: 0 }}
            >
              {heading || puck?.isEditing ? (
                <h2 className="bav-h2">{heading}</h2>
              ) : null}
              <TwoColumnsDraggableGrid
                componentId={id}
                columnsCount={activeCols}
                ratio={ratio}
                gap={gap}
                verticalAlign={verticalAlign}
                boxStyle={boxStyle}
                isEditing={puck?.isEditing}
                columnSlots={columnSlots}
              />
            </section>
          </ResizableBlockFrame>
        );
      },
    },

    GridLayout: {
      label: "Grid Layout",
      fields: {
        heading: {
          type: "text",
          label: "Grid Heading (Optional)",
          contentEditable: true,
        },
        gridColumns: {
          type: "select",
          label: "Grid Columns",
          options: [
            { label: "2× (2 Columns)", value: 2 },
            { label: "3× (3 Columns)", value: 3 },
            { label: "4× (4 Columns)", value: 4 },
            { label: "5× (5 Columns)", value: 5 },
            { label: "6× (6 Columns)", value: 6 },
          ],
        },
        gridRows: {
          type: "radio",
          label: "Rows",
          options: [
            { label: "1 Row", value: 1 },
            { label: "2 Rows", value: 2 },
            { label: "3 Rows", value: 3 },
            { label: "4 Rows", value: 4 },
          ],
        },
        gap: {
          type: "select",
          label: "Grid Gap",
          options: [
            { label: "Compact (16px)", value: "16px" },
            { label: "Medium (24px)", value: "24px" },
            { label: "Wide (32px)", value: "32px" },
          ],
        },
        verticalAlign: {
          type: "radio",
          label: "Vertical Align",
          options: [
            { label: "Top", value: "start" },
            { label: "Middle", value: "center" },
          ],
        },
        boxStyle: {
          type: "radio",
          label: "Card Style",
          options: [
            { label: "Clean", value: "plain" },
            { label: "Bordered", value: "bordered" },
            { label: "Soft Fill", value: "tinted" },
          ],
        },
        cell1: { type: "slot", label: "Cell 1" },
        cell2: { type: "slot", label: "Cell 2" },
        cell3: { type: "slot", label: "Cell 3" },
        cell4: { type: "slot", label: "Cell 4" },
        cell5: { type: "slot", label: "Cell 5" },
        cell6: { type: "slot", label: "Cell 6" },
        cell7: { type: "slot", label: "Cell 7" },
        cell8: { type: "slot", label: "Cell 8" },
        cell9: { type: "slot", label: "Cell 9" },
        cell10: { type: "slot", label: "Cell 10" },
        cell11: { type: "slot", label: "Cell 11" },
        cell12: { type: "slot", label: "Cell 12" },
        cell13: { type: "slot", label: "Cell 13" },
        cell14: { type: "slot", label: "Cell 14" },
        cell15: { type: "slot", label: "Cell 15" },
        cell16: { type: "slot", label: "Cell 16" },
        spacing: {
          type: "select",
          label: "Bottom Gap",
          options: [
            { label: "Small", value: "compact" },
            { label: "Medium", value: "normal" },
            { label: "Large", value: "spacious" },
          ],
        },
        ...blockResizeFields,
      },
      defaultProps: {
        heading: "",
        gridColumns: 3,
        gridRows: 2,
        gap: "24px",
        verticalAlign: "start",
        boxStyle: "bordered",
        ...Object.fromEntries(
          Array.from({ length: 16 }, (_, idx) => [
            `cell${idx + 1}`,
            [
              {
                type: "Paragraph",
                props: {
                  content: `<p><strong>Card ${idx + 1}</strong></p><p>Edit text or click + to add Heading or Image.</p>`,
                  align: "start",
                  tone: "body",
                  maxWidth: "full",
                  spacing: "compact",
                  blockWidth: 100,
                  blockAlign: "left",
                },
              },
            ],
          ])
        ),
        spacing: "normal",
        blockWidth: 100,
        blockAlign: "left",
      } as unknown as RoacsPuckProps["GridLayout"],
      render: ({
        id,
        heading,
        gridColumns,
        gridRows,
        gap,
        verticalAlign,
        boxStyle,
        cell1: Cell1,
        cell2: Cell2,
        cell3: Cell3,
        cell4: Cell4,
        cell5: Cell5,
        cell6: Cell6,
        cell7: Cell7,
        cell8: Cell8,
        cell9: Cell9,
        cell10: Cell10,
        cell11: Cell11,
        cell12: Cell12,
        cell13: Cell13,
        cell14: Cell14,
        cell15: Cell15,
        cell16: Cell16,
        spacing,
        blockWidth,
        blockAlign,
        puck,
      }) => {
        const safeCols = Math.max(2, Math.min(6, Number(gridColumns ?? 3)));
        const safeRows = Math.max(1, Math.min(4, Number(gridRows ?? 2)));
        const total = Math.min(16, safeCols * safeRows);
        const allSlots = [
          Cell1,
          Cell2,
          Cell3,
          Cell4,
          Cell5,
          Cell6,
          Cell7,
          Cell8,
          Cell9,
          Cell10,
          Cell11,
          Cell12,
          Cell13,
          Cell14,
          Cell15,
          Cell16,
        ];
        const visibleCells = allSlots.slice(0, total).map((SlotComp, i) => ({
          slotProp: `cell${i + 1}`,
          label: `Cell ${i + 1}:`,
          node: SlotComp ? <SlotComp minEmptyHeight={72} /> : null,
        }));

        return (
          <ResizableBlockFrame
            componentId={id}
            isEditing={puck?.isEditing}
            blockWidth={blockWidth}
            blockAlign={blockAlign}
            marginBottom={SPACING_PX[spacing] ?? 32}
            minWidthPct={safeCols >= 4 ? 60 : 40}
          >
            <section
              id={`blk-${id}`}
              className="bav-columns-wrap"
              style={{ marginBottom: 0 }}
            >
              {heading || puck?.isEditing ? (
                <h2 className="bav-h2">{heading}</h2>
              ) : null}
              <GridDraggableCells
                componentId={id}
                gridColumns={safeCols}
                gap={gap}
                verticalAlign={verticalAlign}
                boxStyle={boxStyle}
                isEditing={puck?.isEditing}
                cells={visibleCells}
              />
            </section>
          </ResizableBlockFrame>
        );
      },
    },

    SplitFeature: {
      label: "Image + Text",
      fields: {
        heading: { type: "text", label: "Heading", contentEditable: true },
        image: createS3ImageField("Photo"),
        imagePosition: {
          type: "radio",
          label: "Photo Side",
          options: [
            { label: "Left", value: "left" },
            { label: "Right", value: "right" },
          ],
        },
        mediaWidth: createWidthSliderField("Photo Split %", 25),
        imageRadius: {
          type: "radio",
          label: "Photo Corners",
          options: [
            { label: "Sharp", value: "none" },
            { label: "Soft", value: "sm" },
            { label: "Rounded", value: "md" },
          ],
        },
        verticalAlign: {
          type: "radio",
          label: "Vertical Align",
          options: [
            { label: "Top", value: "start" },
            { label: "Middle", value: "center" },
          ],
        },
        body: { ...richTextDefaults, label: "Text Content" },
        spacing: {
          type: "select",
          label: "Bottom Gap",
          options: [
            { label: "Small", value: "compact" },
            { label: "Medium", value: "normal" },
            { label: "Large", value: "spacious" },
          ],
        },
        ...blockResizeFields,
      },
      defaultProps: {
        heading: "Image & Commentary",
        image: "",
        imagePosition: "left",
        mediaWidth: 50,
        imageRadius: "none",
        verticalAlign: "center",
        body: "<p>Click or drop an image on the left, then write your commentary here.</p>",
        spacing: "normal",
        blockWidth: 100,
        blockAlign: "left",
      },
      render: ({
        id,
        heading,
        image,
        imagePosition,
        mediaWidth,
        imageRadius,
        verticalAlign,
        body,
        spacing,
        blockWidth,
        blockAlign,
        puck,
      }) => {
        const mw =
          typeof mediaWidth === "number" && Number.isFinite(mediaWidth)
            ? Math.max(25, Math.min(75, Math.round(mediaWidth)))
            : 50;
        const gridCols =
          imagePosition === "right"
            ? `${100 - mw}fr ${mw}fr`
            : `${mw}fr ${100 - mw}fr`;
        return (
          <ResizableBlockFrame
            componentId={id}
            isEditing={puck?.isEditing}
            blockWidth={blockWidth}
            blockAlign={blockAlign}
            marginBottom={SPACING_PX[spacing] ?? 32}
            minWidthPct={40}
          >
            <section
              id={`blk-${id}`}
              className={`bav-split-block ${
                imagePosition === "right" ? "is-img-right" : ""
              }`}
              style={{
                alignItems: verticalAlign,
                margin: 0,
                gridTemplateColumns: gridCols,
              }}
            >
              <ResizableSplitMediaBox
                componentId={id}
                isEditing={puck?.isEditing}
                mediaWidth={mw}
                imagePosition={imagePosition}
                className="bav-split-media"
              >
                <CanvasImageFrame
                  src={image}
                  alt="Feature image"
                  isEditing={puck?.isEditing}
                  componentId={id}
                  propPath="image"
                  emptyTitle="Upload Split Photo"
                  emptyHint="Click or drop a photo here"
                  style={{ borderRadius: RADIUS_PX[imageRadius] }}
                />
              </ResizableSplitMediaBox>
              <div className="bav-split-copy">
                {heading || puck?.isEditing ? (
                  <h2 className="bav-h2">{heading}</h2>
                ) : null}
                <RichBody content={body} className="bav-p" />
              </div>
            </section>
          </ResizableBlockFrame>
        );
      },
    },

    SectionBox: {
      label: "Highlight Box",
      fields: {
        label: { type: "text", label: "Box Label (Optional)", contentEditable: true },
        background: {
          type: "select",
          label: "Background",
          options: [
            { label: "Transparent", value: "transparent" },
            { label: "Light Gray", value: "subtle" },
            { label: "Warm Cream", value: "cream" },
            { label: "Dark Navy", value: "navy" },
          ],
        },
        border: {
          type: "radio",
          label: "Border",
          options: [
            { label: "None", value: "none" },
            { label: "Thin", value: "subtle" },
            { label: "Red Accent", value: "accent" },
          ],
        },
        padding: {
          type: "radio",
          label: "Padding",
          options: [
            { label: "Small", value: "sm" },
            { label: "Medium", value: "md" },
            { label: "Large", value: "lg" },
          ],
        },
        content: { type: "slot", label: "Inside Blocks" },
        spacing: {
          type: "select",
          label: "Bottom Gap",
          options: [
            { label: "Small", value: "compact" },
            { label: "Medium", value: "normal" },
            { label: "Large", value: "spacious" },
          ],
        },
        ...blockResizeFields,
      },
      defaultProps: {
        label: "",
        background: "subtle",
        border: "subtle",
        padding: "md",
        content: [
          {
            type: "Heading",
            props: {
              text: "Highlight Box",
              level: "h3",
              align: "start",
              color: "inherit",
              spacing: "compact",
              blockWidth: 100,
              blockAlign: "left",
            },
          },
          {
            type: "Paragraph",
            props: {
              content:
                "<p>Click here to edit inside this box, or drag more blocks in.</p>",
              align: "start",
              tone: "body",
              maxWidth: "full",
              spacing: "compact",
              blockWidth: 100,
              blockAlign: "left",
            },
          },
        ],
        spacing: "normal",
        blockWidth: 100,
        blockAlign: "left",
      },
      render: ({
        id,
        label,
        background,
        border,
        padding,
        content: BoxSlot,
        spacing,
        blockWidth,
        blockAlign,
        puck,
      }) => {
        const bgMap = {
          transparent: "transparent",
          subtle: "#f8fafc",
          cream: "rgba(200, 162, 122, 0.12)",
          navy: "#0b1528",
        };
        const padMap = { sm: "14px", md: "24px", lg: "36px" };
        const borderStyle: React.CSSProperties =
          border === "accent"
            ? { borderInlineStart: "4px solid #a81010" }
            : border === "subtle"
              ? { border: "1px solid rgba(16, 29, 53, 0.12)" }
              : {};

        return (
          <ResizableBlockFrame
            componentId={id}
            isEditing={puck?.isEditing}
            blockWidth={blockWidth}
            blockAlign={blockAlign}
            marginBottom={SPACING_PX[spacing] ?? 32}
          >
            <div
              className={background === "navy" ? "roacs-box-navy" : undefined}
              style={{
                background: bgMap[background],
                color: background === "navy" ? "#f8fafc" : undefined,
                padding: padMap[padding],
                ...borderStyle,
              }}
            >
              {label || puck?.isEditing ? (
                <div
                  style={{
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color: background === "navy" ? "#cbd5e1" : "#a81010",
                    marginBottom: 12,
                  }}
                >
                  {label}
                </div>
              ) : null}
              <BoxSlot minEmptyHeight={80} />
              {puck?.isEditing ? (
                <SlotQuickAddBar
                  componentId={id}
                  slotProp="content"
                  label="Add:"
                />
              ) : null}
            </div>
          </ResizableBlockFrame>
        );
      },
    },

    Divider: {
      label: "Divider Line",
      fields: {
        variant: {
          type: "radio",
          label: "Line Style",
          options: [
            { label: "Thin Gray", value: "subtle" },
            { label: "Gold Accent", value: "accent" },
            { label: "Dashed", value: "dashed" },
          ],
        },
        spacing: {
          type: "select",
          label: "Space Above & Below",
          options: [
            { label: "Small", value: "compact" },
            { label: "Medium", value: "normal" },
            { label: "Large", value: "spacious" },
          ],
        },
      },
      defaultProps: {
        variant: "subtle",
        spacing: "normal",
      },
      render: ({ variant, spacing }) => {
        const margin = SPACING_PX[spacing] ?? 32;
        return (
          <hr
            className="bav-divider"
            style={{
              margin: `${margin}px 0`,
              borderTop:
                variant === "accent"
                  ? "2px solid #c8a27a"
                  : variant === "dashed"
                    ? "1px dashed rgba(16, 29, 53, 0.25)"
                    : "1px solid rgba(16, 29, 53, 0.12)",
            }}
          />
        );
      },
    },

    ImageBlock: {
      label: "Image",
      fields: {
        image: createS3ImageField("Upload / Choose Photo"),
        caption: { type: "text", label: "Caption", contentEditable: true },
        alt: { type: "text", label: "Alt Text (SEO)" },
        width: {
          type: "radio",
          label: "Width",
          options: [
            { label: "Standard", value: "contained" },
            { label: "Wide", value: "wide" },
          ],
        },
        align: {
          type: "radio",
          label: "Caption Align",
          options: [
            { label: "Auto", value: "start" },
            { label: "Left", value: "left" },
            { label: "Center", value: "center" },
            { label: "Right", value: "right" },
          ],
        },
        borderRadius: {
          type: "radio",
          label: "Corners",
          options: [
            { label: "Sharp", value: "none" },
            { label: "Soft", value: "sm" },
            { label: "Rounded", value: "md" },
          ],
        },
        linkHref: { type: "text", label: "Click Link (Optional)" },
        spacing: {
          type: "select",
          label: "Bottom Gap",
          options: [
            { label: "Small", value: "compact" },
            { label: "Medium", value: "normal" },
            { label: "Large", value: "spacious" },
          ],
        },
        ...blockResizeFields,
      },
      defaultProps: {
        image: "",
        alt: "Article photo",
        caption: "Click to write image caption...",
        width: "contained",
        align: "start",
        borderRadius: "none",
        linkHref: "",
        spacing: "normal",
        blockWidth: 100,
        blockAlign: "left",
      },
      render: ({
        id,
        image,
        alt,
        caption,
        width,
        align,
        borderRadius,
        linkHref,
        spacing,
        blockWidth,
        blockAlign,
        puck,
      }) => {
        const frame = (
          <CanvasImageFrame
            src={image}
            alt={alt || "Article visual"}
            isEditing={puck?.isEditing}
            componentId={id}
            propPath="image"
            emptyTitle="Click to Upload Image"
            emptyHint="Or drag & drop a photo directly onto this box"
            style={{ borderRadius: RADIUS_PX[borderRadius] }}
          />
        );

        return (
          <ResizableBlockFrame
            componentId={id}
            isEditing={puck?.isEditing}
            blockWidth={blockWidth}
            blockAlign={blockAlign}
            marginBottom={SPACING_PX[spacing] ?? 32}
          >
            <figure
              className={`bav-figure ${width === "wide" ? "is-wide" : ""}`}
              style={{
                marginTop: 0,
                marginBottom: 0,
                textAlign: align,
              }}
            >
              {linkHref && image && !puck?.isEditing ? (
                <a href={linkHref} target="_blank" rel="noreferrer">
                  {frame}
                </a>
              ) : (
                frame
              )}
              {caption || puck?.isEditing ? (
                <figcaption className="bav-figcaption" style={{ textAlign: align }}>
                  {caption}
                </figcaption>
              ) : null}
            </figure>
          </ResizableBlockFrame>
        );
      },
    },

    GalleryBlock: {
      label: "Photo Gallery",
      fields: {
        heading: { type: "text", label: "Gallery Title", contentEditable: true },
        columns: {
          type: "radio",
          label: "Columns",
          options: [
            { label: "2 Per Row", value: 2 },
            { label: "3 Per Row", value: 3 },
          ],
        },
        borderRadius: {
          type: "radio",
          label: "Corners",
          options: [
            { label: "Sharp", value: "none" },
            { label: "Soft", value: "sm" },
            { label: "Rounded", value: "md" },
          ],
        },
        images: {
          type: "array",
          label: "Photos",
          arrayFields: {
            image: createS3ImageField("Photo"),
            caption: { type: "text", label: "Caption" },
          },
          defaultItemProps: {
            image: "",
            caption: "",
          },
          getItemSummary: (item, i) =>
            item.caption ||
            (item.image ? `Photo ${(i ?? 0) + 1}` : `Photo ${(i ?? 0) + 1} (Empty)`),
        },
        spacing: {
          type: "select",
          label: "Bottom Gap",
          options: [
            { label: "Small", value: "compact" },
            { label: "Medium", value: "normal" },
            { label: "Large", value: "spacious" },
          ],
        },
        ...blockResizeFields,
      },
      defaultProps: {
        heading: "Photo Gallery",
        columns: 2,
        borderRadius: "none",
        images: [
          { image: "", caption: "Photo 1 caption" },
          { image: "", caption: "Photo 2 caption" },
        ],
        spacing: "normal",
        blockWidth: 100,
        blockAlign: "left",
      },
      render: GalleryBlockView,
    },

    VideoBlock: {
      label: "Video Embed",
      fields: {
        title: { type: "text", label: "Heading (Optional)", contentEditable: true },
        url: { type: "text", label: "YouTube / Vimeo / MP4 URL" },
        caption: { type: "text", label: "Caption", contentEditable: true },
        aspectRatio: {
          type: "radio",
          label: "Ratio",
          options: [
            { label: "16:9", value: "16/9" },
            { label: "4:3", value: "4/3" },
          ],
        },
        spacing: {
          type: "select",
          label: "Bottom Gap",
          options: [
            { label: "Small", value: "compact" },
            { label: "Medium", value: "normal" },
            { label: "Large", value: "spacious" },
          ],
        },
        ...blockResizeFields,
      },
      defaultProps: {
        title: "",
        url: "",
        caption: "",
        aspectRatio: "16/9",
        spacing: "normal",
        blockWidth: 100,
        blockAlign: "left",
      },
      render: VideoBlockView,
    },

    ChecklistBlock: {
      label: "Checklist",
      fields: {
        heading: { type: "text", label: "Heading", contentEditable: true },
        style: {
          type: "radio",
          label: "List Style",
          options: [
            { label: "Bullets", value: "check" },
            { label: "Numbered", value: "numbered" },
          ],
        },
        items: {
          type: "array",
          label: "Items",
          arrayFields: {
            text: { type: "text", label: "Item Text" },
          },
          defaultItemProps: { text: "New item" },
          getItemSummary: (it, i) => it.text || `Item ${(i ?? 0) + 1}`,
        },
        spacing: {
          type: "select",
          label: "Bottom Gap",
          options: [
            { label: "Small", value: "compact" },
            { label: "Medium", value: "normal" },
            { label: "Large", value: "spacious" },
          ],
        },
        ...blockResizeFields,
      },
      defaultProps: {
        heading: "Key Implementation Steps",
        style: "check",
        items: [
          { text: "Enforce document-level ACL filters inside vector retrieval" },
          { text: "Validate citation spans against verified source chunks" },
        ],
        spacing: "normal",
        blockWidth: 100,
        blockAlign: "left",
      },
      render: ChecklistBlockView,
    },

    TableBlock: {
      label: "Table",
      fields: {
        heading: { type: "text", label: "Table Heading", contentEditable: true },
        headersText: {
          type: "text",
          label: "Column Titles (separate by |)",
        },
        striped: {
          type: "radio",
          label: "Alternating Rows",
          options: [
            { label: "Yes", value: "yes" },
            { label: "No", value: "no" },
          ],
        },
        rows: {
          type: "array",
          label: "Table Rows (separate cells by |)",
          arrayFields: {
            cells: { type: "text", label: "Cells (val1 | val2 | ...)" },
          },
          defaultItemProps: { cells: "Cell 1 | Cell 2 | Cell 3" },
          getItemSummary: (r, i) => r.cells || `Row ${(i ?? 0) + 1}`,
        },
        spacing: {
          type: "select",
          label: "Bottom Gap",
          options: [
            { label: "Small", value: "compact" },
            { label: "Medium", value: "normal" },
            { label: "Large", value: "spacious" },
          ],
        },
        ...blockResizeFields,
      },
      defaultProps: {
        heading: "Comparison Table",
        headersText: "Pattern | Latency | Security",
        striped: "yes",
        rows: [
          { cells: "Pre-filter ACLs in SQL | ~45ms | Strict row isolation" },
          { cells: "Post-filter in app | ~95ms | Risk of empty results" },
        ],
        spacing: "normal",
        blockWidth: 100,
        blockAlign: "left",
      },
      render: TableBlockView,
    },

    FaqAccordionBlock: {
      label: "FAQ Accordion",
      fields: {
        heading: { type: "text", label: "FAQ Heading", contentEditable: true },
        items: {
          type: "array",
          label: "Questions",
          arrayFields: {
            question: { type: "text", label: "Question" },
            answer: { type: "textarea", label: "Answer" },
          },
          defaultItemProps: {
            question: "Add your question",
            answer: "Write the answer here.",
          },
          getItemSummary: (it, i) => it.question || `Question ${(i ?? 0) + 1}`,
        },
        spacing: {
          type: "select",
          label: "Bottom Gap",
          options: [
            { label: "Small", value: "compact" },
            { label: "Medium", value: "normal" },
            { label: "Large", value: "spacious" },
          ],
        },
        ...blockResizeFields,
      },
      defaultProps: {
        heading: "Frequently Asked Questions",
        items: [
          {
            question: "Can RBAC run inside PostgreSQL without an extra service?",
            answer:
              "Yes. Storing embeddings with role claims enforces row-level access directly in SQL.",
          },
        ],
        spacing: "normal",
        blockWidth: 100,
        blockAlign: "left",
      },
      render: FaqAccordionBlockView,
    },

    CalloutBlock: {
      label: "Quote / Callout",
      fields: {
        variant: {
          type: "select",
          label: "Style",
          options: [
            { label: "Tip / Note", value: "note" },
            { label: "Pull Quote", value: "quote" },
            { label: "Warning", value: "warning" },
          ],
        },
        accentColor: {
          type: "radio",
          label: "Border Color",
          options: [
            { label: "Gold", value: "gold" },
            { label: "Navy", value: "navy" },
            { label: "Red", value: "crimson" },
          ],
        },
        title: { type: "text", label: "Title", contentEditable: true },
        text: { type: "textarea", label: "Message", contentEditable: true },
        spacing: {
          type: "select",
          label: "Bottom Gap",
          options: [
            { label: "Small", value: "compact" },
            { label: "Medium", value: "normal" },
            { label: "Large", value: "spacious" },
          ],
        },
        ...blockResizeFields,
      },
      defaultProps: {
        variant: "quote",
        accentColor: "gold",
        title: "Key Principle",
        text: "Filter documents in SQL before sending context to the model.",
        spacing: "normal",
        blockWidth: 100,
        blockAlign: "left",
      },
      render: ({
        id,
        variant,
        accentColor,
        title,
        text,
        spacing,
        blockWidth,
        blockAlign,
        puck,
      }) => {
        const borderColor =
          accentColor === "crimson"
            ? "#a81010"
            : accentColor === "navy"
              ? "#101d35"
              : "#c8a27a";
        return (
          <ResizableBlockFrame
            componentId={id}
            isEditing={puck?.isEditing}
            blockWidth={blockWidth}
            blockAlign={blockAlign}
            marginBottom={SPACING_PX[spacing] ?? 32}
          >
            <div
              className={`bav-callout bav-callout-${variant || "note"}`}
              style={{
                borderInlineStartColor: borderColor,
                margin: 0,
              }}
            >
              {title || puck?.isEditing ? (
                <div className="bav-callout-title">{title}</div>
              ) : null}
              <div>{text}</div>
            </div>
          </ResizableBlockFrame>
        );
      },
    },

    CodeBlock: {
      label: "Code Block",
      fields: {
        label: { type: "text", label: "Title / Language" },
        code: { type: "textarea", label: "Code" },
        spacing: {
          type: "select",
          label: "Bottom Gap",
          options: [
            { label: "Small", value: "compact" },
            { label: "Medium", value: "normal" },
            { label: "Large", value: "spacious" },
          ],
        },
        ...blockResizeFields,
      },
      defaultProps: {
        label: "SQL Query",
        code: "SELECT id, content FROM doc_chunks WHERE tenant_id = $1 LIMIT 8;",
        spacing: "normal",
        blockWidth: 100,
        blockAlign: "left",
      },
      render: CodeBlockView,
    },

    MetricsGridBlock: {
      label: "Stats Grid",
      fields: {
        heading: { type: "text", label: "Heading", contentEditable: true },
        columns: {
          type: "radio",
          label: "Columns",
          options: [
            { label: "2", value: 2 },
            { label: "3", value: 3 },
            { label: "4", value: 4 },
          ],
        },
        valueColor: {
          type: "radio",
          label: "Number Color",
          options: [
            { label: "Navy", value: "navy" },
            { label: "Red", value: "crimson" },
          ],
        },
        items: {
          type: "array",
          label: "Stats",
          arrayFields: {
            value: { type: "text", label: "Number (e.g. 99.9%)" },
            label: { type: "text", label: "Description" },
          },
          defaultItemProps: { value: "99.9%", label: "Uptime" },
          getItemSummary: (st, i) =>
            st.value ? `${st.value} — ${st.label}` : `Stat ${(i ?? 0) + 1}`,
        },
        spacing: {
          type: "select",
          label: "Bottom Gap",
          options: [
            { label: "Small", value: "compact" },
            { label: "Medium", value: "normal" },
            { label: "Large", value: "spacious" },
          ],
        },
        ...blockResizeFields,
      },
      defaultProps: {
        heading: "Key Metrics",
        columns: 3,
        valueColor: "navy",
        items: [
          { value: "42ms", label: "Median Search" },
          { value: "100%", label: "Access Control" },
          { value: "4.8x", label: "Faster Lookup" },
        ],
        spacing: "normal",
        blockWidth: 100,
        blockAlign: "left",
      },
      render: MetricsGridBlockView,
    },

    CtaBannerBlock: {
      label: "CTA Banner",
      fields: {
        title: { type: "text", label: "Banner Title", contentEditable: true },
        description: {
          type: "textarea",
          label: "Subtitle",
          contentEditable: true,
        },
        buttonText: { type: "text", label: "Button Label", contentEditable: true },
        buttonHref: { type: "text", label: "Button Link" },
        theme: {
          type: "radio",
          label: "Theme",
          options: [
            { label: "Navy", value: "navy" },
            { label: "Red", value: "crimson" },
            { label: "Cream", value: "cream" },
          ],
        },
        spacing: {
          type: "select",
          label: "Bottom Gap",
          options: [
            { label: "Small", value: "compact" },
            { label: "Medium", value: "normal" },
            { label: "Large", value: "spacious" },
          ],
        },
        ...blockResizeFields,
      },
      defaultProps: {
        title: "Need help with private AI architecture?",
        description: "Schedule a consultation with Roacs engineers.",
        buttonText: "Contact Us",
        buttonHref: "/contact",
        theme: "navy",
        spacing: "normal",
        blockWidth: 100,
        blockAlign: "left",
      },
      render: ({
        id,
        title,
        description,
        buttonText,
        buttonHref,
        theme,
        spacing,
        blockWidth,
        blockAlign,
        puck,
      }) => (
        <ResizableBlockFrame
          componentId={id}
          isEditing={puck?.isEditing}
          blockWidth={blockWidth}
          blockAlign={blockAlign}
          marginBottom={SPACING_PX[spacing] ?? 32}
        >
          <section
            className={`bav-cta-banner is-theme-${theme || "navy"}`}
            style={{ margin: 0 }}
          >
            <div>
              <h3 className="bav-cta-title">{title}</h3>
              {description || puck?.isEditing ? (
                <p className="bav-cta-desc">{description}</p>
              ) : null}
            </div>
            <a
              href={buttonHref || "/contact"}
              className="bav-cta-btn"
              onClick={(e) => {
                if (puck?.isEditing) e.preventDefault();
              }}
            >
              <span>{buttonText}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </section>
        </ResizableBlockFrame>
      ),
    },

    ButtonGroupBlock: {
      label: "Buttons",
      fields: {
        align: {
          type: "radio",
          label: "Alignment",
          options: [
            { label: "Auto", value: "start" },
            { label: "Left", value: "left" },
            { label: "Center", value: "center" },
            { label: "Right", value: "right" },
          ],
        },
        items: {
          type: "array",
          label: "Buttons",
          arrayFields: {
            label: { type: "text", label: "Button Text" },
            href: { type: "text", label: "Link URL" },
            variant: {
              type: "radio",
              label: "Style",
              options: [
                { label: "Filled", value: "primary" },
                { label: "Outline", value: "secondary" },
              ],
            },
          },
          defaultItemProps: {
            label: "Get Started",
            href: "/contact",
            variant: "primary",
          },
          getItemSummary: (b, i) => b.label || `Button ${(i ?? 0) + 1}`,
        },
        spacing: {
          type: "select",
          label: "Bottom Gap",
          options: [
            { label: "Small", value: "compact" },
            { label: "Medium", value: "normal" },
            { label: "Large", value: "spacious" },
          ],
        },
        ...blockResizeFields,
      },
      defaultProps: {
        align: "start",
        items: [{ label: "Contact Roacs", href: "/contact", variant: "primary" }],
        spacing: "normal",
        blockWidth: 100,
        blockAlign: "left",
      },
      render: ButtonGroupBlockView,
    },

    SidebarTakeaways: {
      label: "Sidebar: Takeaways",
      fields: {
        title: { type: "text", label: "Heading", contentEditable: true },
        items: {
          type: "array",
          label: "Points",
          arrayFields: { text: { type: "textarea", label: "Bullet" } },
          defaultItemProps: { text: "Key takeaway point" },
          getItemSummary: (it, i) => it.text || `Point ${(i ?? 0) + 1}`,
        },
      },
      defaultProps: {
        title: "Key Takeaways",
        items: [{ text: "Highlight a main insight from the article." }],
      },
      render: SidebarTakeawaysView,
    },

    SidebarToc: {
      label: "Sidebar: Auto Menu",
      fields: {
        title: { type: "text", label: "Heading", contentEditable: true },
      },
      defaultProps: { title: "On This Page" },
      render: ({ title }) => <AutoTocNav title={title} />,
    },

    SidebarNote: {
      label: "Sidebar: Info Box",
      fields: {
        title: { type: "text", label: "Heading", contentEditable: true },
        html: { ...richTextDefaults, label: "Message", initialHeight: 140 },
      },
      defaultProps: {
        title: "Quick Note",
        html: "<p>Add contextual information for readers here.</p>",
      },
      render: ({ title, html, puck }) => (
        <div className="bav-sb-card">
          {title || puck?.isEditing ? <h4 className="bav-side-title">{title}</h4> : null}
          <RichBody content={html} className="bav-sb-html" />
        </div>
      ),
    },

    SidebarImage: {
      label: "Sidebar: Image",
      fields: {
        image: createS3ImageField("Photo"),
        caption: { type: "text", label: "Caption", contentEditable: true },
        linkHref: { type: "text", label: "Link URL (Optional)" },
      },
      defaultProps: {
        image: "",
        caption: "",
        linkHref: "",
      },
      render: ({ id, image, caption, linkHref, puck }) => {
        const frame = (
          <CanvasImageFrame
            src={image}
            alt="Sidebar visual"
            isEditing={puck?.isEditing}
            componentId={id}
            propPath="image"
            emptyTitle="Upload Sidebar Photo"
            emptyHint="Click or drop photo here"
          />
        );
        return (
          <figure className="bav-sb-card" style={{ margin: "0 0 1.35rem" }}>
            {linkHref && image && !puck?.isEditing ? (
              <a href={linkHref} target="_blank" rel="noreferrer">
                {frame}
              </a>
            ) : (
              frame
            )}
            {caption || puck?.isEditing ? (
              <figcaption className="bav-figcaption">{caption}</figcaption>
            ) : null}
          </figure>
        );
      },
    },

    SidebarLinks: {
      label: "Sidebar: Links",
      fields: {
        title: { type: "text", label: "Heading", contentEditable: true },
        items: {
          type: "array",
          label: "Links",
          arrayFields: {
            label: { type: "text", label: "Label" },
            href: { type: "text", label: "URL" },
          },
          defaultItemProps: { label: "Services", href: "/services" },
          getItemSummary: (l, i) => l.label || `Link ${(i ?? 0) + 1}`,
        },
      },
      defaultProps: {
        title: "Related Links",
        items: [
          { label: "Enterprise AI Services", href: "/services" },
          { label: "Read More Insights", href: "/insights" },
        ],
      },
      render: SidebarLinksView,
    },

    SidebarStats: {
      label: "Sidebar: Stats",
      fields: {
        title: { type: "text", label: "Heading", contentEditable: true },
        items: {
          type: "array",
          label: "Stats",
          arrayFields: {
            value: { type: "text", label: "Number" },
            label: { type: "text", label: "Label" },
          },
          defaultItemProps: { value: "99.9%", label: "Uptime" },
          getItemSummary: (s, i) =>
            s.value ? `${s.value} — ${s.label}` : `Stat ${(i ?? 0) + 1}`,
        },
      },
      defaultProps: {
        title: "Snapshot",
        items: [
          { value: "42ms", label: "Retrieval" },
          { value: "0", label: "Data Leaks" },
        ],
      },
      render: SidebarStatsView,
    },

    SidebarCta: {
      label: "Sidebar: CTA",
      fields: {
        title: { type: "text", label: "Title", contentEditable: true },
        description: {
          type: "textarea",
          label: "Message",
          contentEditable: true,
        },
        buttonText: { type: "text", label: "Button Text", contentEditable: true },
        buttonHref: { type: "text", label: "Button Link" },
      },
      defaultProps: {
        title: "Discuss this architecture",
        description: "Talk with Roacs architects.",
        buttonText: "Contact Us",
        buttonHref: "/contact",
      },
      render: ({ title, description, buttonText, buttonHref, puck }) => (
        <div className="bav-sb-cta-card">
          <h4 className="bav-sb-cta-title">{title}</h4>
          {description || puck?.isEditing ? (
            <p className="bav-sb-cta-desc">{description}</p>
          ) : null}
          <a
            href={buttonHref || "/contact"}
            className="bav-side-cta"
            onClick={(e) => {
              if (puck?.isEditing) e.preventDefault();
            }}
          >
            <span>{buttonText}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
      ),
    },
  },
};

/* ---------- Interactive On-Canvas Render Views (work inside both Puck Edit & <Render />) ---------- */

function VideoBlockView({
  id,
  title,
  url,
  caption,
  aspectRatio,
  spacing,
  blockWidth,
  blockAlign,
  puck,
}: RoacsPuckProps["VideoBlock"] & { id: string; puck?: { isEditing?: boolean } }) {
  const patch = usePatchBlock(id);
  const embed = toVideoEmbedUrl(url);
  return (
    <ResizableBlockFrame
      componentId={id}
      isEditing={puck?.isEditing}
      blockWidth={blockWidth}
      blockAlign={blockAlign}
      marginBottom={SPACING_PX[spacing] ?? 32}
    >
      <section id={`blk-${id}`} className="bav-video-wrap" style={{ margin: 0 }}>
      {title || puck?.isEditing ? <h2 className="bav-h2">{title}</h2> : null}
      <div className="bav-video-frame" style={{ aspectRatio }}>
        {embed ? (
          <iframe
            src={embed}
            title="Embedded article video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : url ? (
          <video src={url} controls />
        ) : puck?.isEditing ? (
          <div
            style={{
              padding: "32px 24px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              height: "100%",
              boxSizing: "border-box",
            }}
          >
            <div style={{ color: "#e2e8f0", fontSize: 13, fontWeight: 600 }}>
              Paste YouTube, Vimeo, or MP4 Video URL
            </div>
            <div style={{ width: "100%", maxWidth: 420 }}>
              <InlineCanvasInput
                value={url}
                placeholder="https://www.youtube.com/watch?v=..."
                onCommit={(nextUrl) => patch((prev) => ({ ...prev, url: nextUrl }))}
                style={{
                  background: "#ffffff",
                  color: "#101d35",
                  padding: "7px 10px",
                  borderRadius: 4,
                  fontSize: 12.5,
                }}
              />
            </div>
          </div>
        ) : null}
      </div>
      {caption || puck?.isEditing ? <p className="bav-figcaption">{caption}</p> : null}
      </section>
    </ResizableBlockFrame>
  );
}

function GalleryBlockView({
  id,
  heading,
  columns,
  borderRadius,
  images,
  spacing,
  blockWidth,
  blockAlign,
  puck,
}: RoacsPuckProps["GalleryBlock"] & { id: string; puck?: { isEditing?: boolean } }) {
  const patch = usePatchBlock(id);
  const items = images || [];

  return (
    <ResizableBlockFrame
      componentId={id}
      isEditing={puck?.isEditing}
      blockWidth={blockWidth}
      blockAlign={blockAlign}
      marginBottom={SPACING_PX[spacing] ?? 32}
    >
      <section id={`blk-${id}`} className="bav-gallery-wrap" style={{ margin: 0 }}>
      {heading || puck?.isEditing ? <h2 className="bav-h2">{heading}</h2> : null}
      <div className={`bav-gallery-grid ${columns === 3 ? "cols-3" : "cols-2"}`}>
        {items.map((item, idx) => (
          <figure key={idx} className="bav-gallery-item" style={{ position: "relative" }}>
            <CanvasImageFrame
              src={item.image}
              alt={item.caption || `Gallery photo ${idx + 1}`}
              isEditing={puck?.isEditing}
              componentId={id}
              propPath={`images[${idx}].image`}
              emptyTitle={`Upload Photo ${idx + 1}`}
              emptyHint="Click or drop photo"
              style={{ borderRadius: RADIUS_PX[borderRadius] }}
            />
            {puck?.isEditing && items.length > 1 ? (
              <div style={{ position: "absolute", top: 8, right: 8 }}>
                <CanvasActionButton
                  className="roacs-canvas-del-btn"
                  title="Remove photo"
                  onClick={() =>
                    patch((prev) => ({
                      ...prev,
                      images: items.filter((_, j) => j !== idx),
                    }))
                  }
                >
                  ×
                </CanvasActionButton>
              </div>
            ) : null}
            {puck?.isEditing ? (
              <figcaption className="bav-figcaption">
                <InlineCanvasInput
                  value={item.caption || ""}
                  placeholder="Write caption..."
                  onCommit={(val) =>
                    patch((prev) => ({
                      ...prev,
                      images: items.map((im, j) =>
                        j === idx ? { ...im, caption: val } : im
                      ),
                    }))
                  }
                />
              </figcaption>
            ) : item.caption ? (
              <figcaption className="bav-figcaption">{item.caption}</figcaption>
            ) : null}
          </figure>
        ))}
      </div>
      {puck?.isEditing ? (
        <div style={{ marginTop: 10 }}>
          <CanvasActionButton
            onClick={() =>
              patch((prev) => ({
                ...prev,
                images: [...items, { image: "", caption: `Photo ${items.length + 1}` }],
              }))
            }
          >
            <Plus size={12} />
            <span>Add Photo</span>
          </CanvasActionButton>
        </div>
      ) : null}
      </section>
    </ResizableBlockFrame>
  );
}

function ChecklistBlockView({
  id,
  heading,
  style,
  items,
  spacing,
  blockWidth,
  blockAlign,
  puck,
}: RoacsPuckProps["ChecklistBlock"] & { id: string; puck?: { isEditing?: boolean } }) {
  const patch = usePatchBlock(id);
  const ListTag = style === "numbered" ? "ol" : "ul";
  const rows = items || [];

  return (
    <ResizableBlockFrame
      componentId={id}
      isEditing={puck?.isEditing}
      blockWidth={blockWidth}
      blockAlign={blockAlign}
      marginBottom={SPACING_PX[spacing] ?? 32}
    >
      <section id={`blk-${id}`} className="bav-checklist-wrap" style={{ margin: 0 }}>
      {heading || puck?.isEditing ? <h2 className="bav-h2">{heading}</h2> : null}
      <ListTag className={style === "numbered" ? "bav-steps-list" : "bav-list"}>
        {rows.map((item, idx) => (
          <li key={idx}>
            {puck?.isEditing ? (
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <InlineCanvasInput
                  value={item.text}
                  placeholder="Write item..."
                  onCommit={(val) =>
                    patch((prev) => ({
                      ...prev,
                      items: rows.map((r, j) => (j === idx ? { text: val } : r)),
                    }))
                  }
                />
                {rows.length > 1 ? (
                  <CanvasActionButton
                    className="roacs-canvas-del-btn"
                    title="Remove item"
                    onClick={() =>
                      patch((prev) => ({
                        ...prev,
                        items: rows.filter((_, j) => j !== idx),
                      }))
                    }
                  >
                    ×
                  </CanvasActionButton>
                ) : null}
              </div>
            ) : (
              item.text
            )}
          </li>
        ))}
      </ListTag>
      {puck?.isEditing ? (
        <div style={{ marginTop: 10 }}>
          <CanvasActionButton
            onClick={() =>
              patch((prev) => ({
                ...prev,
                items: [...rows, { text: "New item" }],
              }))
            }
          >
            <Plus size={12} />
            <span>Add Item</span>
          </CanvasActionButton>
        </div>
      ) : null}
      </section>
    </ResizableBlockFrame>
  );
}

function TableBlockView({
  id,
  heading,
  headersText,
  striped,
  rows,
  spacing,
  blockWidth,
  blockAlign,
  puck,
}: RoacsPuckProps["TableBlock"] & { id: string; puck?: { isEditing?: boolean } }) {
  const patch = usePatchBlock(id);
  const headers = parsePipeRow(headersText);
  const safeHeaders = headers.length > 0 ? headers : ["Column 1"];
  const bodyRows = rows || [];

  function updateHeader(colIdx: number, val: string) {
    const nextHeaders = [...safeHeaders];
    nextHeaders[colIdx] = val;
    patch((prev) => ({ ...prev, headersText: nextHeaders.join(" | ") }));
  }

  function updateCell(rowIdx: number, colIdx: number, val: string) {
    const nextRows = bodyRows.map((r, rI) => {
      if (rI !== rowIdx) return r;
      const cells = parsePipeRow(r.cells);
      while (cells.length < safeHeaders.length) cells.push("");
      cells[colIdx] = val;
      return { cells: cells.join(" | ") };
    });
    patch((prev) => ({ ...prev, rows: nextRows }));
  }

  return (
    <ResizableBlockFrame
      componentId={id}
      isEditing={puck?.isEditing}
      blockWidth={blockWidth}
      blockAlign={blockAlign}
      marginBottom={SPACING_PX[spacing] ?? 32}
    >
      <section id={`blk-${id}`} className="bav-table-section" style={{ margin: 0 }}>
      {heading || puck?.isEditing ? <h2 className="bav-h2">{heading}</h2> : null}
      <div className="bav-table-scroll">
        <table className="bav-table">
          <thead>
            <tr>
              {safeHeaders.map((h, i) => (
                <th key={i}>
                  {puck?.isEditing ? (
                    <InlineCanvasInput
                      value={h}
                      placeholder={`Col ${i + 1}`}
                      onCommit={(val) => updateHeader(i, val)}
                      className="is-on-dark"
                      style={{ fontWeight: 700 }}
                    />
                  ) : (
                    h
                  )}
                </th>
              ))}
              {puck?.isEditing ? <th style={{ width: 32 }} /> : null}
            </tr>
          </thead>
          <tbody>
            {bodyRows.map((row, rIdx) => {
              const cells = parsePipeRow(row.cells);
              return (
                <tr
                  key={rIdx}
                  style={
                    striped === "yes" && rIdx % 2 === 1
                      ? { background: "#f8fafc" }
                      : undefined
                  }
                >
                  {safeHeaders.map((_, cIdx) => (
                    <td key={cIdx}>
                      {puck?.isEditing ? (
                        <InlineCanvasInput
                          value={cells[cIdx] ?? ""}
                          placeholder="Type cell..."
                          onCommit={(val) => updateCell(rIdx, cIdx, val)}
                        />
                      ) : (
                        cells[cIdx] ?? ""
                      )}
                    </td>
                  ))}
                  {puck?.isEditing ? (
                    <td style={{ textAlign: "center" }}>
                      {bodyRows.length > 1 ? (
                        <CanvasActionButton
                          className="roacs-canvas-del-btn"
                          title="Delete row"
                          onClick={() =>
                            patch((prev) => ({
                              ...prev,
                              rows: bodyRows.filter((_, j) => j !== rIdx),
                            }))
                          }
                        >
                          ×
                        </CanvasActionButton>
                      ) : null}
                    </td>
                  ) : null}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {puck?.isEditing ? (
        <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
          <CanvasActionButton
            onClick={() =>
              patch((prev) => ({
                ...prev,
                rows: [
                  ...bodyRows,
                  { cells: safeHeaders.map(() => "Value").join(" | ") },
                ],
              }))
            }
          >
            <Plus size={12} />
            <span>Add Row</span>
          </CanvasActionButton>
          <CanvasActionButton
            onClick={() =>
              patch((prev) => ({
                ...prev,
                headersText: [...safeHeaders, `Column ${safeHeaders.length + 1}`].join(" | "),
                rows: bodyRows.map((r) => ({ cells: `${r.cells} | Value` })),
              }))
            }
          >
            <Plus size={12} />
            <span>Add Column</span>
          </CanvasActionButton>
        </div>
      ) : null}
      </section>
    </ResizableBlockFrame>
  );
}

function FaqAccordionBlockView({
  id,
  heading,
  items,
  spacing,
  blockWidth,
  blockAlign,
  puck,
}: RoacsPuckProps["FaqAccordionBlock"] & {
  id: string;
  puck?: { isEditing?: boolean };
}) {
  const patch = usePatchBlock(id);
  const qaList = items || [];

  return (
    <ResizableBlockFrame
      componentId={id}
      isEditing={puck?.isEditing}
      blockWidth={blockWidth}
      blockAlign={blockAlign}
      marginBottom={SPACING_PX[spacing] ?? 32}
    >
      <section id={`blk-${id}`} className="bav-faq-wrap" style={{ margin: 0 }}>
      {heading || puck?.isEditing ? <h2 className="bav-h2">{heading}</h2> : null}
      <div className="bav-faq-list">
        {qaList.map((qa, idx) =>
          puck?.isEditing ? (
            <div key={idx} className="bav-faq-item">
              <div
                className="bav-faq-q"
                style={{ display: "flex", alignItems: "center", gap: 8 }}
              >
                <InlineCanvasInput
                  value={qa.question}
                  placeholder="Write question..."
                  onCommit={(val) =>
                    patch((prev) => ({
                      ...prev,
                      items: qaList.map((q, j) =>
                        j === idx ? { ...q, question: val } : q
                      ),
                    }))
                  }
                />
                {qaList.length > 1 ? (
                  <CanvasActionButton
                    className="roacs-canvas-del-btn"
                    title="Remove FAQ"
                    onClick={() =>
                      patch((prev) => ({
                        ...prev,
                        items: qaList.filter((_, j) => j !== idx),
                      }))
                    }
                  >
                    ×
                  </CanvasActionButton>
                ) : null}
              </div>
              <div className="bav-faq-a">
                <InlineCanvasInput
                  multiline
                  value={qa.answer}
                  placeholder="Write answer..."
                  onCommit={(val) =>
                    patch((prev) => ({
                      ...prev,
                      items: qaList.map((q, j) =>
                        j === idx ? { ...q, answer: val } : q
                      ),
                    }))
                  }
                />
              </div>
            </div>
          ) : (
            <details key={idx} className="bav-faq-item">
              <summary className="bav-faq-q">{qa.question}</summary>
              <div className="bav-faq-a">{qa.answer}</div>
            </details>
          )
        )}
      </div>
      {puck?.isEditing ? (
        <div style={{ marginTop: 10 }}>
          <CanvasActionButton
            onClick={() =>
              patch((prev) => ({
                ...prev,
                items: [
                  ...qaList,
                  { question: "New question?", answer: "Write answer here." },
                ],
              }))
            }
          >
            <Plus size={12} />
            <span>Add FAQ</span>
          </CanvasActionButton>
        </div>
      ) : null}
      </section>
    </ResizableBlockFrame>
  );
}

function CodeBlockView({
  id,
  label,
  code,
  spacing,
  blockWidth,
  blockAlign,
  puck,
}: RoacsPuckProps["CodeBlock"] & { id: string; puck?: { isEditing?: boolean } }) {
  const patch = usePatchBlock(id);
  return (
    <ResizableBlockFrame
      componentId={id}
      isEditing={puck?.isEditing}
      blockWidth={blockWidth}
      blockAlign={blockAlign}
      marginBottom={SPACING_PX[spacing] ?? 32}
    >
      {!puck?.isEditing ? (
        <PuckCopyCodeBlock label={label} code={code} />
      ) : (
        <div className="bav-code-block" dir="ltr" style={{ margin: 0 }}>
          <div className="bav-code-header">
            <InlineCanvasInput
              value={label || "Code"}
              placeholder="Language / Title"
              onCommit={(val) => patch((prev) => ({ ...prev, label: val }))}
              className="bav-code-label is-on-dark"
              style={{ width: "60%" }}
            />
          </div>
          <div style={{ padding: "0.9rem 1.1rem" }}>
            <InlineCanvasInput
              multiline
              value={code}
              placeholder="Paste or type code here..."
              onCommit={(val) => patch((prev) => ({ ...prev, code: val }))}
              className="is-on-dark"
              style={{
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                fontSize: "0.87rem",
                background: "transparent",
              }}
            />
          </div>
        </div>
      )}
    </ResizableBlockFrame>
  );
}

function MetricsGridBlockView({
  id,
  heading,
  columns,
  valueColor,
  items,
  spacing,
  blockWidth,
  blockAlign,
  puck,
}: RoacsPuckProps["MetricsGridBlock"] & {
  id: string;
  puck?: { isEditing?: boolean };
}) {
  const patch = usePatchBlock(id);
  const stats = items || [];

  return (
    <ResizableBlockFrame
      componentId={id}
      isEditing={puck?.isEditing}
      blockWidth={blockWidth}
      blockAlign={blockAlign}
      marginBottom={SPACING_PX[spacing] ?? 32}
    >
      <section id={`blk-${id}`} className="bav-stats-wrap" style={{ margin: 0 }}>
      {heading || puck?.isEditing ? <h2 className="bav-h2">{heading}</h2> : null}
      <div
        className="bav-stats-grid"
        style={{
          gridTemplateColumns: `repeat(auto-fit, minmax(${
            columns === 4 ? 140 : columns === 2 ? 240 : 170
          }px, 1fr))`,
        }}
      >
        {stats.map((st, idx) => (
          <div key={idx} className="bav-stat-card" style={{ position: "relative" }}>
            {puck?.isEditing && stats.length > 1 ? (
              <div style={{ position: "absolute", top: 6, right: 6 }}>
                <CanvasActionButton
                  className="roacs-canvas-del-btn"
                  title="Remove stat"
                  onClick={() =>
                    patch((prev) => ({
                      ...prev,
                      items: stats.filter((_, j) => j !== idx),
                    }))
                  }
                >
                  ×
                </CanvasActionButton>
              </div>
            ) : null}
            <div
              className="bav-stat-value"
              dir="ltr"
              style={{
                color: valueColor === "crimson" ? "#a81010" : "#0b1528",
              }}
            >
              {puck?.isEditing ? (
                <InlineCanvasInput
                  value={st.value}
                  placeholder="99%"
                  onCommit={(val) =>
                    patch((prev) => ({
                      ...prev,
                      items: stats.map((s, j) => (j === idx ? { ...s, value: val } : s)),
                    }))
                  }
                />
              ) : (
                st.value
              )}
            </div>
            <div className="bav-stat-label">
              {puck?.isEditing ? (
                <InlineCanvasInput
                  value={st.label}
                  placeholder="Description"
                  onCommit={(val) =>
                    patch((prev) => ({
                      ...prev,
                      items: stats.map((s, j) => (j === idx ? { ...s, label: val } : s)),
                    }))
                  }
                />
              ) : (
                st.label
              )}
            </div>
          </div>
        ))}
      </div>
      {puck?.isEditing ? (
        <div style={{ marginTop: 10 }}>
          <CanvasActionButton
            onClick={() =>
              patch((prev) => ({
                ...prev,
                items: [...stats, { value: "99%", label: "New Metric" }],
              }))
            }
          >
            <Plus size={12} />
            <span>Add Stat</span>
          </CanvasActionButton>
        </div>
      ) : null}
      </section>
    </ResizableBlockFrame>
  );
}

function ButtonGroupBlockView({
  id,
  align,
  items,
  spacing,
  blockWidth,
  blockAlign,
  puck,
}: RoacsPuckProps["ButtonGroupBlock"] & {
  id: string;
  puck?: { isEditing?: boolean };
}) {
  const patch = usePatchBlock(id);
  const btns = items || [];
  const flexAlign =
    align === "center"
      ? "center"
      : align === "right"
        ? "right"
        : align === "left"
          ? "left"
          : "flex-start";

  return (
    <ResizableBlockFrame
      componentId={id}
      isEditing={puck?.isEditing}
      blockWidth={blockWidth}
      blockAlign={blockAlign}
      marginBottom={SPACING_PX[spacing] ?? 32}
    >
      <div
        className={`bav-btn-group ${align === "center" ? "is-center" : ""}`}
        style={{
          margin: 0,
          justifyContent: flexAlign,
        }}
      >
        {btns.map((btn, idx) =>
          puck?.isEditing ? (
            <div
              key={idx}
              className={`bav-action-btn ${
                btn.variant === "secondary" ? "is-secondary" : "is-primary"
              }`}
              style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
            >
              <InlineCanvasInput
                value={btn.label}
                placeholder="Button text"
                size={Math.max(4, (btn.label || "Button").length + 1)}
                className={
                  btn.variant === "secondary"
                    ? "roacs-btn-inline-input"
                    : "roacs-btn-inline-input is-on-dark"
                }
                onCommit={(val) =>
                  patch((prev) => ({
                    ...prev,
                    items: btns.map((b, j) => (j === idx ? { ...b, label: val } : b)),
                  }))
                }
                style={{
                  textAlign: "center",
                  width: "auto",
                  minWidth: 44,
                }}
              />
              {btns.length > 1 ? (
                <CanvasActionButton
                  className="roacs-canvas-del-btn"
                  title="Remove button"
                  onClick={() =>
                    patch((prev) => ({
                      ...prev,
                      items: btns.filter((_, j) => j !== idx),
                    }))
                  }
                >
                  ×
                </CanvasActionButton>
              ) : null}
            </div>
          ) : (
            <a
              key={idx}
              href={btn.href || "/contact"}
              className={`bav-action-btn ${
                btn.variant === "secondary" ? "is-secondary" : "is-primary"
              }`}
            >
              {btn.label}
            </a>
          )
        )}
      </div>
      {puck?.isEditing ? (
        <div style={{ marginTop: 10, display: "flex", justifyContent: flexAlign }}>
          <CanvasActionButton
            onClick={() =>
              patch((prev) => ({
                ...prev,
                items: [
                  ...btns,
                  { label: "New Button", href: "/contact", variant: "secondary" },
                ],
              }))
            }
          >
            <Plus size={12} />
            <span>Add Button</span>
          </CanvasActionButton>
        </div>
      ) : null}
    </ResizableBlockFrame>
  );
}

function SidebarTakeawaysView({
  id,
  title,
  items,
  puck,
}: RoacsPuckProps["SidebarTakeaways"] & {
  id: string;
  puck?: { isEditing?: boolean };
}) {
  const patch = usePatchBlock(id);
  const rows = items || [];

  return (
    <div style={{ marginBottom: 24 }}>
      <h3 className="bav-side-title">{title}</h3>
      <ul className="bav-takeaways">
        {rows.map((it, idx) => (
          <li key={idx}>
            {puck?.isEditing ? (
              <div style={{ display: "flex", alignItems: "flex-start", gap: 6 }}>
                <InlineCanvasInput
                  multiline
                  value={it.text}
                  placeholder="Write takeaway..."
                  onCommit={(val) =>
                    patch((prev) => ({
                      ...prev,
                      items: rows.map((r, j) => (j === idx ? { text: val } : r)),
                    }))
                  }
                />
                {rows.length > 1 ? (
                  <CanvasActionButton
                    className="roacs-canvas-del-btn"
                    title="Remove point"
                    onClick={() =>
                      patch((prev) => ({
                        ...prev,
                        items: rows.filter((_, j) => j !== idx),
                      }))
                    }
                  >
                    ×
                  </CanvasActionButton>
                ) : null}
              </div>
            ) : (
              it.text
            )}
          </li>
        ))}
      </ul>
      {puck?.isEditing ? (
        <div style={{ marginTop: 8 }}>
          <CanvasActionButton
            onClick={() =>
              patch((prev) => ({
                ...prev,
                items: [...rows, { text: "New key takeaway" }],
              }))
            }
          >
            <Plus size={12} />
            <span>Add Point</span>
          </CanvasActionButton>
        </div>
      ) : null}
    </div>
  );
}

function SidebarLinksView({
  id,
  title,
  items,
  puck,
}: RoacsPuckProps["SidebarLinks"] & { id: string; puck?: { isEditing?: boolean } }) {
  const patch = usePatchBlock(id);
  const links = items || [];

  return (
    <div className="bav-sb-card">
      <h4 className="bav-side-title">{title}</h4>
      <ul className="bav-sb-links">
        {links.map((item, idx) => (
          <li key={idx}>
            {puck?.isEditing ? (
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <InlineCanvasInput
                  value={item.label}
                  placeholder="Link title"
                  onCommit={(val) =>
                    patch((prev) => ({
                      ...prev,
                      items: links.map((l, j) =>
                        j === idx ? { ...l, label: val } : l
                      ),
                    }))
                  }
                />
                {links.length > 1 ? (
                  <CanvasActionButton
                    className="roacs-canvas-del-btn"
                    title="Remove link"
                    onClick={() =>
                      patch((prev) => ({
                        ...prev,
                        items: links.filter((_, j) => j !== idx),
                      }))
                    }
                  >
                    ×
                  </CanvasActionButton>
                ) : null}
              </div>
            ) : (
              <a href={item.href || "/"}>{item.label}</a>
            )}
          </li>
        ))}
      </ul>
      {puck?.isEditing ? (
        <div style={{ marginTop: 8 }}>
          <CanvasActionButton
            onClick={() =>
              patch((prev) => ({
                ...prev,
                items: [...links, { label: "New Resource", href: "/services" }],
              }))
            }
          >
            <Plus size={12} />
            <span>Add Link</span>
          </CanvasActionButton>
        </div>
      ) : null}
    </div>
  );
}

function SidebarStatsView({
  id,
  title,
  items,
  puck,
}: RoacsPuckProps["SidebarStats"] & { id: string; puck?: { isEditing?: boolean } }) {
  const patch = usePatchBlock(id);
  const stats = items || [];

  return (
    <div className="bav-sb-card">
      {title || puck?.isEditing ? <h4 className="bav-side-title">{title}</h4> : null}
      <div className="bav-sb-stats">
        {stats.map((st, idx) => (
          <div key={idx} className="bav-sb-stat" style={{ position: "relative" }}>
            {puck?.isEditing ? (
              <>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <InlineCanvasInput
                    value={st.value}
                    dir="ltr"
                    placeholder="99%"
                    className="bav-sb-stat-val"
                    onCommit={(val) =>
                      patch((prev) => ({
                        ...prev,
                        items: stats.map((s, j) =>
                          j === idx ? { ...s, value: val } : s
                        ),
                      }))
                    }
                  />
                  {stats.length > 1 ? (
                    <CanvasActionButton
                      className="roacs-canvas-del-btn"
                      title="Remove stat"
                      onClick={() =>
                        patch((prev) => ({
                          ...prev,
                          items: stats.filter((_, j) => j !== idx),
                        }))
                      }
                    >
                      ×
                    </CanvasActionButton>
                  ) : null}
                </div>
                <InlineCanvasInput
                  value={st.label}
                  placeholder="Label"
                  className="bav-sb-stat-lbl"
                  onCommit={(val) =>
                    patch((prev) => ({
                      ...prev,
                      items: stats.map((s, j) =>
                        j === idx ? { ...s, label: val } : s
                      ),
                    }))
                  }
                />
              </>
            ) : (
              <>
                <span className="bav-sb-stat-val" dir="ltr">
                  {st.value}
                </span>
                <span className="bav-sb-stat-lbl">{st.label}</span>
              </>
            )}
          </div>
        ))}
      </div>
      {puck?.isEditing ? (
        <div style={{ marginTop: 8 }}>
          <CanvasActionButton
            onClick={() =>
              patch((prev) => ({
                ...prev,
                items: [...stats, { value: "100%", label: "New Stat" }],
              }))
            }
          >
            <Plus size={12} />
            <span>Add Stat</span>
          </CanvasActionButton>
        </div>
      ) : null}
    </div>
  );
}
