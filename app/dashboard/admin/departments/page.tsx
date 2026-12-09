"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/shared/ui/Card";
import { PageHeader, PrimaryButton } from "@/components/shared/ui/PageHeader";
import { Modal } from "@/components/shared/ui/Modal";
import { adminDepartmentRows, AdminDepartmentRow } from "@/data/mock/sections";
import { Loader2 } from "lucide-react";

export default function AdminDepartments() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "Active" | "Review" | "Accredited">("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    code: "",
    head: "",
    faculty: "",
    students: "",
    courses: "",
    budget: "",
    campus: "Islamabad",
    utilization: "",
    status: "Active" as "Active" | "Review" | "Accredited",
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = "Department name is required";
    if (!formData.code.trim()) errors.code = "Department code is required";
    if (!formData.head.trim()) errors.head = "Department head is required";
    if (!formData.faculty) errors.faculty = "Faculty count is required";
    if (!formData.students) errors.students = "Student count is required";
    if (!formData.courses) errors.courses = "Course count is required";
    if (!formData.budget) errors.budget = "Budget is required";
    if (!formData.utilization) errors.utilization = "Utilization is required";
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 800));

    const newDept: AdminDepartmentRow = {
      id: formData.code.toLowerCase(),
      code: formData.code.toUpperCase(),
      name: formData.name,
      head: formData.head,
      faculty: Number(formData.faculty),
      students: Number(formData.students),
      courses: Number(formData.courses),
      budget: Number(formData.budget),
      campus: formData.campus,
      utilization: Number(formData.utilization),
      status: formData.status,
    };

    adminDepartmentRows.unshift(newDept);

    setIsSubmitting(false);
    setIsModalOpen(false);
    setSuccessMessage(`Department "${formData.name}" added successfully.`);
    setFormData({
      name: "",
      code: "",
      head: "",
      faculty: "",
      students: "",
      courses: "",
      budget: "",
      campus: "Islamabad",
      utilization: "",
      status: "Active",
    });
    setFormErrors({});
  };

  const filteredDepartments = adminDepartmentRows.filter((dept) => {
    const matchesSearch =
      dept.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dept.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dept.head.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dept.campus.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === "all" || dept.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: "Active" | "Review" | "Accredited") => {
    const badges: Record<"Active" | "Review" | "Accredited", { label: string; className: string }> = {
      Active: { label: "Active", className: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300" },
      Review: { label: "Under Review", className: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300" },
      Accredited: { label: "Accredited", className: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300" },
    };
    return badges[status];
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Departments"
        description="Manage all university departments and their configurations"
        actions={
          <PrimaryButton onClick={() => setIsModalOpen(true)}>
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Add Department
          </PrimaryButton>
        }
      />

      {successMessage && (
        <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#ECFDF5] dark:bg-emerald-900/30 border border-[#A7F3D0] dark:border-emerald-800/50 text-[#047857] dark:text-[#34D399] text-sm">
          <span>{successMessage}</span>
          <button
            type="button"
            onClick={() => setSuccessMessage(null)}
            className="text-xs font-mono uppercase tracking-[0.08em] hover:underline"
          >
            Dismiss
          </button>
        </div>
      )}

      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4">
          <CardTitle>All Departments</CardTitle>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <div className="relative flex-1">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search departments..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as "all" | "Active" | "Review" | "Accredited")}
              className="px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent min-w-[180px]"
            >
              <option value="all">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Review">Under Review</option>
              <option value="Accredited">Accredited</option>
            </select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px] border-collapse">
              <thead>
                <tr className="text-left font-mono text-xs uppercase tracking-[0.08em] text-[#56657F] dark:text-[#94A3B8] border-b border-[#DFE8F8] dark:border-[#334155]">
                  <th className="py-3 pr-4 font-medium whitespace-nowrap">Department</th>
                  <th className="px-3 py-3 font-medium whitespace-nowrap">Code</th>
                  <th className="px-3 py-3 font-medium whitespace-nowrap">Head</th>
                  <th className="px-3 py-3 font-medium text-right whitespace-nowrap">Faculty</th>
                  <th className="px-3 py-3 font-medium text-right whitespace-nowrap">Students</th>
                  <th className="px-3 py-3 font-medium text-right whitespace-nowrap">Courses</th>
                  <th className="px-3 py-3 font-medium text-right whitespace-nowrap">Budget (M)</th>
                  <th className="px-3 py-3 font-medium whitespace-nowrap">Campus</th>
                  <th className="px-3 py-3 font-medium whitespace-nowrap">Utilization</th>
                  <th className="px-3 py-3 font-medium whitespace-nowrap">Status</th>
                  <th className="py-3 pl-3 font-medium text-right whitespace-nowrap">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFE8F8] dark:divide-[#334155]">
                {filteredDepartments.map((dept) => {
                  const statusBadge = getStatusBadge(dept.status);
                  return (
                    <tr key={dept.id} className="hover:bg-[#F3F7FF] dark:hover:bg-[#0F172A]/60 transition-colors">
                      <td className="py-4 pr-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div className="h-11 w-11 shrink-0 rounded-full bg-[#F3F7FF] border border-[#DFE8F8] dark:bg-[#0F172A] dark:border-[#334155] flex items-center justify-center">
                            <span className="font-mono text-[10px] font-bold tracking-tight text-[#0C54CD] dark:text-[#38BDF8]">
                              {dept.code}
                            </span>
                          </div>
                          <p className="text-sm font-medium text-[#0A1B3D] dark:text-white">{dept.name}</p>
                        </div>
                      </td>
                      <td className="px-3 py-4 font-mono text-sm text-[#56657F] dark:text-[#94A3B8] whitespace-nowrap">{dept.code}</td>
                      <td className="px-3 py-4 text-sm text-[#56657F] dark:text-[#CBD5E1] whitespace-nowrap">{dept.head}</td>
                      <td className="px-3 py-4 text-sm text-[#56657F] dark:text-[#CBD5E1] text-right font-mono tabular-nums whitespace-nowrap">{dept.faculty}</td>
                      <td className="px-3 py-4 text-sm text-[#56657F] dark:text-[#CBD5E1] text-right font-mono tabular-nums whitespace-nowrap">{dept.students.toLocaleString()}</td>
                      <td className="px-3 py-4 text-sm text-[#56657F] dark:text-[#CBD5E1] text-right font-mono tabular-nums whitespace-nowrap">{dept.courses}</td>
                      <td className="px-3 py-4 text-sm text-[#56657F] dark:text-[#CBD5E1] text-right font-mono tabular-nums whitespace-nowrap">PKR {dept.budget}</td>
                      <td className="px-3 py-4 text-sm text-[#56657F] dark:text-[#CBD5E1] whitespace-nowrap">{dept.campus}</td>
                      <td className="px-3 py-4 text-sm text-[#56657F] dark:text-[#CBD5E1] whitespace-nowrap">
                        <div className="flex items-center gap-2.5 min-w-[136px]">
                          <div className="flex-1 min-w-[76px] h-2 bg-[#DFE8F8] dark:bg-[#334155] rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[#0C54CD] dark:bg-[#38BDF8] rounded-full transition-all"
                              style={{ width: `${dept.utilization}%` }}
                            />
                          </div>
                          <span className="font-mono text-xs text-[#56657F] dark:text-[#94A3B8] w-10 shrink-0 text-right tabular-nums">
                            {dept.utilization}%
                          </span>
                        </div>
                      </td>
                      <td className="px-3 py-4 whitespace-nowrap">
                        <span className={`inline-flex whitespace-nowrap px-2.5 py-1 text-xs font-medium rounded-full ${statusBadge.className}`}>
                          {statusBadge.label}
                        </span>
                      </td>
                      <td className="py-4 pl-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center justify-end gap-1.5">
                          <button className="p-2 text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors" aria-label="View department">
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                          </button>
                          <button className="p-2 text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors" aria-label="Edit department">
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {filteredDepartments.length === 0 && (
            <div className="text-center py-12">
              <svg className="mx-auto h-12 w-12 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="mt-4 text-zinc-500 dark:text-zinc-400">No departments found matching your criteria</p>
            </div>
          )}

          <div className="mt-4 flex items-center justify-between text-sm text-zinc-500 dark:text-zinc-400">
            <p>Showing {filteredDepartments.length} of {adminDepartmentRows.length} departments</p>
            <div className="flex gap-2">
              <button className="px-3 py-1 border border-zinc-200 dark:border-zinc-700 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-50" disabled>Previous</button>
              <button className="px-3 py-1 border border-zinc-200 dark:border-zinc-700 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-50" disabled>Next</button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New Department"
        description="Fill in the details below to create a new university department."
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#0A1B3D] dark:text-white">Department Name <span className="text-red-500">*</span></label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                className={`w-full px-4 py-2 border rounded-xl bg-white dark:bg-[#0F172A] text-[#0A1B3D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0C54CD] transition-all ${
                  formErrors.name ? "border-red-500" : "border-[#DFE8F8] dark:border-[#334155]"
                }`}
                placeholder="Artificial Intelligence"
              />
              {formErrors.name && <p className="text-sm text-red-500">{formErrors.name}</p>}
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#0A1B3D] dark:text-white">Department Code <span className="text-red-500">*</span></label>
              <input
                type="text"
                value={formData.code}
                onChange={(e) => handleInputChange("code", e.target.value)}
                className={`w-full px-4 py-2 border rounded-xl bg-white dark:bg-[#0F172A] text-[#0A1B3D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0C54CD] transition-all ${
                  formErrors.code ? "border-red-500" : "border-[#DFE8F8] dark:border-[#334155]"
                }`}
                placeholder="AI"
              />
              {formErrors.code && <p className="text-sm text-red-500">{formErrors.code}</p>}
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#0A1B3D] dark:text-white">Department Head <span className="text-red-500">*</span></label>
              <input
                type="text"
                value={formData.head}
                onChange={(e) => handleInputChange("head", e.target.value)}
                className={`w-full px-4 py-2 border rounded-xl bg-white dark:bg-[#0F172A] text-[#0A1B3D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0C54CD] transition-all ${
                  formErrors.head ? "border-red-500" : "border-[#DFE8F8] dark:border-[#334155]"
                }`}
                placeholder="Dr. John Doe"
              />
              {formErrors.head && <p className="text-sm text-red-500">{formErrors.head}</p>}
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#0A1B3D] dark:text-white">Campus <span className="text-red-500">*</span></label>
              <select
                value={formData.campus}
                onChange={(e) => handleInputChange("campus", e.target.value)}
                className="w-full px-4 py-2 border border-[#DFE8F8] dark:border-[#334155] rounded-xl bg-white dark:bg-[#0F172A] text-[#0A1B3D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0C54CD] transition-all"
              >
                <option value="Islamabad">Islamabad</option>
                <option value="Lahore">Lahore</option>
                <option value="Faisalabad">Faisalabad</option>
                <option value="Rawalpindi">Rawalpindi</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#0A1B3D] dark:text-white">Faculty Count <span className="text-red-500">*</span></label>
              <input
                type="number"
                value={formData.faculty}
                onChange={(e) => handleInputChange("faculty", e.target.value)}
                className={`w-full px-4 py-2 border rounded-xl bg-white dark:bg-[#0F172A] text-[#0A1B3D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0C54CD] transition-all ${
                  formErrors.faculty ? "border-red-500" : "border-[#DFE8F8] dark:border-[#334155]"
                }`}
                placeholder="20"
              />
              {formErrors.faculty && <p className="text-sm text-red-500">{formErrors.faculty}</p>}
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#0A1B3D] dark:text-white">Student Count <span className="text-red-500">*</span></label>
              <input
                type="number"
                value={formData.students}
                onChange={(e) => handleInputChange("students", e.target.value)}
                className={`w-full px-4 py-2 border rounded-xl bg-white dark:bg-[#0F172A] text-[#0A1B3D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0C54CD] transition-all ${
                  formErrors.students ? "border-red-500" : "border-[#DFE8F8] dark:border-[#334155]"
                }`}
                placeholder="500"
              />
              {formErrors.students && <p className="text-sm text-red-500">{formErrors.students}</p>}
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#0A1B3D] dark:text-white">Courses Count <span className="text-red-500">*</span></label>
              <input
                type="number"
                value={formData.courses}
                onChange={(e) => handleInputChange("courses", e.target.value)}
                className={`w-full px-4 py-2 border rounded-xl bg-white dark:bg-[#0F172A] text-[#0A1B3D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0C54CD] transition-all ${
                  formErrors.courses ? "border-red-500" : "border-[#DFE8F8] dark:border-[#334155]"
                }`}
                placeholder="25"
              />
              {formErrors.courses && <p className="text-sm text-red-500">{formErrors.courses}</p>}
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#0A1B3D] dark:text-white">Budget (PKR Millions) <span className="text-red-500">*</span></label>
              <input
                type="number"
                value={formData.budget}
                onChange={(e) => handleInputChange("budget", e.target.value)}
                className={`w-full px-4 py-2 border rounded-xl bg-white dark:bg-[#0F172A] text-[#0A1B3D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0C54CD] transition-all ${
                  formErrors.budget ? "border-red-500" : "border-[#DFE8F8] dark:border-[#334155]"
                }`}
                placeholder="30"
              />
              {formErrors.budget && <p className="text-sm text-red-500">{formErrors.budget}</p>}
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#0A1B3D] dark:text-white">Budget Utilization (%) <span className="text-red-500">*</span></label>
              <input
                type="number"
                value={formData.utilization}
                onChange={(e) => handleInputChange("utilization", e.target.value)}
                className={`w-full px-4 py-2 border rounded-xl bg-white dark:bg-[#0F172A] text-[#0A1B3D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0C54CD] transition-all ${
                  formErrors.utilization ? "border-red-500" : "border-[#DFE8F8] dark:border-[#334155]"
                }`}
                placeholder="75"
              />
              {formErrors.utilization && <p className="text-sm text-red-500">{formErrors.utilization}</p>}
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#0A1B3D] dark:text-white">Status <span className="text-red-500">*</span></label>
              <select
                value={formData.status}
                onChange={(e) => handleInputChange("status", e.target.value as any)}
                className="w-full px-4 py-2 border border-[#DFE8F8] dark:border-[#334155] rounded-xl bg-white dark:bg-[#0F172A] text-[#0A1B3D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0C54CD] transition-all"
              >
                <option value="Active">Active</option>
                <option value="Review">Under Review</option>
                <option value="Accredited">Accredited</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-[#DFE8F8] dark:border-[#334155]">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 border border-[#DFE8F8] dark:border-[#334155] text-[#56657F] dark:text-[#CBD5E1] rounded-xl hover:bg-[#F3F7FF] dark:hover:bg-[#0F172A] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 bg-[#0C54CD] hover:bg-[#0A3F9E] text-white rounded-xl shadow-[0_8px_22px_rgba(12,84,205,0.28)] transition-all disabled:opacity-50 flex items-center gap-2"
            >
              {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              {isSubmitting ? "Creating..." : "Create Department"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}