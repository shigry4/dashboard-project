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
              formulaDescription="Tracks total Fall enrollment each year split into Undergraduate, Graduate, and PhD students."
              formula="Yearly Total = Undergraduate + Graduate + PhD Students"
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
              formulaDescription="Compares total active students and faculty members side by side for each department."
              formula="Department Size = Active Students & Active Faculty"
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
              formulaDescription="Breaks down the active student body by gender as a percentage of total enrollment."
              formula="Share = (Group Students ÷ Total Students) × 100%"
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
              formulaDescription="Counts how many active students are studying at each university campus."
              formula="Campus Total = Active Students Enrolled at Campus"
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
              formulaDescription="Shows each department's average student GPA alongside the percentage of students who passed."
              formula="Pass Rate = (Passed Students ÷ Total Graded) × 100%"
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
              showTimeFilter
              colors={["#3b82f6", "#10b981", "#f59e0b", "#ec4899", "#64748b"]}
              formulaDescription="Shows each revenue source's share of total annual university funding."
              formula="Share = (Category Funding ÷ Total Revenue) × 100%"
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}