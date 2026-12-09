"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/shared/ui/Card";
import { KPICard } from "@/components/shared/ui/KPICard";
import { MetricChart } from "@/components/shared/charts/MetricChart";

const analyticsKPIs = [
  { label: "Total Enrollment", value: "12,847", change: "+3.2%", trend: "up" as const },
  { label: "Graduation Rate", value: "87.4%", change: "+1.2%", trend: "up" as const },
  { label: "Retention Rate", value: "92.1%", change: "+0.8%", trend: "up" as const },
  { label: "Faculty Ratio", value: "1:14", change: "0%", trend: "neutral" as const },
];

export default function AnalyticsDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {analyticsKPIs.map((kpi, index) => (
          <KPICard key={index} {...kpi} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Enrollment Trends (5 Years)</CardTitle>
          </CardHeader>
          <CardContent>
            <MetricChart
              data={[
                { year: "2020", undergraduate: 8200, graduate: 1800, phd: 300 },
                { year: "2021", undergraduate: 8900, graduate: 2100, phd: 350 },
                { year: "2022", undergraduate: 9800, graduate: 2400, phd: 420 },
                { year: "2023", undergraduate: 10800, graduate: 2800, phd: 480 },
                { year: "2024", undergraduate: 11500, graduate: 3200, phd: 547 },
              ]}
              xKey="year"
              yKeys={["undergraduate", "graduate", "phd"]}
              type="area"
              height={350}
              colors={["#0C54CD", "#02BF8F", "#37DE68"]}
              formulaDescription="Tracks total Fall enrollment each year split into Undergraduate, Graduate, and PhD students."
              formula="Yearly Total = Undergraduate + Graduate + PhD Students"
            />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Department Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <MetricChart
              data={[
                { dept: "Engineering", students: 3200, faculty: 180 },
                { dept: "Comp. Science", students: 2800, faculty: 165 },
                { dept: "Business", students: 2100, faculty: 142 },
                { dept: "Medicine", students: 1800, faculty: 128 },
                { dept: "Pharmacy", students: 950, faculty: 54 },
                { dept: "Arts", students: 1200, faculty: 98 },
              ]}
              xKey="dept"
              yKeys={["students", "faculty"]}
              type="bar"
              height={300}
              formulaDescription="Compares total active students and faculty members side by side for each department."
              formula="Department Size = Active Students & Active Faculty"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Gender Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <MetricChart
              data={[
                { category: "Male", count: 6840 },
                { category: "Female", count: 6007 },
              ]}
              xKey="category"
              yKeys={["count"]}
              type="pie"
              height={300}
              colors={["#0C54CD", "#02BF8F"]}
              formulaDescription="Breaks down the active student body by gender."
              formula="Count = Active Students per Gender Group"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Campus Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <MetricChart
              data={[
                { campus: "Islamabad", students: 4200 },
                { campus: "Lahore", students: 3800 },
                { campus: "Faisalabad", students: 2100 },
                { campus: "Rawalpindi", students: 1800 },
                { campus: "Karachi", students: 947 },
              ]}
              xKey="campus"
              yKeys={["students"]}
              type="bar"
              height={300}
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
              data={[
                { dept: "Engineering", avgGPA: 3.42, passRate: 91.2 },
                { dept: "Comp. Science", avgGPA: 3.58, passRate: 94.5 },
                { dept: "Business", avgGPA: 3.35, passRate: 89.8 },
                { dept: "Medicine", avgGPA: 3.65, passRate: 96.1 },
                { dept: "Pharmacy", avgGPA: 3.48, passRate: 92.3 },
                { dept: "Arts", avgGPA: 3.28, passRate: 87.6 },
              ]}
              xKey="dept"
              yKeys={["avgGPA", "passRate"]}
              type="line"
              height={300}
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
              data={[
                { category: "Tuition", amount: 450 },
                { category: "Grants", amount: 180 },
                { category: "Research", amount: 120 },
                { category: "Endowment", amount: 80 },
                { category: "Other", amount: 50 },
              ]}
              xKey="category"
              yKeys={["amount"]}
              type="pie"
              height={300}
              showTimeFilter
              colors={["#0C54CD", "#02BF8F", "#37DE68", "#7C3AED", "#D97706"]}
              formulaDescription="Shows annual university funding (in PKR Millions) across each revenue source."
              formula="Total Funding = Sum of PKR Millions per Category"
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}