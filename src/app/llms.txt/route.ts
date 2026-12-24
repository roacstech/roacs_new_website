import { siteConfig } from "@/lib/metadata";
import { servicesData } from "@/data/services";
import { productsData } from "@/data/products";
import { industriesData } from "@/data/industries";
import { blogPostsData } from "@/data/blogs";
import { getPublishedBlogs } from "@/lib/content/blogs";
import { getPublishedInsights } from "@/lib/content/insights";
import { getPublishedCaseStudies } from "@/lib/content/caseStudies";
import { getPublishedWhitepapers } from "@/lib/content/whitepapers";

export const dynamic = "force-dynamic";

export async function GET() {
  const base = siteConfig.url;
  const [dbBlogs, insights, caseStudies, whitepapers] = await Promise.all([
    getPublishedBlogs(),
    getPublishedInsights(),
    getPublishedCaseStudies(),
    getPublishedWhitepapers(),
  ]);
  const blogs = dbBlogs.length > 0 ? dbBlogs : blogPostsData;

  const lines: string[] = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    `Roacs Corporation is an enterprise software engineering and IT consulting company based in Coimbatore, Tamil Nadu, India, serving global clients across India, North America, Europe, and the Middle East. Full content index: ${base}/llms-full.txt`,
    "",
    "## Core Pages",
    `- [Home](${base}/): Enterprise IT consulting, custom software development, cloud infrastructure, and AI solutions.`,
    `- [About Us](${base}/about): Company background, engineering culture, core values, and global delivery model.`,
    `- [Services](${base}/services): Full catalog of custom software, AI, cloud, mobile, UI/UX, and strategic IT consultancy services.`,
    `- [Products](${base}/products): Proprietary enterprise software platforms engineered by Roacs.`,
    `- [Industries](${base}/industries): Vertical expertise across healthcare, FinTech, manufacturing, logistics, eCommerce, and e-governance.`,
    `- [Case Studies](${base}/case-studies): Real-world engineering outcomes and delivered platforms.`,
    `- [FAQ](${base}/faq): Direct answers to common questions on timelines, pricing models, security, ownership, and support.`,
    `- [Contact](${base}/contact): Project inquiries, consultations, and office locations.`,
    "",
    "## Services",
    ...servicesData.map(
      (s) => `- [${s.title}](${base}/services/${s.slug}): ${s.shortDescription}`
    ),
    "",
    "## Products",
    ...productsData.map((p) => {
      const path = p.slug === "material-management" ? "/material-management" : `/products/${p.slug}`;
      return `- [${p.name}](${base}${path}): ${p.shortDescription}`;
    }),
    "",
    "## Industries",
    ...industriesData.map(
      (ind) => `- [${ind.name}](${base}/industries/${ind.id}): ${ind.shortDescription}`
    ),
    "",
    "## Case Studies",
    ...caseStudies.map(
      (cs) => `- [${cs.title}](${base}/case-studies/${cs.slug}): ${cs.description}`
    ),
    "",
    "## Blog & Technical Guides",
    ...blogs.map(
      (b) => `- [${b.title}](${base}/blog/${b.slug}): ${b.excerpt}`
    ),
    "",
    "## Insights",
    ...insights.map(
      (i) => `- [${i.title}](${base}/insights/${i.slug}): ${i.excerpt}`
    ),
    "",
    "## Whitepapers",
    ...whitepapers.map(
      (w) => `- [${w.title}](${base}/whitepapers/${w.slug}): ${w.abstract}`
    ),
    "",
    "## Contact Information",
    `- Email: ${siteConfig.contact.email}`,
    `- Phone (India): ${siteConfig.contact.phoneIndia}`,
    `- Phone (USA): ${siteConfig.contact.phoneUSA}`,
    `- Headquarters: ${siteConfig.contact.address.streetAddress}, ${siteConfig.contact.address.addressLocality}, ${siteConfig.contact.address.addressRegion} ${siteConfig.contact.address.postalCode}, ${siteConfig.contact.address.addressCountry}`,
    `- Business Hours: ${siteConfig.contact.businessHours}`,
    "",
    "## Optional",
    `- [Full Knowledge Base (llms-full.txt)](${base}/llms-full.txt)`,
    `- [XML Sitemap](${base}/sitemap.xml)`,
    `- [Privacy Policy](${base}/privacy-policy)`,
    `- [Terms of Service](${base}/terms-of-service)`,
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
