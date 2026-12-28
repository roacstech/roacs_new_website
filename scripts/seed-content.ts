import fs from "node:fs";
import path from "node:path";
import pg from "pg";
import { blogPostsData } from "../src/data/blogs";
import { insightsData } from "../src/data/insights";
import { CONTENT_PLAN_DETAILS_MAP } from "../src/data/contentPlanArticles";
import { ANONYMOUS_CASE_STUDIES } from "../src/data/caseStudiesMeta";
import { whitepapersData } from "../src/data/whitepapers";
import { getArticleDetails } from "../src/components/insights/articleContent";
import { INSIGHTS_PAGE_TRANSLATIONS } from "../src/lib/translations/insightsPage";
import { INSIGHT_ARTICLES_BODY } from "../src/lib/translations/insightArticlesBody";
import { CASE_STUDIES_TRANSLATIONS } from "../src/lib/translations/caseStudiesPage";
import { WHITEPAPERS_PAGE_TRANSLATIONS } from "../src/lib/translations/whitepapersPage";

const LOCALES = ["en", "fr", "es", "ar"] as const;
type Locale = (typeof LOCALES)[number];

function loadEnvFile(filePath: string) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIndex = line.indexOf("=");
    if (eqIndex === -1) continue;
    const key = line.slice(0, eqIndex).trim();
    let value = line.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
}

function copyImageToUploads(
  publicPath: string | undefined,
  folder: string,
  uploadRoot: string
): { key: string | null; copied: boolean } {
  if (!publicPath) return { key: null, copied: false };
  if (publicPath.startsWith("http://") || publicPath.startsWith("https://")) {
    return { key: publicPath, copied: false };
  }

  const relative = publicPath.replace(/^\/+/, "");
  const sourceFile = path.join(process.cwd(), "public", relative);
  if (!fs.existsSync(sourceFile)) {
    console.warn(`  [skip missing image] ${publicPath}`);
    return { key: publicPath, copied: false };
  }

  const fileName = path.basename(relative);
  const key = `${folder}/${fileName}`;
  const destFile = path.join(uploadRoot, folder, fileName);

  fs.mkdirSync(path.dirname(destFile), { recursive: true });
  fs.copyFileSync(sourceFile, destFile);
  return { key, copied: true };
}

function parseLooseDate(value: string | undefined): string {
  if (!value) return new Date().toISOString();
  const parsed = Date.parse(value.replace(/,/g, ""));
  if (!Number.isNaN(parsed)) {
    return new Date(parsed).toISOString();
  }
  return new Date().toISOString();
}

async function upsertContentItem(
  client: pg.Client,
  item: {
    type: "BLOG" | "INSIGHT" | "CASE_STUDY" | "WHITEPAPER";
    slug: string;
    category: string;
    tags: string[];
    author: string;
    authorRole: string;
    readTime: string;
    coverImageKey: string | null;
    bannerImageKey: string | null;
    pdfFileKey: string | null;
    metadata: Record<string, unknown>;
    publishedAt: string;
  }
): Promise<string> {
  const res = await client.query<{ id: string }>(
    `INSERT INTO content_items (
      type, slug, status, category, tags, author, author_role, read_time,
      cover_image_key, banner_image_key, pdf_file_key, metadata, published_at, updated_at
    ) VALUES (
      $1, $2, 'PUBLISHED', $3, $4, $5, $6, $7,
      $8, $9, $10, $11::jsonb, $12, NOW()
    )
    ON CONFLICT (type, slug) DO UPDATE SET
      category = EXCLUDED.category,
      tags = EXCLUDED.tags,
      author = EXCLUDED.author,
      author_role = EXCLUDED.author_role,
      read_time = EXCLUDED.read_time,
      cover_image_key = EXCLUDED.cover_image_key,
      banner_image_key = EXCLUDED.banner_image_key,
      pdf_file_key = EXCLUDED.pdf_file_key,
      metadata = EXCLUDED.metadata,
      published_at = EXCLUDED.published_at,
      updated_at = NOW()
    RETURNING id`,
    [
      item.type,
      item.slug,
      item.category,
      item.tags,
      item.author,
      item.authorRole,
      item.readTime,
      item.coverImageKey,
      item.bannerImageKey,
      item.pdfFileKey,
      JSON.stringify(item.metadata),
      item.publishedAt,
    ]
  );
  return res.rows[0].id;
}

async function upsertTranslation(
  client: pg.Client,
  tr: {
    contentId: string;
    locale: Locale;
    title: string;
    subtitle: string;
    excerpt: string;
    body: Record<string, unknown>;
  }
) {
  await client.query(
    `INSERT INTO content_translations (
      content_id, locale, title, subtitle, excerpt, body, updated_at
    ) VALUES ($1, $2, $3, $4, $5, $6::jsonb, NOW())
    ON CONFLICT (content_id, locale) DO UPDATE SET
      title = EXCLUDED.title,
      subtitle = EXCLUDED.subtitle,
      excerpt = EXCLUDED.excerpt,
      body = EXCLUDED.body,
      updated_at = NOW()`,
    [
      tr.contentId,
      tr.locale,
      tr.title,
      tr.subtitle,
      tr.excerpt,
      JSON.stringify(tr.body),
    ]
  );
}

async function main() {
  const rootDir = process.cwd();
  loadEnvFile(path.join(rootDir, ".env"));

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    console.error("ERROR: DATABASE_URL is missing in .env");
    process.exit(1);
  }

  const uploadRoot = path.resolve(process.env.UPLOAD_DIR?.trim() || "./uploads");
  const useSsl = process.env.DATABASE_SSL === "true";

  const client = new pg.Client({
    connectionString,
    ssl: useSsl ? { rejectUnauthorized: false } : undefined,
  });

  const stats = {
    blogs: 0,
    insights: 0,
    caseStudies: 0,
    whitepapers: 0,
    translations: 0,
    imagesCopied: 0,
  };

  try {
    console.log("Connecting to PostgreSQL...");
    await client.connect();
    await client.query("BEGIN");

    // 1. BLOGS
    console.log("Migrating Blogs...");
    for (const post of blogPostsData) {
      const cover = copyImageToUploads(post.image, "blogs", uploadRoot);
      if (cover.copied) stats.imagesCopied++;

      const contentId = await upsertContentItem(client, {
        type: "BLOG",
        slug: post.slug,
        category: post.category,
        tags: post.tags ?? [],
        author: post.author,
        authorRole: post.authorRole,
        readTime: post.readTime,
        coverImageKey: cover.key,
        bannerImageKey: cover.key,
        pdfFileKey: null,
        metadata: {
          legacyId: post.id,
          num: post.num,
          displayDate: post.date,
        },
        publishedAt: parseLooseDate(post.date),
      });
      stats.blogs++;

      for (const locale of LOCALES) {
        await upsertTranslation(client, {
          contentId,
          locale,
          title: post.title,
          subtitle: post.subtitle,
          excerpt: post.excerpt,
          body: {
            category: post.category,
            readTime: post.readTime,
            displayDate: post.date,
            author: post.author,
            authorRole: post.authorRole,
            tags: post.tags ?? [],
            keyTakeaways: post.keyTakeaways,
            sections: post.sections,
          },
        });
        stats.translations++;
      }
    }

    // 2. INSIGHTS (all 18 items, preserving full details + clean /images/ paths)
    console.log("Migrating Insights...");
    for (const item of insightsData) {
      const publicImg = item.image || "/images/services/web-app-development.jpg";
      const publicHero = item.heroImage ?? publicImg;
      const enDetails = CONTENT_PLAN_DETAILS_MAP[item.slug] ?? getArticleDetails(item.slug);

      const contentId = await upsertContentItem(client, {
        type: "INSIGHT",
        slug: item.slug,
        category: item.category,
        tags: item.tags ?? [],
        author: item.author,
        authorRole: item.authorRole,
        readTime: item.readTime,
        coverImageKey: publicImg,
        bannerImageKey: publicHero,
        pdfFileKey: null,
        metadata: {
          legacyId: item.id,
          kind: item.kind ?? "insight",
          displayDate: item.publishedDate,
          insightVisualEditor: true,
        },
        publishedAt: parseLooseDate(item.publishedDate),
      });
      stats.insights++;

      for (const locale of LOCALES) {
        const meta = INSIGHTS_PAGE_TRANSLATIONS[locale]?.items?.[item.slug];
        const locBody =
          locale === "en" ? undefined : INSIGHT_ARTICLES_BODY[item.slug]?.[locale];
        const resolvedDetails = locBody ?? enDetails;

        await upsertTranslation(client, {
          contentId,
          locale,
          title: meta?.title ?? item.title,
          subtitle: "",
          excerpt: meta?.excerpt ?? item.excerpt,
          body: {
            category: meta?.category ?? item.category,
            readTime: meta?.readTime ?? item.readTime,
            displayDate: meta?.publishedDate ?? item.publishedDate,
            author: item.author,
            authorRole: item.authorRole,
            tags: item.tags ?? [],
            detailImage: enDetails.detailImage || publicImg,
            imageCaption: resolvedDetails.imageCaption,
            bullets: resolvedDetails.bullets,
            keyTakeaways: resolvedDetails.bullets,
            sections: resolvedDetails.sections.map((s) => ({
              title: s.title,
              heading: s.title,
              paragraphs: s.paragraphs,
            })),
            takeawayTitle: resolvedDetails.takeawayTitle,
            takeawayText: resolvedDetails.takeawayText,
          },
        });
        stats.translations++;
      }
    }

    // 3. CASE STUDIES
    console.log("Migrating Case Studies...");
    for (const cs of ANONYMOUS_CASE_STUDIES) {
      const cover = copyImageToUploads(cs.image, "case-studies", uploadRoot);
      const banner = copyImageToUploads(
        cs.bannerImage ?? cs.image,
        "case-studies",
        uploadRoot
      );
      if (cover.copied) stats.imagesCopied++;
      if (banner.copied && cs.bannerImage && cs.bannerImage !== cs.image) {
        stats.imagesCopied++;
      }

      const contentId = await upsertContentItem(client, {
        type: "CASE_STUDY",
        slug: cs.slug,
        category: cs.category,
        tags: cs.tags ?? [],
        author: "Roacs Team",
        authorRole: "Engineering Practice",
        readTime: "",
        coverImageKey: cover.key,
        bannerImageKey: banner.key,
        pdfFileKey: null,
        metadata: {
          num: cs.num,
          industry: cs.industry,
        },
        publishedAt: new Date().toISOString(),
      });
      stats.caseStudies++;

      for (const locale of LOCALES) {
        const loc = CASE_STUDIES_TRANSLATIONS[locale]?.studies?.[cs.slug];
        await upsertTranslation(client, {
          contentId,
          locale,
          title: loc?.title ?? cs.title,
          subtitle: loc?.industry ?? cs.industry,
          excerpt: loc?.description ?? cs.description,
          body: {
            category: loc?.category ?? cs.category,
            industry: loc?.industry ?? cs.industry,
            outcome: loc?.outcome ?? "",
            challenge: loc?.challenge ?? cs.challenge,
            solution: loc?.solution ?? cs.solution,
            results: loc?.results ?? cs.results,
            tags: loc?.tags ?? cs.tags,
          },
        });
        stats.translations++;
      }
    }

    // 4. WHITEPAPERS
    console.log("Migrating Whitepapers...");
    for (const wp of whitepapersData) {
      const contentId = await upsertContentItem(client, {
        type: "WHITEPAPER",
        slug: wp.slug,
        category: wp.category,
        tags: [],
        author: "Roacs Research",
        authorRole: "Architecture Team",
        readTime: wp.readTime,
        coverImageKey: null,
        bannerImageKey: null,
        pdfFileKey: null,
        metadata: {
          code: wp.code,
          pages: wp.pages,
          edition: wp.edition,
          theme: wp.theme,
          highlights: wp.highlights,
        },
        publishedAt: new Date().toISOString(),
      });
      stats.whitepapers++;

      for (const locale of LOCALES) {
        const loc = WHITEPAPERS_PAGE_TRANSLATIONS[locale]?.items?.[wp.slug];
        await upsertTranslation(client, {
          contentId,
          locale,
          title: loc?.title ?? wp.title,
          subtitle: loc?.subtitle ?? wp.subtitle,
          excerpt: loc?.abstract ?? wp.abstract,
          body: {
            category: loc?.category ?? wp.category,
            pages: loc?.pages ?? wp.pages,
            readTime: loc?.readTime ?? wp.readTime,
            edition: loc?.edition ?? wp.edition,
            abstract: loc?.abstract ?? wp.abstract,
            audience: loc?.audience ?? wp.audience,
            highlights: loc?.highlights ?? wp.highlights,
            chapters: loc?.chapters ?? wp.chapters,
          },
        });
        stats.translations++;
      }
    }

    await client.query("COMMIT");

    console.log("\nMigration complete!");
    console.log(`  Blogs:        ${stats.blogs}`);
    console.log(`  Insights:     ${stats.insights}`);
    console.log(`  Case Studies: ${stats.caseStudies}`);
    console.log(`  Whitepapers:  ${stats.whitepapers}`);
    console.log(`  Translations: ${stats.translations} (en, fr, es, ar)`);
    console.log(`  Images copied to ${uploadRoot}: ${stats.imagesCopied}`);
  } catch (err) {
    await client.query("ROLLBACK").catch(() => {});
    throw err;
  } finally {
    await client.end();
  }
}

main().catch((err) => {
  console.error("Migration failed:", err.message);
  process.exit(1);
});
