"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/shared/ui/Card";
import { KPICard } from "@/components/shared/ui/KPICard";
import { PageHeader } from "@/components/shared/ui/PageHeader";
import {
  studentProgressKPIs,
  studentRequirements,
  ProgressRequirement,
} from "@/data/mock/sections";

export default function StudentProgress() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Academic Progress"
        description="Track your degree requirements and graduation progress"
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {studentProgressKPIs.map((kpi, index) => (
          <KPICard key={index} {...kpi} />
        ))}
      </div>

      {/* Progress Bars */}
      <Card>
        <CardHeader>
          <CardTitle>Degree Requirements</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-5">
            {studentRequirements.map((req) => {
              const percentage = Math.round((req.completed / req.required) * 100);
              const getColor = (p: number) => {
                if (p === 100) return "bg-green-500";
                if (p >= 75) return "bg-blue-500";
                if (p >= 50) return "bg-amber-500";
                return "bg-red-500";
              };
              return (
                <div key={req.id}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-[#0A1B3D] dark:text-white">{req.label}</span>
                    <span className="font-mono text-sm text-[#56657F] dark:text-[#94A3B8]">
                      {req.completed} / {req.required} ({percentage}%)
                    </span>
                  </div>
                  <div className="h-3 bg-zinc-200 dark:bg-zinc-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${getColor(percentage)}`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Remaining Requirements */}
      <Card>
        <CardHeader>
          <CardTitle>Courses Needed to Graduate</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {studentRequirements
              .filter((req) => req.completed < req.required)
              .map((req) => {
                const remaining = req.required - req.completed;
                return (
                  <div key={req.id} className="flex items-center justify-between p-3.5 rounded-xl bg-[#F3F7FF] border border-[#DFE8F8] dark:bg-[#0F172A] dark:border-[#334155]">
                    <div>
                      <p className="font-semibold text-[#0A1B3D] dark:text-white">{req.label}</p>
                      <p className="text-sm text-[#56657F] dark:text-[#94A3B8] mt-0.5">
                        {remaining} course{remaining !== 1 ? "s" : ""} remaining
                      </p>
                    </div>
                    <span className="px-2.5 py-1 font-mono text-xs font-medium rounded-full bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-800/50">
                      In Progress
                    </span>
                  </div>
                );
              })}
          </div>
        </CardContent>
      </Card>

      {/* Timeline */}
      <Card>
        <CardHeader>
          <CardTitle>Academic Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { term: "Fall 2022", status: "completed", courses: 5, gpa: 3.2 },
              { term: "Spring 2023", status: "completed", courses: 5, gpa: 3.4 },
              { term: "Fall 2023", status: "completed", courses: 6, gpa: 3.55 },
              { term: "Spring 2024", status: "completed", courses: 5, gpa: 3.67 },
              { term: "Fall 2024", status: "current", courses: 5, gpa: null },
            ].map((term, i) => (
              <div key={term.term} className="flex items-center gap-4">
                <div className="relative flex-shrink-0 w-8">
                  <div className={`w-3 h-3 rounded-full border-2 ${
                    term.status === "completed" ? "bg-green-500 border-green-500" :
                    term.status === "current" ? "bg-primary-500 border-primary-500" :
                    "border-zinc-300 dark:border-zinc-600"
                  }`} />
                  {i < 4 && (
                    <div className="absolute left-1.5 top-3 w-0.5 h-16 bg-zinc-200 dark:bg-zinc-700" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-[#0A1B3D] dark:text-white">{term.term}</p>
                  <p className="text-sm text-[#56657F] dark:text-[#94A3B8]">
                    {term.courses} courses {term.gpa ? `· Term GPA: ${term.gpa}` : "· In Progress"}
                  </p>
                </div>
                {term.status === "current" && (
                  <span className="px-2.5 py-1 font-mono text-xs font-medium rounded-full bg-primary-50 text-primary-700 border border-primary-200 dark:bg-primary-900/30 dark:text-primary-300 dark:border-primary-800/50">
                    Current
                  </span>
                )}
                {term.status === "completed" && (
                  <span className="px-2.5 py-1 font-mono text-xs font-medium rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-800/50">
                    Completed
                  </span>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}