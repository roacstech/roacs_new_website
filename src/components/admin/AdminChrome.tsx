"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export function AdminChrome({
  userName,
  userEmail,
  children,
}: {
  userName: string | null;
  userEmail: string | null;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isFullscreenRoute =
    !userEmail ||
    pathname === "/admin/login" ||
    pathname.startsWith("/admin/puck-test") ||
    pathname.startsWith("/admin/insights/editor") ||
    pathname.startsWith("/admin/case-studies/editor") ||
    pathname.startsWith("/admin/whitepapers/editor");

  if (isFullscreenRoute) {
    return <>{children}</>;
  }

  return (
    <div className="roacs-admin-shell">
      <AdminSidebar
        userName={userName || "Admin"}
        userEmail={userEmail}
        collapsible
      />
      <main className="roacs-admin-main">{children}</main>
    </div>
  );
}
