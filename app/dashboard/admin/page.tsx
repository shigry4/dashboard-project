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
              height={300}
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
                <tr className="text-left text-sm text-zinc-500 dark:text-zinc-400 border-b border-zinc-200 dark:border-zinc-800">
                  <th className="pb-3 font-medium">Action</th>
                  <th className="pb-3 font-medium">User</th>
                  <th className="pb-3 font-medium">Department</th>
                  <th className="pb-3 font-medium text-right">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {mockActivity.map((activity) => (
                  <tr key={activity.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
                    <td className="py-3 text-sm text-zinc-900 dark:text-white">{activity.action}</td>
                    <td className="py-3 text-sm text-zinc-600 dark:text-zinc-400">{activity.user}</td>
                    <td className="py-3 text-sm text-zinc-600 dark:text-zinc-400">{activity.department}</td>
                    <td className="py-3 text-sm text-zinc-500 dark:text-zinc-400 text-right">{activity.time}</td>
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