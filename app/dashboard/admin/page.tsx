"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/shared/ui/Card";
import { KPICard } from "@/components/shared/ui/KPICard";
import { MetricChart } from "@/components/shared/charts/MetricChart";
import { ExecutiveBrief } from "@/components/admin/ExecutiveBrief";
import { GlobalFiltersBar, GlobalFocusFilter } from "@/components/admin/GlobalFiltersBar";
import { DataAsOf } from "@/components/shared/ui/DataAsOf";
import { StoryFlow, adminStorySteps } from "@/components/shared/ui/StoryFlow";
import {
  adminKPIs,
  campusDistribution,
  enrollmentTrends,
  facultyDistribution,
  enrollmentForecast,
  actualVsTargetEnrollment,
  needsAttentionItems,
  TOTAL_STUDENTS,
  TOTAL_FACULTY,
  MASTER_DEPARTMENTS,
} from "@/data/mock";

const DEPARTMENT_ROUTE_MAP: Record<string, string> = {
  "Computer Science": "/dashboard/department/cs",
  Engineering: "/dashboard/department/engineering",
  Business: "/dashboard/department/business",
  Medicine: "/dashboard/department/medicine",
  Pharmacy: "/dashboard/department/pharmacy",
};

const ALL_DEPARTMENTS = facultyDistribution.map((d) => String(d.department));
const ALL_CAMPUSES = campusDistribution.map((c) => String(c.campus));
const TOTAL_CAMPUS_STUDENTS = campusDistribution.reduce(
  (sum, item) => sum + Number(item.students || 0),
  0
);

export default function AdminDashboard() {
  const [focus, setFocus] = useState<GlobalFocusFilter>("all");
  const [selectedDept, setSelectedDept] = useState<string | null>(null);
  const [selectedCampuses, setSelectedCampuses] = useState<string[]>([]);
  const [selectedMonth, setSelectedMonth] = useState<{ label: string; students: number } | null>(null);

  const toggleCampus = (campus: string) => {
    setSelectedCampuses((prev) =>
      prev.includes(campus) ? prev.filter((c) => c !== campus) : [...prev, campus]
    );
  };

  const resetAllFilters = () => {
    setFocus("all");
    setSelectedDept(null);
    setSelectedCampuses([]);
    setSelectedMonth(null);
  };

  const campusRatio = useMemo(() => {
    if (selectedCampuses.length === 0 || TOTAL_CAMPUS_STUDENTS === 0) return 1;
    const sum = campusDistribution
      .filter((c) => selectedCampuses.includes(String(c.campus)))
      .reduce((acc, c) => acc + Number(c.students || 0), 0);
    return sum / TOTAL_CAMPUS_STUDENTS;
  }, [selectedCampuses]);

  const deptRatio = useMemo(() => {
    if (!selectedDept || TOTAL_FACULTY === 0) return 1;
    const deptRow = facultyDistribution.find((d) => String(d.department) === selectedDept);
    return deptRow ? Number(deptRow.faculty) / TOTAL_FACULTY : 0.15;
  }, [selectedDept]);

  const combinedRatio = campusRatio * deptRatio;

  const filteredKPIs = useMemo(() => {
    const baseStudents = TOTAL_STUDENTS;
    const baseFaculty = TOTAL_FACULTY;
    const studentsVal = Math.max(40, Math.round(baseStudents * combinedRatio));
    const facultyVal = Math.max(5, Math.round(baseFaculty * combinedRatio));
    const deptCount = selectedDept ? 1 : MASTER_DEPARTMENTS.length;
    const campusCount = selectedCampuses.length > 0 ? selectedCampuses.length : 5;

    const allCards = [
      { ...adminKPIs[0], value: studentsVal.toLocaleString() },
      { ...adminKPIs[1], value: facultyVal.toLocaleString() },
      { ...adminKPIs[2], value: String(deptCount) },
      { ...adminKPIs[3], value: String(campusCount) },
    ];

    if (focus === "active_faculty") {
      return [allCards[1], allCards[2], allCards[3], allCards[0]];
    }
    return allCards;
  }, [combinedRatio, focus, selectedDept, selectedCampuses.length]);

  const displayedEnrollmentTrends = useMemo(() => {
    if (combinedRatio === 1) return enrollmentTrends;
    return enrollmentTrends.map((point) => ({
      ...point,
      students: Math.max(40, Math.round(Number(point.students) * combinedRatio)),
    }));
  }, [combinedRatio]);

  const displayedFacultyDistribution = useMemo(() => {
    const base = selectedDept
      ? facultyDistribution.filter((d) => String(d.department) === selectedDept)
      : facultyDistribution;
    if (campusRatio === 1) return base;
    return base.map((d) => ({
      ...d,
      faculty: Math.max(2, Math.round(Number(d.faculty) * campusRatio)),
    }));
  }, [campusRatio, selectedDept]);

  const displayedNeedsAttention = useMemo(() => {
    if (!selectedDept) return needsAttentionItems;
    return needsAttentionItems.filter(
      (item) =>
        item.department.toLowerCase().includes(selectedDept.toLowerCase()) ||
        selectedDept.toLowerCase().includes(item.department.toLowerCase())
    );
  }, [selectedDept]);

  const displayedForecast = useMemo(() => {
    if (combinedRatio === 1) return enrollmentForecast;
    return enrollmentForecast.map((point) => ({
      ...point,
      low: Math.max(20, Math.round(Number(point.low) * combinedRatio)),
      projected: Math.max(25, Math.round(Number(point.projected) * combinedRatio)),
      high: Math.max(30, Math.round(Number(point.high) * combinedRatio)),
    }));
  }, [combinedRatio]);

  const displayedActualVsTarget = useMemo(() => {
    const base = selectedDept
      ? actualVsTargetEnrollment.filter((d) =>
          String(d.dept).toLowerCase().includes(selectedDept.toLowerCase().slice(0, 4))
        )
      : actualVsTargetEnrollment;
    if (campusRatio === 1) return base;
    return base.map((d) => ({
      ...d,
      actual: Math.max(20, Math.round(Number(d.actual) * campusRatio)),
      target: Math.max(20, Math.round(Number(d.target) * campusRatio)),
    }));
  }, [campusRatio, selectedDept]);

  const deptDetailHref = selectedDept ? DEPARTMENT_ROUTE_MAP[selectedDept] : undefined;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#0C54CD] dark:text-[#38BDF8]">
          1. How are we doing?
        </span>
        <Link
          href="/dashboard/analytics"
          className="text-xs font-semibold text-[#0C54CD] dark:text-[#38BDF8] hover:underline"
        >
          Deep-dive in Analytics →
        </Link>
      </div>

      <ExecutiveBrief />

      <DataAsOf date="2024-12-15" className="mb-4" />

      <StoryFlow steps={adminStorySteps} variant="timeline" className="mb-6" />

      <GlobalFiltersBar
        focus={focus}
        onFocusChange={setFocus}
        department={selectedDept}
        onDepartmentChange={setSelectedDept}
        departments={ALL_DEPARTMENTS}
        campuses={ALL_CAMPUSES}
        selectedCampuses={selectedCampuses}
        onToggleCampus={toggleCampus}
        onResetAll={resetAllFilters}
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {filteredKPIs.map((kpi) => (
          <KPICard key={kpi.label} {...kpi} />
        ))}
      </div>

      <div className="flex items-center justify-between gap-2 pt-1">
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#0C54CD] dark:text-[#38BDF8]">
          2. Is it normal? &amp; 3. Why is it happening?
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle>
                {selectedDept
                  ? `${selectedDept} enrollment grew steadily this year`
                  : "Enrollment grew every month this year"}
              </CardTitle>
              <p className="text-xs text-[#56657F] dark:text-[#94A3B8] mt-0.5">
                {selectedDept
                  ? `Filtered by ${selectedDept} • Click any month for details`
                  : "Click a bar in Faculty Distribution to filter by department"}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {selectedDept && deptDetailHref && (
                <Link
                  href={deptDetailHref}
                  className="px-3 py-1 rounded-full text-xs font-semibold bg-[#F3F7FF] dark:bg-[#0F172A] border border-[#DFE8F8] dark:border-[#334155] text-[#0C54CD] dark:text-[#38BDF8] hover:border-[#0C54CD]/50 transition-colors"
                >
                  Open {selectedDept} →
                </Link>
              )}
              {selectedMonth && (
                <button
                  type="button"
                  onClick={() => setSelectedMonth(null)}
                  className="px-3 py-1 rounded-full text-xs font-semibold bg-[#F3F7FF] dark:bg-[#0F172A] border border-[#DFE8F8] dark:border-[#334155] text-[#0C54CD] dark:text-[#38BDF8]"
                >
                  Reset
                </button>
              )}
              {selectedDept && (
                <button
                  type="button"
                  onClick={() => setSelectedDept(null)}
                  className="px-3 py-1 rounded-full text-xs font-semibold bg-[#0C54CD] text-white hover:bg-[#0A3F9E] transition-colors"
                >
                  Clear filter
                </button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <MetricChart
              data={displayedEnrollmentTrends}
              xKey="month"
              yKeys={["students"]}
              type="area"
              height={300}
              showTimeFilter
              onDataPointClick={(payload) => {
                const label = String(payload.month ?? "");
                const students = Number(payload.students ?? 0);
                if (label) {
                  setSelectedMonth((prev) =>
                    prev?.label === label ? null : { label, students }
                  );
                }
              }}
              formulaDescription="Shows how total active student enrollment grows month by month."
              formula="Monthly Total = Active Enrolled Students at Month End"
            />
            {selectedMonth && (
              <div className="mt-3 flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-[#F3F7FF] dark:bg-[#0F172A] border border-[#DFE8F8] dark:border-[#334155] text-xs">
                <span className="text-[#0A1B3D] dark:text-white font-medium">
                  Selected period:{" "}
                  <span className="font-mono font-bold text-[#0C54CD] dark:text-[#38BDF8]">
                    {selectedMonth.label}
                  </span>{" "}
                  — {selectedMonth.students.toLocaleString()} students
                  {selectedDept ? ` (${selectedDept})` : ""}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedMonth(null)}
                  className="text-[#56657F] dark:text-[#94A3B8] hover:text-[#0A1B3D] dark:hover:text-white font-mono"
                >
                  Dismiss
                </button>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle>Engineering and CS lead university faculty headcount</CardTitle>
              <p className="text-xs text-[#56657F] dark:text-[#94A3B8] mt-0.5">
                {selectedDept
                  ? `Selected: ${selectedDept} (click again to reset)`
                  : "Click any department bar to filter Enrollment Trends & Activity"}
              </p>
            </div>
            {selectedDept && (
              <button
                type="button"
                onClick={() => setSelectedDept(null)}
                className="px-3 py-1 rounded-full text-xs font-semibold bg-[#F3F7FF] dark:bg-[#0F172A] border border-[#DFE8F8] dark:border-[#334155] text-[#0C54CD] dark:text-[#38BDF8]"
              >
                Reset
              </button>
            )}
          </CardHeader>
          <CardContent>
            <MetricChart
              data={displayedFacultyDistribution}
              xKey="department"
              yKeys={["faculty"]}
              type="bar"
              height={300}
              selectedValue={selectedDept}
              onDataPointClick={(payload) => {
                const dept = String(payload.department ?? "");
                if (dept) {
                  setSelectedDept((prev) => (prev === dept ? null : dept));
                }
              }}
              formulaDescription="Shows how many active teachers and professors work in each department."
              formula="Faculty Count = Full-Time + Visiting Faculty per Department"
            />
          </CardContent>
        </Card>
      </div>

      <div className="flex items-center justify-between gap-2 pt-1">
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#0C54CD] dark:text-[#38BDF8]">
          4. Where is it heading &amp; what do we do?
        </span>
        <Link
          href="/dashboard/admin/departments"
          className="text-xs font-semibold text-[#0C54CD] dark:text-[#38BDF8] hover:underline"
        >
          Review all departments →
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>2025 Enrollment Forecast (Projected &amp; Range)</CardTitle>
            <p className="text-xs text-[#56657F] dark:text-[#94A3B8] mt-0.5">
              Low, projected, and high enrollment range for the next 4 quarters
            </p>
          </CardHeader>
          <CardContent>
            <MetricChart
              data={displayedForecast}
              xKey="period"
              yKeys={["low", "projected", "high"]}
              type="area"
              height={280}
              colors={["#94A3B8", "#0C54CD", "#02BF8F"]}
              formulaDescription="Projects quarterly enrollment using current admissions velocity and retention."
              formula="Projected = Prior Quarter × (1 + Growth Rate)"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Engineering and CS exceed enrollment targets</CardTitle>
            <p className="text-xs text-[#56657F] dark:text-[#94A3B8] mt-0.5">
              Actual vs target enrollment by department
            </p>
          </CardHeader>
          <CardContent>
            <MetricChart
              data={displayedActualVsTarget}
              xKey="dept"
              yKeys={["actual", "target"]}
              type="bar"
              height={280}
              colors={["#0C54CD", "#94A3B8"]}
              formulaDescription="Compares current active enrollment against each department's annual target."
              formula="Variance = Actual Enrolled − Target Seats"
            />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <CardTitle>
              {selectedDept ? `Needs Attention — ${selectedDept}` : "Needs Attention"}
            </CardTitle>
            <p className="text-xs text-[#56657F] dark:text-[#94A3B8] mt-0.5">
              Priority items requiring action or monitoring
            </p>
          </div>
          {selectedDept && (
            <button
              type="button"
              onClick={() => setSelectedDept(null)}
              className="text-xs font-semibold text-[#0C54CD] dark:text-[#38BDF8] hover:underline"
            >
              Show all items
            </button>
          )}
        </CardHeader>
        <CardContent>
          <div className="divide-y divide-[#DFE8F8] dark:divide-[#334155]">
            {displayedNeedsAttention.map((item) => (
              <div
                key={item.id}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full border font-mono text-[10px] uppercase tracking-[0.08em] font-semibold shrink-0 ${
                      item.severity === "act"
                        ? "bg-red-50 text-[#DC2626] border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800/50"
                        : "bg-amber-50 text-[#D97706] border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-800/50"
                    }`}
                  >
                    {item.severity === "act" ? "Act" : "Watch"}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#0A1B3D] dark:text-white">
                      {item.department} — <span className="font-normal text-[#56657F] dark:text-[#CBD5E1]">{item.issue}</span>
                    </p>
                    <p className="text-xs text-[#56657F] dark:text-[#94A3B8] mt-0.5">
                      Next step: {item.action}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-full bg-[#F3F7FF] dark:bg-[#0F172A] border border-[#DFE8F8] dark:border-[#334155] text-[#0A1B3D] dark:text-white">
                    {item.metric}
                  </span>
                  <Link
                    href={item.href}
                    className="text-xs font-semibold text-[#0C54CD] dark:text-[#38BDF8] hover:underline"
                  >
                    Open →
                  </Link>
                </div>
              </div>
            ))}
          </div>
          {displayedNeedsAttention.length === 0 && (
            <p className="py-6 text-center text-sm text-[#56657F] dark:text-[#94A3B8]">
              No attention items for {selectedDept}.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
