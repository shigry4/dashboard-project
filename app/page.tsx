"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ThemeToggle } from "@/components/shared/ui/ThemeToggle";
import { MetricChart } from "@/components/shared/charts/MetricChart";
import {
  adminKPIs,
  facultyKPIs,
  studentKPIs,
  departmentKPIs,
  analyticsKPIs,
  enrollmentTrends,
  courseEnrollment,
  studentGPATrend,
  enrollmentByProgram,
  enrollment5Years,
  mockActivity,
  campusDistribution,
  mockDepartments,
} from "@/data/mock";

type PortalKey = "admin" | "faculty" | "student" | "department" | "analytics";

const dashboardOptions = [
  {
    key: "admin" as const,
    title: "Admin Dashboard",
    roleLabel: "Admin Role",
    description:
      "University administration overview with enrollment analytics, faculty management, and system settings",
    href: "/dashboard/admin",
    icon: (
      <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    color: "primary" as const,
    stats: ["12,847 Students", "892 Faculty", "14 Departments"],
  },
  {
    key: "faculty" as const,
    title: "Faculty Dashboard",
    roleLabel: "Faculty Role",
    description:
      "Course management, grading tools, student roster, and academic analytics for faculty members",
    href: "/dashboard/faculty",
    icon: (
      <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    color: "emerald" as const,
    stats: ["Active Courses", "Student Roster", "Grade Book"],
  },
  {
    key: "student" as const,
    title: "Student Dashboard",
    roleLabel: "Student Role",
    description:
      "Personal schedule, grades, academic progress, and campus resources for students",
    href: "/dashboard/student",
    icon: (
      <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    color: "blue" as const,
    stats: ["Class Schedule", "Grades & GPA", "Resources"],
  },
  {
    key: "department" as const,
    title: "Department Dashboard",
    roleLabel: "Dept Head / Admin",
    description:
      "Department-level analytics, faculty oversight, curriculum management, and resource allocation",
    href: "/dashboard/department/cs",
    icon: (
      <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    color: "amber" as const,
    stats: ["Faculty Overview", "Course Catalog", "Budget Tracking"],
  },
  {
    key: "analytics" as const,
    title: "Analytics Dashboard",
    roleLabel: "Admin Role",
    description:
      "Cross-department analytics, real-time metrics, custom reports, and data visualization",
    href: "/dashboard/analytics",
    icon: (
      <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    color: "purple" as const,
    stats: ["Real-time Metrics", "Custom Reports", "Data Export"],
  },
];

const colorStyles = {
  primary: "bg-[#F3F7FF] border border-[#DFE8F8] dark:bg-[#0F172A] dark:border-[#334155] text-[#0C54CD] dark:text-[#38BDF8]",
  emerald: "bg-[#ECFDF5] border border-[#A7F3D0] dark:bg-emerald-900/30 dark:border-emerald-800/50 text-[#047857] dark:text-[#34D399]",
  blue: "bg-[#F3F7FF] border border-[#DFE8F8] dark:bg-sky-900/30 dark:border-sky-800/50 text-[#0C54CD] dark:text-[#38BDF8]",
  amber: "bg-amber-50 border border-amber-200/80 dark:bg-amber-900/30 dark:border-amber-800/50 text-[#D97706] dark:text-amber-300",
  purple: "bg-violet-50 border border-violet-200/80 dark:bg-violet-900/30 dark:border-violet-800/50 text-[#7C3AED] dark:text-violet-300",
};

const showcaseConfigs: Record<
  PortalKey,
  {
    label: string;
    subtitle: string;
    href: string;
    kpis: { label: string; value: string | number; change?: string }[];
    chartTitle: string;
    formulaDescription: string;
    formula: string;
    data: Record<string, unknown>[];
    xKey: string;
    yKeys: string[];
    type: "line" | "bar" | "area";
    colors: string[];
  }
> = {
  admin: {
    label: "Admin",
    subtitle: "University-wide enrollment & operations",
    href: "/dashboard/admin",
    kpis: adminKPIs,
    chartTitle: "Monthly Enrollment Velocity",
    formulaDescription: "Shows how total active student enrollment grows month by month.",
    formula: "Monthly Total = Active Enrolled Students at Month End",
    data: enrollmentTrends,
    xKey: "month",
    yKeys: ["students"],
    type: "area",
    colors: ["#38BDF8"],
  },
  faculty: {
    label: "Faculty",
    subtitle: "Course rosters & grading insights",
    href: "/dashboard/faculty",
    kpis: facultyKPIs,
    chartTitle: "Active Course Enrollment",
    formulaDescription: "Counts how many students are currently registered in each course.",
    formula: "Students = Total Registered − Dropped Students",
    data: courseEnrollment,
    xKey: "course",
    yKeys: ["students"],
    type: "bar",
    colors: ["#02BF8F"],
  },
  student: {
    label: "Student",
    subtitle: "GPA progression & term performance",
    href: "/dashboard/student",
    kpis: studentKPIs,
    chartTitle: "Semester GPA Progression",
    formulaDescription: "Tracks your Grade Point Average (GPA) each semester, weighted by credit hours.",
    formula: "Term GPA = Total Grade Points ÷ Total Credit Hours",
    data: studentGPATrend,
    xKey: "term",
    yKeys: ["gpa"],
    type: "line",
    colors: ["#37DE68"],
  },
  department: {
    label: "Department",
    subtitle: "Program breakdown & faculty load",
    href: "/dashboard/department/cs",
    kpis: departmentKPIs,
    chartTitle: "Enrollment by Degree Program",
    formulaDescription: "Counts active students in each degree program (BS, MS, PhD, Diploma).",
    formula: "Program Students = Total Active Students in Program",
    data: enrollmentByProgram,
    xKey: "program",
    yKeys: ["students"],
    type: "bar",
    colors: ["#60A5FA"],
  },
  analytics: {
    label: "Analytics",
    subtitle: "5-year institutional growth & KPIs",
    href: "/dashboard/analytics",
    kpis: analyticsKPIs,
    chartTitle: "5-Year Degree Level Growth",
    formulaDescription: "Tracks total Fall enrollment each year split into Undergraduate, Graduate, and PhD students.",
    formula: "Yearly Total = Undergraduate + Graduate + PhD Students",
    data: enrollment5Years,
    xKey: "year",
    yKeys: ["undergraduate", "graduate", "phd"],
    type: "area",
    colors: ["#38BDF8", "#02BF8F", "#37DE68"],
  },
};

const accessSteps = [
  {
    step: "01",
    title: "Explore All Portals First",
    description:
      "Browse university-wide metrics, preview live dashboard charts, and pick the exact portal or department you want to enter.",
    highlight: "Public Landing Page (/)",
  },
  {
    step: "02",
    title: "Automatic Login Callback",
    description:
      "If you are not signed in yet, clicking any dashboard routes you to /login with a callbackUrl back to your selected portal.",
    highlight: "/login?callbackUrl=/dashboard/...",
  },
  {
    step: "03",
    title: "Role-Verified Access",
    description:
      "Middleware enforces RBAC permissions: Faculty go to Faculty Dashboard, Students to Student Dashboard, and Admins across all views.",
    highlight: "RBAC Protected Routes",
  },
];

export default function Home() {
  const [selectedFilter, setSelectedFilter] = useState<"all" | PortalKey>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDept, setSelectedDept] = useState("cs");
  const [activeShowcase, setActiveShowcase] = useState<PortalKey>("admin");
  const [activeFeedIndex, setActiveFeedIndex] = useState(0);
  const [feedPaused, setFeedPaused] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [activeCampus, setActiveCampus] = useState(0);

  useEffect(() => {
    if (feedPaused) return;
    const timer = setInterval(() => {
      setActiveFeedIndex((prev) => (prev + 1) % mockActivity.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [feedPaused]);

  const filteredPortals = dashboardOptions.filter((portal) => {
    const matchesFilter = selectedFilter === "all" || portal.key === selectedFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      portal.title.toLowerCase().includes(q) ||
      portal.description.toLowerCase().includes(q) ||
      portal.stats.some((s) => s.toLowerCase().includes(q));
    return matchesFilter && matchesSearch;
  });

  const currentShowcase = showcaseConfigs[activeShowcase];
  const currentCampus = campusDistribution[activeCampus];

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#0B1120] text-[#0A1B3D] dark:text-[#F8FAFC]">
      {/* Sticky Glass Navbar */}
      <header className="border-b border-[#DFE8F8] dark:border-[#334155] bg-white/88 dark:bg-[#0B1120]/88 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="font-display text-2xl font-extrabold tracking-tight text-[#0A1B3D] dark:text-white">
                Riphah
              </span>
              <span className="h-2 w-2 rounded-full bg-[#02BF8F]" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#56657F] dark:text-[#94A3B8] hidden sm:block">
                University Portal
              </span>
            </div>

            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#56657F] dark:text-[#CBD5E1]">
              <a href="#portals" className="hover:text-[#0C54CD] dark:hover:text-[#38BDF8] transition-colors">
                Portals
              </a>
              <a href="#showcase" className="hover:text-[#0C54CD] dark:hover:text-[#38BDF8] transition-colors">
                Live BI
              </a>
              <a href="#how-we-work" className="hover:text-[#0C54CD] dark:hover:text-[#38BDF8] transition-colors">
                Access Flow
              </a>
              <a href="#campuses" className="hover:text-[#0C54CD] dark:hover:text-[#38BDF8] transition-colors">
                Campuses
              </a>
            </nav>

            <div className="flex items-center gap-3">
              <ThemeToggle showLabel />
              <Link
                href="/login"
                className="px-5 py-2 rounded-full text-sm font-semibold bg-[#0C54CD] hover:bg-[#0A3F9E] text-white shadow-[0_8px_22px_rgba(12,84,205,0.28)] transition-all"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section with Split Live Telemetry Feed */}
        <section className="mmt-hero-glow border-b border-[#DFE8F8] dark:border-[#334155]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
            <div className="grid gap-10 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#1E293B] border border-[#DFE8F8] dark:border-[#334155] text-eyebrow text-[#0C54CD] dark:text-[#38BDF8] mb-6">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#02BF8F] animate-pulse" />
                  <span>Unified Academic Intelligence</span>
                </span>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-[#0A1B3D] dark:text-white tracking-tight leading-[1.12] mb-6">
                  Riphah University
                  <br />
                  <span className="mmt-gradient-text">Dashboard Portal</span>
                </h1>

                <p className="text-lg text-[#56657F] dark:text-[#CBD5E1] leading-relaxed mb-8 max-w-2xl">
                  Explore university-wide analytics, preview live department metrics, and jump directly into your
                  role-based workspace—with automatic sign-in callback and permission checks.
                </p>

                <div className="flex flex-wrap items-center gap-4 mb-10">
                  <a
                    href="#portals"
                    className="px-6 py-3 rounded-full text-sm font-semibold bg-[#0C54CD] hover:bg-[#0A3F9E] text-white shadow-[0_8px_22px_rgba(12,84,205,0.28)] transition-all"
                  >
                    Explore All Dashboards
                  </a>
                  <a
                    href="#showcase"
                    className="px-6 py-3 rounded-full text-sm font-semibold bg-white dark:bg-[#1E293B] text-[#0A1B3D] dark:text-white border border-[#DFE8F8] dark:border-[#334155] hover:border-[#0C54CD]/50 transition-all"
                  >
                    Interactive BI Preview
                  </a>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[#DFE8F8] dark:border-[#334155]">
                  {[
                    { value: "12,847", label: "Students" },
                    { value: "892", label: "Faculty" },
                    { value: "14", label: "Departments" },
                    { value: "5", label: "Campuses" },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <p className="font-display text-2xl font-extrabold text-[#0A1B3D] dark:text-white tabular-nums">
                        {stat.value}
                      </p>
                      <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#56657F] dark:text-[#94A3B8]">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* MMT-Style Deep Navy Live Telemetry Feed */}
              <div className="lg:col-span-5">
                <div className="mmt-navy-panel rounded-[22px] border border-white/12 p-6 shadow-[0_24px_60px_rgba(7,20,51,0.35)]">
                  <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/12">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#37DE68] animate-pulse" />
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#9FE8CF]">
                        Live Campus Feed
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFeedPaused((p) => !p)}
                      className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/15 font-mono text-[11px] uppercase tracking-[0.1em] text-white transition-colors"
                    >
                      {feedPaused ? "Resume" : "Pause"}
                    </button>
                  </div>

                  <div className="mt-4 space-y-2.5">
                    {mockActivity.map((item, idx) => {
                      const isActive = idx === activeFeedIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActiveFeedIndex(idx)}
                          className={`w-full text-left p-3 rounded-xl border transition-all ${
                            isActive
                              ? "bg-white/12 border-[#02BF8F] shadow-[0_0_0_1px_rgba(2,191,143,0.3)]"
                              : "bg-white/5 border-white/10 hover:bg-white/8"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-white truncate">{item.action}</span>
                            <span className="font-mono text-[11px] text-[#9FE8CF] flex-shrink-0">{item.time}</span>
                          </div>
                          <div className="mt-1 flex items-center justify-between text-xs text-[#C6D2EC]">
                            <span>{item.user}</span>
                            <span className="font-mono text-[11px] text-white/70">{item.department}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-4 pt-4 border-t border-white/12 grid grid-cols-3 gap-2 text-center">
                    <div className="p-2.5 rounded-xl bg-white/6">
                      <p className="font-display text-lg font-bold text-[#37DE68]">92.1%</p>
                      <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#C6D2EC]">Retention</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white/6">
                      <p className="font-display text-lg font-bold text-white">87.4%</p>
                      <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#C6D2EC]">Graduation</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white/6">
                      <p className="font-display text-lg font-bold text-[#02BF8F]">1:14</p>
                      <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#C6D2EC]">Faculty Ratio</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Portal Directory */}
        <section id="portals" className="bg-[#F3F7FF] dark:bg-[#0F172A] py-16 sm:py-20 border-b border-[#DFE8F8] dark:border-[#334155]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div>
                <span className="text-eyebrow text-[#0C54CD] dark:text-[#38BDF8]">Role Workspaces</span>
                <h2 className="text-section text-[#0A1B3D] dark:text-white mt-2">
                  Select Your Dashboard Portal
                </h2>
                <p className="text-[#56657F] dark:text-[#CBD5E1] mt-2 max-w-2xl">
                  Filter by role or search modules. Clicking any portal checks your session and routes through
                  permission-verified login if needed.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative">
                  <svg
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search portals..."
                    aria-label="Search dashboard portals"
                    className="w-full sm:w-56 pl-10 pr-4 py-2 rounded-full bg-white dark:bg-[#1E293B] border border-[#DFE8F8] dark:border-[#334155] text-sm text-[#0A1B3D] dark:text-white placeholder-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#0C54CD]"
                  />
                </div>
              </div>
            </div>

            {/* Interactive Role Filter Pills */}
            <div className="flex flex-wrap items-center gap-2 mb-8">
              {(
                [
                  { key: "all", label: "All Portals" },
                  { key: "admin", label: "Admin" },
                  { key: "faculty", label: "Faculty" },
                  { key: "student", label: "Student" },
                  { key: "department", label: "Department" },
                  { key: "analytics", label: "Analytics" },
                ] as const
              ).map((tab) => {
                const active = selectedFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setSelectedFilter(tab.key)}
                    className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-[0.1em] font-semibold transition-all ${
                      active
                        ? "bg-[#0C54CD] text-white shadow-[0_8px_20px_rgba(12,84,205,0.25)]"
                        : "bg-white dark:bg-[#1E293B] text-[#56657F] dark:text-[#CBD5E1] border border-[#DFE8F8] dark:border-[#334155] hover:border-[#0C54CD]/50"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Portal Cards Grid */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredPortals.map((dashboard) => {
                const targetHref =
                  dashboard.key === "department"
                    ? `/dashboard/department/${selectedDept}`
                    : dashboard.href;

                return (
                  <div
                    key={dashboard.key}
                    className="group relative flex flex-col justify-between bg-white dark:bg-[#1E293B] rounded-[18px] border border-[#DFE8F8] dark:border-[#334155] p-6 shadow-[0_18px_50px_rgba(10,27,61,0.07)] hover:border-[#0C54CD]/50 dark:hover:border-[#38BDF8]/50 hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <div className={`${colorStyles[dashboard.color]} p-3 rounded-xl w-fit group-hover:scale-105 transition-transform`}>
                          {dashboard.icon}
                        </div>
                        <span className="px-2.5 py-1 rounded-full font-mono text-[11px] uppercase tracking-[0.08em] bg-[#F3F7FF] dark:bg-[#0F172A] border border-[#DFE8F8] dark:border-[#334155] text-[#0C54CD] dark:text-[#38BDF8]">
                          {dashboard.roleLabel}
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-bold text-[#0A1B3D] dark:text-white mb-2">
                        {dashboard.title}
                      </h3>

                      <p className="text-[#56657F] dark:text-[#CBD5E1] mb-4 text-sm leading-relaxed">
                        {dashboard.description}
                      </p>

                      {dashboard.key === "department" && (
                        <div className="mb-4">
                          <label htmlFor="dept-select" className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#56657F] dark:text-[#94A3B8] mb-1.5">
                            Choose Department
                          </label>
                          <select
                            id="dept-select"
                            value={selectedDept}
                            onChange={(e) => setSelectedDept(e.target.value)}
                            className="w-full px-3 py-2 rounded-xl bg-[#F3F7FF] dark:bg-[#0F172A] border border-[#DFE8F8] dark:border-[#334155] text-xs font-medium text-[#0A1B3D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0C54CD]"
                          >
                            {mockDepartments.map((dept) => (
                              <option key={dept.id} value={dept.id}>
                                {dept.name} ({dept.code})
                              </option>
                            ))}
                          </select>
                        </div>
                      )}

                      <div className="flex flex-wrap gap-2 mb-5">
                        {dashboard.stats.map((stat, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 font-mono text-xs bg-[#F3F7FF] dark:bg-[#0F172A] border border-[#DFE8F8] dark:border-[#334155] text-[#56657F] dark:text-[#CBD5E1] rounded-full"
                          >
                            {stat}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#DFE8F8] dark:border-[#334155]">
                      <Link
                        href={targetHref}
                        className="inline-flex items-center gap-2 text-[#0C54CD] dark:text-[#38BDF8] font-semibold text-sm hover:gap-3 transition-all"
                      >
                        <span>Access Dashboard</span>
                        <svg className="h-4 w-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveShowcase(dashboard.key);
                          document.getElementById("showcase")?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="px-3 py-1 rounded-full font-mono text-[11px] uppercase tracking-[0.06em] bg-[#F3F7FF] dark:bg-[#0F172A] text-[#56657F] dark:text-[#CBD5E1] hover:text-[#0C54CD] dark:hover:text-[#38BDF8] border border-[#DFE8F8] dark:border-[#334155] transition-colors"
                      >
                        Preview
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredPortals.length === 0 && (
              <div className="text-center py-12 bg-white dark:bg-[#1E293B] rounded-[18px] border border-[#DFE8F8] dark:border-[#334155]">
                <p className="text-[#56657F] dark:text-[#CBD5E1] text-sm">
                  No portals matched &ldquo;{searchQuery}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedFilter("all");
                    setSearchQuery("");
                  }}
                  className="mt-3 px-4 py-2 rounded-full text-xs font-semibold bg-[#0C54CD] text-white"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Interactive BI Showcase Frame (MMT Deep Navy Module) */}
        <section id="showcase" className="bg-white dark:bg-[#0B1120] py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-eyebrow text-[#0C54CD] dark:text-[#38BDF8]">Interactive Preview</span>
              <h2 className="text-section text-[#0A1B3D] dark:text-white mt-2">
                Explore Live Dashboard Telemetry
              </h2>
              <p className="text-[#56657F] dark:text-[#CBD5E1] mt-2">
                Switch between role workspaces below to preview real university KPIs and charts before signing in.
              </p>
            </div>

            <div className="mmt-navy-panel rounded-[24px] border border-white/12 p-6 sm:p-8 shadow-[0_24px_60px_rgba(7,20,51,0.3)]">
              {/* Showcase Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/12">
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(showcaseConfigs) as PortalKey[]).map((key) => {
                    const active = activeShowcase === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setActiveShowcase(key)}
                        className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-[0.1em] font-semibold transition-all ${
                          active
                            ? "bg-[#02BF8F] text-[#052B12]"
                            : "bg-white/8 text-[#C6D2EC] hover:bg-white/14 hover:text-white"
                        }`}
                      >
                        {showcaseConfigs[key].label}
                      </button>
                    );
                  })}
                </div>

                <Link
                  href={currentShowcase.href}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#37DE68] hover:bg-[#2bc859] text-[#052B12] text-xs font-bold transition-colors"
                >
                  <span>Open {currentShowcase.label} Dashboard</span>
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
              </div>

              {/* KPI Tiles */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 my-6">
                {currentShowcase.kpis.map((kpi) => (
                  <div key={kpi.label} className="p-4 rounded-2xl bg-white/6 border border-white/10">
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#C6D2EC]">{kpi.label}</p>
                    <div className="mt-2 flex items-baseline justify-between">
                      <span className="font-display text-2xl font-extrabold text-white tabular-nums">
                        {kpi.value}
                      </span>
                      {kpi.change && (
                        <span className="font-mono text-xs text-[#37DE68]">{kpi.change}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Live Chart */}
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">{currentShowcase.chartTitle}</h3>
                    <p className="text-xs text-[#C6D2EC]">{currentShowcase.subtitle}</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white/10 font-mono text-[11px] text-[#9FE8CF]">
                    LIVE MOCK DATA
                  </span>
                </div>
                <MetricChart
                  data={currentShowcase.data}
                  xKey={currentShowcase.xKey}
                  yKeys={currentShowcase.yKeys}
                  type={currentShowcase.type}
                  colors={currentShowcase.colors}
                  formulaDescription={currentShowcase.formulaDescription}
                  formula={currentShowcase.formula}
                  height={270}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Access Flow Stepper */}
        <section id="how-we-work" className="bg-[#F3F7FF] dark:bg-[#0F172A] py-16 sm:py-20 border-y border-[#DFE8F8] dark:border-[#334155]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-eyebrow text-[#0C54CD] dark:text-[#38BDF8]">How Access Works</span>
              <h2 className="text-section text-[#0A1B3D] dark:text-white mt-2">
                Seamless Portal-to-Dashboard Routing
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {accessSteps.map((item, idx) => {
                const active = activeStep === idx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`text-left p-6 rounded-[18px] border transition-all ${
                      active
                        ? "bg-white dark:bg-[#1E293B] border-[#0C54CD] dark:border-[#38BDF8] shadow-[0_18px_50px_rgba(12,84,205,0.12)]"
                        : "bg-white/70 dark:bg-[#1E293B]/60 border-[#DFE8F8] dark:border-[#334155] hover:bg-white dark:hover:bg-[#1E293B]"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-full bg-[#F3F7FF] dark:bg-[#0F172A] text-[#0C54CD] dark:text-[#38BDF8] border border-[#DFE8F8] dark:border-[#334155]">
                        STEP {item.step}
                      </span>
                      <span className={`h-2.5 w-2.5 rounded-full ${active ? "bg-[#02BF8F]" : "bg-[#DFE8F8] dark:bg-[#334155]"}`} />
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#0A1B3D] dark:text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#56657F] dark:text-[#CBD5E1] leading-relaxed mb-4">
                      {item.description}
                    </p>
                    <span className="inline-block font-mono text-xs text-[#047857] dark:text-[#34D399]">
                      {item.highlight}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Interactive Campus Explorer + CTA Banner */}
        <section id="campuses" className="bg-white dark:bg-[#0B1120] py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="bg-[#F3F7FF] dark:bg-[#0F172A] rounded-[22px] border border-[#DFE8F8] dark:border-[#334155] p-6 sm:p-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <span className="text-eyebrow text-[#0C54CD] dark:text-[#38BDF8]">Multi-Campus Network</span>
                  <h2 className="font-display text-2xl font-bold text-[#0A1B3D] dark:text-white mt-1">
                    {String(currentCampus.campus)} Campus Overview
                  </h2>
                  <p className="text-sm text-[#56657F] dark:text-[#CBD5E1] mt-1">
                    Active enrollment:{" "}
                    <span className="font-display font-bold text-[#0A1B3D] dark:text-white">
                      {Number(currentCampus.students).toLocaleString()} students
                    </span>
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {campusDistribution.map((c, idx) => (
                    <button
                      key={String(c.campus)}
                      type="button"
                      onClick={() => setActiveCampus(idx)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                        activeCampus === idx
                          ? "bg-[#0C54CD] text-white shadow-[0_8px_20px_rgba(12,84,205,0.25)]"
                          : "bg-white dark:bg-[#1E293B] text-[#56657F] dark:text-[#CBD5E1] border border-[#DFE8F8] dark:border-[#334155]"
                      }`}
                    >
                      {String(c.campus)}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mmt-cta-banner rounded-[24px] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-[0_20px_50px_rgba(12,84,205,0.25)]">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#9FE8CF]">
                  Ready to Launch
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-2">
                  Access Your Riphah University Workspace
                </h2>
                <p className="text-white/85 mt-2 max-w-xl text-sm sm:text-base">
                  Sign in with your university role credentials or pick any portal above to get started immediately.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 flex-shrink-0">
                <Link
                  href="/login"
                  className="px-6 py-3 rounded-full bg-white text-[#0C54CD] font-bold text-sm hover:bg-[#F3F7FF] transition-colors"
                >
                  Sign In to Portal
                </Link>
                <Link
                  href="/dashboard/analytics"
                  className="px-6 py-3 rounded-full bg-white/15 border border-white/25 text-white font-semibold text-sm hover:bg-white/20 transition-colors"
                >
                  View Analytics
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#071433] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#C6D2EC]">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-white">Riphah University</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#02BF8F]" />
            <span>© 2024 All rights reserved.</span>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs font-mono">
            <Link href="/dashboard/admin" className="hover:text-white transition-colors">Admin</Link>
            <Link href="/dashboard/faculty" className="hover:text-white transition-colors">Faculty</Link>
            <Link href="/dashboard/student" className="hover:text-white transition-colors">Student</Link>
            <Link href="/dashboard/department/cs" className="hover:text-white transition-colors">Department</Link>
            <Link href="/dashboard/analytics" className="hover:text-white transition-colors">Analytics</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
