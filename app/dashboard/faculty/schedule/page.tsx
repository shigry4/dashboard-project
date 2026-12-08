"use client";

import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/shared/ui/Card";
import { PageHeader } from "@/components/shared/ui/PageHeader";
import { facultySchedule, FacultyScheduleDay } from "@/data/mock/sections";

export default function FacultySchedule() {
  const [currentDay, setCurrentDay] = useState(0);

  useEffect(() => {
    setCurrentDay(new Date().getDate());
  }, []);

  const hasSessionDays = [2, 3, 4, 5, 6, 9, 10, 11, 12, 13, 16, 17, 18, 19, 20, 23, 24, 25, 26, 27, 30];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Weekly Schedule"
        description="Your teaching schedule for the current semester"
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {facultySchedule.map((day) => (
          <Card key={day.day} className="h-full">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">{day.day}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {day.sessions.length === 0 ? (
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 text-center py-4">No sessions</p>
                ) : (
                  day.sessions.map((session, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-[#F3F7FF] border border-[#DFE8F8] dark:bg-[#0F172A] dark:border-[#334155]"
                    >
                      <p className="font-semibold text-[#0A1B3D] dark:text-white">{session.course}</p>
                      <p className="font-mono text-xs text-[#56657F] dark:text-[#94A3B8] mt-0.5">
                        {session.time} · {session.room} · {session.type}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Calendar View */}
      <Card>
        <CardHeader>
          <CardTitle>Month View</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-1">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <div key={d} className="p-2 text-center font-mono text-xs font-medium text-[#56657F] dark:text-[#94A3B8]">
                {d}
              </div>
            ))}
            {/* Empty cells for days before 1st */}
            {[...Array(1)].map((_, i) => (
              <div key={`empty-${i}`} className="aspect-square" />
            ))}
            {/* Days 1-30 */}
            {[...Array(30)].map((_, i) => {
              const day = i + 1;
              const today = currentDay === day;
              const hasSession = hasSessionDays.includes(day);
              return (
                <div
                  key={day}
                  className={`aspect-square flex items-center justify-center rounded-lg text-sm font-mono transition-colors ${
                    today ? "bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 font-bold" : "text-zinc-600 dark:text-zinc-400"
                  } ${hasSession && !today ? "bg-blue-50 dark:bg-blue-900/20" : ""}`}
                >
                  {day}
                  {hasSession && (
                    <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-primary-500" />
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}