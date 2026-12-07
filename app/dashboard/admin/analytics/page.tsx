"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/shared/ui/Card";
import { KPICard } from "@/components/shared/ui/KPICard";
import { MetricChart } from "@/components/shared/charts/MetricChart";
import {
  analyticsKPIs,
  enrollment5Years,
  departmentComparison,
  genderDistribution,
  campusDistribution,
  academicPerformance,
  financialOverview,
} from "@/data/mock";

export default function AdminAnalytics() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {analyticsKPIs.map((kpi, index) => (
          <KPICard key={index} {...kpi} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>5-Year Enrollment Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <MetricChart
              data={enrollment5Years}
              xKey="year"
              yKeys={["undergraduate", "graduate", "phd"]}
              height={350}
              colors={["#3b82f6", "#8b5cf6", "#ec4899"]}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Department Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <MetricChart
              data={departmentComparison}
              xKey="dept"
              yKeys={["students", "faculty"]}
              type="bar"
              height={350}
              colors={["#10b981", "#f59e0b"]}
            />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Gender Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <MetricChart
              data={genderDistribution}
              xKey="category"
              yKeys={["count"]}
              type="pie"
              height={350}
              colors={["#3b82f6", "#ec4899"]}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Campus Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <MetricChart
              data={campusDistribution}
              xKey="campus"
              yKeys={["students"]}
              type="bar"
              height={350}
              colors={["#8b5cf6"]}
            />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Academic Performance by Department</CardTitle>
          </CardHeader>
          <CardContent>
            <MetricChart
              data={academicPerformance}
              xKey="dept"
              yKeys={["avgGPA", "passRate"]}
              type="bar"
              height={350}
              colors={["#3b82f6", "#10b981"]}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Financial Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <MetricChart
              data={financialOverview}
              xKey="category"
              yKeys={["amount"]}
              type="pie"
              height={350}
              colors={["#3b82f6", "#10b981", "#f59e0b", "#ec4899", "#64748b"]}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}