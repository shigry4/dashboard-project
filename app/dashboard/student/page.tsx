"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/shared/ui/Card";
import { KPICard } from "@/components/shared/ui/KPICard";
import { MetricChart } from "@/components/shared/charts/MetricChart";
import { DataAsOf } from "@/components/shared/ui/DataAsOf";
import { StoryFlow, studentStorySteps } from "@/components/shared/ui/StoryFlow";
import { studentKPIs, studentGPATrend, coursePerformance } from "@/data/mock";

export default function StudentDashboard() {
  return (
    <div className="space-y-6">
      <DataAsOf date="2024-12-15" className="mb-4" />

      <StoryFlow steps={studentStorySteps} variant="timeline" className="mb-6" />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {studentKPIs.map((kpi, index) => (
          <KPICard key={index} {...kpi} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Grade Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <MetricChart
              data={studentGPATrend}
              xKey="term"
              yKeys={["gpa"]}
              type="area"
              height={300}
              formulaDescription="Tracks your Grade Point Average (GPA) each semester, giving more weight to higher-credit courses."
              formula="Term GPA = Total Grade Points ÷ Total Credit Hours"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Course Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <MetricChart
              data={coursePerformance}
              xKey="course"
              yKeys={["grade"]}
              type="bar"
              height={300}
              formulaDescription="Shows your GPA score for each course based on assignments, midterm, and final exam marks."
              formula="Course GPA = Grade Points from Total Course Marks"
            />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Deadlines</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { title: "CS301 - Final Project", due: "Dec 15, 2024", status: "In Progress" },
                { title: "MATH201 - Problem Set 8", due: "Dec 10, 2024", status: "Not Started" },
                { title: "PHYS101 - Lab Report", due: "Dec 12, 2024", status: "In Progress" },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3.5 rounded-xl bg-[#F3F7FF] border border-[#DFE8F8] dark:bg-[#0F172A] dark:border-[#334155]">
                  <div>
                    <p className="font-semibold text-[#0A1B3D] dark:text-white">{item.title}</p>
                    <p className="font-mono text-xs text-[#56657F] dark:text-[#94A3B8] mt-0.5">Due: {item.due}</p>
                  </div>
                  <span className={`px-2.5 py-1 font-mono text-xs font-medium rounded-full ${
                    item.status === "In Progress"
                      ? "bg-white text-[#0C54CD] border border-[#DFE8F8] dark:bg-[#1E293B] dark:text-[#38BDF8] dark:border-[#334155]"
                      : "bg-white text-[#56657F] border border-[#DFE8F8] dark:bg-[#1E293B] dark:text-[#CBD5E1] dark:border-[#334155]"
                  }`}>
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Weekly Schedule</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { day: "Monday", classes: ["CS301 9:00-10:30", "MATH201 11:00-12:30"] },
                { day: "Tuesday", classes: ["PHYS101 9:00-10:30", "ENG101 14:00-15:30"] },
                { day: "Wednesday", classes: ["CS301 9:00-10:30", "HUM101 11:00-12:30"] },
                { day: "Thursday", classes: ["PHYS101 9:00-10:30", "MATH201 14:00-15:30"] },
                { day: "Friday", classes: ["ENG101 10:00-11:30", "HUM101 13:00-14:30"] },
              ].map((item, i) => (
                <div key={i} className="p-3.5 rounded-xl bg-[#F3F7FF] border border-[#DFE8F8] dark:bg-[#0F172A] dark:border-[#334155]">
                  <p className="font-display font-semibold text-[#0A1B3D] dark:text-white">{item.day}</p>
                  <div className="mt-1 space-y-1">
                    {item.classes.map((cls, j) => (
                      <p key={j} className="font-mono text-xs text-[#56657F] dark:text-[#CBD5E1]">{cls}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}