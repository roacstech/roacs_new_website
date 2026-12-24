"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronsLeft,
  ChevronsRight,
  ExternalLink,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { RoacsLogo3D } from "@/components/admin/RoacsLogo3D";
import {
  AdminAnalyticsIcon,
  AdminBlogIcon,
  AdminCaseStudyIcon,
  AdminInsightIcon,
  AdminOverviewIcon,
  AdminWhitepaperIcon,
} from "@/components/admin/AdminIcons3D";

type NavKey = "overview" | "analytics" | "blog" | "insight" | "case" | "whitepaper";

interface NavItem {
  href: string;
  label: string;
  key: NavKey;
}

const NAV_ITEMS: NavItem[] = [
  { href: "/admin", label: "Overview", key: "overview" },
  { href: "/admin/analytics", label: "Analytics & SEO", key: "analytics" },
  { href: "/admin/blogs", label: "Blogs", key: "blog" },
  { href: "/admin/insights", label: "Insights", key: "insight" },
  { href: "/admin/case-studies", label: "Case Studies", key: "case" },
  { href: "/admin/whitepapers", label: "Whitepapers", key: "whitepaper" },
];

function renderNavIcon(key: NavKey, active: boolean) {
  switch (key) {
    case "overview":
      return <AdminOverviewIcon size={21} active={active} />;
    case "analytics":
      return <AdminAnalyticsIcon size={21} active={active} />;
    case "blog":
      return <AdminBlogIcon size={23} active={active} />;
    case "insight":
      return <AdminInsightIcon size={23} active={active} />;
    case "case":
      return <AdminCaseStudyIcon size={23} active={active} />;
    case "whitepaper":
      return <AdminWhitepaperIcon size={23} active={active} />;
  }
}

export function AdminSidebar({
  userName,
  userEmail,
  collapsible = false,
  defaultCollapsed = false,
}: {
  userName: string;
  userEmail: string;
  collapsible?: boolean;
  defaultCollapsed?: boolean;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(
    collapsible ? defaultCollapsed : false
  );

  const initial = (userName?.trim()?.[0] || userEmail?.trim()?.[0] || "A").toUpperCase();

  async function handleLogout() {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <aside
      className={`roacs-admin-sidebar${collapsed ? " is-collapsed" : ""}`}
      aria-label="Admin Sidebar"
    >
      <div className="roacs-admin-sidebar-brand">
        <div className="roacs-admin-brand-row">
          <Link
            href="/admin"
            onClick={() => setMobileOpen(false)}
            style={{ textDecoration: "none" }}
            title="Roacs Content Admin"
          >
            <RoacsLogo3D
              size={collapsed ? "sm" : "md"}
              subtitle={collapsed ? "" : "CONTENT ADMIN"}
            />
          </Link>

          <div style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            {collapsible ? (
              <button
                type="button"
                onClick={() => setCollapsed((c) => !c)}
                className="roacs-admin-collapse-btn"
                title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                aria-expanded={!collapsed}
              >
                {collapsed ? (
                  <ChevronsRight size={15} />
                ) : (
                  <ChevronsLeft size={15} />
                )}
              </button>
            ) : null}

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
      </div>

      <div className={`roacs-admin-sidebar-body ${mobileOpen ? "is-open" : ""}`}>
        <nav className="roacs-admin-nav" aria-label="Admin Navigation">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : item.href === "/admin/blogs"
                  ? pathname.startsWith("/admin/blogs") ||
                    pathname.startsWith("/admin/puck-test")
                  : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                title={collapsed ? item.label : undefined}
                aria-label={item.label}
                className={`roacs-admin-nav-link ${active ? "active" : ""}`}
              >
                <span className="roacs-nav-icon-simple">
                  {renderNavIcon(item.key, active)}
                </span>
                {!collapsed ? (
                  <span className="roacs-nav-label">{item.label}</span>
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="roacs-admin-sidebar-footer">
          <Link
            href="/"
            target="_blank"
            onClick={() => setMobileOpen(false)}
            title={collapsed ? "Open Website" : undefined}
            aria-label="Open Website"
            className="roacs-admin-open-site-link"
          >
            <ExternalLink style={{ width: 17, height: 17, flexShrink: 0 }} />
            {!collapsed ? <span>Open Website</span> : null}
          </Link>

          <div className="roacs-admin-profile-row">
            <div
              className="roacs-admin-avatar-3d"
              title={collapsed ? `${userName} (${userEmail})` : undefined}
              aria-hidden={!collapsed}
            >
              {initial}
            </div>
            {!collapsed ? (
              <div className="roacs-admin-profile-meta">
                <div className="roacs-admin-user-name">{userName}</div>
                <div className="roacs-admin-user-email" title={userEmail}>
                  {userEmail}
                </div>
              </div>
            ) : null}
            <button
              type="button"
              onClick={handleLogout}
              title="Sign out"
              aria-label="Sign out"
              className="roacs-admin-signout-icon-btn"
            >
              <LogOut style={{ width: 15, height: 15 }} />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
