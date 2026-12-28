import { MetadataRoute } from "next";
import { query } from "@/lib/db";
import { servicesData } from "@/data/services";
import { productsData } from "@/data/products";
import { industriesData } from "@/data/industries";
import { ANONYMOUS_CASE_STUDIES } from "@/data/caseStudiesMeta";
import { insightsData } from "@/data/insights";
import { blogPostsData } from "@/data/blogs";
import { whitepapersData } from "@/data/whitepapers";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://www.roacs.com";
  const lastModified = new Date();

  // Core static pages
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/products`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/material-management`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/industries`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/case-studies`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/insights`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/whitepapers`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/faq`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/terms-of-service`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];

  // Dynamic Service pages
  const serviceRoutes: MetadataRoute.Sitemap = servicesData.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // Dynamic Product pages
  const productRoutes: MetadataRoute.Sitemap = productsData
    .filter((p) => p.slug !== "material-management")
    .map((p) => ({
      url: `${baseUrl}/products/${p.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    }));

  // Dynamic Industry pages
  const industryRoutes: MetadataRoute.Sitemap = industriesData.map((ind) => ({
    url: `${baseUrl}/industries/${ind.id}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  // Dynamic Case Study, Insight, Blog, and Whitepaper routes from PostgreSQL (with static fallback)
  let dbByType = new Map<string, { slug: string; lastModified: Date }[]>();
  try {
    const dbRes = await query<{ type: string; slug: string; last_mod: string | null }>(
      `SELECT type, slug, COALESCE(updated_at, published_at, created_at)::text AS last_mod
       FROM content_items
       WHERE status = 'PUBLISHED'
       ORDER BY COALESCE(published_at, created_at) DESC`
    );
    const map = new Map<string, { slug: string; lastModified: Date }[]>();
    for (const row of dbRes.rows) {
      const list = map.get(row.type) ?? [];
      list.push({
        slug: row.slug,
        lastModified: row.last_mod ? new Date(row.last_mod) : lastModified,
      });
      map.set(row.type, list);
    }
    dbByType = map;
  } catch {
    // Fallback to static arrays if DB is unreachable
  }

  const mergeContentRoutes = (
    type: string,
    prefix: string,
    fallbackSlugs: string[],
    changeFrequency: "weekly" | "monthly",
    priority: number
  ): MetadataRoute.Sitemap => {
    const dbRows = dbByType.get(type) ?? [];
    const seen = new Set(dbRows.map((r) => r.slug));
    const combined = [
      ...dbRows.map((r) => ({
        url: `${baseUrl}${prefix}/${r.slug}`,
        lastModified: r.lastModified,
        changeFrequency,
        priority,
      })),
      ...fallbackSlugs
        .filter((s) => !seen.has(s))
        .map((s) => ({
          url: `${baseUrl}${prefix}/${s}`,
          lastModified,
          changeFrequency,
          priority,
        })),
    ];
    return combined;
  };

  const caseStudyRoutes = mergeContentRoutes(
    "CASE_STUDY",
    "/case-studies",
    ANONYMOUS_CASE_STUDIES.map((cs) => cs.slug),
    "monthly",
    0.7
  );

  const insightRoutes = mergeContentRoutes(
    "INSIGHT",
    "/insights",
    insightsData.map((i) => i.slug),
    "monthly",
    0.6
  );

  const blogRoutes = mergeContentRoutes(
    "BLOG",
    "/blog",
    blogPostsData.map((b) => b.slug),
    "weekly",
    0.7
  );

  const whitepaperRoutes = mergeContentRoutes(
    "WHITEPAPER",
    "/whitepapers",
    whitepapersData.map((w) => w.slug),
    "monthly",
    0.6
  );

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...productRoutes,
    ...industryRoutes,
    ...caseStudyRoutes,
    ...insightRoutes,
    ...blogRoutes,
    ...whitepaperRoutes,
  ];
}
