import type { ComponentData, Content, Data } from "@puckeditor/core";
import type {
  BlogBlock,
  BlogLayoutTemplate,
  BlogSection,
  BlogSidebarBlock,
} from "@/data/blogs";
import type { RoacsRootProps } from "@/components/puck/puckConfig";

export interface RoacsPuckStoredBody {
  version: "puck-v1";
  layout: BlogLayoutTemplate;
  category?: string;
  readTime?: string;
  displayDate?: string;
  author?: string;
  authorRole?: string;
  tags?: string[];
  puck: Data;
  keyTakeaways: string[];
  blocks: BlogBlock[];
  sidebarBlocks: BlogSidebarBlock[];
  sections: BlogSection[];
}

function uid(prefix = "blk"): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

function asStr(v: unknown, fallback = ""): string {
  return typeof v === "string" ? v : fallback;
}

function stripHtmlTags(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function createEmptyPuckData(
  overrides?: Partial<RoacsRootProps>
): Data {
  const props: RoacsRootProps = {
    layout: "wide",
    locale: "en",
    showHeroHeader: "yes",
    category: "Category",
    date: new Date().toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    }),
    readTime: "5 min read",
    title: "Untitled Article",
    excerpt: "Write a short introduction for your article...",
    author: "Roacs Team",
    authorRole: "",
    tagsCsv: "",
    coverImage: "",
    sidebar: [],
    afterSidebar: [],
    ...overrides,
  };

  return {
    root: {
      props: props as unknown as { title?: string } & Record<string, unknown>,
    },
    content: [],
    zones: {},
  };
}

export function createSplitHeroPuckData(
  overrides?: Partial<RoacsRootProps>
): Data {
  const rootProps: RoacsRootProps = {
    layout: "split-hero",
    locale: "en",
    showHeroHeader: "yes",
    category: "Case Study",
    date: "Dec 2026",
    readTime: "4 min read",
    title: "Deploying Real-Time Edge Vision at Industrial Scale",
    excerpt:
      "A clean side-by-side split hero layout pairing your headline with a featured visual and full-width story.",
    author: "Roacs Engineering Team",
    authorRole: "Edge & Vision Systems",
    tagsCsv: "Edge AI, Computer Vision",
    coverImage: "/images/blog/hero/02-edge-vision.webp",
    sidebar: [],
    afterSidebar: [],
    ...overrides,
  };

  return {
    root: {
      props: rootProps as unknown as { title?: string } & Record<string, unknown>,
    },
    content: [
      {
        type: "MetricsGridBlock",
        props: {
          id: "metrics-split-1",
          heading: "Key Impact",
          columns: 3,
          valueColor: "navy",
          items: [
            { value: "18ms", label: "Inference Latency" },
            { value: "99.4%", label: "Detection Accuracy" },
            { value: "24/7", label: "Offline Edge Uptime" },
          ],
          spacing: "normal",
        },
      },
      {
        type: "Heading",
        props: {
          id: "h-split-1",
          text: "Architecture Overview",
          level: "h2",
          align: "start",
          color: "navy",
          spacing: "compact",
        },
      },
      {
        type: "Paragraph",
        props: {
          id: "p-split-1",
          content:
            "<p>Click any text or card directly on the canvas to edit inline, or drag additional blocks from the left panel to expand your story.</p>",
          align: "start",
          tone: "body",
          maxWidth: "full",
          spacing: "normal",
        },
      },
      {
        type: "CalloutBlock",
        props: {
          id: "callout-split-1",
          variant: "note",
          accentColor: "gold",
          title: "Design Note",
          text: "Split Hero gives strong visual emphasis above the fold while keeping the reading body uncluttered.",
          spacing: "normal",
        },
      },
    ],
    zones: {},
  };
}

export function createMinimalPuckData(
  overrides?: Partial<RoacsRootProps>
): Data {
  const rootProps: RoacsRootProps = {
    layout: "minimal",
    locale: "en",
    showHeroHeader: "yes",
    category: "Perspective",
    date: "Dec 2026",
    readTime: "4 min read",
    title: "Calm Systems: Designing Software That Lasts",
    excerpt:
      "A clean, text-first editorial layout centered on clarity, pacing, and focused long-form reading.",
    author: "Roacs Editorial",
    authorRole: "Engineering & Design",
    tagsCsv: "Architecture, Craft",
    coverImage: "",
    sidebar: [],
    afterSidebar: [],
    ...overrides,
  };

  return {
    root: {
      props: rootProps as unknown as { title?: string } & Record<string, unknown>,
    },
    content: [
      {
        type: "Paragraph",
        props: {
          id: "p-minimal-1",
          content:
            "<p>Software teams often mistake visual complexity for capability. The systems that endure for years are the ones built around clear boundaries and quiet defaults.</p>",
          align: "start",
          tone: "lead",
          maxWidth: "full",
          spacing: "normal",
        },
      },
      {
        type: "CalloutBlock",
        props: {
          id: "callout-minimal-1",
          variant: "quote",
          accentColor: "navy",
          title: "",
          text: "Simplicity is achieved not when there is nothing more to add, but when there is nothing left to take away.",
          spacing: "normal",
        },
      },
      {
        type: "Heading",
        props: {
          id: "h-minimal-1",
          text: "Three Principles for Quiet Architecture",
          level: "h2",
          align: "start",
          color: "navy",
          spacing: "compact",
        },
      },
      {
        type: "ChecklistBlock",
        props: {
          id: "list-minimal-1",
          heading: "",
          style: "numbered",
          items: [
            { text: "Keep every module responsible for a single clear boundary." },
            { text: "Prefer predictable data flow over hidden side effects." },
            { text: "Make the primary user action obvious at a glance." },
          ],
          spacing: "normal",
        },
      },
    ],
    zones: {},
  };
}

export function createStarterPuckData(
  overrides?: Partial<RoacsRootProps>
): Data {
  const rootProps: RoacsRootProps = {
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
    sidebar: [
      {
        type: "SidebarTakeaways",
        props: {
          id: "sb-takeaways-starter",
          title: "Key Takeaways",
          items: [
            { text: "Enforce document-level RBAC predicates inside SQL queries." },
            { text: "Chunk documents along semantic boundaries before indexing." },
            { text: "Ground answers strictly in verified, permission-checked spans." },
          ],
        },
      },
      {
        type: "SidebarToc",
        props: { id: "sb-toc-starter", title: "On This Page" },
      },
      {
        type: "SidebarCta",
        props: {
          id: "sb-cta-starter",
          title: "Need a private AI architecture?",
          description: "Book a focused architecture session with Roacs engineers.",
          buttonText: "Talk to Our Team",
          buttonHref: "/contact",
        },
      },
    ],
    afterSidebar: [],
    ...overrides,
  };

  return {
    root: {
      props: rootProps as unknown as { title?: string } & Record<string, unknown>,
    },
    content: [
      {
        type: "Heading",
        props: {
          id: "h-starter-1",
          text: "1. Permission-First Retrieval Architecture",
          level: "h2",
          align: "start",
          color: "navy",
          spacing: "compact",
        },
      },
      {
        type: "Paragraph",
        props: {
          id: "p-starter-1",
          content:
            "<p>Most enterprise copilots break trust not because the language model hallucinates, but because retrieval ignores tenant and department permissions. In a Roacs reference deployment, every chunk carries immutable ACL metadata synced at ingestion time.</p>",
          align: "start",
          tone: "body",
          maxWidth: "full",
          spacing: "normal",
        },
      },
      {
        type: "TwoColumns",
        props: {
          id: "cols-starter-1",
          heading: "Pre-Filter vs. Post-Filter Pattern",
          ratio: "1fr 1fr",
          gap: "32px",
          verticalAlign: "start",
          boxStyle: "bordered",
          spacing: "normal",
          leftColumn: [
            {
              type: "Heading",
              props: {
                id: "col-h-left",
                text: "Recommended: SQL Pre-Filtering",
                level: "h3",
                align: "start",
                color: "navy",
                spacing: "compact",
              },
            },
            {
              type: "Paragraph",
              props: {
                id: "col-p-left",
                content:
                  "<p>Filter rows in PostgreSQL <strong>before</strong> top-k cosine similarity runs, ensuring full recall for authorized groups with sub-50ms latency.</p>",
                align: "start",
                tone: "body",
                maxWidth: "full",
                spacing: "compact",
              },
            },
          ],
          rightColumn: [
            {
              type: "ImageBlock",
              props: {
                id: "col-img-right",
                image: "/images/blog/hero/02-edge-vision.webp",
                alt: "Permission filter pipeline",
                caption: "Click image or drop a photo directly onto the canvas to upload.",
                width: "contained",
                align: "left",
                borderRadius: "sm",
                linkHref: "",
                spacing: "compact",
              },
            },
          ],
        },
      },
      {
        type: "CodeBlock",
        props: {
          id: "code-starter-1",
          label: "PostgreSQL RLS + pgvector",
          code: "SELECT chunk_id, body\nFROM knowledge_chunks\nWHERE tenant_id = $1 AND allowed_roles && $2\nORDER BY embedding <=> $3 LIMIT 8;",
          spacing: "normal",
        },
      },
      {
        type: "CtaBannerBlock",
        props: {
          id: "cta-starter-1",
          title: "Ready to deploy a secure RAG copilot?",
          description:
            "Explore Roacs custom engineering blueprints for private vector search.",
          buttonText: "Schedule Consultation",
          buttonHref: "/contact",
          theme: "navy",
          spacing: "normal",
        },
      },
    ],
    zones: {},
  };
}

function slotArray(val: unknown): ComponentData[] {
  return Array.isArray(val) ? (val as ComponentData[]) : [];
}

function escHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function sizeFields(props: Record<string, unknown>): {
  blockWidth?: number;
  blockAlign?: "left" | "center" | "right";
} {
  const w =
    typeof props.blockWidth === "number" &&
    Number.isFinite(props.blockWidth) &&
    props.blockWidth > 0 &&
    props.blockWidth < 100
      ? Math.max(30, Math.min(100, Math.round(props.blockWidth)))
      : undefined;
  const a =
    props.blockAlign === "center" || props.blockAlign === "right"
      ? props.blockAlign
      : props.blockAlign === "left" && w !== undefined
        ? "left"
        : undefined;
  return {
    ...(w !== undefined ? { blockWidth: w } : {}),
    ...(a !== undefined ? { blockAlign: a } : {}),
  };
}

function serializeColumnSlotToHtml(slotItems: ComponentData[]): string {
  return slotItems
    .map((child) => {
      const cp = (child.props ?? {}) as Record<string, unknown>;
      switch (child.type) {
        case "Heading": {
          const tag = cp.level === "h2" ? "h2" : "h3";
          return `<${tag}>${escHtml(asStr(cp.text))}</${tag}>`;
        }
        case "Paragraph":
          return asStr(cp.content);
        case "HeadingAndText": {
          const h = asStr(cp.heading);
          const tag = cp.headingLevel === "h2" ? "h2" : "h3";
          return `${h ? `<${tag}>${escHtml(h)}</${tag}>` : ""}${asStr(cp.body)}`;
        }
        case "ImageBlock": {
          const src = asStr(cp.image);
          if (!src) return "";
          const cap = asStr(cp.caption);
          const alt = escHtml(asStr(cp.alt, cap || "Column image"));
          return `<figure style="margin:0.65rem 0"><img src="${escHtml(src)}" alt="${alt}" style="width:100%;height:auto;display:block;" />${cap ? `<figcaption style="font-size:0.84em;color:#64748b;margin-top:0.3rem">${escHtml(cap)}</figcaption>` : ""}</figure>`;
        }
        case "ChecklistBlock": {
          const tag = cp.style === "numbered" ? "ol" : "ul";
          const rows = Array.isArray(cp.items)
            ? cp.items
                .map((it) => asStr((it as Record<string, unknown>).text))
                .filter(Boolean)
            : [];
          if (rows.length === 0) return "";
          const h = asStr(cp.heading);
          return `${h ? `<h3>${escHtml(h)}</h3>` : ""}<${tag}>${rows.map((r) => `<li>${escHtml(r)}</li>`).join("")}</${tag}>`;
        }
        case "CalloutBlock": {
          const t = asStr(cp.title);
          return `<blockquote>${t ? `<strong>${escHtml(t)}</strong><br/>` : ""}${escHtml(asStr(cp.text))}</blockquote>`;
        }
        case "CodeBlock":
          return `<pre><code>${escHtml(asStr(cp.code))}</code></pre>`;
        case "TableBlock": {
          const headers = asStr(cp.headersText)
            .split("|")
            .map((s) => s.trim())
            .filter(Boolean);
          const rows = Array.isArray(cp.rows)
            ? cp.rows.map((r) =>
                asStr((r as Record<string, unknown>).cells)
                  .split("|")
                  .map((c) => c.trim())
              )
            : [];
          return `<table><thead><tr>${headers.map((h) => `<th>${escHtml(h)}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${headers.map((_, i) => `<td>${escHtml(r[i] ?? "")}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
        }
        case "MetricsGridBlock": {
          const stats = Array.isArray(cp.items) ? cp.items : [];
          if (stats.length === 0) return "";
          return `<div style="display:flex;flex-wrap:wrap;gap:12px;margin:0.75rem 0">${stats
            .map((st) => {
              const r = st as Record<string, unknown>;
              return `<div style="border:1px solid rgba(16,29,53,0.12);padding:8px 12px;background:#fff"><strong>${escHtml(asStr(r.value))}</strong><div style="font-size:0.85em;color:#475569">${escHtml(asStr(r.label))}</div></div>`;
            })
            .join("")}</div>`;
        }
        case "ButtonGroupBlock": {
          const btns = Array.isArray(cp.items) ? cp.items : [];
          if (btns.length === 0) return "";
          return `<div style="display:flex;flex-wrap:wrap;gap:8px;margin:0.75rem 0">${btns
            .map((b) => {
              const r = b as Record<string, unknown>;
              return `<a href="${escHtml(asStr(r.href, "/contact"))}">${escHtml(asStr(r.label))}</a>`;
            })
            .join(" ")}</div>`;
        }
        case "Divider":
          return "<hr />";
        default:
          return "";
      }
    })
    .filter(Boolean)
    .join("");
}

function flattenSlotContentToBlocks(
  items: Content,
  outBlocks: BlogBlock[],
  outSections: BlogSection[]
) {
  for (const item of items) {
    const props = (item.props ?? {}) as Record<string, unknown>;
    const id = asStr(props.id, uid(item.type.toLowerCase()));

    switch (item.type) {
      case "Heading": {
        const text = asStr(props.text);
        const level = props.level === "h3" ? "h3" : "h2";
        outBlocks.push({
          id,
          type: "section",
          heading: text,
          headingLevel: level,
          html: "",
          ...sizeFields(props),
        });
        outSections.push({ heading: text, html: "", paragraphs: [] });
        break;
      }
      case "Paragraph": {
        const html = asStr(props.content);
        outBlocks.push({
          id,
          type: "section",
          heading: "",
          html,
          ...sizeFields(props),
        });
        outSections.push({ heading: "", html, paragraphs: [] });
        break;
      }
      case "HeadingAndText": {
        const heading = asStr(props.heading);
        const html = asStr(props.body);
        const image = asStr(props.image);
        const code = asStr(props.code);
        const codeLabel = asStr(props.codeLabel, "Code");
        outBlocks.push({
          id,
          type: "section",
          heading,
          headingLevel: props.headingLevel === "h3" ? "h3" : "h2",
          ...(image ? { image } : {}),
          html,
          ...(code ? { codeSnippet: { label: codeLabel, code } } : {}),
          ...sizeFields(props),
        });
        outSections.push({
          heading,
          ...(image ? { image } : {}),
          html,
          ...(code ? { codeSnippet: { label: codeLabel, code } } : {}),
          paragraphs: [],
        });
        break;
      }
      case "TwoColumns": {
        const rawCount = Number(props.columnsCount ?? 2);
        const columnsCount = Math.max(
          2,
          Math.min(6, Number.isFinite(rawCount) ? Math.round(rawCount) : 2)
        );
        const colKeys = [
          "leftColumn",
          "rightColumn",
          "col3",
          "col4",
          "col5",
          "col6",
        ] as const;
        const columnsHtml = colKeys
          .slice(0, columnsCount)
          .map(
            (k) => serializeColumnSlotToHtml(slotArray(props[k])) || "<p></p>"
          );
        outBlocks.push({
          id,
          type: "columns",
          ...(asStr(props.heading) ? { heading: asStr(props.heading) } : {}),
          leftHtml: columnsHtml[0] || "<p></p>",
          rightHtml: columnsHtml[1] || "<p></p>",
          columnsHtml,
          columnsCount,
          layoutMode: "columns",
          ...(columnsCount === 2 && asStr(props.ratio)
            ? { ratio: asStr(props.ratio) }
            : {}),
          ...(asStr(props.gap) ? { gap: asStr(props.gap) } : {}),
          ...(props.boxStyle === "plain" ||
          props.boxStyle === "bordered" ||
          props.boxStyle === "tinted"
            ? { boxStyle: props.boxStyle }
            : {}),
          ...sizeFields(props),
        });
        break;
      }
      case "GridLayout": {
        const rawCols = Number(props.gridColumns ?? 3);
        const rawRows = Number(props.gridRows ?? 2);
        const cols = Math.max(
          2,
          Math.min(6, Number.isFinite(rawCols) ? Math.round(rawCols) : 3)
        );
        const rows = Math.max(
          1,
          Math.min(4, Number.isFinite(rawRows) ? Math.round(rawRows) : 2)
        );
        const total = Math.min(16, cols * rows);
        const cellsHtml: string[] = [];
        for (let i = 1; i <= total; i += 1) {
          const slot = slotArray(props[`cell${i}`]);
          cellsHtml.push(serializeColumnSlotToHtml(slot) || "<p></p>");
        }
        outBlocks.push({
          id,
          type: "columns",
          ...(asStr(props.heading) ? { heading: asStr(props.heading) } : {}),
          leftHtml: cellsHtml[0] || "<p></p>",
          rightHtml: cellsHtml[1] || "<p></p>",
          columnsHtml: cellsHtml,
          columnsCount: cols,
          layoutMode: "grid",
          ...(asStr(props.gap) ? { gap: asStr(props.gap) } : {}),
          ...(props.boxStyle === "plain" ||
          props.boxStyle === "bordered" ||
          props.boxStyle === "tinted"
            ? { boxStyle: props.boxStyle }
            : {}),
          ...sizeFields(props),
        });
        break;
      }
      case "SplitFeature": {
        const mw =
          typeof props.mediaWidth === "number" &&
          Number.isFinite(props.mediaWidth) &&
          props.mediaWidth >= 25 &&
          props.mediaWidth <= 75 &&
          Math.round(props.mediaWidth) !== 50
            ? Math.round(props.mediaWidth)
            : undefined;
        outBlocks.push({
          id,
          type: "split",
          heading: asStr(props.heading),
          image: asStr(props.image),
          html: asStr(props.body),
          imagePosition: props.imagePosition === "right" ? "right" : "left",
          ...(mw !== undefined ? { mediaWidth: mw } : {}),
          ...sizeFields(props),
        });
        break;
      }
      case "SectionBox": {
        const startIdx = outBlocks.length;
        flattenSlotContentToBlocks(slotArray(props.content), outBlocks, outSections);
        const boxSize = sizeFields(props);
        if (boxSize.blockWidth !== undefined) {
          for (let k = startIdx; k < outBlocks.length; k++) {
            const blk = outBlocks[k];
            if (blk.type !== "divider" && blk.blockWidth === undefined) {
              outBlocks[k] = { ...blk, ...boxSize };
            }
          }
        }
        break;
      }
      case "ImageBlock": {
        outBlocks.push({
          id,
          type: "image",
          image: asStr(props.image),
          ...(asStr(props.caption) ? { caption: asStr(props.caption) } : {}),
          ...(asStr(props.linkHref) ? { linkHref: asStr(props.linkHref) } : {}),
          width: props.width === "wide" ? "wide" : "contained",
          ...sizeFields(props),
        });
        break;
      }
      case "GalleryBlock": {
        const imgs = Array.isArray(props.images) ? props.images : [];
        outBlocks.push({
          id,
          type: "gallery",
          ...(asStr(props.heading) ? { heading: asStr(props.heading) } : {}),
          columns: props.columns === 3 ? 3 : 2,
          images: imgs.map((im) => {
            const row = im as Record<string, unknown>;
            return {
              image: asStr(row.image),
              ...(asStr(row.caption) ? { caption: asStr(row.caption) } : {}),
            };
          }),
          ...sizeFields(props),
        });
        break;
      }
      case "VideoBlock": {
        outBlocks.push({
          id,
          type: "video",
          ...(asStr(props.title) ? { title: asStr(props.title) } : {}),
          url: asStr(props.url),
          ...(asStr(props.caption) ? { caption: asStr(props.caption) } : {}),
          ...sizeFields(props),
        });
        break;
      }
      case "ChecklistBlock": {
        const itemsList = Array.isArray(props.items)
          ? props.items.map((it) => asStr((it as Record<string, unknown>).text))
          : [];
        outBlocks.push({
          id,
          type: "checklist",
          ...(asStr(props.heading) ? { heading: asStr(props.heading) } : {}),
          style: props.style === "numbered" ? "numbered" : "check",
          items: itemsList,
          ...sizeFields(props),
        });
        break;
      }
      case "TableBlock": {
        const headers = asStr(props.headersText)
          .split("|")
          .map((s) => s.trim())
          .filter(Boolean);
        const rows = Array.isArray(props.rows)
          ? props.rows.map((r) =>
              asStr((r as Record<string, unknown>).cells)
                .split("|")
                .map((c) => c.trim())
            )
          : [];
        outBlocks.push({
          id,
          type: "table",
          ...(asStr(props.heading) ? { heading: asStr(props.heading) } : {}),
          headers,
          rows,
          ...sizeFields(props),
        });
        break;
      }
      case "FaqAccordionBlock": {
        const faqItems = Array.isArray(props.items)
          ? props.items.map((it) => {
              const r = it as Record<string, unknown>;
              return {
                question: asStr(r.question),
                answer: asStr(r.answer),
              };
            })
          : [];
        outBlocks.push({
          id,
          type: "accordion",
          ...(asStr(props.heading) ? { heading: asStr(props.heading) } : {}),
          items: faqItems,
          ...sizeFields(props),
        });
        break;
      }
      case "CalloutBlock": {
        outBlocks.push({
          id,
          type: "callout",
          variant:
            props.variant === "quote" || props.variant === "warning"
              ? props.variant
              : "note",
          ...(asStr(props.title) ? { title: asStr(props.title) } : {}),
          text: asStr(props.text),
          ...sizeFields(props),
        });
        break;
      }
      case "CodeBlock": {
        outBlocks.push({
          id,
          type: "code",
          label: asStr(props.label, "Code"),
          code: asStr(props.code),
          ...sizeFields(props),
        });
        break;
      }
      case "MetricsGridBlock": {
        const statItems = Array.isArray(props.items)
          ? props.items.map((it) => {
              const r = it as Record<string, unknown>;
              return { value: asStr(r.value), label: asStr(r.label) };
            })
          : [];
        outBlocks.push({
          id,
          type: "stats",
          ...(asStr(props.heading) ? { heading: asStr(props.heading) } : {}),
          items: statItems,
          ...sizeFields(props),
        });
        break;
      }
      case "CtaBannerBlock": {
        outBlocks.push({
          id,
          type: "cta",
          title: asStr(props.title),
          ...(asStr(props.description)
            ? { description: asStr(props.description) }
            : {}),
          buttonText: asStr(props.buttonText, "Contact Us"),
          buttonHref: asStr(props.buttonHref, "/contact"),
          theme:
            props.theme === "crimson" || props.theme === "cream"
              ? props.theme
              : "navy",
          ...sizeFields(props),
        });
        break;
      }
      case "ButtonGroupBlock": {
        const btns = Array.isArray(props.items)
          ? props.items.map((it) => {
              const r = it as Record<string, unknown>;
              return {
                label: asStr(r.label),
                href: asStr(r.href, "/contact"),
                variant: (r.variant === "secondary" ? "secondary" : "primary") as
                  | "primary"
                  | "secondary",
              };
            })
          : [];
        outBlocks.push({
          id,
          type: "buttons",
          align:
            props.align === "center"
              ? "center"
              : props.align === "right"
                ? "right"
                : props.align === "left"
                  ? "left"
                  : undefined,
          items: btns,
          ...sizeFields(props),
        });
        break;
      }
      case "Divider": {
        outBlocks.push({ id, type: "divider" });
        break;
      }
      default:
        break;
    }
  }
}

export function puckDataToRoacsBody(data: Data): RoacsPuckStoredBody {
  const rootProps = (data.root?.props ?? {}) as Record<string, unknown>;
  const rawLayout = asStr(rootProps.layout, "classic");
  const layout: BlogLayoutTemplate =
    rawLayout === "left-sidebar" ||
    rawLayout === "wide" ||
    rawLayout === "minimal" ||
    rawLayout === "split-hero"
      ? rawLayout
      : "classic";

  const blocks: BlogBlock[] = [];
  const sections: BlogSection[] = [];
  flattenSlotContentToBlocks(data.content || [], blocks, sections);
  flattenSlotContentToBlocks(slotArray(rootProps.afterSidebar), blocks, sections);

  const keyTakeaways: string[] = [];
  const sidebarBlocks: BlogSidebarBlock[] = [];
  const sidebarSlot = slotArray(rootProps.sidebar);

  for (const sb of sidebarSlot) {
    const p = (sb.props ?? {}) as Record<string, unknown>;
    const id = asStr(p.id, uid("sb"));
    if (sb.type === "SidebarTakeaways" && Array.isArray(p.items)) {
      for (const it of p.items) {
        const txt = asStr((it as Record<string, unknown>).text).trim();
        if (txt) keyTakeaways.push(txt);
      }
    } else if (sb.type === "SidebarToc") {
      sidebarBlocks.push({ id, type: "toc", title: asStr(p.title, "On This Page") });
    } else if (sb.type === "SidebarNote") {
      sidebarBlocks.push({
        id,
        type: "note",
        ...(asStr(p.title) ? { title: asStr(p.title) } : {}),
        html: asStr(p.html),
      });
    } else if (sb.type === "SidebarImage") {
      sidebarBlocks.push({
        id,
        type: "image",
        image: asStr(p.image),
        ...(asStr(p.caption) ? { caption: asStr(p.caption) } : {}),
        ...(asStr(p.linkHref) ? { linkHref: asStr(p.linkHref) } : {}),
      });
    } else if (sb.type === "SidebarLinks") {
      const items = Array.isArray(p.items)
        ? p.items.map((it) => {
            const r = it as Record<string, unknown>;
            return { label: asStr(r.label), href: asStr(r.href, "/") };
          })
        : [];
      sidebarBlocks.push({
        id,
        type: "links",
        title: asStr(p.title, "Related"),
        items,
      });
    } else if (sb.type === "SidebarStats") {
      const items = Array.isArray(p.items)
        ? p.items.map((it) => {
            const r = it as Record<string, unknown>;
            return { value: asStr(r.value), label: asStr(r.label) };
          })
        : [];
      sidebarBlocks.push({
        id,
        type: "stats",
        ...(asStr(p.title) ? { title: asStr(p.title) } : {}),
        items,
      });
    } else if (sb.type === "SidebarCta") {
      sidebarBlocks.push({
        id,
        type: "cta",
        title: asStr(p.title),
        ...(asStr(p.description) ? { description: asStr(p.description) } : {}),
        buttonText: asStr(p.buttonText, "Contact Roacs"),
        buttonHref: asStr(p.buttonHref, "/contact"),
      });
    } else if (sb.type === "ImageBlock") {
      sidebarBlocks.push({
        id,
        type: "image",
        image: asStr(p.image),
        ...(asStr(p.caption) ? { caption: asStr(p.caption) } : {}),
      });
    } else if (sb.type === "CalloutBlock") {
      sidebarBlocks.push({
        id,
        type: "note",
        ...(asStr(p.title) ? { title: asStr(p.title) } : {}),
        html: `<p>${escHtml(asStr(p.text) || asStr(p.message))}</p>`,
      });
    } else if (sb.type === "CtaBannerBlock" || sb.type === "CtaBanner") {
      sidebarBlocks.push({
        id,
        type: "cta",
        title: asStr(p.title),
        ...(asStr(p.description) ? { description: asStr(p.description) } : {}),
        buttonText: asStr(p.buttonText, "Contact Roacs"),
        buttonHref: asStr(p.buttonHref, "/contact"),
      });
    } else if (sb.type === "Paragraph") {
      const htmlText = asStr(p.content);
      if (htmlText) {
        sidebarBlocks.push({
          id,
          type: "note",
          html: htmlText,
        });
      }
    } else if (sb.type === "Heading") {
      const titleText = asStr(p.text);
      if (titleText) {
        sidebarBlocks.push({
          id,
          type: "note",
          title: titleText,
          html: "",
        });
      }
    } else if (sb.type === "MetricsGridBlock") {
      const statItems = Array.isArray(p.items)
        ? p.items.map((it) => {
            const r = it as Record<string, unknown>;
            return { value: asStr(r.value), label: asStr(r.label) };
          })
        : [];
      if (statItems.length > 0) {
        sidebarBlocks.push({
          id,
          type: "stats",
          ...(asStr(p.heading) ? { title: asStr(p.heading) } : {}),
          items: statItems,
        });
      }
    } else if (sb.type === "ChecklistBlock") {
      const rows = Array.isArray(p.items)
        ? p.items.map((it) => asStr((it as Record<string, unknown>).text)).filter(Boolean)
        : [];
      if (rows.length > 0) {
        const tag = p.style === "numbered" ? "ol" : "ul";
        sidebarBlocks.push({
          id,
          type: "note",
          ...(asStr(p.heading) ? { title: asStr(p.heading) } : {}),
          html: `<${tag}>${rows.map((r) => `<li>${escHtml(r)}</li>`).join("")}</${tag}>`,
        });
      }
    } else if (
      sb.type === "RichParagraph" ||
      sb.type === "HeadingAndText" ||
      sb.type === "HeadingBlock"
    ) {
      const titleText = asStr(p.heading) || asStr(p.text);
      const htmlText = asStr(p.html) || asStr(p.body);
      if (titleText || htmlText) {
        sidebarBlocks.push({
          id,
          type: "note",
          ...(titleText ? { title: titleText } : {}),
          html: htmlText || `<p>${titleText}</p>`,
        });
      }
    }
  }

  const category = asStr(rootProps.category).trim();
  const readTime = asStr(rootProps.readTime).trim();
  const displayDate = asStr(rootProps.date).trim();
  const author = asStr(rootProps.author).trim();
  const authorRole = asStr(rootProps.authorRole).trim();
  const tags = asStr(rootProps.tagsCsv)
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  return {
    version: "puck-v1",
    layout,
    ...(category ? { category } : {}),
    ...(readTime ? { readTime } : {}),
    ...(displayDate ? { displayDate } : {}),
    ...(author ? { author } : {}),
    ...(authorRole ? { authorRole } : {}),
    ...(tags.length > 0 ? { tags } : {}),
    puck: data,
    keyTakeaways,
    blocks,
    sidebarBlocks,
    sections,
  };
}

export function roacsBodyToPuckData(
  body: Record<string, unknown> | null | undefined,
  meta?: Partial<RoacsRootProps>
): Data {
  if (
    body &&
    body.puck &&
    typeof body.puck === "object" &&
    Array.isArray((body.puck as Data).content)
  ) {
    const saved = body.puck as Data;
    const prevRoot = (saved.root?.props ?? {}) as Record<string, unknown>;
    return {
      ...saved,
      root: {
        ...saved.root,
        props: {
          ...createEmptyPuckData().root.props,
          ...prevRoot,
          ...(meta ?? {}),
        },
      },
    };
  }

  const starter = createEmptyPuckData(meta);
  const rootProps = starter.root.props as Record<string, unknown>;
  rootProps.layout =
    typeof body?.layout === "string" ? body.layout : "classic";

  const sidebarItems: ComponentData[] = [];
  const rawTakeaways = Array.isArray(body?.keyTakeaways)
    ? body.keyTakeaways.map((k) => String(k ?? "").trim()).filter(Boolean)
    : [];
  if (rawTakeaways.length > 0) {
    sidebarItems.push({
      type: "SidebarTakeaways",
      props: {
        id: uid("sb-takeaways"),
        title: "Key Takeaways",
        items: rawTakeaways.map((text) => ({ text })),
      },
    });
  }

  const rawSidebar = Array.isArray(body?.sidebarBlocks) ? body.sidebarBlocks : [];
  for (const raw of rawSidebar) {
    const sb = raw as Record<string, unknown>;
    const id = asStr(sb.id, uid("sb"));
    if (sb.type === "toc") {
      sidebarItems.push({
        type: "SidebarToc",
        props: { id, title: asStr(sb.title, "On This Page") },
      });
    } else if (sb.type === "note") {
      sidebarItems.push({
        type: "SidebarNote",
        props: { id, title: asStr(sb.title), html: asStr(sb.html) },
      });
    } else if (sb.type === "image") {
      sidebarItems.push({
        type: "SidebarImage",
        props: {
          id,
          image: asStr(sb.image),
          caption: asStr(sb.caption),
          linkHref: asStr(sb.linkHref),
        },
      });
    } else if (sb.type === "links") {
      sidebarItems.push({
        type: "SidebarLinks",
        props: {
          id,
          title: asStr(sb.title, "Resources"),
          items: Array.isArray(sb.items) ? sb.items : [],
        },
      });
    } else if (sb.type === "stats") {
      sidebarItems.push({
        type: "SidebarStats",
        props: { id, title: asStr(sb.title), items: Array.isArray(sb.items) ? sb.items : [] },
      });
    } else if (sb.type === "cta") {
      sidebarItems.push({
        type: "SidebarCta",
        props: {
          id,
          title: asStr(sb.title),
          description: asStr(sb.description),
          buttonText: asStr(sb.buttonText, "Contact Roacs"),
          buttonHref: asStr(sb.buttonHref, "/contact"),
        },
      });
    }
  }
  rootProps.sidebar = sidebarItems;

  const content: ComponentData[] = [];
  const rawBlocks = Array.isArray(body?.blocks) ? body.blocks : [];
  if (rawBlocks.length > 0) {
    for (const raw of rawBlocks) {
      const b = raw as Record<string, unknown>;
      const id = asStr(b.id, uid("blk"));
      if (b.type === "section") {
        const cs = b.codeSnippet as { label?: string; code?: string } | undefined;
        content.push({
          type: "HeadingAndText",
          props: {
            id,
            heading: asStr(b.heading),
            headingLevel: b.headingLevel === "h3" ? "h3" : "h2",
            align: "start",
            image: asStr(b.image),
            body: asStr(b.html),
            codeLabel: asStr(cs?.label),
            code: asStr(cs?.code),
            spacing: "normal",
          },
        });
      } else if (b.type === "image") {
        content.push({
          type: "ImageBlock",
          props: {
            id,
            image: asStr(b.image),
            alt: asStr(b.caption),
            caption: asStr(b.caption),
            width: b.width === "wide" ? "wide" : "contained",
            align: "start",
            borderRadius: "none",
            linkHref: asStr(b.linkHref),
            spacing: "normal",
          },
        });
      } else if (b.type === "split") {
        content.push({
          type: "SplitFeature",
          props: {
            id,
            heading: asStr(b.heading),
            image: asStr(b.image),
            imagePosition: b.imagePosition === "right" ? "right" : "left",
            ...(typeof b.mediaWidth === "number" ? { mediaWidth: b.mediaWidth } : {}),
            imageRadius: "none",
            verticalAlign: "center",
            body: asStr(b.html),
            spacing: "normal",
          },
        });
      } else if (b.type === "columns") {
        const colHtmlList =
          Array.isArray(b.columnsHtml) && b.columnsHtml.length >= 2
            ? b.columnsHtml.map((h) => asStr(h))
            : [asStr(b.leftHtml), asStr(b.rightHtml)];
        const makeCellParagraph = (prefix: string, html: string) => [
          {
            type: "Paragraph",
            props: {
              id: uid(prefix),
              content: html,
              align: "start",
              tone: "body",
              maxWidth: "full",
              spacing: "compact",
            },
          },
        ];
        const sizeRestore = {
          ...(typeof b.blockWidth === "number"
            ? { blockWidth: b.blockWidth }
            : {}),
          ...(b.blockAlign ? { blockAlign: b.blockAlign } : {}),
        };

        if (b.layoutMode === "grid") {
          const gridColumns = Math.max(
            2,
            Math.min(6, Number(b.columnsCount || 3))
          );
          const totalCells = Math.max(
            gridColumns,
            Math.min(16, colHtmlList.length)
          );
          const gridRows = Math.max(
            1,
            Math.min(4, Math.ceil(totalCells / gridColumns))
          );
          const cellProps: Record<string, unknown> = {};
          for (let i = 1; i <= 16; i += 1) {
            const html =
              colHtmlList[i - 1] ?? `<p>Click to edit grid item ${i}.</p>`;
            cellProps[`cell${i}`] = makeCellParagraph(`grid-c${i}`, html);
          }
          content.push({
            type: "GridLayout",
            props: {
              id,
              heading: asStr(b.heading),
              gridColumns,
              gridRows,
              gap: asStr(b.gap, "20px"),
              verticalAlign: "start",
              boxStyle:
                b.boxStyle === "plain" || b.boxStyle === "tinted"
                  ? b.boxStyle
                  : "bordered",
              spacing: "normal",
              ...sizeRestore,
              ...cellProps,
            },
          });
        } else {
          const columnsCount = Math.max(
            2,
            Math.min(6, Number(b.columnsCount || colHtmlList.length || 2))
          );
          content.push({
            type: "TwoColumns",
            props: {
              id,
              heading: asStr(b.heading),
              columnsCount,
              ratio: asStr(b.ratio, "50fr 50fr"),
              gap: asStr(b.gap, "32px"),
              verticalAlign: "start",
              boxStyle:
                b.boxStyle === "plain" || b.boxStyle === "tinted"
                  ? b.boxStyle
                  : "bordered",
              spacing: "normal",
              ...sizeRestore,
              leftColumn: makeCellParagraph("col-l", colHtmlList[0] ?? ""),
              rightColumn: makeCellParagraph("col-r", colHtmlList[1] ?? ""),
              col3: makeCellParagraph(
                "col-3",
                colHtmlList[2] ?? "<p>Click here to edit column 3.</p>"
              ),
              col4: makeCellParagraph(
                "col-4",
                colHtmlList[3] ?? "<p>Click here to edit column 4.</p>"
              ),
              col5: makeCellParagraph(
                "col-5",
                colHtmlList[4] ?? "<p>Click here to edit column 5.</p>"
              ),
              col6: makeCellParagraph(
                "col-6",
                colHtmlList[5] ?? "<p>Click here to edit column 6.</p>"
              ),
            },
          });
        }
      } else if (b.type === "gallery") {
        content.push({
          type: "GalleryBlock",
          props: {
            id,
            heading: asStr(b.heading),
            columns: b.columns === 3 ? 3 : 2,
            borderRadius: "none",
            images: Array.isArray(b.images) ? b.images : [],
            spacing: "normal",
          },
        });
      } else if (b.type === "video") {
        content.push({
          type: "VideoBlock",
          props: {
            id,
            title: asStr(b.title),
            url: asStr(b.url),
            caption: asStr(b.caption),
            aspectRatio: "16/9",
            spacing: "normal",
          },
        });
      } else if (b.type === "checklist") {
        content.push({
          type: "ChecklistBlock",
          props: {
            id,
            heading: asStr(b.heading),
            style: b.style === "numbered" ? "numbered" : "check",
            items: Array.isArray(b.items)
              ? b.items.map((x) => ({ text: asStr(x) }))
              : [],
            spacing: "normal",
          },
        });
      } else if (b.type === "table") {
        content.push({
          type: "TableBlock",
          props: {
            id,
            heading: asStr(b.heading),
            headersText: Array.isArray(b.headers) ? b.headers.join(" | ") : "",
            striped: "yes",
            rows: Array.isArray(b.rows)
              ? b.rows.map((r) => ({
                  cells: Array.isArray(r) ? r.join(" | ") : "",
                }))
              : [],
            spacing: "normal",
          },
        });
      } else if (b.type === "accordion") {
        content.push({
          type: "FaqAccordionBlock",
          props: {
            id,
            heading: asStr(b.heading),
            items: Array.isArray(b.items) ? b.items : [],
            spacing: "normal",
          },
        });
      } else if (b.type === "callout") {
        content.push({
          type: "CalloutBlock",
          props: {
            id,
            variant:
              b.variant === "quote" || b.variant === "warning"
                ? b.variant
                : "note",
            accentColor: "gold",
            title: asStr(b.title),
            text: asStr(b.text),
            spacing: "normal",
          },
        });
      } else if (b.type === "code") {
        content.push({
          type: "CodeBlock",
          props: {
            id,
            label: asStr(b.label, "Code"),
            code: asStr(b.code),
            spacing: "normal",
          },
        });
      } else if (b.type === "stats") {
        content.push({
          type: "MetricsGridBlock",
          props: {
            id,
            heading: asStr(b.heading),
            columns: 3,
            valueColor: "navy",
            items: Array.isArray(b.items) ? b.items : [],
            spacing: "normal",
          },
        });
      } else if (b.type === "cta") {
        content.push({
          type: "CtaBannerBlock",
          props: {
            id,
            title: asStr(b.title),
            description: asStr(b.description),
            buttonText: asStr(b.buttonText, "Contact"),
            buttonHref: asStr(b.buttonHref, "/contact"),
            theme:
              b.theme === "crimson" || b.theme === "cream" ? b.theme : "navy",
            spacing: "normal",
          },
        });
      } else if (b.type === "buttons") {
        content.push({
          type: "ButtonGroupBlock",
          props: {
            id,
            align:
              b.align === "center"
                ? "center"
                : b.align === "right"
                  ? "right"
                  : b.align === "left"
                    ? "left"
                    : "start",
            items: Array.isArray(b.items) ? b.items : [],
            spacing: "normal",
          },
        });
      } else if (b.type === "divider") {
        content.push({
          type: "Divider",
          props: { id, variant: "subtle", spacing: "normal" },
        });
      }
    }
  } else if (Array.isArray(body?.sections)) {
    for (const raw of body.sections) {
      const s = raw as Record<string, unknown>;
      const cs = s.codeSnippet as { label?: string; code?: string } | undefined;
      const fallbackHtml =
        asStr(s.html) ||
        (Array.isArray(s.paragraphs)
          ? s.paragraphs.map((p) => `<p>${stripHtmlTags(asStr(p))}</p>`).join("")
          : "");
      content.push({
        type: "HeadingAndText",
        props: {
          id: uid("sec"),
          heading: asStr(s.heading),
          headingLevel: "h2",
          align: "left",
          image: asStr(s.image),
          body: fallbackHtml,
          codeLabel: asStr(cs?.label),
          code: asStr(cs?.code),
          spacing: "normal",
        },
      });
    }
  }

  return {
    ...starter,
    content,
  };
}
