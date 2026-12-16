"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/shared/ui/Card";
import { KPICard } from "@/components/shared/ui/KPICard";
import { MetricChart } from "@/components/shared/charts/MetricChart";
import { courseEnrollment, mockCourses } from "@/data/mock";

export default function DepartmentCoursesPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <KPICard
          label="Active Courses"
          value="42"
          change="+3"
          trend="up"
          formula="Courses offered by this department in the current semester."
          periodLabel="vs Spring 2024"
          source="Department Catalog"
          target="Target: 40"
          status="on_track"
        />
        <KPICard
          label="Avg Class Size"
          value="38"
          change="+2"
          trend="up"
          formula="Total course registrations divided by active course sections."
          periodLabel="students/section"
          source="Registrar Enrollment DB"
          target="Target: ≤ 45"
          status="on_track"
        />
        <KPICard
          label="Lab Sections"
          value="16"
          change="+1"
          trend="up"
          formula="Scheduled hands-on laboratory sections this term."
          periodLabel="vs Spring 2024"
          source="Department Timetable"
          target="Target: 15"
          status="on_track"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Course Enrollment Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <MetricChart
            data={courseEnrollment}
            xKey="course"
            yKeys={["students"]}
            type="bar"
            height={280}
            formulaDescription="Shows active student registrations per offered course."
            formula="Students = Total Registered − Dropped Students"
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Course Catalog</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left font-mono text-xs uppercase tracking-[0.08em] text-[#56657F] dark:text-[#94A3B8] border-b border-[#DFE8F8] dark:border-[#334155]">
                  <th className="pb-3 font-medium">Code</th>
                  <th className="pb-3 font-medium">Course Name</th>
                  <th className="pb-3 font-medium">Credits</th>
                  <th className="pb-3 font-medium text-right">Enrolled / Cap</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFE8F8] dark:divide-[#334155]">
                {mockCourses.map((c) => (
                  <tr key={c.id} className="hover:bg-[#F3F7FF] dark:hover:bg-[#0F172A]/60">
                    <td className="py-3 font-mono text-xs font-semibold text-[#0C54CD] dark:text-[#38BDF8]">{c.code}</td>
                    <td className="py-3 text-sm font-medium text-[#0A1B3D] dark:text-white">{c.name}</td>
                    <td className="py-3 font-mono text-xs text-[#56657F] dark:text-[#CBD5E1]">{c.credits} cr</td>
                    <td className="py-3 font-mono text-xs text-[#56657F] dark:text-[#CBD5E1] text-right">
                      {c.enrolled} / {c.capacity}
                    </td>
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
