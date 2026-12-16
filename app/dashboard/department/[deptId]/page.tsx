"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/shared/ui/Card";
import { KPICard } from "@/components/shared/ui/KPICard";
import { MetricChart } from "@/components/shared/charts/MetricChart";
import { DataAsOf } from "@/components/shared/ui/DataAsOf";
import { StoryFlow, departmentStorySteps } from "@/components/shared/ui/StoryFlow";
import { departmentKPIs, enrollmentByProgram, facultyWorkload } from "@/data/mock";

export default function DepartmentPage() {
  const [selectedProgram, setSelectedProgram] = useState<string | null>(null);
  const [selectedFaculty, setSelectedFaculty] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <DataAsOf date="2024-12-15" className="mb-4" />

      <StoryFlow steps={departmentStorySteps} variant="cards" className="mb-6" />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {departmentKPIs.map((kpi, index) => (
          <KPICard key={index} {...kpi} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle>Enrollment by Program</CardTitle>
            {selectedProgram && (
              <button
                type="button"
                onClick={() => setSelectedProgram(null)}
                className="px-3 py-1 rounded-full text-xs font-semibold bg-[#F3F7FF] dark:bg-[#0F172A] border border-[#DFE8F8] dark:border-[#334155] text-[#0C54CD] dark:text-[#38BDF8]"
              >
                Reset
              </button>
            )}
          </CardHeader>
          <CardContent>
            <MetricChart
              data={enrollmentByProgram}
              xKey="program"
              yKeys={["students"]}
              type="pie"
              height={300}
              formulaDescription="Counts active students in each degree program (BS, MS, PhD, Diploma)."
              formula="Program Students = Total Active Students in Program"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle>Faculty Workload</CardTitle>
            {selectedFaculty && (
              <button
                type="button"
                onClick={() => setSelectedFaculty(null)}
                className="px-3 py-1 rounded-full text-xs font-semibold bg-[#F3F7FF] dark:bg-[#0F172A] border border-[#DFE8F8] dark:border-[#334155] text-[#0C54CD] dark:text-[#38BDF8]"
              >
                Reset
              </button>
            )}
          </CardHeader>
          <CardContent>
            <MetricChart
              data={facultyWorkload}
              xKey="faculty"
              yKeys={["courses", "students"]}
              type="bar"
              height={300}
              formulaDescription="Compares how many courses each faculty member teaches and their total students."
              formula="Total Students = Sum of Students Across Taught Courses"
            />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Department Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="p-4 rounded-xl bg-[#F3F7FF] border border-[#DFE8F8] dark:bg-[#0F172A] dark:border-[#334155]">
              <h4 className="font-display font-semibold text-[#0A1B3D] dark:text-white mb-2">Research Output</h4>
              <p className="font-display text-3xl font-extrabold text-[#0C54CD] dark:text-[#38BDF8]">47</p>
              <p className="text-sm text-[#56657F] dark:text-[#94A3B8]">Papers published this year</p>
            </div>
            <div className="p-4 rounded-xl bg-[#F3F7FF] border border-[#DFE8F8] dark:bg-[#0F172A] dark:border-[#334155]">
              <h4 className="font-display font-semibold text-[#0A1B3D] dark:text-white mb-2">Grants Awarded</h4>
              <p className="font-display text-3xl font-extrabold text-[#047857] dark:text-[#34D399]">PKR 12.5M</p>
              <p className="text-sm text-[#56657F] dark:text-[#94A3B8]">Active research grants</p>
            </div>
            <div className="p-4 rounded-xl bg-[#F3F7FF] border border-[#DFE8F8] dark:bg-[#0F172A] dark:border-[#334155]">
              <h4 className="font-display font-semibold text-[#0A1B3D] dark:text-white mb-2">Industry Partnerships</h4>
              <p className="font-display text-3xl font-extrabold text-[#D97706] dark:text-amber-400">14</p>
              <p className="text-sm text-[#56657F] dark:text-[#94A3B8]">Active collaborations</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}