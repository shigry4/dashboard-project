"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/shared/ui/Card";
import { KPICard } from "@/components/shared/ui/KPICard";
import { MetricChart } from "@/components/shared/charts/MetricChart";
import { enrollmentByProgram, mockStudents } from "@/data/mock";

export default function DepartmentStudentsPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <KPICard
          label="Enrolled Students"
          value="1,247"
          change="+87"
          trend="up"
          formula="Active students enrolled across BS, MS, and PhD programs."
          periodLabel="vs Fall 2024"
          source="Registrar Enrollment DB"
          target="Target: 1,200"
          status="on_track"
        />
        <KPICard
          label="Avg CGPA"
          value="3.48"
          change="+0.06"
          trend="up"
          formula="Mean cumulative GPA of all active students in the department."
          periodLabel="vs Spring 2024"
          source="Controller of Examinations"
          target="Target: ≥ 3.30"
          status="on_track"
        />
        <KPICard
          label="Retention Rate"
          value="93.4%"
          change="+1.1%"
          trend="up"
          formula="Department students continuing from Year 1 to Year 2 × 100%."
          periodLabel="vs 2023 cohort"
          source="Institutional Research"
          target="Target: ≥ 90%"
          status="on_track"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Students by Degree Program</CardTitle>
        </CardHeader>
        <CardContent>
          <MetricChart
            data={enrollmentByProgram}
            xKey="program"
            yKeys={["students"]}
            type="pie"
            height={300}
            formulaDescription="Breaks down active department students across degree programs."
            formula="Program Students = Total Active Students in Program"
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Student Roster Sample</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left font-mono text-xs uppercase tracking-[0.08em] text-[#56657F] dark:text-[#94A3B8] border-b border-[#DFE8F8] dark:border-[#334155]">
                  <th className="pb-3 font-medium">Student ID</th>
                  <th className="pb-3 font-medium">Program</th>
                  <th className="pb-3 font-medium">Semester</th>
                  <th className="pb-3 font-medium text-right">CGPA</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFE8F8] dark:divide-[#334155]">
                {mockStudents.map((s) => (
                  <tr key={s.id} className="hover:bg-[#F3F7FF] dark:hover:bg-[#0F172A]/60">
                    <td className="py-3 font-mono text-xs font-semibold text-[#0C54CD] dark:text-[#38BDF8]">{s.studentId}</td>
                    <td className="py-3 text-sm text-[#0A1B3D] dark:text-white">{s.program}</td>
                    <td className="py-3 font-mono text-xs text-[#56657F] dark:text-[#CBD5E1]">Sem {s.semester}</td>
                    <td className="py-3 font-mono text-xs font-semibold text-[#047857] dark:text-[#34D399] text-right">{s.cgpa.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
