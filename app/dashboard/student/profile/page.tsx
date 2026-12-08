"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/shared/ui/Card";
import { PageHeader } from "@/components/shared/ui/PageHeader";
import { studentProfile, StudentProfileData } from "@/data/mock/sections";
import { Mail, Phone, MapPin, User, Calendar, GraduationCap, Award, TrendingUp, TrendingDown, Minus } from "lucide-react";

export default function StudentProfile() {
  const profile = studentProfile;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Profile"
        description="Your personal and academic information"
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile Card */}
        <Card className="lg:col-span-1">
          <CardContent className="p-6 text-center">
            <div className="mx-auto mb-4 h-24 w-24 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
              <span className="text-3xl font-bold text-primary-700 dark:text-primary-300">
                {profile.name.split(" ").map(n => n[0]).join("")}
              </span>
            </div>
            <h3 className="text-xl font-semibold text-[#0A1B3D] dark:text-white">{profile.name}</h3>
            <p className="font-mono text-sm text-[#56657F] dark:text-[#94A3B8] mt-1">{profile.studentId}</p>
            <p className="text-sm text-[#56657F] dark:text-[#94A3B8] mt-2">{profile.program}</p>
            <p className="text-sm text-[#56657F] dark:text-[#94A3B8]">{profile.department} · Batch {profile.batch}</p>

            <div className="mt-4 flex items-center justify-center gap-4 text-sm">
              <span className="px-2.5 py-1 font-mono text-xs font-medium rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-800/50">
                {profile.status}
              </span>
              <span className="px-2.5 py-1 font-mono text-xs font-medium rounded-full bg-primary-50 text-primary-700 border border-primary-200 dark:bg-primary-900/30 dark:text-primary-300 dark:border-primary-800/50">
                Semester {profile.semester}
              </span>
            </div>

            <div className="mt-6 pt-6 border-t border-[#DFE8F8] dark:border-[#334155]">
              <p className="font-mono text-xs uppercase tracking-[0.12em] font-medium text-[#56657F] dark:text-[#94A3B8]">CGPA</p>
              <p className="font-display text-4xl font-extrabold text-[#0A1B3D] dark:text-white mt-1">{profile.cgpa.toFixed(2)} / 4.0</p>
            </div>
          </CardContent>
        </Card>

        {/* Details */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <InfoField label="Email" value={profile.email} icon={<Mail className="h-5 w-5" />} />
              <InfoField label="Phone" value={profile.phone} icon={<Phone className="h-5 w-5" />} />
              <InfoField label="Address" value={profile.address} icon={<MapPin className="h-5 w-5" />} />
              <InfoField label="Advisor" value={profile.advisor} icon={<User className="h-5 w-5" />} />
              <InfoField label="Enrollment Date" value={new Date(profile.enrollmentDate).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })} icon={<Calendar className="h-5 w-5" />} />
              <InfoField label="Expected Graduation" value={new Date(profile.expectedGraduation).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })} icon={<GraduationCap className="h-5 w-5" />} />
            </div>
          </CardContent>
        </Card>

        {/* Academic Summary */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Academic Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-4">
              <StatBox label="Credits Completed" value={profile.creditsCompleted} />
              <StatBox label="Credits Required" value={profile.creditsRequired} />
              <StatBox label="Progress" value={`${Math.round((profile.creditsCompleted / profile.creditsRequired) * 100)}%`} />
              <StatBox label="Current Semester" value={profile.semester} />
            </div>

            <div className="mt-6 pt-6 border-t border-[#DFE8F8] dark:border-[#334155]">
              <h4 className="font-semibold text-[#0A1B3D] dark:text-white mb-3">Current Courses</h4>
              <div className="flex flex-wrap gap-2">
                {profile.courses.map((course) => (
                  <span key={course} className="px-3 py-1 text-sm font-medium bg-primary-50 text-primary-700 border border-primary-200 rounded-lg dark:bg-primary-900/30 dark:text-primary-300 dark:border-primary-800/50">
                    {course}
                  </span>
                ))}
              </div>
            </div>

            {profile.achievements.length > 0 && (
              <div className="mt-6 pt-6 border-t border-[#DFE8F8] dark:border-[#334155]">
                <h4 className="font-semibold text-[#0A1B3D] dark:text-white mb-3">Achievements</h4>
                <ul className="space-y-2">
                  {profile.achievements.map((achievement, i) => (
                    <li key={i} className="flex items-center gap-3 p-3 rounded-xl bg-[#F3F7FF] border border-[#DFE8F8] dark:bg-[#0F172A] dark:border-[#334155]">
                      <Award className="h-5 w-5 text-amber-500" />
                      <span className="text-sm text-[#0A1B3D] dark:text-white">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Quick Stats</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <QuickStat label="Attendance Rate" value="94%" trend="+2%" trendDirection="up" />
              <QuickStat label="Assignments Submitted" value="47/48" trend="+3" trendDirection="up" />
              <QuickStat label="Library Books Borrowed" value="3" trend="0" trendDirection="neutral" />
              <QuickStat label="Events Attended" value="12" trend="+5" trendDirection="up" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function InfoField({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3 p-3 rounded-xl bg-[#F3F7FF] border border-[#DFE8F8] dark:bg-[#0F172A] dark:border-[#334155]">
      <div className="flex-shrink-0 p-2 rounded-lg bg-white dark:bg-zinc-800 text-[#0C54CD] dark:text-[#38BDF8]">{icon}</div>
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.12em] font-medium text-[#56657F] dark:text-[#94A3B8]">{label}</p>
        <p className="text-sm text-[#0A1B3D] dark:text-white mt-0.5">{value}</p>
      </div>
    </div>
  );
}

function StatBox({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="p-4 rounded-xl bg-white dark:bg-[#1E293B] border border-[#DFE8F8] dark:border-[#334155] text-center">
      <p className="font-display text-2xl font-extrabold text-[#0A1B3D] dark:text-white">{value}</p>
      <p className="font-mono text-xs uppercase tracking-[0.12em] font-medium text-[#56657F] dark:text-[#94A3B8] mt-1">{label}</p>
    </div>
  );
}

function QuickStat({ label, value, trend, trendDirection }: { label: string; value: string; trend: string; trendDirection: "up" | "down" | "neutral" }) {
  const trendColors = {
    up: "text-green-600 dark:text-green-400",
    down: "text-red-600 dark:text-red-400",
    neutral: "text-zinc-500 dark:text-zinc-400",
  };
  const trendIcons = {
    up: <TrendingUp className="h-3 w-3" />,
    down: <TrendingDown className="h-3 w-3" />,
    neutral: <Minus className="h-3 w-3" />,
  };

  return (
    <div className="flex items-center justify-between p-3 rounded-xl bg-[#F3F7FF] border border-[#DFE8F8] dark:bg-[#0F172A] dark:border-[#334155]">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.12em] font-medium text-[#56657F] dark:text-[#94A3B8]">{label}</p>
        <p className="font-semibold text-[#0A1B3D] dark:text-white">{value}</p>
      </div>
      <span className={`flex items-center gap-1 font-mono text-xs font-medium ${trendColors[trendDirection]}`}>
        {trendIcons[trendDirection]}
        {trend}
      </span>
    </div>
  );
}