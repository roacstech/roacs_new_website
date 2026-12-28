import { AdminShell } from "@/components/admin/AdminShell";
import { ContentListClient } from "@/components/admin/ContentListClient";
import { listAdminContent } from "@/lib/admin/queries";

export const dynamic = "force-dynamic";

export default async function AdminInsightsPage() {
  const items = await listAdminContent("INSIGHT");
  return (
    <AdminShell>
      <ContentListClient
        heading="Insights"
        subtitle="Manage insight briefings in EN, FR, ES & AR"
        typeFilter="INSIGHT"
        initialItems={items}
        pageSize={25}
      />
    </AdminShell>
  );
}
