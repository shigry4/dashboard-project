"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/shared/ui/Card";
import { KPICard } from "@/components/shared/ui/KPICard";
import { MetricChart } from "@/components/shared/charts/MetricChart";
import { enrollment5Years, campusDistribution, genderDistribution, TOTAL_STUDENTS } from "@/data/mock";

export default function AnalyticsEnrollmentPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <KPICard
          label="Total Enrollment"
          value={TOTAL_STUDENTS.toLocaleString()}
          change="+3.2%"
          trend="up"
          formula="Active enrolled students across all campuses and degree levels."
          periodLabel="vs Fall 2024"
          source="Registrar Enrollment DB"
          target="Target: 12,500"
          status="on_track"
        />
        <KPICard
          label="New Admissions"
          value="3,140"
          change="+6.4%"
          trend="up"
          formula="First-time students admitted and registered for Fall 2024."
          periodLabel="vs Fall 2023"
          source="Admissions Office"
          target="Target: 3,000"
          status="on_track"
        />
        <KPICard
          label="Retention Rate"
          value="92.1%"
          change="+0.8%"
          trend="up"
          formula="Students returning from Year 1 to Year 2 divided by prior cohort."
          periodLabel="vs 2023 cohort"
          source="Institutional Research"
          target="Target: ≥ 90%"
          status="on_track"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>5-Year Enrollment by Degree Level</CardTitle>
        </CardHeader>
        <CardContent>
          <MetricChart
            data={enrollment5Years}
            xKey="year"
            yKeys={["undergraduate", "graduate", "phd"]}
            type="area"
            height={320}
            colors={["#0C54CD", "#02BF8F", "#37DE68"]}
            formulaDescription="Tracks total Fall enrollment each year split into Undergraduate, Graduate, and PhD."
            formula="Yearly Total = Undergraduate + Graduate + PhD Students"
          />
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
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
              height={280}
              formulaDescription="Counts active students across all 5 university campuses."
              formula="Campus Total = Active Students Enrolled at Campus"
            />
          </CardContent>
        </Card>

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
              height={280}
              formulaDescription="Breaks down the active student body by gender."
              formula="Count = Active Students per Gender Group"
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
