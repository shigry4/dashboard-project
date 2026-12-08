"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/shared/ui/Card";
import { PageHeader } from "@/components/shared/ui/PageHeader";
import { studentTimetable, StudentTimetableDay } from "@/data/mock/sections";

export default function StudentSchedule() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Weekly Schedule"
        description="Your class timetable for Fall 2024"
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {studentTimetable.map((day) => (
          <Card key={day.day} className="h-full">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">{day.day}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {day.slots.length === 0 ? (
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 text-center py-4">Free</p>
                ) : (
                  day.slots.map((slot, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-[#F3F7FF] border border-[#DFE8F8] dark:bg-[#0F172A] dark:border-[#334155]"
                    >
                      <p className="font-semibold text-[#0A1B3D] dark:text-white">{slot.course}</p>
                      <p className="font-mono text-xs text-[#56657F] dark:text-[#94A3B8] mt-0.5">
                        {slot.code} · {slot.time} · {slot.room} · {slot.type}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Exam Schedule */}
      <Card>
        <CardHeader>
          <CardTitle>Upcoming Exams</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { course: "CS301 - Machine Learning", date: "Dec 18, 2024", time: "09:00-12:00", room: "CS-301", type: "Final Exam" },
              { course: "MATH201 - Discrete Math", date: "Dec 20, 2024", time: "14:00-17:00", room: "B-102", type: "Final Exam" },
              { course: "PHYS101 - Physics", date: "Dec 22, 2024", time: "09:00-12:00", room: "PH-201", type: "Final Exam" },
              { course: "ENG101 - Communication", date: "Dec 23, 2024", time: "10:00-12:00", room: "A-205", type: "Final Exam" },
            ].map((exam, i) => (
              <div key={i} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3.5 rounded-xl bg-[#F3F7FF] border border-[#DFE8F8] dark:bg-[#0F172A] dark:border-[#334155]">
                <div>
                  <p className="font-semibold text-[#0A1B3D] dark:text-white">{exam.course}</p>
                  <p className="font-mono text-xs text-[#56657F] dark:text-[#94A3B8] mt-0.5">{exam.type} · {exam.room}</p>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span className="flex items-center gap-1 text-[#56657F] dark:text-[#94A3B8]">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    {exam.date}
                  </span>
                  <span className="flex items-center gap-1 text-[#56657F] dark:text-[#94A3B8]">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    {exam.time}
                  </span>
                  <span className="px-2.5 py-1 font-mono text-xs font-medium rounded-full bg-red-50 text-red-700 border border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800/50">{exam.type}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}