"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/shared/ui/Card";
import { KPICard } from "@/components/shared/ui/KPICard";
import { MetricChart } from "@/components/shared/charts/MetricChart";
import { facultyKPIs, courseEnrollment, gradeDistribution } from "@/data/mock";

export default function FacultyDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {facultyKPIs.map((kpi, index) => (
          <KPICard key={index} {...kpi} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Course Enrollment</CardTitle>
          </CardHeader>
          <CardContent>
            <MetricChart
              data={courseEnrollment}
              xKey="course"
              yKeys={["students"]}
              type="bar"
              height={300}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Grade Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <MetricChart
              data={gradeDistribution}
              xKey="grade"
              yKeys={["count"]}
              type="bar"
              height={300}
            />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Submissions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm text-zinc-500 dark:text-zinc-400 border-b border-zinc-200 dark:border-zinc-800">
                  <th className="pb-3 font-medium">Student</th>
                  <th className="pb-3 font-medium">Course</th>
                  <th className="pb-3 font-medium">Assignment</th>
                  <th className="pb-3 font-medium">Submitted</th>
                  <th className="pb-3 font-medium text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {[
                  { student: "Ali Khan", course: "CS101", assignment: "Lab 5", submitted: "2 hours ago", status: "Pending" },
                  { student: "Sara Ahmed", course: "CS201", assignment: "Project 2", submitted: "5 hours ago", status: "Graded" },
                  { student: "Hassan Ali", course: "CS301", assignment: "Quiz 3", submitted: "1 day ago", status: "Pending" },
                  { student: "Fatima Zahra", course: "CS401", assignment: "Essay", submitted: "2 days ago", status: "Graded" },
                ].map((item, i) => (
                  <tr key={i} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
                    <td className="py-3 text-sm text-zinc-900 dark:text-white">{item.student}</td>
                    <td className="py-3 text-sm text-zinc-600 dark:text-zinc-400">{item.course}</td>
                    <td className="py-3 text-sm text-zinc-600 dark:text-zinc-400">{item.assignment}</td>
                    <td className="py-3 text-sm text-zinc-500 dark:text-zinc-400">{item.submitted}</td>
                    <td className="py-3 text-sm text-right">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        item.status === "Graded"
                          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300"
                          : "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300"
                      }`}>
                        {item.status}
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