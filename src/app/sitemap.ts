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
  const baseUrl = "https://roacs.com";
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

  // Dynamic Case Study pages
  const caseStudyRoutes: MetadataRoute.Sitemap = ANONYMOUS_CASE_STUDIES.map((cs) => ({
    url: `${baseUrl}/case-studies/${cs.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  // Dynamic Insight pages
  const insightRoutes: MetadataRoute.Sitemap = insightsData.map((i) => ({
    url: `${baseUrl}/insights/${i.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  // Dynamic Blog pages from PostgreSQL (falls back to static list if DB unavailable)
  let blogRoutes: MetadataRoute.Sitemap = [];
  try {
    const dbRes = await query<{ slug: string; last_mod: string | null }>(
      `SELECT slug, COALESCE(updated_at, published_at, created_at)::text AS last_mod
       FROM content_items
       WHERE type = 'BLOG' AND status = 'PUBLISHED'
       ORDER BY COALESCE(published_at, created_at) DESC`
    );
    blogRoutes = dbRes.rows.map((row) => ({
      url: `${baseUrl}/blog/${row.slug}`,
      lastModified: row.last_mod ? new Date(row.last_mod) : lastModified,
      changeFrequency: "weekly",
      priority: 0.7,
    }));
  } catch {
    blogRoutes = blogPostsData.map((b) => ({
      url: `${baseUrl}/blog/${b.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    }));
  }

  if (blogRoutes.length === 0) {
    blogRoutes = blogPostsData.map((b) => ({
      url: `${baseUrl}/blog/${b.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    }));
  }

  // Dynamic Whitepaper pages
  const whitepaperRoutes: MetadataRoute.Sitemap = whitepapersData.map((w) => ({
    url: `${baseUrl}/whitepapers/${w.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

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
