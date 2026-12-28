import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  ContentEditorClient,
  type EditorInitialData,
} from "@/components/admin/ContentEditorClient";
import type { ContentType } from "@/lib/content/types";

export const dynamic = "force-dynamic";

const VALID_TYPES = new Set<ContentType>([
  "BLOG",
  "INSIGHT",
  "CASE_STUDY",
  "WHITEPAPER",
]);

function getDefaultBody(type: ContentType): string {
  if (type === "CASE_STUDY") {
    return JSON.stringify(
      {
        challenge: "",
        solution: "",
        results: [""],
      },
      null,
      2
    );
  }
  if (type === "WHITEPAPER") {
    return JSON.stringify(
      {
        abstract: "",
        audience: ["CTOs & Architects"],
        highlights: [{ label: "", value: "" }],
        chapters: [{ num: "01", title: "", summary: "", paragraphs: [""], checklist: [] }],
      },
      null,
      2
    );
  }
  return JSON.stringify(
    {
      keyTakeaways: [""],
      sections: [{ heading: "", paragraphs: [""], bullets: [] }],
    },
    null,
    2
  );
}

export default async function AdminNewContentPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const sp = await searchParams;
  const rawType = sp.type?.toUpperCase() as ContentType | undefined;
  if (!rawType || rawType === "BLOG") {
    redirect("/admin/puck-test?new=1");
  }
  if (rawType === "INSIGHT") {
    redirect("/admin/insights/editor?new=1");
  }
  if (rawType === "CASE_STUDY") {
    redirect("/admin/case-studies/editor?new=1");
  }
  if (rawType === "WHITEPAPER") {
    redirect("/admin/whitepapers/editor?new=1");
  }
  const type: ContentType = rawType && VALID_TYPES.has(rawType) ? rawType : "BLOG";
  const defaultBody = getDefaultBody(type);

  const defaultDate = new Date().toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });

  const initial: EditorInitialData = {
    type,
    slug: "",
    status: "DRAFT",
    category: "",
    tags: [],
    author: "Roacs Team",
    author_role: "",
    read_time: "5 min read",
    cover_image_key: "",
    banner_image_key: "",
    pdf_file_key: "",
    metadataText: "{}",
    translations: {
      en: {
        locale: "en",
        title: "",
        subtitle: "",
        excerpt: "",
        category: "",
        displayDate: defaultDate,
        readTime: "5 min read",
        author: "Roacs Team",
        authorRole: "",
        tagsInput: "",
        bodyText: defaultBody,
      },
      fr: {
        locale: "fr",
        title: "",
        subtitle: "",
        excerpt: "",
        category: "",
        displayDate: "",
        readTime: "",
        author: "",
        authorRole: "",
        tagsInput: "",
        bodyText: "{}",
      },
      es: {
        locale: "es",
        title: "",
        subtitle: "",
        excerpt: "",
        category: "",
        displayDate: "",
        readTime: "",
        author: "",
        authorRole: "",
        tagsInput: "",
        bodyText: "{}",
      },
      ar: {
        locale: "ar",
        title: "",
        subtitle: "",
        excerpt: "",
        category: "",
        displayDate: "",
        readTime: "",
        author: "",
        authorRole: "",
        tagsInput: "",
        bodyText: "{}",
      },
    },
  };

  return (
    <AdminShell>
      <ContentEditorClient mode="create" initial={initial} />
    </AdminShell>
  );
}
