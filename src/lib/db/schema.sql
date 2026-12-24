-- =============================================================
-- ROACS Admin Content Database Schema (PostgreSQL)
-- Covers: Blogs, Insights, Case Studies, Whitepapers
-- Languages: en (English), fr (French), es (Spanish), ar (Arabic)
-- Files (images & PDFs): Stored in AWS S3; only S3 keys are saved here
-- =============================================================

-- 1. Admin Users (who can log into /admin)
CREATE TABLE IF NOT EXISTS admin_users (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email         TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  name          TEXT NOT NULL,
  role          TEXT NOT NULL DEFAULT 'ADMIN' CHECK (role IN ('ADMIN', 'EDITOR')),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Main Content Items (shared info across all languages)
CREATE TABLE IF NOT EXISTS content_items (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type             TEXT NOT NULL CHECK (type IN ('BLOG', 'INSIGHT', 'CASE_STUDY', 'WHITEPAPER')),
  slug             TEXT NOT NULL,
  status           TEXT NOT NULL DEFAULT 'DRAFT' CHECK (status IN ('DRAFT', 'PUBLISHED', 'ARCHIVED')),

  -- Common metadata
  category         TEXT NOT NULL DEFAULT '',
  tags             TEXT[] NOT NULL DEFAULT '{}',
  author           TEXT NOT NULL DEFAULT 'Roacs Team',
  author_role      TEXT NOT NULL DEFAULT '',
  read_time        TEXT NOT NULL DEFAULT '',

  -- AWS S3 object keys (e.g. "blogs/2026/cover.webp", "whitepapers/wp-01.pdf")
  cover_image_key  TEXT,
  banner_image_key TEXT,
  pdf_file_key     TEXT,

  -- Type-specific extra fields (e.g. num, code, edition, theme, highlights, pages, industry)
  metadata         JSONB NOT NULL DEFAULT '{}'::jsonb,

  published_at     TIMESTAMPTZ,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Same slug cannot repeat within the same content type
  UNIQUE (type, slug)
);

-- 3. Content Translations (one row per language per item)
CREATE TABLE IF NOT EXISTS content_translations (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  content_id    UUID NOT NULL REFERENCES content_items(id) ON DELETE CASCADE,
  locale        TEXT NOT NULL CHECK (locale IN ('en', 'fr', 'es', 'ar')),

  title         TEXT NOT NULL,
  subtitle      TEXT NOT NULL DEFAULT '',
  excerpt       TEXT NOT NULL DEFAULT '',

  -- Structured content matching your existing site layouts:
  --   BLOG / INSIGHT: { keyTakeaways: string[], sections: [...] }
  --   CASE_STUDY:     { challenge, solution, results: string[] }
  --   WHITEPAPER:     { abstract, audience: string[], chapters: [...] }
  body          JSONB NOT NULL DEFAULT '{}'::jsonb,

  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Only one translation per language for each item
  UNIQUE (content_id, locale)
);

-- Helpful indexes for fast website queries
CREATE INDEX IF NOT EXISTS idx_content_items_type_status
  ON content_items (type, status, published_at DESC);

CREATE INDEX IF NOT EXISTS idx_content_translations_locale
  ON content_translations (content_id, locale);

-- 4. Optional Google OAuth Connection (for Admin Analytics & Search Console)
CREATE TABLE IF NOT EXISTS admin_google_oauth (
  id              TEXT PRIMARY KEY DEFAULT 'default',
  connected_email TEXT NOT NULL DEFAULT '',
  refresh_token   TEXT NOT NULL,
  scope           TEXT NOT NULL DEFAULT '',
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
