import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/admin/auth";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export async function AdminShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  return (
    <div className="roacs-admin-shell">
      <AdminSidebar userName={session.name} userEmail={session.email} />
      <main className="roacs-admin-main">{children}</main>
    </div>
  );
}
