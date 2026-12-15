"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/shared/ui/Card";
import { PageHeader, PrimaryButton } from "@/components/shared/ui/PageHeader";
import { Modal } from "@/components/shared/ui/Modal";
import { MetricChart } from "@/components/shared/charts/MetricChart";
import { adminDepartmentRows, AdminDepartmentRow } from "@/data/mock/sections";
import { Loader2, ExternalLink, RotateCcw } from "lucide-react";
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const STATUS_LABEL_TO_KEY: Record<string, "Accredited" | "Active" | "Review"> = {
  Accredited: "Accredited",
  Active: "Active",
  "Under Review": "Review",
};

const STATUS_KEY_TO_LABEL: Record<"Accredited" | "Active" | "Review", string> = {
  Accredited: "Accredited",
  Active: "Active",
  Review: "Under Review",
};

export default function AdminDepartments() {
  const router = useRouter();
  const [departments, setDepartments] = useState<AdminDepartmentRow[]>(adminDepartmentRows);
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
    setDepartments([...adminDepartmentRows]);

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

  const filteredDepartments = useMemo(() => {
    return departments.filter((dept) => {
      const matchesSearch =
        dept.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dept.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dept.head.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dept.campus.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus = statusFilter === "all" || dept.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [departments, searchTerm, statusFilter]);

  const utilizationChartData = useMemo(
    () =>
      filteredDepartments.map((dept) => ({
        id: dept.id,
        code: dept.code,
        name: dept.name,
        utilization: dept.utilization,
        capacity: Math.round(dept.students / Math.max(dept.utilization / 100, 0.1)),
        students: dept.students,
      })),
    [filteredDepartments]
  );

  const budgetVsStudentsData = useMemo(
    () =>
      filteredDepartments.map((dept) => ({
        id: dept.id,
        code: dept.code,
        name: dept.name,
        students: dept.students,
        budget: dept.budget,
      })),
    [filteredDepartments]
  );

  const statusChartData = useMemo(() => {
    const counts = { Accredited: 0, Active: 0, Review: 0 };
    departments.forEach((dept) => {
      counts[dept.status] += 1;
    });
    return [
      { status: "Accredited", count: counts.Accredited },
      { status: "Active", count: counts.Active },
      { status: "Under Review", count: counts.Review },
    ];
  }, [departments]);

  const openDepartmentDetail = (deptId: string) => {
    router.push(`/dashboard/department/${deptId}`);
  };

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

      {statusFilter !== "all" && (
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[#F3F7FF] dark:bg-[#0F172A] border border-[#DFE8F8] dark:border-[#334155] text-sm">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#0C54CD] dark:bg-[#38BDF8]" />
            <span className="text-[#0A1B3D] dark:text-white font-medium">
              Filtered by status:{" "}
              <span className="font-mono font-bold text-[#0C54CD] dark:text-[#38BDF8]">
                {STATUS_KEY_TO_LABEL[statusFilter]}
              </span>
            </span>
          </div>
          <button
            type="button"
            onClick={() => setStatusFilter("all")}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white dark:bg-[#1E293B] border border-[#DFE8F8] dark:border-[#334155] text-[#0C54CD] dark:text-[#38BDF8] hover:border-[#0C54CD]/50 transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset filter
          </button>
        </div>
      )}

      {/* Interactive Department Charts */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
        <Card className="h-full">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-[#0C54CD]/10">
                <svg className="h-4.5 w-4.5 text-[#0C54CD]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <CardTitle className="text-base font-semibold">Capacity &amp; Utilization</CardTitle>
            </div>
            <p className="text-xs text-[#56657F] dark:text-[#94A3B8] mt-1">Medicine 92% • Arts 58% • Click bar to open</p>
          </CardHeader>
          <CardContent className="flex-1 flex items-end">
            <MetricChart
              data={utilizationChartData}
              xKey="code"
              yKeys={["utilization"]}
              type="bar"
              height={240}
              colors={["#0C54CD"]}
              onDataPointClick={(payload) => {
                const id = String(payload.id ?? "");
                if (id) openDepartmentDetail(id);
              }}
              formulaDescription="Shows percentage of allocated capacity and budget currently utilized by each department."
              formula="Utilization % = (Active Load ÷ Allocated Capacity) × 100"
            />
          </CardContent>
        </Card>

        <Card className="h-full">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-[#02BF8F]/10">
                <svg className="h-4.5 w-4.5 text-[#02BF8F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <CardTitle className="text-base font-semibold">Budget vs. Students</CardTitle>
            </div>
            <p className="text-xs text-[#56657F] dark:text-[#94A3B8] mt-1">Eng: 2,100 students • Med: PKR 200M • Click to open</p>
          </CardHeader>
          <CardContent className="flex-1 flex items-end">
            <div className="w-full" style={{ height: 240 }}>
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                  data={budgetVsStudentsData}
                  style={{ cursor: "pointer" }}
                  onClick={(state) => {
                    const chartState = state as unknown as {
                      activePayload?: Array<{ payload?: { id?: string } }>;
                    };
                    const id = chartState?.activePayload?.[0]?.payload?.id;
                    if (id) openDepartmentDetail(id);
                  }}
                  margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#DFE8F8" strokeOpacity={0.65} vertical={false} />
                  <XAxis
                    dataKey="code"
                    tick={{ fill: "#56657F", fontSize: 11, fontFamily: "var(--font-inter), Inter, sans-serif" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    yAxisId="left"
                    tick={{ fill: "#56657F", fontSize: 10, fontFamily: "var(--font-inter), Inter, sans-serif" }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => (v >= 1000 ? `${(v / 1000).toFixed(1)}k` : String(v))}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    tick={{ fill: "#02BF8F", fontSize: 10, fontFamily: "var(--font-inter), Inter, sans-serif" }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `${v}M`}
                  />
                  <Tooltip
                    cursor={{ fill: "rgba(12, 84, 205, 0.06)" }}
                    contentStyle={{
                      backgroundColor: "#071433",
                      border: "1px solid rgba(255, 255, 255, 0.14)",
                      borderRadius: "12px",
                      boxShadow: "0 18px 50px rgba(7, 20, 51, 0.35)",
                      color: "#F8FAFC",
                    }}
                    labelStyle={{ color: "#C6D2EC", fontSize: 11, fontFamily: "var(--font-jetbrains-mono), JetBrains Mono, monospace" }}
                    formatter={(value, name) => [
                      name === "budget" ? `PKR ${value}M` : Number(value).toLocaleString(),
                      name === "budget" ? "Budget" : "Students",
                    ]}
                  />
                  <Legend wrapperStyle={{ paddingTop: 8, fontSize: 11 }} />
                  <Bar
                    yAxisId="left"
                    dataKey="students"
                    name="Students"
                    fill="#0C54CD"
                    radius={[6, 6, 0, 0]}
                    maxBarSize={28}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="budget"
                    name="Budget (PKR M)"
                    stroke="#02BF8F"
                    strokeWidth={2.5}
                    dot={{ r: 3.5, strokeWidth: 2, fill: "#FFFFFF" }}
                    activeDot={{ r: 5.5, strokeWidth: 2, stroke: "#FFFFFF" }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="h-full">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-[#D97706]/10">
                <svg className="h-4.5 w-4.5 text-[#D97706]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <CardTitle className="text-base font-semibold">Status Breakdown</CardTitle>
            </div>
            <p className="text-xs text-[#56657F] dark:text-[#94A3B8] mt-1">Click slice to filter table &amp; charts</p>
          </CardHeader>
          <CardContent className="flex-1 flex items-end">
            <MetricChart
              data={statusChartData}
              xKey="status"
              yKeys={["count"]}
              type="pie"
              height={240}
              colors={["#0C54CD", "#02BF8F", "#D97706"]}
              selectedValue={statusFilter === "all" ? null : STATUS_KEY_TO_LABEL[statusFilter]}
              onDataPointClick={(payload) => {
                const label = String(payload.name ?? payload.status ?? "");
                const mapped = STATUS_LABEL_TO_KEY[label];
                if (mapped) {
                  setStatusFilter((prev) => (prev === mapped ? "all" : mapped));
                }
              }}
              formulaDescription="Groups departments by accreditation and operational review status."
              formula="Total = Accredited + Active + Under Review"
            />
          </CardContent>
        </Card>
      </div>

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
                    <tr
                      key={dept.id}
                      onClick={() => openDepartmentDetail(dept.id)}
                      className="cursor-pointer hover:bg-[#F3F7FF] dark:hover:bg-[#0F172A]/60 transition-colors"
                    >
                      <td className="py-4 pr-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div className="h-11 w-11 shrink-0 rounded-full bg-[#F3F7FF] border border-[#DFE8F8] dark:bg-[#0F172A] dark:border-[#334155] flex items-center justify-center">
                            <span className="font-mono text-[10px] font-bold tracking-tight text-[#0C54CD] dark:text-[#38BDF8]">
                              {dept.code}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <p className="text-sm font-medium text-[#0A1B3D] dark:text-white hover:text-[#0C54CD] dark:hover:text-[#38BDF8] transition-colors">
                              {dept.name}
                            </p>
                            <ExternalLink className="h-3.5 w-3.5 text-[#94A3B8]" />
                          </div>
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
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              openDepartmentDetail(dept.id);
                            }}
                            className="p-2 text-zinc-500 hover:text-[#0C54CD] dark:text-zinc-400 dark:hover:text-[#38BDF8] rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                            aria-label="View department"
                          >
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                          </button>
                          <button
                            type="button"
                            onClick={(e) => e.stopPropagation()}
                            className="p-2 text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                            aria-label="Edit department"
                          >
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