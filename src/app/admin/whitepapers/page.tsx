import { AdminShell } from "@/components/admin/AdminShell";
import { ContentListClient } from "@/components/admin/ContentListClient";
import { listAdminContent } from "@/lib/admin/queries";

export const dynamic = "force-dynamic";

export default async function AdminWhitepapersPage() {
  const items = await listAdminContent("WHITEPAPER");
  return (
    <AdminShell>
      <ContentListClient
        heading="Whitepapers"
        subtitle="Manage technical whitepapers & PDFs in EN, FR, ES & AR"
        typeFilter="WHITEPAPER"
        initialItems={items}
      />
    </AdminShell>
  );
}
