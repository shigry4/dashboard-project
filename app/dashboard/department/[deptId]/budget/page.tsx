"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/shared/ui/Card";
import { KPICard } from "@/components/shared/ui/KPICard";
import { MetricChart } from "@/components/shared/charts/MetricChart";
import { financialOverview } from "@/data/mock";

const budgetItems = [
  { category: "Faculty Salaries", allocated: "PKR 26.0M", spent: "PKR 21.4M", utilization: "82%" },
  { category: "Research & Labs", allocated: "PKR 10.5M", spent: "PKR 8.2M", utilization: "78%" },
  { category: "Equipment & IT", allocated: "PKR 5.0M", spent: "PKR 3.5M", utilization: "70%" },
  { category: "Student Activities", allocated: "PKR 3.5M", spent: "PKR 2.1M", utilization: "60%" },
];

export default function DepartmentBudgetPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <KPICard
          label="Annual Budget"
          value="PKR 45M"
          change="+8%"
          trend="up"
          formula="Total approved operating and lab budget for FY 2024–25."
          periodLabel="vs FY 2023–24"
          source="Finance & Grants ERP"
          target="Approved"
          status="on_track"
        />
        <KPICard
          label="Utilized YTD"
          value="78%"
          change="+5%"
          trend="up"
          formula="Spent + committed funds divided by annual department allocation."
          periodLabel="vs Q3 FY24"
          source="Finance & Grants ERP"
          target="Target: ≤ 85%"
          status="on_track"
        />
        <KPICard
          label="Active Grants"
          value="PKR 12.5M"
          change="+2.1M"
          trend="up"
          formula="Sum of active external research grants awarded to department faculty."
          periodLabel="vs last year"
          source="ORIC Research Portal"
          target="Target: 10M"
          status="on_track"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Funding &amp; Revenue Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <MetricChart
            data={financialOverview}
            xKey="category"
            yKeys={["amount"]}
            type="pie"
            height={280}
            showTimeFilter
            formulaDescription="Shows department funding sources in PKR Millions."
            formula="Total Funding = Sum of PKR Millions per Category"
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Budget Allocation by Category</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left font-mono text-xs uppercase tracking-[0.08em] text-[#56657F] dark:text-[#94A3B8] border-b border-[#DFE8F8] dark:border-[#334155]">
                  <th className="pb-3 font-medium">Category</th>
                  <th className="pb-3 font-medium text-right">Allocated</th>
                  <th className="pb-3 font-medium text-right">Spent</th>
                  <th className="pb-3 font-medium text-right">Utilization</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFE8F8] dark:divide-[#334155]">
                {budgetItems.map((b) => (
                  <tr key={b.category} className="hover:bg-[#F3F7FF] dark:hover:bg-[#0F172A]/60">
                    <td className="py-3 text-sm font-medium text-[#0A1B3D] dark:text-white">{b.category}</td>
                    <td className="py-3 font-mono text-xs text-[#56657F] dark:text-[#CBD5E1] text-right">{b.allocated}</td>
                    <td className="py-3 font-mono text-xs text-[#56657F] dark:text-[#CBD5E1] text-right">{b.spent}</td>
                    <td className="py-3 font-mono text-xs font-semibold text-[#0C54CD] dark:text-[#38BDF8] text-right">{b.utilization}</td>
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
