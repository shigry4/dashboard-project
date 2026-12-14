"use client";

import { ReactNode, useState, useEffect } from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { AdminPortalTabs } from "./AdminPortalTabs";
import { usePathname } from "next/navigation";
import { NProgressStyleLoader } from "@/components/shared/ui/RouteLoader";

interface DashboardLayoutProps {
  children: ReactNode;
  sidebarItems: NavItem[];
  dashboardTitle: string;
  dashboardSubtitle?: string;
  headerActions?: ReactNode;
  breadcrumbs?: BreadcrumbItem[];
}

interface NavItem {
  label: string;
  href: string;
  icon?: ReactNode;
  children?: NavItem[];
  badge?: string;
}

interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function DashboardLayout({
  children,
  sidebarItems,
  dashboardTitle,
  dashboardSubtitle,
  headerActions,
  breadcrumbs = [],
}: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 300);
    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-[#F3F7FF] dark:bg-[#0B1120] text-[#0A1B3D] dark:text-[#F8FAFC] flex relative">
      <Sidebar
        items={sidebarItems}
        title={dashboardTitle}
        className={`transform transition-transform duration-200 ease-in-out ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
      />

      <div className={`flex-1 flex flex-col min-w-0 transition-all duration-200 ${sidebarCollapsed ? "lg:pl-20" : "lg:pl-64"}`}>
        <Header
          title={dashboardTitle}
          subtitle={dashboardSubtitle}
          actions={headerActions}
          breadcrumbs={breadcrumbs}
        />

        <main className="flex-1 p-4 lg:p-6 overflow-auto">
          <AdminPortalTabs />
          {children}
        </main>
      </div>

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {isLoading && <NProgressStyleLoader />}
    </div>
  );
}