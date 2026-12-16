"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/shared/ui/Card";
import { KPICard } from "@/components/shared/ui/KPICard";
import { MetricChart } from "@/components/shared/charts/MetricChart";
import { DataAsOf } from "@/components/shared/ui/DataAsOf";
import { StoryFlow, facultyStorySteps } from "@/components/shared/ui/StoryFlow";
import { facultyKPIs, courseEnrollment, gradeDistribution } from "@/data/mock";

export default function FacultyDashboard() {
  return (
    <div className="space-y-6">
      <DataAsOf date="2024-12-15" className="mb-4" />

      <StoryFlow steps={facultyStorySteps} variant="timeline" className="mb-6" />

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
              showTimeFilter
              formulaDescription="Counts how many students are currently registered in each of your courses."
              formula="Students = Total Registered − Dropped Students"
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
              type="pie"
              height={300}
              formulaDescription="Shows how many students earned each letter grade (A, B, C, D, F) based on their final score."
              formula="Final Score = Assignments + Midterm + Final Exam"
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
                <tr className="text-left font-mono text-xs uppercase tracking-[0.08em] text-[#56657F] dark:text-[#94A3B8] border-b border-[#DFE8F8] dark:border-[#334155]">
                  <th className="pb-3 font-medium">Student</th>
                  <th className="pb-3 font-medium">Course</th>
                  <th className="pb-3 font-medium">Assignment</th>
                  <th className="pb-3 font-medium">Submitted</th>
                  <th className="pb-3 font-medium text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFE8F8] dark:divide-[#334155]">
                {[
                  { student: "Ali Khan", course: "CS101", assignment: "Lab 5", submitted: "2 hours ago", status: "Pending" },
                  { student: "Sara Ahmed", course: "CS201", assignment: "Project 2", submitted: "5 hours ago", status: "Graded" },
                  { student: "Hassan Ali", course: "CS301", assignment: "Quiz 3", submitted: "1 day ago", status: "Pending" },
                  { student: "Fatima Zahra", course: "CS401", assignment: "Essay", submitted: "2 days ago", status: "Graded" },
                ].map((item, i) => (
                  <tr key={i} className="hover:bg-[#F3F7FF] dark:hover:bg-[#0F172A]/60 transition-colors">
                    <td className="py-3 text-sm font-medium text-[#0A1B3D] dark:text-white">{item.student}</td>
                    <td className="py-3 font-mono text-xs text-[#0C54CD] dark:text-[#38BDF8]">{item.course}</td>
                    <td className="py-3 text-sm text-[#56657F] dark:text-[#CBD5E1]">{item.assignment}</td>
                    <td className="py-3 font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">{item.submitted}</td>
                    <td className="py-3 text-sm text-right">
                      <span className={`px-2.5 py-1 font-mono text-xs font-medium rounded-full ${
                        item.status === "Graded"
                          ? "bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0] dark:bg-emerald-900/30 dark:text-[#34D399] dark:border-emerald-800/50"
                          : "bg-amber-50 text-[#D97706] border border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-800/50"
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