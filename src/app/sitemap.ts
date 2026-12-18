import { MetadataRoute } from "next";
import { servicesData } from "@/data/services";
import { productsData } from "@/data/products";
import { industriesData } from "@/data/industries";
import { ANONYMOUS_CASE_STUDIES } from "@/data/caseStudiesMeta";
import { insightsData } from "@/data/insights";
import { blogPostsData } from "@/data/blogs";
import { whitepapersData } from "@/data/whitepapers";

export default function sitemap(): MetadataRoute.Sitemap {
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

  // Dynamic Blog pages
  const blogRoutes: MetadataRoute.Sitemap = blogPostsData.map((b) => ({
    url: `${baseUrl}/blog/${b.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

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
