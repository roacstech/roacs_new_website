import { MetadataRoute } from "next";

const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-Web",
  "anthropic-ai",
  "PerplexityBot",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "Bytespider",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/api/media/"],
        disallow: ["/admin/", "/api/admin/", "/api/chat/", "/api/contact/"],
      },
      ...AI_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: ["/", "/api/media/", "/llms.txt", "/llms-full.txt"],
        disallow: ["/admin/", "/api/admin/", "/api/chat/", "/api/contact/"],
      })),
    ],
    host: "https://roacs.com",
    sitemap: "https://roacs.com/sitemap.xml",
  };
}
