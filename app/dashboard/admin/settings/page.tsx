"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/shared/ui/Card";
import { PageHeader, PrimaryButton, SecondaryButton } from "@/components/shared/ui/PageHeader";
import { adminSettings } from "@/data/mock/sections";

export default function AdminSettings() {
  const [activeTab, setActiveTab] = useState<"university" | "academic" | "notifications" | "security">("university");
  const [saved, setSaved] = useState(false);

  const tabs = [
    { id: "university" as const, label: "University", icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    )},
    { id: "academic" as const, label: "Academic", icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    )},
    { id: "notifications" as const, label: "Notifications", icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
      </svg>
    )},
    { id: "security" as const, label: "Security", icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    )},
  ];

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        description="Configure university-wide settings and preferences"
        actions={
          <>
            <SecondaryButton onClick={handleSave} disabled={saved}>
              {saved ? "Saved" : "Save Changes"}
            </SecondaryButton>
          </>
        }
      />

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar Tabs */}
        <Card className="lg:w-64 flex-shrink-0">
          <CardContent className="p-2">
            <nav className="space-y-1" role="tablist">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? "bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300"
                      : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </nav>
          </CardContent>
        </Card>

        {/* Tab Content */}
        <Card className="flex-1">
          <CardContent className="p-6">
            {activeTab === "university" && (
              <UniversitySettings />
            )}
            {activeTab === "academic" && (
              <AcademicSettings />
            )}
            {activeTab === "notifications" && (
              <NotificationSettings />
            )}
            {activeTab === "security" && (
              <SecuritySettings />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function UniversitySettings() {
  const [form, setForm] = useState(adminSettings.university);

  return (
    <div className="space-y-6 max-w-2xl">
      <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">University Information</h3>
      <p className="text-zinc-500 dark:text-zinc-400">Basic university details displayed across the platform</p>

      <div className="grid gap-4 md:grid-cols-2">
        <FormField label="University Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
        <FormField label="Short Name" value={form.shortName} onChange={(v) => setForm({ ...form, shortName: v })} />
        <FormField label="Motto" value={form.motto} onChange={(v) => setForm({ ...form, motto: v })} type="textarea" />
        <FormField label="Address" value={form.address} onChange={(v) => setForm({ ...form, address: v })} type="textarea" />
        <FormField label="Email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} type="email" />
        <FormField label="Phone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
        <FormField label="Timezone" value={form.timezone} onChange={(v) => setForm({ ...form, timezone: v })} />
      </div>
    </div>
  );
}

function AcademicSettings() {
  const [form, setForm] = useState(adminSettings.academic);

  return (
    <div className="space-y-6 max-w-2xl">
      <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">Academic Configuration</h3>
      <p className="text-zinc-500 dark:text-zinc-400">Academic year, semester, and grading settings</p>

      <div className="grid gap-4 md:grid-cols-2">
        <FormField label="Current Academic Year" value={form.currentYear} onChange={(v) => setForm({ ...form, currentYear: v })} />
        <FormField label="Current Semester" value={form.semester} onChange={(v) => setForm({ ...form, semester: v })} />
        <FormField label="Semester Start Date" value={form.startDate} onChange={(v) => setForm({ ...form, startDate: v })} type="date" />
        <FormField label="Semester End Date" value={form.endDate} onChange={(v) => setForm({ ...form, endDate: v })} type="date" />
        <FormField label="Grading Scheme" value={form.gradingScheme} onChange={(v) => setForm({ ...form, gradingScheme: v })} />
        <FormField label="Passing Score" value={String(form.passingScore)} onChange={(v) => setForm({ ...form, passingScore: Number(v) })} type="number" />
      </div>
    </div>
  );
}

function NotificationSettings() {
  const [form, setForm] = useState(adminSettings.notifications);

  return (
    <div className="space-y-6 max-w-2xl">
      <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">Notification Preferences</h3>
      <p className="text-zinc-500 dark:text-zinc-400">Configure how and when notifications are sent</p>

      <div className="space-y-4">
        <ToggleField label="Email Notifications" description="Send notifications via email" checked={form.emailEnabled} onChange={(v) => setForm({ ...form, emailEnabled: v })} />
        <ToggleField label="SMS Notifications" description="Send notifications via SMS (requires gateway)" checked={form.smsEnabled} onChange={(v) => setForm({ ...form, smsEnabled: v })} />
        <ToggleField label="Enrollment Alerts" description="Notify admins of new enrollments" checked={form.enrollmentAlerts} onChange={(v) => setForm({ ...form, enrollmentAlerts: v })} />
        <ToggleField label="Grade Submission Alerts" description="Alert faculty of pending grade submissions" checked={form.gradeAlerts} onChange={(v) => setForm({ ...form, gradeAlerts: v })} />
        <ToggleField label="Budget Alerts" description="Notify on budget threshold breaches" checked={form.budgetAlerts} onChange={(v) => setForm({ ...form, budgetAlerts: v })} />
      </div>
    </div>
  );
}

function SecuritySettings() {
  const [form, setForm] = useState(adminSettings.security);

  return (
    <div className="space-y-6 max-w-2xl">
      <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">Security Settings</h3>
      <p className="text-zinc-500 dark:text-zinc-400">Authentication and access control configuration</p>

      <div className="space-y-4">
        <ToggleField label="Two-Factor Authentication" description="Require 2FA for all admin accounts" checked={form.twoFactor} onChange={(v) => setForm({ ...form, twoFactor: v })} />
        <div className="space-y-2">
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Session Timeout (minutes)</label>
          <input
            type="number"
            min="5"
            max="480"
            value={form.sessionTimeout}
            onChange={(e) => setForm({ ...form, sessionTimeout: Number(e.target.value) })}
            className="w-full md:w-48 px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Password Policy</label>
          <select
            value={form.passwordPolicy}
            onChange={(e) => setForm({ ...form, passwordPolicy: e.target.value })}
            className="w-full md:w-72 px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="Standard (8+ chars)">Standard (8+ chars)</option>
            <option value="Strong (8+ chars, mixed case, number)">Strong (8+ chars, mixed case, number)</option>
            <option value="Very Strong (12+ chars, mixed case, number, symbol)">Very Strong (12+ chars, mixed case, number, symbol)</option>
          </select>
        </div>
      </div>

      <div className="pt-6 border-t border-zinc-200 dark:border-zinc-800">
        <h4 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4">Danger Zone</h4>
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-red-300 dark:border-red-700 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors">
            Reset All Settings
          </button>
          <button className="px-4 py-2 border border-red-300 dark:border-red-700 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors">
            Clear All Data
          </button>
        </div>
      </div>
    </div>
  );
}

function FormField({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "email" | "number" | "date" | "textarea";
}) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">{label}</label>
      {type === "textarea" ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={3}
          className="w-full px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
      )}
    </div>
  );
}

function ToggleField({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex items-start gap-3 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 h-4 w-4 rounded border-zinc-300 text-primary-600 focus:ring-primary-500"
      />
      <div>
        <p className="text-sm font-medium text-zinc-900 dark:text-white">{label}</p>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">{description}</p>
      </div>
    </label>
  );
}