import Link from "next/link";
import { BookOpen, Briefcase, FileText, Lightbulb } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { ContentListClient } from "@/components/admin/ContentListClient";
import { getAdminContentCounts, listAdminContent } from "@/lib/admin/queries";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [counts, items] = await Promise.all([
    getAdminContentCounts(),
    listAdminContent(),
  ]);

  const cards = [
    { label: "Blogs", count: counts.BLOG, href: "/admin/blogs", icon: BookOpen },
    {
      label: "Insights",
      count: counts.INSIGHT,
      href: "/admin/insights",
      icon: Lightbulb,
    },
    {
      label: "Case Studies",
      count: counts.CASE_STUDY,
      href: "/admin/case-studies",
      icon: Briefcase,
    },
    {
      label: "Whitepapers",
      count: counts.WHITEPAPER,
      href: "/admin/whitepapers",
      icon: FileText,
    },
  ];

  return (
    <AdminShell>
      <div style={{ marginBottom: 24 }}>
        <h1 className="roacs-admin-page-title">Overview</h1>
      </div>

      <div className="roacs-admin-kpi-grid">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.href}
              href={card.href}
              className="roacs-admin-kpi-card"
            >
              <div>
                <div className="roacs-admin-kpi-label">{card.label}</div>
                <div className="roacs-admin-kpi-value">{card.count}</div>
              </div>
              <div className="roacs-admin-kpi-icon">
                <Icon style={{ width: 20, height: 20 }} />
              </div>
            </Link>
          );
        })}
      </div>

      <ContentListClient
        heading="All Content"
        subtitle="Blogs, Insights, Case Studies & Whitepapers (latest updates first)"
        initialItems={items}
      />
    </AdminShell>
  );
}
