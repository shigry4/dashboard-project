"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/shared/ui/Card";
import { KPICard } from "@/components/shared/ui/KPICard";
import { MetricChart } from "@/components/shared/charts/MetricChart";
import { facultyWorkload } from "@/data/mock";

const deptFacultyList = [
  { name: "Dr. Sarah Ahmed", designation: "Associate Professor", courses: "CS301, CS401, CS450", office: "CS-301", status: "Active" },
  { name: "Dr. Hassan Raza", designation: "Department Head", courses: "CS499, CS410", office: "CS-101", status: "Active" },
  { name: "Dr. Fatima Noor", designation: "Assistant Professor", courses: "CS201, CS350", office: "CS-205", status: "Active" },
  { name: "Dr. Usman Ali", designation: "Lecturer", courses: "CS101, CS102", office: "CS-112", status: "Active" },
];

export default function DepartmentFacultyPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <KPICard
          label="Total Faculty"
          value="28"
          change="+2"
          trend="up"
          formula="Active full-time and visiting faculty in this department."
          periodLabel="vs Fall 2024"
          source="HR Faculty Roster"
          target="Target: 26"
          status="on_track"
        />
        <KPICard
          label="Avg Course Load"
          value="3.3"
          change="0"
          trend="neutral"
          formula="Total assigned course sections divided by active faculty count."
          periodLabel="courses/faculty"
          source="Department Timetable"
          target="Target: 3–4"
          status="on_track"
        />
        <KPICard
          label="PhD Qualified"
          value="82%"
          change="+4%"
          trend="up"
          formula="Faculty holding a PhD divided by total department faculty × 100%."
          periodLabel="vs last year"
          source="HR Faculty Roster"
          target="Target: ≥ 75%"
          status="on_track"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Faculty Teaching Load</CardTitle>
        </CardHeader>
        <CardContent>
          <MetricChart
            data={facultyWorkload}
            xKey="faculty"
            yKeys={["courses", "students"]}
            type="bar"
            height={280}
            formulaDescription="Compares assigned courses and total enrolled students per faculty member."
            formula="Total Students = Sum of Students Across Taught Courses"
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Department Faculty Directory</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left font-mono text-xs uppercase tracking-[0.08em] text-[#56657F] dark:text-[#94A3B8] border-b border-[#DFE8F8] dark:border-[#334155]">
                  <th className="pb-3 font-medium">Name</th>
                  <th className="pb-3 font-medium">Designation</th>
                  <th className="pb-3 font-medium">Courses</th>
                  <th className="pb-3 font-medium">Office</th>
                  <th className="pb-3 font-medium text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFE8F8] dark:divide-[#334155]">
                {deptFacultyList.map((f) => (
                  <tr key={f.name} className="hover:bg-[#F3F7FF] dark:hover:bg-[#0F172A]/60">
                    <td className="py-3 text-sm font-medium text-[#0A1B3D] dark:text-white">{f.name}</td>
                    <td className="py-3 text-sm text-[#56657F] dark:text-[#CBD5E1]">{f.designation}</td>
                    <td className="py-3 font-mono text-xs text-[#0C54CD] dark:text-[#38BDF8]">{f.courses}</td>
                    <td className="py-3 font-mono text-xs text-[#56657F] dark:text-[#94A3B8]">{f.office}</td>
                    <td className="py-3 text-right">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#ECFDF5] text-[#047857] dark:bg-emerald-900/30 dark:text-[#34D399]">
                        {f.status}
                      </span>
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
