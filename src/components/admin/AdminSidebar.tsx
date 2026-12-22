"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BookOpen,
  Briefcase,
  ExternalLink,
  FileText,
  LayoutDashboard,
  Lightbulb,
  LogOut,
  Menu,
  X,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/blogs", label: "Blogs", icon: BookOpen },
  { href: "/admin/insights", label: "Insights", icon: Lightbulb },
  { href: "/admin/case-studies", label: "Case Studies", icon: Briefcase },
  { href: "/admin/whitepapers", label: "Whitepapers", icon: FileText },
];

export function AdminSidebar({
  userName,
  userEmail,
}: {
  userName: string;
  userEmail: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  async function handleLogout() {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <aside className="roacs-admin-sidebar">
      <div className="roacs-admin-sidebar-brand">
        <div className="roacs-admin-brand-row">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logos/roacs-logo.png"
              alt="ROACS"
              className="roacs-admin-sidebar-logo"
            />
            <div className="roacs-admin-sidebar-tag">Content Admin</div>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="roacs-admin-mobile-toggle"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X style={{ width: 20, height: 20 }} />
            ) : (
              <Menu style={{ width: 20, height: 20 }} />
            )}
          </button>
        </div>
      </div>

      <div className={`roacs-admin-sidebar-body ${mobileOpen ? "is-open" : ""}`}>
        <nav className="roacs-admin-nav">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`roacs-admin-nav-link ${active ? "active" : ""}`}
              >
                <Icon style={{ width: 16, height: 16 }} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="roacs-admin-sidebar-footer">
          <Link
            href="/"
            target="_blank"
            onClick={() => setMobileOpen(false)}
            className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
          >
            <ExternalLink style={{ width: 14, height: 14 }} />
            Open Website
          </Link>

          <div className="roacs-admin-user-box">
            <div className="roacs-admin-user-name">{userName}</div>
            <div className="roacs-admin-user-email">{userEmail}</div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="roacs-admin-btn roacs-admin-btn-danger roacs-admin-btn-sm"
          >
            <LogOut style={{ width: 14, height: 14 }} />
            Sign out
          </button>
        </div>
      </div>
    </aside>
  );
}
