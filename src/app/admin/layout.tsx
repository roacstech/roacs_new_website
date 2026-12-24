import type { Metadata } from "next";
import React from "react";
import { AdminLocaleGuard } from "@/components/admin/AdminLocaleGuard";
import { AdminChrome } from "@/components/admin/AdminChrome";
import { getAdminSession } from "@/lib/admin/auth";
import "./admin.css";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getAdminSession();

  return (
    <AdminLocaleGuard>
      <AdminChrome
        userName={session?.name ?? null}
        userEmail={session?.email ?? null}
      >
        {children}
      </AdminChrome>
    </AdminLocaleGuard>
  );
}
