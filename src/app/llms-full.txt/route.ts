import { siteConfig } from "@/lib/metadata";
import { servicesData } from "@/data/services";
import { productsData } from "@/data/products";
import { industriesData } from "@/data/industries";
import { blogPostsData } from "@/data/blogs";
import { getPublishedBlogs } from "@/lib/content/blogs";
import { getPublishedInsights } from "@/lib/content/insights";
import { getPublishedCaseStudies } from "@/lib/content/caseStudies";
import { getPublishedWhitepapers } from "@/lib/content/whitepapers";
import { SITE_MISC_TRANSLATIONS } from "@/lib/translations/siteMisc";

export const dynamic = "force-dynamic";

export async function GET() {
  const base = siteConfig.url;
  const faqItems = SITE_MISC_TRANSLATIONS.en.faqPage.items;
  const [dbBlogs, insights, caseStudies, whitepapers] = await Promise.all([
    getPublishedBlogs(),
    getPublishedInsights(),
    getPublishedCaseStudies(),
    getPublishedWhitepapers(),
  ]);
  const blogs = dbBlogs.length > 0 ? dbBlogs : blogPostsData;

  const lines: string[] = [
    `# ${siteConfig.name} — Full Knowledge Base`,
    "",
    `> ${siteConfig.description}`,
    "",
    `Website: ${base}`,
    `Email: ${siteConfig.contact.email}`,
    `India Phone: ${siteConfig.contact.phoneIndia}`,
    `USA Phone: ${siteConfig.contact.phoneUSA}`,
    `Address: ${siteConfig.contact.address.streetAddress}, ${siteConfig.contact.address.addressLocality}, ${siteConfig.contact.address.addressRegion} ${siteConfig.contact.address.postalCode}, ${siteConfig.contact.address.addressCountry}`,
    `Business Hours: ${siteConfig.contact.businessHours}`,
    "",
    "---",
    "",
    "## Services",
    "",
    ...servicesData.flatMap((s) => [
      `### ${s.title}`,
      `URL: ${base}/services/${s.slug}`,
      `${s.fullDescription}`,
      s.features.length > 0 ? `Key Features: ${s.features.join("; ")}` : "",
      s.capabilities.length > 0 ? `Capabilities: ${s.capabilities.join("; ")}` : "",
      "",
    ]),
    "---",
    "",
    "## Enterprise Products",
    "",
    ...productsData.flatMap((p) => {
      const path = p.slug === "material-management" ? "/material-management" : `/products/${p.slug}`;
      return [
        `### ${p.name}`,
        `URL: ${base}${path}`,
        `Category: ${p.category}`,
        `${p.overview}`,
        p.keyBenefits.length > 0 ? `Key Benefits: ${p.keyBenefits.join("; ")}` : "",
        p.idealFor.length > 0 ? `Ideal For: ${p.idealFor.join("; ")}` : "",
        "",
      ];
    }),
    "---",
    "",
    "## Industries Served",
    "",
    ...industriesData.flatMap((ind) => [
      `### ${ind.name}`,
      `URL: ${base}/industries/${ind.id}`,
      `${ind.shortDescription}`,
      `Focus Areas: ${ind.focusAreas.join("; ")}`,
      "",
    ]),
    "---",
    "",
    "## Case Studies",
    "",
    ...caseStudies.flatMap((cs) => [
      `### ${cs.title}`,
      `URL: ${base}/case-studies/${cs.slug}`,
      `Industry: ${cs.industry} | Category: ${cs.category}`,
      `Challenge: ${cs.challenge}`,
      `Solution: ${cs.solution}`,
      `Results: ${cs.results.join("; ")}`,
      "",
    ]),
    "---",
    "",
    "## Frequently Asked Questions",
    "",
    ...faqItems.flatMap((f) => [
      `### ${f.question}`,
      `${f.answer}`,
      "",
    ]),
    "---",
    "",
    "## Technical Blog Posts",
    "",
    ...blogs.flatMap((b) => [
      `### ${b.title}`,
      `URL: ${base}/blog/${b.slug}`,
      `Category: ${b.category} | Published: ${b.date} | Author: ${b.author}`,
      `${b.excerpt}`,
      b.keyTakeaways.length > 0 ? `Key Takeaways: ${b.keyTakeaways.join("; ")}` : "",
      "",
    ]),
    "---",
    "",
    "## Engineering Insights",
    "",
    ...insights.flatMap((i) => [
      `### ${i.title}`,
      `URL: ${base}/insights/${i.slug}`,
      `Category: ${i.category} | Published: ${i.publishedDate}`,
      `${i.excerpt}`,
      "",
    ]),
    "---",
    "",
    "## Whitepapers",
    "",
    ...whitepapers.flatMap((w) => [
      `### ${w.title} (${w.code})`,
      `URL: ${base}/whitepapers/${w.slug}`,
      `Category: ${w.category} | Edition: ${w.edition}`,
      `${w.abstract}`,
      w.audience.length > 0 ? `Target Audience: ${w.audience.join("; ")}` : "",
      "",
    ]),
  ];

  return new Response(lines.filter((l) => l !== null).join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
