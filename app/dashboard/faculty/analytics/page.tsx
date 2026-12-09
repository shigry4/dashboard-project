"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/shared/ui/Card";
import { KPICard } from "@/components/shared/ui/KPICard";
import { MetricChart } from "@/components/shared/charts/MetricChart";
import { PageHeader } from "@/components/shared/ui/PageHeader";
import {
  facultyAnalyticsKPIs,
  facultyGradeTrend,
  facultyCourseLoad,
  facultyByDesignation,
  facultyPublicationTrend,
} from "@/data/mock/sections";

export default function FacultyAnalytics() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Faculty Analytics"
        description="Your teaching performance and course analytics"
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {facultyAnalyticsKPIs.map((kpi, index) => (
          <KPICard key={index} {...kpi} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Average Student Score Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <MetricChart
              data={facultyGradeTrend}
              xKey="week"
              yKeys={["avgScore"]}
              type="line"
              height={300}
              showTimeFilter
              formula="Avg Score(w) = Mean(Total Scores of all graded assessments in week w)"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Course Load & Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <MetricChart
              data={facultyCourseLoad}
              xKey="course"
              yKeys={["students", "avgScore"]}
              type="bar"
              height={300}
              colors={["#0C54CD", "#02BF8F"]}
              formula="Students = Enrolled count; Avg Score = Mean course grade"
            />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Faculty Distribution by Designation</CardTitle>
          </CardHeader>
          <CardContent>
            <MetricChart
              data={facultyByDesignation}
              xKey="designation"
              yKeys={["count"]}
              type="bar"
              height={300}
              colors={["#7C3AED"]}
              formula="Count = Σ Faculty with given designation"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Publications & Citations (5 Years)</CardTitle>
          </CardHeader>
          <CardContent>
            <MetricChart
              data={facultyPublicationTrend}
              xKey="year"
              yKeys={["publications", "citations"]}
              type="bar"
              height={300}
              colors={["#0C54CD", "#D97706"]}
              formula="Publications = Peer-reviewed papers; Citations = Google Scholar citations"
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}