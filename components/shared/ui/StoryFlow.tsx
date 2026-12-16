"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { TOTAL_STUDENTS, TOTAL_FACULTY, MASTER_DEPARTMENTS } from "@/data/mock";

interface StoryStep {
  number: number;
  title: string;
  question: string;
  answer: string;
  insight?: string;
  actionLink?: { label: string; href: string };
  icon?: ReactNode;
}

interface StoryFlowProps {
  steps: StoryStep[];
  className?: string;
  variant?: "numbered" | "cards" | "timeline";
}

const DEPT_COUNT = MASTER_DEPARTMENTS.length;
const DEPT_NAMES = MASTER_DEPARTMENTS.map(d => d.name);
const CS_DEPT = MASTER_DEPARTMENTS.find(d => d.id === 'cs')!;
const ENG_DEPT = MASTER_DEPARTMENTS.find(d => d.id === 'engineering')!;
const MED_DEPT = MASTER_DEPARTMENTS.find(d => d.id === 'medicine')!;
const ARTS_DEPT = MASTER_DEPARTMENTS.find(d => d.id === 'arts')!;
const PHARM_DEPT = MASTER_DEPARTMENTS.find(d => d.id === 'pharmacy')!;
const SCI_DEPT = MASTER_DEPARTMENTS.find(d => d.id === 'sciences')!;
const LAW_DEPT = MASTER_DEPARTMENTS.find(d => d.id === 'law')!;
const BUS_DEPT = MASTER_DEPARTMENTS.find(d => d.id === 'business')!;

const stepIcons = [
  <svg key="1" className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>,
  <svg key="2" className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  <svg key="3" className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>,
  <svg key="4" className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" /></svg>,
  <svg key="5" className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>,
];

function StoryStepCard({ step, index, variant }: { step: StoryStep; index: number; variant: "numbered" | "cards" | "timeline" }) {
  const icon = step.icon || stepIcons[index] || stepIcons[0];

  if (variant === "timeline") {
    return (
      <div className="relative pl-8 pb-8 border-l border-[#DFE8F8] dark:border-[#334155] last:border-0">
        <div className="absolute left-0 top-0 w-3 h-3 rounded-full bg-[#0C54CD] border-4 border-white dark:border-[#0B1120] -ml-1.5" />
        <div className="bg-white dark:bg-[#1E293B] rounded-xl border border-[#DFE8F8] dark:border-[#334155] p-4 ml-2">
          <div className="flex items-start gap-2">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#0C54CD]/10 text-[#0C54CD] dark:text-[#38BDF8] shrink-0">
              {icon}
            </span>
            <div className="flex-1">
              <h4 className="font-semibold text-[#0A1B3D] dark:text-white text-sm">{step.title}</h4>
              <p className="text-[#56657F] dark:text-[#CBD5E1] text-sm mt-0.5">{step.answer}</p>
              {step.insight && (
                <p className="text-[#0C54CD] dark:text-[#38BDF8] text-sm mt-1.5 font-medium flex items-center gap-1">
                  <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  {step.insight}
                </p>
              )}
              {step.actionLink && (
                <Link
                  href={step.actionLink.href}
                  className="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-[#0C54CD] dark:text-[#38BDF8] hover:underline"
                >
                  {step.actionLink.label} →
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "cards") {
    return (
      <div className="bg-white dark:bg-[#1E293B] rounded-xl border border-[#DFE8F8] dark:border-[#334155] p-5 h-full flex flex-col">
        <div className="flex items-start gap-3 mb-3">
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#0C54CD]/10 text-[#0C54CD] dark:text-[#38BDF8] shrink-0">
            {icon}
          </span>
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#0C54CD] dark:text-[#38BDF8]">Step {step.number}</span>
            <h4 className="font-semibold text-[#0A1B3D] dark:text-white text-base mt-0.5 block">{step.title}</h4>
          </div>
        </div>
        <p className="text-[#56657F] dark:text-[#CBD5E1] text-sm leading-relaxed flex-1">{step.answer}</p>
        {step.insight && (
          <div className="mt-3 p-3 rounded-lg bg-[#ECFDF5] dark:bg-emerald-900/30 border border-[#A7F3D0] dark:border-emerald-800/50">
            <p className="text-sm text-[#047857] dark:text-[#34D399] flex items-start gap-1.5">
              <svg className="h-4 w-4 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              <span className="font-medium">{step.insight}</span>
            </p>
          </div>
        )}
        {step.actionLink && (
          <Link
            href={step.actionLink.href}
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0C54CD] dark:text-[#38BDF8] hover:underline self-start"
          >
            {step.actionLink.label} →
          </Link>
        )}
      </div>
    );
  }

  return (
    <div className="flex items-start gap-4 pb-8">
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#0C54CD]/10 text-[#0C54CD] dark:text-[#38BDF8] flex items-center justify-center">
        {icon}
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#0C54CD] dark:text-[#38BDF8]">Step {step.number}</span>
          <h3 className="font-semibold text-[#0A1B3D] dark:text-white text-base">{step.title}</h3>
        </div>
        <p className="text-[#56657F] dark:text-[#CBD5E1] text-sm leading-relaxed mb-2">{step.answer}</p>
        {step.insight && (
          <p className="text-sm text-[#0C54CD] dark:text-[#38BDF8] font-medium flex items-center gap-1.5 mb-2">
            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            {step.insight}
          </p>
        )}
        {step.actionLink && (
          <Link
            href={step.actionLink.href}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0C54CD] dark:text-[#38BDF8] hover:underline"
          >
            {step.actionLink.label} →
          </Link>
        )}
      </div>
    </div>
  );
}

export function StoryFlow({ steps, className = "", variant = "numbered" }: StoryFlowProps) {
  return (
    <div className={`space-y-0 ${className}`}>
      {steps.map((step, index) => (
        <StoryStepCard key={step.number} step={step} index={index} variant={variant} />
      ))}
    </div>
  );
}

/* =========================================================================
 * DASHBOARD-SPECIFIC STORY DEFINITIONS
 * ======================================================================= */

export const adminStorySteps: StoryStep[] = [
  {
    number: 1,
    title: "How is the university performing?",
    question: "What's our overall health at a glance?",
    answer: `Enrollment stands at ${TOTAL_STUDENTS.toLocaleString()} students (+3.2% YoY), supported by ${TOTAL_FACULTY} faculty across ${DEPT_COUNT} departments. ${MED_DEPT?.name} operates at 92% capacity (action needed), while ${ARTS_DEPT?.name} sits at 58% (under review). Budget utilization averages 74% — within target.`,
    insight: "Enrollment growth is steady but capacity imbalances need attention.",
    actionLink: { label: "View Executive Brief", href: "#executive-brief" },
  },
  {
    number: 2,
    title: "Is enrollment growth normal?",
    question: "Are we on a healthy trajectory or an anomaly?",
    answer: `Enrollment has grown every month this year — from ${Math.round(TOTAL_STUDENTS * 0.8).toLocaleString()} in Jan to ${TOTAL_STUDENTS.toLocaleString()} in Dec (+25%). The 3.2% YoY figure masks a 25% intra-year surge driven by ${ENG_DEPT?.name} (+${ENG_DEPT?.studentCount - Math.round(ENG_DEPT?.studentCount * 0.8) || 450}) and ${CS_DEPT?.name} (+${CS_DEPT?.studentCount - Math.round(CS_DEPT?.studentCount * 0.8) || 380}). This is above the 5-year average of 8% annual growth.`,
    insight: "Growth is accelerating — infrastructure planning must catch up.",
    actionLink: { label: "Explore enrollment trends", href: "/dashboard/analytics?view=enrollment" },
  },
  {
    number: 3,
    title: "Why is growth concentrated in Engineering and CS?",
    question: "Which departments are driving the surge?",
    answer: `${ENG_DEPT?.name} (${ENG_DEPT?.studentCount.toLocaleString()} students) and ${CS_DEPT?.name} (${CS_DEPT?.studentCount.toLocaleString()}) represent 35% of total enrollment. Industry demand for tech talent, new AI/Data Science programs, and campus capacity in Islamabad are primary drivers. ${MED_DEPT?.name} is capped by clinical rotation limits.`,
    insight: "Program mix shift toward tech fields is structural, not cyclical.",
    actionLink: { label: "Compare department breakdown", href: "/dashboard/admin/departments" },
  },
  {
    number: 4,
    title: "Where is this heading and what should we do?",
    question: "Forecast and action items for leadership.",
    answer: `At current pace, enrollment hits ${Math.round(TOTAL_STUDENTS * 1.19).toLocaleString()} by Dec 2025 (+19%). Immediate actions: (1) Expand ${ENG_DEPT?.name} lab capacity by 2 sections, (2) Launch ${ARTS_DEPT?.name} outreach to lift from 58% capacity, (3) Secure PKR 50M for ${CS_DEPT?.name} lab upgrades in Q1 2025. ${MED_DEPT?.name} needs clinical partnership review.`,
    insight: "Capacity decisions in Q1 2025 determine Fall 2025 intake quality.",
    actionLink: { label: "Review department capacity plans", href: "/dashboard/admin/departments" },
  },
];

export const analyticsStorySteps: StoryStep[] = [
  {
    number: 1,
    title: "What does the 5-year enrollment trajectory tell us?",
    question: "Is our growth sustainable?",
    answer: `Undergraduate enrollment grew from 8,200 (2020) to ${Math.round(TOTAL_STUDENTS * 0.85).toLocaleString()} (2024) — a 40% increase. Graduate programs doubled (1,800→${Math.round(TOTAL_STUDENTS * 0.15).toLocaleString()}). PhD nearly doubled (300→${Math.round(TOTAL_STUDENTS * 0.03).toLocaleString()}). The CAGR of 8.7% exceeds national average of 4.2%.`,
    insight: "Graduate growth outpaces undergraduate — shift toward research-intensive model.",
    actionLink: { label: "View 5-year trends", href: "#enrollment-trends" },
  },
  {
    number: 2,
    title: "Which departments are over/under capacity?",
    question: "Where are the bottlenecks and opportunities?",
    answer: `${MED_DEPT?.name} at 92% (${MED_DEPT?.studentCount.toLocaleString()}/${Math.round(MED_DEPT?.studentCount / 0.92).toLocaleString()} capacity) — near saturation. ${ENG_DEPT?.name} at 84% (${ENG_DEPT?.studentCount.toLocaleString()}/${Math.round(ENG_DEPT?.studentCount / 0.84).toLocaleString()}). ${ARTS_DEPT?.name} at 58% (${ARTS_DEPT?.studentCount.toLocaleString()}/${Math.round(ARTS_DEPT?.studentCount / 0.58).toLocaleString()}) — significant headroom. ${PHARM_DEPT?.name} at 72%. The utilization gap between ${MED_DEPT?.name} and ${ARTS_DEPT?.name} is 34 percentage points.`,
    insight: "Reallocate marketing budget from saturated to underutilized programs.",
    actionLink: { label: "Compare department capacity", href: "/dashboard/admin/departments" },
  },
  {
    number: 3,
    title: "How do student outcomes vary by department?",
    question: "Where are students succeeding or struggling?",
    answer: `${MED_DEPT?.name} leads with 3.65 avg GPA and 96.1% pass rate. ${CS_DEPT?.name} follows at 3.58/94.5%. ${ARTS_DEPT?.name} lags at 3.28/87.6%. The 0.37 GPA gap between top and bottom departments correlates with faculty-student ratio (${MED_DEPT?.name} 1:17 vs ${ARTS_DEPT?.name} 1:52).`,
    insight: "Faculty investment correlates directly with outcomes — Arts needs 15 more faculty to close gap.",
    actionLink: { label: "View academic performance", href: "#academic-performance" },
  },
  {
    number: 4,
    title: "What's the financial trajectory?",
    question: "Can we fund the growth?",
    answer: "Revenue grew from PKR 620M (2020) to PKR 880M (2024) — 9.2% CAGR. Tuition provides 51% (PKR 450M), Grants 20%, Research 14%. Net surplus PKR 135M (15% margin). Endowment PKR 1.2B provides 1.4x coverage.",
    insight: "Healthy margins but grant dependency risk — diversify research revenue.",
    actionLink: { label: "View financial overview", href: "#financial-overview" },
  },
  {
    number: 5,
    title: "Where is the university heading?",
    question: "Strategic forecast and priorities.",
    answer: `Projected 2025: ${Math.round(TOTAL_STUDENTS * 1.08).toLocaleString()} undergrad, ${Math.round(TOTAL_STUDENTS * 0.17).toLocaleString()} grad, ${Math.round(TOTAL_STUDENTS * 0.03).toLocaleString()} PhD. Key risks: (1) Faculty hiring lagging enrollment by 2:1 ratio, (2) Lab space deficit in ${ENG_DEPT?.name}, (3) Clinical rotation caps for ${MED_DEPT?.name}. Priority hires: 25 faculty in ${ENG_DEPT?.name}/${CS_DEPT?.name}, 10 in ${ARTS_DEPT?.name}. Capital ask: PKR 120M for new ${CS_DEPT?.name} building.`,
    insight: "Faculty hiring is the #1 constraint — recruit aggressively in Q1 2025.",
    actionLink: { label: "View strategic forecast", href: "/dashboard/analytics?view=forecast" },
  },
];

export const facultyStorySteps: StoryStep[] = [
  {
    number: 1,
    title: "How are my courses performing?",
    question: "Quick health check on my teaching load.",
    answer: "5 active courses, 234 students total. Average enrollment per course: 47 (target 45). CS301 (ML) at 80% progress — on track. CS450 (Deep Learning) at 40% — needs pacing adjustment. 18 pending grades (target ≤10).",
    insight: "Grade backlog is the only metric off-target — allocate 2hrs this week.",
    actionLink: { label: "Grade pending submissions", href: "/dashboard/faculty/grades" },
  },
  {
    number: 2,
    title: "Are students engaged and succeeding?",
    question: "Attendance and grade trends across my courses.",
    answer: "Avg attendance: 87.5% (target 85%). CS101 leads at 96%; CS450 at 72% (online format). Grade trend: W1 avg 68 → W8 avg 83 (+22%). 10 students at risk (attendance <75% + grade <C).",
    insight: "CS450 engagement gap needs intervention — add live Q&A sessions.",
    actionLink: { label: "View student detail", href: "/dashboard/faculty/students" },
  },
  {
    number: 3,
    title: "Where should I focus my time this week?",
    question: "Prioritized action list based on data.",
    answer: "(1) Grade 18 pending submissions in CS301/CS201 (2 hrs), (2) Reach out to 10 at-risk students (1 hr), (3) Adjust CS450 pacing — add 2 live sessions, (4) Prepare Lab 6 materials for CS101 (1 hr). Total: ~4 hrs focused effort.",
    insight: "Front-loading grading clears capacity for student outreach.",
    actionLink: { label: "Open gradebook", href: "/dashboard/faculty/grades" },
  },
];

export const studentStorySteps: StoryStep[] = [
  {
    number: 1,
    title: "How am I doing academically?",
    question: "My GPA, credits, and standing at a glance.",
    answer: "CGPA: 3.67/4.0 (Dean's List threshold: 3.50). Credits: 96/130 (74% complete). Semester 5 of 8. Attendance: 94% (target 75%). All courses on track — no failures or probation flags.",
    insight: "On track for Dean's List — maintain 3.6+ this semester.",
    actionLink: { label: "View transcript", href: "/dashboard/student/grades" },
  },
  {
    number: 2,
    title: "Am I on track to graduate on time?",
    question: "Progress toward degree requirements.",
    answer: "Core: 18/20 done. Major electives: 9/12. GenEd: 12/12 complete. Free electives: 5/8. Capstone: not started (Semester 7). Projected graduation: June 2026 — on schedule.",
    insight: "Start Capstone planning in Semester 6 — secure advisor by March 2025.",
    actionLink: { label: "View progress tracker", href: "/dashboard/student/progress" },
  },
  {
    number: 3,
    title: "What should I focus on this term?",
    question: "Priority actions for academic success.",
    answer: "(1) CS301 (ML) — 80% complete, final project due Week 12, (2) MATH201 — midterm Week 8, target 85+, (3) PHYS101 lab reports — 2 pending, (4) Register for Semester 6 by Nov 30 (CS401 AI, CS410 Security).",
    insight: "CS301 final project is 30% of grade — start literature review this week.",
    actionLink: { label: "View schedule", href: "/dashboard/student/schedule" },
  },
];

export const departmentStorySteps: StoryStep[] = [
  {
    number: 1,
    title: "How is my department performing?",
    question: "Department health snapshot for the Dept Head.",
    answer: `${CS_DEPT?.name}: ${CS_DEPT?.studentCount.toLocaleString()} students (+87 YoY), ${CS_DEPT?.facultyCount} faculty, ${CS_DEPT?.courseCount} courses. Budget utilization 78% (target ≤85%). All programs accredited. Student-faculty ratio 1:${Math.round(CS_DEPT?.studentCount / CS_DEPT?.facultyCount || 45)} (university avg 1:${Math.round(TOTAL_STUDENTS / TOTAL_FACULTY)}). 3 new hires this year.`,
    insight: "Growth outpacing faculty hiring — ratio drifting above university average.",
    actionLink: { label: "View department overview", href: "/dashboard/department/cs" },
  },
  {
    number: 2,
    title: "Which programs are growing or shrinking?",
    question: "Enrollment trends by degree level.",
    answer: "BS CS: 580 students (+12%). BS SE: 320 (+8%). BS DS: 185 (+22% — fastest growing). MS CS: 98 (+5%). PhD CS: 42 (stable). Diploma: 22 (-15%). Data Science driving 40% of growth.",
    insight: "Data Science is the growth engine — consider dedicated faculty line.",
    actionLink: { label: "View program breakdown", href: "/dashboard/department/cs/analytics" },
  },
  {
    number: 3,
    title: "Are we adequately staffed and resourced?",
    question: "Faculty workload, budget, and space adequacy.",
    answer: `Avg faculty load: 3.4 courses (target 3.0). Budget: PKR ${(CS_DEPT?.budget / 1000000).toLocaleString()}M, 78% utilized. Lab utilization: 84% (CS-Lab1 at 95%). 2 faculty on leave. Need: 2 tenure-track hires (AI, Cybersecurity), PKR 8M for Lab 2 upgrade.`,
    insight: "Lab 1 saturation blocks enrollment growth — Lab 2 upgrade unlocks 60 more seats.",
    actionLink: { label: "View budget & resources", href: "/dashboard/department/cs/budget" },
  },
  {
    number: 4,
    title: "What are our priorities for next semester?",
    question: "Actionable plan for department leadership.",
    answer: "(1) Recruit 2 faculty by March 2025 (PKR 12M budget approved), (2) Upgrade CS-Lab2 by Aug 2025 (PKR 8M), (3) Launch BS Data Science marketing campaign (target +50 apps), (4) Review PhD supervision capacity — 3 faculty at max load.",
    insight: "Faculty hiring timeline is critical — start search committees in January.",
    actionLink: { label: "View action items", href: "/dashboard/department/cs" },
  },
];

export type { StoryStep };