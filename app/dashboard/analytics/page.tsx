"use client";

import { useMemo, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/shared/ui/Card";
import { KPICard } from "@/components/shared/ui/KPICard";
import { MetricChart } from "@/components/shared/charts/MetricChart";
import { DataAsOf } from "@/components/shared/ui/DataAsOf";
import { GlobalFiltersBar, GlobalFocusFilter } from "@/components/admin/GlobalFiltersBar";
import { StoryFlow, analyticsStorySteps } from "@/components/shared/ui/StoryFlow";
import {
  analyticsKPIs,
  enrollment5Years,
  departmentComparison,
  genderDistribution,
  campusDistribution,
  academicPerformance,
  financialOverview,
  retentionByCampus,
  graduationByDepartment,
  TOTAL_STUDENTS,
} from "@/data/mock";

const ALL_DEPARTMENTS = departmentComparison.map((d) => String(d.dept));
const ALL_CAMPUSES = campusDistribution.map((c) => String(c.campus));
const TOTAL_DEPT_STUDENTS = departmentComparison.reduce(
  (sum, d) => sum + Number(d.students || 0),
  0
);
const TOTAL_CAMPUS_STUDENTS = campusDistribution.reduce(
  (sum, c) => sum + Number(c.students || 0),
  0
);

export default function AnalyticsDashboard() {
  const [focus, setFocus] = useState<GlobalFocusFilter>("all");
  const [selectedDept, setSelectedDept] = useState<string | null>(null);
  const [selectedCampuses, setSelectedCampuses] = useState<string[]>([]);

  const toggleCampus = (campus: string) => {
    setSelectedCampuses((prev) =>
      prev.includes(campus) ? prev.filter((c) => c !== campus) : [...prev, campus]
    );
  };

  const resetAllFilters = () => {
    setFocus("all");
    setSelectedDept(null);
    setSelectedCampuses([]);
  };

  const campusRatio = useMemo(() => {
    if (selectedCampuses.length === 0 || TOTAL_CAMPUS_STUDENTS === 0) return 1;
    const sum = campusDistribution
      .filter((c) => selectedCampuses.includes(String(c.campus)))
      .reduce((acc, c) => acc + Number(c.students || 0), 0);
    return sum / TOTAL_CAMPUS_STUDENTS;
  }, [selectedCampuses]);

  const deptRatio = useMemo(() => {
    if (!selectedDept || TOTAL_DEPT_STUDENTS === 0) return 1;
    const row = departmentComparison.find((d) => String(d.dept) === selectedDept);
    return row ? Number(row.students) / TOTAL_DEPT_STUDENTS : 0.2;
  }, [selectedDept]);

  const combinedRatio = campusRatio * deptRatio;

  const filteredKPIs = useMemo(() => {
    const scaledEnrollment = Math.max(50, Math.round(TOTAL_STUDENTS * combinedRatio));
    const cards = [
      { ...analyticsKPIs[0], value: scaledEnrollment.toLocaleString() },
      analyticsKPIs[1],
      analyticsKPIs[2],
      analyticsKPIs[3],
    ];
    if (focus === "active_faculty") {
      return [cards[3], cards[0], cards[1], cards[2]];
    }
    return cards;
  }, [combinedRatio, focus]);

  const displayedEnrollment5Years = useMemo(() => {
    if (combinedRatio === 1) return enrollment5Years;
    return enrollment5Years.map((row) => ({
      ...row,
      undergraduate: Math.max(20, Math.round(Number(row.undergraduate) * combinedRatio)),
      graduate: Math.max(10, Math.round(Number(row.graduate) * combinedRatio)),
      phd: Math.max(5, Math.round(Number(row.phd) * combinedRatio)),
    }));
  }, [combinedRatio]);

  const displayedDeptComparison = useMemo(() => {
    const base = selectedDept
      ? departmentComparison.filter((d) => String(d.dept) === selectedDept)
      : departmentComparison;
    if (campusRatio === 1) return base;
    return base.map((d) => ({
      ...d,
      students: Math.max(20, Math.round(Number(d.students) * campusRatio)),
      faculty: Math.max(2, Math.round(Number(d.faculty) * campusRatio)),
    }));
  }, [campusRatio, selectedDept]);

  const displayedGender = useMemo(() => {
    if (combinedRatio === 1) return genderDistribution;
    return genderDistribution.map((g) => ({
      ...g,
      count: Math.max(10, Math.round(Number(g.count) * combinedRatio)),
    }));
  }, [combinedRatio]);

  const displayedCampuses = useMemo(() => {
    const base =
      selectedCampuses.length > 0
        ? campusDistribution.filter((c) => selectedCampuses.includes(String(c.campus)))
        : campusDistribution;
    if (deptRatio === 1) return base;
    return base.map((c) => ({
      ...c,
      students: Math.max(20, Math.round(Number(c.students) * deptRatio)),
    }));
  }, [deptRatio, selectedCampuses]);

  const displayedAcademicPerf = useMemo(() => {
    if (!selectedDept) return academicPerformance;
    return academicPerformance.filter((d) => String(d.dept) === selectedDept);
  }, [selectedDept]);

  const displayedFinancial = useMemo(() => {
    if (combinedRatio === 1) return financialOverview;
    return financialOverview.map((f) => ({
      ...f,
      amount: Math.max(5, Math.round(Number(f.amount) * combinedRatio)),
    }));
  }, [combinedRatio]);

  const displayedRetentionByCampus = useMemo(() => {
    if (selectedCampuses.length === 0) return retentionByCampus;
    return retentionByCampus.filter((c) => selectedCampuses.includes(String(c.campus)));
  }, [selectedCampuses]);

  const displayedGraduationByDept = useMemo(() => {
    if (!selectedDept) return graduationByDepartment;
    return graduationByDepartment.filter((d) => String(d.dept) === selectedDept);
  }, [selectedDept]);

  return (
    <div className="space-y-6">
      <DataAsOf date="2024-12-15" className="mb-4" />

      <StoryFlow steps={analyticsStorySteps} variant="cards" className="mb-6" />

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

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>
              {selectedDept ? `Enrollment Trends (5 Years) — ${selectedDept}` : "Enrollment Trends (5 Years)"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <MetricChart
              data={displayedEnrollment5Years}
              xKey="year"
              yKeys={["undergraduate", "graduate", "phd"]}
              type="area"
              height={350}
              colors={["#0C54CD", "#02BF8F", "#37DE68"]}
              formulaDescription="Tracks total Fall enrollment each year split into Undergraduate, Graduate, and PhD students."
              formula="Yearly Total = Undergraduate + Graduate + PhD Students"
            />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle>Department Comparison</CardTitle>
              <p className="text-xs text-[#56657F] dark:text-[#94A3B8] mt-0.5">
                {selectedDept ? `Filtered: ${selectedDept}` : "Click a bar to filter by department"}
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
              data={displayedDeptComparison}
              xKey="dept"
              yKeys={["students", "faculty"]}
              type="bar"
              height={300}
              selectedValue={selectedDept}
              onDataPointClick={(payload) => {
                const dept = String(payload.dept ?? "");
                if (dept) {
                  setSelectedDept((prev) => (prev === dept ? null : dept));
                }
              }}
              formulaDescription="Compares total active students and faculty members side by side for each department."
              formula="Department Size = Active Students & Active Faculty"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Gender Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <MetricChart
              data={displayedGender}
              xKey="category"
              yKeys={["count"]}
              type="pie"
              height={300}
              colors={["#0C54CD", "#02BF8F"]}
              formulaDescription="Breaks down the active student body by gender."
              formula="Count = Active Students per Gender Group"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle>Campus Distribution</CardTitle>
              <p className="text-xs text-[#56657F] dark:text-[#94A3B8] mt-0.5">
                {selectedCampuses.length > 0
                  ? `Filtered: ${selectedCampuses.join(", ")}`
                  : "Click a bar to filter by campus"}
              </p>
            </div>
            {selectedCampuses.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedCampuses([])}
                className="px-3 py-1 rounded-full text-xs font-semibold bg-[#F3F7FF] dark:bg-[#0F172A] border border-[#DFE8F8] dark:border-[#334155] text-[#0C54CD] dark:text-[#38BDF8]"
              >
                Reset
              </button>
            )}
          </CardHeader>
          <CardContent>
            <MetricChart
              data={displayedCampuses}
              xKey="campus"
              yKeys={["students"]}
              type="bar"
              height={300}
              onDataPointClick={(payload) => {
                const campus = String(payload.campus ?? "");
                if (campus) {
                  toggleCampus(campus);
                }
              }}
              formulaDescription="Counts how many active students are studying at each university campus."
              formula="Campus Total = Active Students Enrolled at Campus"
            />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Academic Performance by Department</CardTitle>
          </CardHeader>
          <CardContent>
            <MetricChart
              data={displayedAcademicPerf}
              xKey="dept"
              yKeys={["avgGPA", "passRate"]}
              type="line"
              height={300}
              formulaDescription="Shows each department's average student GPA alongside the percentage of students who passed."
              formula="Pass Rate = (Passed Students ÷ Total Graded) × 100%"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Financial Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <MetricChart
              data={displayedFinancial}
              xKey="category"
              yKeys={["amount"]}
              type="pie"
              height={300}
              showTimeFilter
              colors={["#0C54CD", "#02BF8F", "#37DE68", "#7C3AED", "#D97706"]}
              formulaDescription="Shows annual university funding (in PKR Millions) across each revenue source."
              formula="Total Funding = Sum of PKR Millions per Category"
            />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Islamabad leads campus retention at 94.2%</CardTitle>
          </CardHeader>
          <CardContent>
            <MetricChart
              data={displayedRetentionByCampus}
              xKey="campus"
              yKeys={["retention"]}
              type="bar"
              height={300}
              colors={["#02BF8F"]}
              formulaDescription="Percentage of first-year students returning for their second year at each campus."
              formula="Retention Rate = (Returning Students ÷ Prior Year Cohort) × 100%"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Medicine and CS lead on-time graduation rates</CardTitle>
          </CardHeader>
          <CardContent>
            <MetricChart
              data={displayedGraduationByDept}
              xKey="dept"
              yKeys={["rate"]}
              type="bar"
              height={300}
              colors={["#0C54CD"]}
              formulaDescription="Percentage of students graduating on schedule in each department."
              formula="Graduation Rate = (On-Time Graduates ÷ Cohort Size) × 100%"
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
