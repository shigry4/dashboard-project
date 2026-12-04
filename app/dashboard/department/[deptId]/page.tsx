"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/shared/ui/Card";
import { KPICard } from "@/components/shared/ui/KPICard";
import { MetricChart } from "@/components/shared/charts/MetricChart";
import { departmentKPIs, enrollmentByProgram, facultyWorkload } from "@/data/mock";

export default function DepartmentPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {departmentKPIs.map((kpi, index) => (
          <KPICard key={index} {...kpi} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Enrollment by Program</CardTitle>
          </CardHeader>
          <CardContent>
            <MetricChart
              data={enrollmentByProgram}
              xKey="program"
              yKeys={["students"]}
              type="bar"
              height={300}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Faculty Workload</CardTitle>
          </CardHeader>
          <CardContent>
            <MetricChart
              data={facultyWorkload}
              xKey="faculty"
              yKeys={["courses", "students"]}
              type="bar"
              height={300}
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
            <div className="p-4 rounded-lg bg-zinc-50 dark:bg-zinc-800/50">
              <h4 className="font-medium text-zinc-900 dark:text-white mb-2">Research Output</h4>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">47</p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">Papers published this year</p>
            </div>
            <div className="p-4 rounded-lg bg-zinc-50 dark:bg-zinc-800/50">
              <h4 className="font-medium text-zinc-900 dark:text-white mb-2">Grants Awarded</h4>
              <p className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">PKR 12.5M</p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">Active research grants</p>
            </div>
            <div className="p-4 rounded-lg bg-zinc-50 dark:bg-zinc-800/50">
              <h4 className="font-medium text-zinc-900 dark:text-white mb-2">Industry Partnerships</h4>
              <p className="text-3xl font-bold text-amber-600 dark:text-amber-400">14</p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">Active collaborations</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}