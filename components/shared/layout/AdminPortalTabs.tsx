"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AUTH_COOKIE_NAME, parseAuthCookie } from "@/lib/auth";

const adminPortalTabs = [
  {
    label: "Admin",
    tag: "University Overview",
    href: "/dashboard/admin",
    matchPrefix: "/dashboard/admin",
  },
  {
    label: "Faculty",
    tag: "Courses & Grading",
    href: "/dashboard/faculty",
    matchPrefix: "/dashboard/faculty",
  },
  {
    label: "Student",
    tag: "GPA & Schedule",
    href: "/dashboard/student",
    matchPrefix: "/dashboard/student",
  },
  {
    label: "Department",
    tag: "CS Oversight",
    href: "/dashboard/department/cs",
    matchPrefix: "/dashboard/department",
  },
  {
    label: "Analytics",
    tag: "Institutional BI",
    href: "/dashboard/analytics",
    matchPrefix: "/dashboard/analytics",
  },
];

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getIsAdminSnapshot(): boolean {
  const cookie = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${AUTH_COOKIE_NAME}=`));
  const rawValue = cookie ? cookie.slice(AUTH_COOKIE_NAME.length + 1) : undefined;
  const auth = parseAuthCookie(rawValue);
  return auth?.role === "admin";
}

function getServerSnapshot(): boolean {
  return false;
}

export function AdminPortalTabs() {
  const pathname = usePathname();
  const isAdmin = useSyncExternalStore(subscribe, getIsAdminSnapshot, getServerSnapshot);

  if (!isAdmin) return null;

  return (
    <div className="mb-6 bg-white dark:bg-[#1E293B] rounded-[18px] border border-[#DFE8F8] dark:border-[#334155] p-4 shadow-[0_10px_30px_rgba(10,27,61,0.05)]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#02BF8F]" />
          <span className="font-mono text-xs uppercase tracking-[0.12em] font-semibold text-[#0C54CD] dark:text-[#38BDF8]">
            Admin Cross-Portal Access
          </span>
        </div>
        <span className="text-xs text-[#56657F] dark:text-[#94A3B8]">
          Jump directly to any role dashboard
        </span>
      </div>

      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5" role="tablist" aria-label="Switch dashboard">
        {adminPortalTabs.map((tab) => {
          const isActive =
            pathname === tab.matchPrefix || pathname.startsWith(`${tab.matchPrefix}/`);
          return (
            <Link
              key={tab.href}
              href={tab.href}
              role="tab"
              aria-selected={isActive}
              className={`group flex flex-col justify-between px-3.5 py-2.5 rounded-xl border transition-all ${
                isActive
                  ? "bg-[#0C54CD] border-[#0C54CD] text-white shadow-[0_8px_20px_rgba(12,84,205,0.25)]"
                  : "bg-[#F3F7FF] dark:bg-[#0F172A] border-[#DFE8F8] dark:border-[#334155] text-[#0A1B3D] dark:text-white hover:border-[#0C54CD]/50 dark:hover:border-[#38BDF8]/50"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm font-bold">{tab.label}</span>
                <svg
                  className={`h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 ${
                    isActive ? "text-white" : "text-[#0C54CD] dark:text-[#38BDF8]"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
              <span
                className={`mt-0.5 font-mono text-[11px] ${
                  isActive ? "text-[#9FE8CF]" : "text-[#56657F] dark:text-[#94A3B8]"
                }`}
              >
                {tab.tag}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
