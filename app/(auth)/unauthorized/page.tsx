"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { parseAuthCookie, getDefaultDashboard } from "@/lib/auth";
import { ThemeToggle } from "@/components/shared/ui/ThemeToggle";

const roleLabels: Record<string, string> = {
  admin: "Administrator",
  faculty: "Faculty Member",
  student: "Student",
  department_head: "Department Head",
  registrar: "Registrar",
};

const dashboardLabels: Record<string, string> = {
  "/dashboard/admin": "Admin Dashboard",
  "/dashboard/faculty": "Faculty Dashboard",
  "/dashboard/student": "Student Dashboard",
  "/dashboard/department": "Department Dashboard",
  "/dashboard/analytics": "Analytics Dashboard",
};

function UnauthorizedContent() {
  const searchParams = useSearchParams();
  const attemptedPath = searchParams.get("attempted") || "/dashboard";
  const [userRole, setUserRole] = useState<string | null>(null);
  const [userName, setUserName] = useState<string | null>(null);

  useEffect(() => {
    const cookie = document.cookie
      .split("; ")
      .find((row) => row.startsWith("riphah_auth="));

    const auth = parseAuthCookie(cookie?.split("=")[1]);
    if (auth?.role) {
      setUserRole(auth.role);
      setUserName(auth.name);
    }
  }, []);

  const getDashboardLabel = (path: string) => {
    for (const [key, label] of Object.entries(dashboardLabels)) {
      if (path.startsWith(key)) return label;
    }
    return "Dashboard";
  };

  const getRoleDefaultDashboard = (role: string) => getDefaultDashboard(role as any);

  if (!userRole) {
    return (
      <div className="min-h-screen bg-[#F3F7FF] dark:bg-[#0B1120] flex items-center justify-center p-4">
        <div className="w-full max-w-md text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#0C54CD] border-t-transparent mx-auto" />
          <p className="mt-4 text-[#56657F] dark:text-[#CBD5E1]">Checking permissions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F3F7FF] dark:bg-[#0B1120] flex items-center justify-center p-4">
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle showLabel />
      </div>
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <span className="text-hero text-[#0A1B3D] dark:text-white font-display">University</span>
            <span className="text-[#02BF8F] text-hero font-display">●</span>
          </Link>
          <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-[#56657F] dark:text-[#94A3B8]">Dashboard Portal</p>
        </div>

        <div className="bg-white dark:bg-[#1E293B] rounded-[18px] border border-[#DFE8F8] dark:border-[#334155] shadow-[0_18px_50px_rgba(10,27,61,0.09)] p-8">
          {/* Warning Icon */}
          <div className="mx-auto mb-6 w-16 h-16 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
            <svg className="h-8 w-8 text-amber-600 dark:text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>

          <h1 className="text-center text-2xl font-bold text-[#0A1B3D] dark:text-white mb-2">Access Denied</h1>
          <p className="text-center text-[#56657F] dark:text-[#CBD5E1] mb-6">
            You don't have permission to access this dashboard.
          </p>

          {/* User Info Card */}
          <div className="mb-6 p-4 rounded-xl bg-[#F3F7FF] dark:bg-[#0F172A] border border-[#DFE8F8] dark:border-[#334155]">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 rounded-full bg-[#F3F7FF] border border-[#DFE8F8] dark:bg-[#1E293B] dark:border-[#334155] flex items-center justify-center">
                <span className="font-mono text-xs font-semibold text-[#0C54CD] dark:text-[#38BDF8]">
                  {userName?.charAt(0) || "U"}
                </span>
              </div>
              <div>
                <p className="font-semibold text-[#0A1B3D] dark:text-white">{userName || "User"}</p>
                <p className="text-xs text-[#56657F] dark:text-[#94A3B8]">
                  <span className="px-2 py-0.5 rounded-full bg-[#0C54CD]/10 text-[#0C54CD] dark:bg-[#0C54CD]/20 dark:text-[#38BDF8] font-mono text-[10px] uppercase tracking-[0.08em]">
                    {roleLabels[userRole] || userRole}
                  </span>
                </p>
              </div>
            </div>
            <div className="text-sm text-[#56657F] dark:text-[#CBD5E1]">
              <span className="font-mono text-xs">Attempted:</span> {getDashboardLabel(attemptedPath)}
            </div>
          </div>

          {/* Explanation */}
          <div className="mb-6 p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
            <p className="text-sm text-blue-800 dark:text-blue-200">
              <strong>Your role ({roleLabels[userRole] || userRole})</strong> can only access:
            </p>
            <p className="mt-2 text-sm font-mono text-blue-700 dark:text-blue-300 bg-white dark:bg-[#0F172A] px-3 py-2 rounded-lg border border-blue-200 dark:border-blue-800">
              {getRoleDefaultDashboard(userRole)}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Link
              href={getRoleDefaultDashboard(userRole)}
              className="w-full block py-3 px-4 rounded-full text-center font-semibold bg-[#0C54CD] hover:bg-[#0A3F9E] text-white shadow-[0_8px_22px_rgba(12,84,205,0.28)] transition-all"
            >
              Go to Your Dashboard
            </Link>
            <Link
              href="/"
              className="w-full block py-3 px-4 rounded-full text-center font-semibold bg-white dark:bg-[#1E293B] text-[#0A1B3D] dark:text-white border border-[#DFE8F8] dark:border-[#334155] hover:border-[#0C54CD]/50 transition-all"
            >
              Return to Portal Home
            </Link>
            <a
              href="/login"
              className="w-full block py-2 px-4 rounded-full text-center text-sm text-[#0C54CD] dark:text-[#38BDF8] hover:underline"
            >
              Sign in as a different user
            </a>
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-[#56657F] dark:text-[#94A3B8]">
          © 2024 University. All rights reserved.
        </p>
      </div>
    </div>
  );
}

function LoadingFallback() {
  return (
    <div className="min-h-screen bg-[#F3F7FF] dark:bg-[#0B1120] flex items-center justify-center p-4">
      <div className="w-full max-w-md text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#0C54CD] border-t-transparent mx-auto" />
        <p className="mt-4 text-[#56657F] dark:text-[#CBD5E1]">Loading...</p>
      </div>
    </div>
  );
}

export default function UnauthorizedPage() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <UnauthorizedContent />
    </Suspense>
  );
}