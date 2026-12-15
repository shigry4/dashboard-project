"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/shared/ui/Card";

const reports = [
  { title: "Fall 2024 Enrollment Census", category: "Enrollment", updated: "Dec 2024", status: "Ready" },
  { title: "Annual Faculty Workload & Ratio Audit", category: "Faculty", updated: "Nov 2024", status: "Ready" },
  { title: "Departmental GPA & Retention Report", category: "Academic", updated: "Nov 2024", status: "Ready" },
  { title: "FY24–25 Budget & Grants Summary", category: "Financial", updated: "Dec 2024", status: "In Review" },
];

export default function AnalyticsReportsPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Institutional Reports</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left font-mono text-xs uppercase tracking-[0.08em] text-[#56657F] dark:text-[#94A3B8] border-b border-[#DFE8F8] dark:border-[#334155]">
                  <th className="pb-3 font-medium">Report Title</th>
                  <th className="pb-3 font-medium">Category</th>
                  <th className="pb-3 font-medium">Updated</th>
                  <th className="pb-3 font-medium text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFE8F8] dark:divide-[#334155]">
                {reports.map((r) => (
                  <tr key={r.title} className="hover:bg-[#F3F7FF] dark:hover:bg-[#0F172A]/60">
                    <td className="py-3 text-sm font-medium text-[#0A1B3D] dark:text-white">{r.title}</td>
                    <td className="py-3 font-mono text-xs text-[#0C54CD] dark:text-[#38BDF8]">{r.category}</td>
                    <td className="py-3 font-mono text-xs text-[#56657F] dark:text-[#94A3B8]">{r.updated}</td>
                    <td className="py-3 text-right">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          r.status === "Ready"
                            ? "bg-[#ECFDF5] text-[#047857] dark:bg-emerald-900/30 dark:text-[#34D399]"
                            : "bg-amber-50 text-[#D97706] dark:bg-amber-900/30 dark:text-amber-300"
                        }`}
                      >
                        {r.status}
                      </span>
                    </td>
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
