"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/shared/ui/Card";
import { PageHeader, PrimaryButton } from "@/components/shared/ui/PageHeader";
import { facultyGradebook, GradebookEntry } from "@/data/mock/sections";

export default function FacultyGrades() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "draft" | "submitted">("all");
  const [courseFilter, setCourseFilter] = useState<string>("all");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<Partial<GradebookEntry>>({});

  const courses = [...new Set(facultyGradebook.map((g) => g.course))];

  const filteredGrades = facultyGradebook.filter((grade) => {
    const matchesSearch =
      grade.student.toLowerCase().includes(searchTerm.toLowerCase()) ||
      grade.studentId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || grade.status === statusFilter;
    const matchesCourse = courseFilter === "all" || grade.course === courseFilter;
    return matchesSearch && matchesStatus && matchesCourse;
  });

  const getLetterGrade = (total: number): string => {
    if (total >= 90) return "A";
    if (total >= 85) return "A-";
    if (total >= 80) return "B+";
    if (total >= 75) return "B";
    if (total >= 70) return "B-";
    if (total >= 65) return "C+";
    if (total >= 60) return "C";
    if (total >= 55) return "C-";
    if (total >= 50) return "D";
    return "F";
  };

  const getGradeColor = (letter: string) => {
    if (letter.startsWith("A")) return "text-green-600 dark:text-green-400";
    if (letter.startsWith("B")) return "text-blue-600 dark:text-blue-400";
    if (letter.startsWith("C")) return "text-amber-600 dark:text-amber-400";
    if (letter === "D") return "text-orange-600 dark:text-orange-400";
    return "text-red-600 dark:text-red-400";
  };

  const calculateTotal = (v: Partial<GradebookEntry>) => {
    const a = v.assignment ?? 0;
    const m = v.midterm ?? 0;
    const f = v.final ?? 0;
    return Math.round((a * 0.3 + m * 0.3 + f * 0.4) * 10) / 10;
  };

  const handleSave = (entry: GradebookEntry) => {
    // In a real app, this would call an API
    setEditingId(null);
    setEditValues({});
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Grades / Gradebook"
        description="Enter, review, and submit grades for your courses"
        actions={
          <PrimaryButton>
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Export Grades
          </PrimaryButton>
        }
      />

      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4">
          <CardTitle>Gradebook</CardTitle>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <div className="relative flex-1">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search students..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as "all" | "draft" | "submitted")}
              className="px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent min-w-[150px]"
            >
              <option value="all">All Statuses</option>
              <option value="draft">Draft</option>
              <option value="submitted">Submitted</option>
            </select>
            <select
              value={courseFilter}
              onChange={(e) => setCourseFilter(e.target.value)}
              className="px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent min-w-[150px]"
            >
              <option value="all">All Courses</option>
              {courses.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left font-mono text-xs uppercase tracking-[0.08em] text-[#56657F] dark:text-[#94A3B8] border-b border-[#DFE8F8] dark:border-[#334155]">
                  <th className="pb-3 font-medium">Student</th>
                  <th className="pb-3 font-medium">Course</th>
                  <th className="pb-3 font-medium text-right">Assignments (30%)</th>
                  <th className="pb-3 font-medium text-right">Midterm (30%)</th>
                  <th className="pb-3 font-medium text-right">Final (40%)</th>
                  <th className="pb-3 font-medium text-right">Total</th>
                  <th className="pb-3 font-medium text-right">Letter</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFE8F8] dark:divide-[#334155]">
                {filteredGrades.map((grade) => {
                  const isEditing = editingId === grade.id;
                  const current = isEditing ? { ...grade, ...editValues } : grade;
                  const total = calculateTotal(current);
                  const letter = getLetterGrade(total);
                  const gradeColor = getGradeColor(letter);

                  return (
                    <tr key={grade.id} className="hover:bg-[#F3F7FF] dark:hover:bg-[#0F172A]/60 transition-colors">
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                            <span className="text-xs font-medium text-primary-700 dark:text-primary-300">
                              {grade.student.split(" ").map(n => n[0]).join("").toUpperCase()}
                            </span>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-zinc-900 dark:text-white">{grade.student}</p>
                            <p className="text-xs text-zinc-500 dark:text-zinc-400 font-mono">{grade.studentId}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 font-mono text-sm text-primary-600 dark:text-primary-400">{grade.course}</td>
                      <td className="py-4 text-right">
                        {isEditing ? (
                          <input
                            type="number"
                            min="0"
                            max="100"
                            step="0.1"
                            value={editValues.assignment ?? grade.assignment}
                            onChange={(e) => setEditValues({ ...editValues, assignment: Number(e.target.value) })}
                            className="w-20 px-2 py-1 border border-zinc-200 dark:border-zinc-700 rounded bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white text-right focus:outline-none focus:ring-2 focus:ring-primary-500"
                          />
                        ) : (
                          <span className="font-mono">{grade.assignment}</span>
                        )}
                      </td>
                      <td className="py-4 text-right">
                        {isEditing ? (
                          <input
                            type="number"
                            min="0"
                            max="100"
                            step="0.1"
                            value={editValues.midterm ?? grade.midterm}
                            onChange={(e) => setEditValues({ ...editValues, midterm: Number(e.target.value) })}
                            className="w-20 px-2 py-1 border border-zinc-200 dark:border-zinc-700 rounded bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white text-right focus:outline-none focus:ring-2 focus:ring-primary-500"
                          />
                        ) : (
                          <span className="font-mono">{grade.midterm}</span>
                        )}
                      </td>
                      <td className="py-4 text-right">
                        {isEditing ? (
                          <input
                            type="number"
                            min="0"
                            max="100"
                            step="0.1"
                            value={editValues.final ?? grade.final}
                            onChange={(e) => setEditValues({ ...editValues, final: Number(e.target.value) })}
                            className="w-20 px-2 py-1 border border-zinc-200 dark:border-zinc-700 rounded bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white text-right focus:outline-none focus:ring-2 focus:ring-primary-500"
                          />
                        ) : (
                          <span className="font-mono">{grade.final}</span>
                        )}
                      </td>
                      <td className="py-4 text-right font-mono font-medium text-zinc-900 dark:text-white">{total.toFixed(1)}</td>
                      <td className="py-4 text-right">
                        <span className={`font-semibold ${gradeColor}`}>{letter}</span>
                      </td>
                      <td className="py-4">
                        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                          current.status === "submitted"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-800/50"
                            : "bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-800/50"
                        }`}>
                          {current.status === "submitted" ? "Submitted" : "Draft"}
                        </span>
                      </td>
                      <td className="py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {isEditing ? (
                            <>
                              <button
                                onClick={() => handleSave(grade)}
                                className="p-2 text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300 rounded-lg hover:bg-green-50 dark:hover:bg-green-900/30 transition-colors"
                                aria-label="Save"
                              >
                                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                              </button>
                              <button
                                onClick={() => { setEditingId(null); setEditValues({}); }}
                                className="p-2 text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                                aria-label="Cancel"
                              >
                                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                              </button>
                            </>
                          ) : grade.status === "draft" ? (
                            <button
                              onClick={() => { setEditingId(grade.id); setEditValues({}); }}
                              className="p-2 text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/30 transition-colors"
                              aria-label="Edit grades"
                            >
                              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                            </button>
                          ) : (
                            <button
                              className="p-2 text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                              aria-label="View grades"
                              disabled
                            >
                              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                            </button>
                          )}
                          <button
                            className="p-2 text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                            aria-label="View student"
                          >
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {filteredGrades.length === 0 && (
            <div className="text-center py-12">
              <svg className="mx-auto h-12 w-12 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="mt-4 text-zinc-500 dark:text-zinc-400">No grades found matching your criteria</p>
            </div>
          )}

          <div className="mt-4 flex items-center justify-between text-sm text-zinc-500 dark:text-zinc-400">
            <p>Showing {filteredGrades.length} of {facultyGradebook.length} grade entries</p>
            <div className="flex gap-2">
              <button className="px-3 py-1 border border-zinc-200 dark:border-zinc-700 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-50" disabled>Previous</button>
              <button className="px-3 py-1 border border-zinc-200 dark:border-zinc-700 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-50" disabled>Next</button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}