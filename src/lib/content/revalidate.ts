import { revalidatePath } from "next/cache";

export function revalidateContentPaths(type?: string | null, slug?: string | null) {
  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath("/insights");
  revalidatePath("/case-studies");
  revalidatePath("/whitepapers");
  revalidatePath("/sitemap.xml");
  revalidatePath("/llms.txt");
  revalidatePath("/llms-full.txt");

  revalidatePath("/admin");
  revalidatePath("/admin/analytics");
  revalidatePath("/admin/blogs");
  revalidatePath("/admin/insights");
  revalidatePath("/admin/case-studies");
  revalidatePath("/admin/whitepapers");

  if (slug) {
    if (!type || type === "BLOG") revalidatePath(`/blog/${slug}`);
    if (!type || type === "INSIGHT") revalidatePath(`/insights/${slug}`);
    if (!type || type === "CASE_STUDY") revalidatePath(`/case-studies/${slug}`);
    if (!type || type === "WHITEPAPER") revalidatePath(`/whitepapers/${slug}`);
  }
}
