"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/shared/ui/Card";
import { KPICard } from "@/components/shared/ui/KPICard";
import { MetricChart } from "@/components/shared/charts/MetricChart";
import { facultyDistribution, facultyWorkload, TOTAL_FACULTY } from "@/data/mock";

export default function AnalyticsFacultyPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <KPICard
          label="Active Faculty"
          value={TOTAL_FACULTY.toLocaleString()}
          change="+1.8%"
          trend="up"
          formula="Full-time + visiting faculty with active teaching assignments."
          periodLabel="vs Fall 2024"
          source="HR Faculty Roster"
          target="Target: 240"
          status="on_track"
        />
        <KPICard
          label="Faculty Ratio"
          value="1:14"
          change="0%"
          trend="neutral"
          formula="Total active faculty compared to total enrolled students."
          periodLabel="vs Fall 2024"
          source="HR & Registrar DB"
          target="Target: ≤ 1:15"
          status="on_track"
        />
        <KPICard
          label="Research Papers"
          value="312"
          change="+18%"
          trend="up"
          formula="Peer-reviewed journal and conference papers published this year."
          periodLabel="vs 2023"
          source="ORIC Research Portal"
          target="Target: 280"
          status="on_track"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Faculty Distribution by Department</CardTitle>
          </CardHeader>
          <CardContent>
            <MetricChart
              data={facultyDistribution}
              xKey="department"
              yKeys={["faculty"]}
              type="bar"
              height={300}
              formulaDescription="Shows active full-time and visiting faculty across departments."
              formula="Faculty Count = Full-Time + Visiting Faculty per Department"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Faculty Teaching Load</CardTitle>
          </CardHeader>
          <CardContent>
            <MetricChart
              data={facultyWorkload}
              xKey="faculty"
              yKeys={["courses", "students"]}
              type="bar"
              height={300}
              formulaDescription="Compares courses taught and enrolled students per faculty member."
              formula="Total Students = Sum of Students Across Taught Courses"
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
