import { AdminShell } from "@/components/admin/AdminShell";
import { ContentListClient } from "@/components/admin/ContentListClient";
import { listAdminContent } from "@/lib/admin/queries";

export const dynamic = "force-dynamic";

export default async function AdminBlogsPage() {
  const items = await listAdminContent("BLOG");
  return (
    <AdminShell>
      <ContentListClient
        heading="Blogs"
        subtitle="Create, edit, and publish blog articles"
        typeFilter="BLOG"
        initialItems={items}
      />
    </AdminShell>
  );
}
