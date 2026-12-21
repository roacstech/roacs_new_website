import { AdminShell } from "@/components/admin/AdminShell";
import { ContentListClient } from "@/components/admin/ContentListClient";
import { listAdminContent } from "@/lib/admin/queries";

export const dynamic = "force-dynamic";

export default async function AdminCaseStudiesPage() {
  const items = await listAdminContent("CASE_STUDY");
  return (
    <AdminShell>
      <ContentListClient
        heading="Case Studies"
        subtitle="Manage client case studies in EN, FR, ES & AR"
        typeFilter="CASE_STUDY"
        initialItems={items}
      />
    </AdminShell>
  );
}
