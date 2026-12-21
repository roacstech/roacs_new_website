export type ContentType = "BLOG" | "INSIGHT" | "CASE_STUDY" | "WHITEPAPER";

export type ContentStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export type ContentLocale = "en" | "fr" | "es" | "ar";

export interface ContentTranslationRecord {
  locale: ContentLocale;
  title: string;
  subtitle: string;
  excerpt: string;
  body: Record<string, unknown>;
}

export interface ContentItemRecord {
  id: string;
  type: ContentType;
  slug: string;
  status: ContentStatus;
  category: string;
  tags: string[];
  author: string;
  author_role: string;
  read_time: string;
  cover_image_key: string | null;
  banner_image_key: string | null;
  pdf_file_key: string | null;
  metadata: Record<string, unknown>;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}
