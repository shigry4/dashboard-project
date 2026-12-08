"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/shared/ui/Card";
import { PageHeader } from "@/components/shared/ui/PageHeader";
import { studentGradeList, StudentGradeRow } from "@/data/mock/sections";

export default function StudentGrades() {
  const calculateCGPA = (grades: StudentGradeRow[]) => {
    const graded = grades.filter(g => g.status === "Graded");
    if (graded.length === 0) return 0;
    const totalPoints = graded.reduce((sum, g) => sum + g.gradePoints * g.credits, 0);
    const totalCredits = graded.reduce((sum, g) => sum + g.credits, 0);
    return Math.round((totalPoints / totalCredits) * 100) / 100;
  };

  const cgpa = calculateCGPA(studentGradeList);
  const totalCredits = studentGradeList.filter(g => g.status === "Graded").reduce((sum, g) => sum + g.credits, 0);

  const getGradeColor = (letter: string) => {
    if (letter.startsWith("A")) return "text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/30 border-green-200 dark:border-green-800/50";
    if (letter.startsWith("B")) return "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 border-blue-200 dark:border-blue-800/50";
    if (letter.startsWith("C")) return "text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/30 border-amber-200 dark:border-amber-800/50";
    if (letter === "D") return "text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/30 border-orange-200 dark:border-orange-800/50";
    return "text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/30 border-red-200 dark:border-red-800/50";
  };

  const getStatusBadge = (status: StudentGradeRow["status"]) => {
    const badges: Record<StudentGradeRow["status"], { label: string; className: string }> = {
      Graded: { label: "Graded", className: "bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-800/50" },
      "In Progress": { label: "In Progress", className: "bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800/50" },
      Pending: { label: "Pending", className: "bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-800/50" },
    };
    return badges[status];
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Grades"
        description="View your grades and academic performance for the current term"
      />

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.12em] font-medium text-[#56657F] dark:text-[#94A3B8]">Current Term GPA</p>
              <p className="font-display text-3xl font-extrabold text-[#0A1B3D] dark:text-white mt-1">{cgpa.toFixed(2)} / 4.0</p>
            </div>
            <div className="p-3 rounded-xl bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400">
              <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.12em] font-medium text-[#56657F] dark:text-[#94A3B8]">Credits Earned</p>
              <p className="font-display text-3xl font-extrabold text-[#0A1B3D] dark:text-white mt-1">{totalCredits}</p>
            </div>
            <div className="p-3 rounded-xl bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
              <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.12em] font-medium text-[#56657F] dark:text-[#94A3B8]">Courses This Term</p>
              <p className="font-display text-3xl font-extrabold text-[#0A1B3D] dark:text-white mt-1">{studentGradeList.length}</p>
            </div>
            <div className="p-3 rounded-xl bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400">
              <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-4 0h8m-4 0v8m0 0l4-4m-4 4l-4-4" /></svg>
            </div>
          </div>
        </Card>
      </div>

      {/* Grade Table */}
      <Card>
        <CardHeader>
          <CardTitle>Course Grades</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left font-mono text-xs uppercase tracking-[0.08em] text-[#56657F] dark:text-[#94A3B8] border-b border-[#DFE8F8] dark:border-[#334155]">
                  <th className="pb-3 font-medium">Course</th>
                  <th className="pb-3 font-medium text-right">Credits</th>
                  <th className="pb-3 font-medium text-right">Assignments</th>
                  <th className="pb-3 font-medium text-right">Midterm</th>
                  <th className="pb-3 font-medium text-right">Final</th>
                  <th className="pb-3 font-medium text-right">Total</th>
                  <th className="pb-3 font-medium text-right">Letter Grade</th>
                  <th className="pb-3 font-medium text-right">Grade Points</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFE8F8] dark:divide-[#334155]">
                {studentGradeList.map((grade) => {
                  const gradeColor = getGradeColor(grade.letter);
                  const statusBadge = getStatusBadge(grade.status);
                  return (
                    <tr key={grade.id} className="hover:bg-[#F3F7FF] dark:hover:bg-[#0F172A]/60 transition-colors">
                      <td className="py-4">
                        <div>
                          <p className="font-semibold text-[#0A1B3D] dark:text-white">{grade.course}</p>
                          <p className="font-mono text-xs text-[#56657F] dark:text-[#94A3B8]">{grade.code}</p>
                        </div>
                      </td>
                      <td className="py-4 text-right font-mono text-[#0A1B3D] dark:text-white">{grade.credits}</td>
                      <td className="py-4 text-right font-mono text-[#56657F] dark:text-[#94A3B8]">{grade.assignments}</td>
                      <td className="py-4 text-right font-mono text-[#56657F] dark:text-[#94A3B8]">{grade.midterm}</td>
                      <td className="py-4 text-right font-mono text-[#56657F] dark:text-[#94A3B8]">{grade.final}</td>
                      <td className="py-4 text-right font-mono font-medium text-[#0A1B3D] dark:text-white">{grade.total}</td>
                      <td className="py-4 text-right">
                        <span className={`inline-flex px-2.5 py-1 font-mono text-xs font-bold rounded-full border ${gradeColor}`}>
                          {grade.letter}
                        </span>
                      </td>
                      <td className="py-4 text-right font-mono font-medium text-[#0A1B3D] dark:text-white">{grade.gradePoints.toFixed(2)}</td>
                      <td className="py-4">
                        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${statusBadge.className}`}>
                          {statusBadge.label}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Grade Distribution Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Grade Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { grade: "A", count: studentGradeList.filter(g => g.letter.startsWith("A")).length, color: "#047857" },
              { grade: "B", count: studentGradeList.filter(g => g.letter.startsWith("B")).length, color: "#0C54CD" },
              { grade: "C", count: studentGradeList.filter(g => g.letter.startsWith("C")).length, color: "#D97706" },
              { grade: "D/F", count: studentGradeList.filter(g => g.letter === "D" || g.letter === "F").length, color: "#DC2626" },
            ].map((item) => (
              <div key={item.grade} className="flex items-center gap-4">
                <span className="w-12 font-mono text-sm font-medium text-[#56657F] dark:text-[#94A3B8]">{item.grade}</span>
                <div className="flex-1 h-2 bg-zinc-200 dark:bg-zinc-700 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all" style={{ width: `${(item.count / studentGradeList.length) * 100}%`, backgroundColor: item.color }} />
                </div>
                <span className="w-12 text-right font-mono text-sm text-[#56657F] dark:text-[#94A3B8]">{item.count}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}