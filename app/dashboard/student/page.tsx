"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/shared/ui/Card";
import { KPICard } from "@/components/shared/ui/KPICard";
import { MetricChart } from "@/components/shared/charts/MetricChart";
import { studentKPIs, studentGPATrend, coursePerformance } from "@/data/mock";

export default function StudentDashboard() {
  return (
    <div className="space-y-6">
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
              type="line"
              height={300}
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
                <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-zinc-50 dark:bg-zinc-800/50">
                  <div>
                    <p className="font-medium text-zinc-900 dark:text-white">{item.title}</p>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">Due: {item.due}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    item.status === "In Progress"
                      ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300"
                      : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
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
                <div key={i} className="p-3 rounded-lg bg-zinc-50 dark:bg-zinc-800/50">
                  <p className="font-medium text-zinc-900 dark:text-white">{item.day}</p>
                  <div className="mt-1 space-y-1">
                    {item.classes.map((cls, j) => (
                      <p key={j} className="text-sm text-zinc-600 dark:text-zinc-400">{cls}</p>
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