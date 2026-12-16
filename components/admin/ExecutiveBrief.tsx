"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/shared/ui/Card";
import { TOTAL_STUDENTS, TOTAL_FACULTY, MASTER_DEPARTMENTS } from "@/data/mock";

type BriefStatus = "on_track" | "watch" | "act";

interface BriefItem {
  status: BriefStatus;
  label: string;
  text: string;
}

const CS_DEPT = MASTER_DEPARTMENTS.find(d => d.id === 'cs')!;
const ENG_DEPT = MASTER_DEPARTMENTS.find(d => d.id === 'engineering')!;
const MED_DEPT = MASTER_DEPARTMENTS.find(d => d.id === 'medicine')!;
const ARTS_DEPT = MASTER_DEPARTMENTS.find(d => d.id === 'arts')!;
const PHARM_DEPT = MASTER_DEPARTMENTS.find(d => d.id === 'pharmacy')!;
const SCI_DEPT = MASTER_DEPARTMENTS.find(d => d.id === 'sciences')!;
const LAW_DEPT = MASTER_DEPARTMENTS.find(d => d.id === 'law')!;
const BUS_DEPT = MASTER_DEPARTMENTS.find(d => d.id === 'business')!;

const BRIEF_ITEMS: BriefItem[] = [
  {
    status: "on_track",
    label: "On Track",
    text: `Enrollment is ${TOTAL_STUDENTS.toLocaleString()}, up 3.2% vs last term — maintain current admissions pacing.`,
  },
  {
    status: "watch",
    label: "Watch",
    text: `${MED_DEPT.name} is at 92% capacity (${MED_DEPT.studentCount.toLocaleString()}/${Math.round(MED_DEPT.studentCount / 0.92).toLocaleString()}) — prepare 2 extra lab sections.`,
  },
  {
    status: "act",
    label: "Act",
    text: `${ARTS_DEPT.name} is at 58% capacity (${ARTS_DEPT.studentCount.toLocaleString()}/${Math.round(ARTS_DEPT.studentCount / 0.58).toLocaleString()}) and under review — launch outreach this week.`,
  },
];

const STATUS_STYLES: Record<BriefStatus, { badge: string; dot: string }> = {
  on_track: {
    badge:
      "bg-[#ECFDF5] text-[#047857] border-[#A7F3D0] dark:bg-emerald-900/30 dark:text-[#34D399] dark:border-emerald-800/50",
    dot: "bg-[#02BF8F]",
  },
  watch: {
    badge:
      "bg-amber-50 text-[#D97706] border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-800/50",
    dot: "bg-[#D97706]",
  },
  act: {
    badge:
      "bg-red-50 text-[#DC2626] border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800/50",
    dot: "bg-[#DC2626]",
  },
};

export function ExecutiveBrief() {
  return (
    <Card>
      <CardHeader className="flex flex-wrap items-center justify-between gap-3 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-[#02BF8F]" />
          <CardTitle className="text-base">Executive Brief</CardTitle>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border bg-[#ECFDF5] text-[#047857] border-[#A7F3D0] dark:bg-emerald-900/30 dark:text-[#34D399] dark:border-emerald-800/50">
            <span className="h-1.5 w-1.5 rounded-full bg-[#02BF8F]" />
            On Track
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border bg-amber-50 text-[#D97706] border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-800/50">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D97706]" />
            Watch
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border bg-red-50 text-[#DC2626] border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800/50">
            <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
            Act
          </span>
        </div>
      </CardHeader>

      <CardContent className="py-4">
        <div className="grid gap-3 md:grid-cols-3">
          {BRIEF_ITEMS.map((item) => {
            const style = STATUS_STYLES[item.status];
            return (
              <div
                key={item.label}
                className="rounded-xl bg-[#F3F7FF] dark:bg-[#0F172A] border border-[#DFE8F8] dark:border-[#334155] p-3.5"
              >
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border font-mono text-[10px] uppercase tracking-[0.08em] font-semibold mb-2 ${style.badge}`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                  {item.label}
                </span>
                <p className="text-sm leading-relaxed text-[#56657F] dark:text-[#CBD5E1]">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

