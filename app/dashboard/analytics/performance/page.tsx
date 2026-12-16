"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/shared/ui/Card";
import { KPICard } from "@/components/shared/ui/KPICard";
import { MetricChart } from "@/components/shared/charts/MetricChart";
import { academicPerformance, gradeDistribution } from "@/data/mock";

export default function AnalyticsPerformancePage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <KPICard
          label="University Avg GPA"
          value="3.46"
          change="+0.08"
          trend="up"
          formula="Mean cumulative GPA across all active degree-seeking students."
          periodLabel="vs Spring 2024"
          source="Controller of Examinations"
          target="Target: ≥ 3.30"
          status="on_track"
        />
        <KPICard
          label="Overall Pass Rate"
          value="92.4%"
          change="+1.5%"
          trend="up"
          formula="Passed course enrollments divided by total graded enrollments × 100%."
          periodLabel="vs Spring 2024"
          source="Controller of Examinations"
          target="Target: ≥ 90%"
          status="on_track"
        />
        <KPICard
          label="Graduation Rate"
          value="87.4%"
          change="+1.2%"
          trend="up"
          formula="Students graduating on time divided by entering cohort size."
          periodLabel="vs 2023 cohort"
          source="Institutional Research"
          target="Target: ≥ 85%"
          status="on_track"
        />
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
              type="line"
              height={300}
              formulaDescription="Shows each department's average GPA and pass rate percentage."
              formula="Pass Rate = (Passed Students ÷ Total Graded) × 100%"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Overall Grade Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <MetricChart
              data={gradeDistribution}
              xKey="grade"
              yKeys={["count"]}
              type="pie"
              height={300}
              formulaDescription="Distribution of letter grades across all graded courses."
              formula="Final Score = Assignments + Midterm + Final Exam"
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
