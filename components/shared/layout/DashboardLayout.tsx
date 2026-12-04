"use client";

import { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";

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

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex">
      <Sidebar
        items={sidebarItems}
        title={dashboardTitle}
        className={`transform transition-transform duration-200 ease-in-out ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      />

      <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
        <Header
          title={dashboardTitle}
          subtitle={dashboardSubtitle}
          actions={headerActions}
          breadcrumbs={breadcrumbs}
        />

        <main className="flex-1 p-4 lg:p-6 overflow-auto">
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
    </div>
  );
}

import { useState } from "react";