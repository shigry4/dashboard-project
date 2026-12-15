"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/shared/ui/Card";
import { KPICard } from "@/components/shared/ui/KPICard";
import { MetricChart } from "@/components/shared/charts/MetricChart";
import { departmentKPIs, enrollmentTrends, gradeDistribution } from "@/data/mock";

export default function DepartmentAnalyticsPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {departmentKPIs.map((kpi) => (
          <KPICard key={kpi.label} {...kpi} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Department Enrollment Growth</CardTitle>
          </CardHeader>
          <CardContent>
            <MetricChart
              data={enrollmentTrends}
              xKey="month"
              yKeys={["students"]}
              type="area"
              height={300}
              showTimeFilter
              formulaDescription="Tracks monthly active enrollment across department programs."
              formula="Monthly Total = Active Enrolled Students at Month End"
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
              formulaDescription="Shows letter grade counts across all department courses."
              formula="Final Score = Assignments + Midterm + Final Exam"
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
