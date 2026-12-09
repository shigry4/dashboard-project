"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/shared/ui/Card";
import { KPICard } from "@/components/shared/ui/KPICard";
import { MetricChart } from "@/components/shared/charts/MetricChart";
import { adminKPIs, enrollmentTrends, facultyDistribution, mockActivity } from "@/data/mock";

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {adminKPIs.map((kpi, index) => (
          <KPICard key={index} {...kpi} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Enrollment Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <MetricChart
              data={enrollmentTrends}
              xKey="month"
              yKeys={["students"]}
              type="area"
              height={300}
              showTimeFilter
              formulaDescription="Shows how total active student enrollment grows month by month."
              formula="Monthly Total = Active Enrolled Students at Month End"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Faculty Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <MetricChart
              data={facultyDistribution}
              xKey="department"
              yKeys={["faculty"]}
              type="bar"
              height={300}
              formulaDescription="Shows how many active teachers and professors work in each department."
              formula="Faculty Count = Full-Time + Visiting Faculty per Department"
            />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left font-mono text-xs uppercase tracking-[0.08em] text-[#56657F] dark:text-[#94A3B8] border-b border-[#DFE8F8] dark:border-[#334155]">
                  <th className="pb-3 font-medium">Action</th>
                  <th className="pb-3 font-medium">User</th>
                  <th className="pb-3 font-medium">Department</th>
                  <th className="pb-3 font-medium text-right">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFE8F8] dark:divide-[#334155]">
                {mockActivity.map((activity) => (
                  <tr key={activity.id} className="hover:bg-[#F3F7FF] dark:hover:bg-[#0F172A]/60 transition-colors">
                    <td className="py-3 text-sm font-medium text-[#0A1B3D] dark:text-white">{activity.action}</td>
                    <td className="py-3 text-sm text-[#56657F] dark:text-[#CBD5E1]">{activity.user}</td>
                    <td className="py-3 text-sm text-[#56657F] dark:text-[#CBD5E1]">{activity.department}</td>
                    <td className="py-3 font-mono text-xs text-[#64748B] dark:text-[#94A3B8] text-right">{activity.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}