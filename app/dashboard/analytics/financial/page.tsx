"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/shared/ui/Card";
import { KPICard } from "@/components/shared/ui/KPICard";
import { MetricChart } from "@/components/shared/charts/MetricChart";
import { financialOverview } from "@/data/mock";

export default function AnalyticsFinancialPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <KPICard label="Total Revenue" value="PKR 880M" change="+9.4%" trend="up" periodLabel="vs FY 2023–24" target="Target: 850M" status="on_track" />
        <KPICard label="Research Grants" value="PKR 180M" change="+14.2%" trend="up" periodLabel="vs FY 2023–24" target="Target: 160M" status="on_track" />
        <KPICard label="Budget Utilization" value="78%" change="+5%" trend="up" periodLabel="vs Q3 FY24" target="Target: ≤ 85%" status="on_track" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Institutional Revenue Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <MetricChart
            data={financialOverview}
            xKey="category"
            yKeys={["amount"]}
            type="pie"
            height={320}
            showTimeFilter
            colors={["#0C54CD", "#02BF8F", "#37DE68", "#7C3AED", "#D97706"]}
            formulaDescription="Shows annual university funding (in PKR Millions) across each revenue source."
            formula="Total Funding = Sum of PKR Millions per Category"
          />
        </CardContent>
      </Card>
    </div>
  );
}
