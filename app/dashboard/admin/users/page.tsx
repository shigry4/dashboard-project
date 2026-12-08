"use client";

import { useState, useCallback, useMemo } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/shared/ui/Card";
import { PageHeader, PrimaryButton } from "@/components/shared/ui/PageHeader";
import { Modal, ConfirmModal } from "@/components/shared/ui/Modal";
import { mockUsers, mockDepartments, mockFaculty, mockStudents } from "@/data/mock";
import { User, UserRole, FacultyDesignation } from "@/data/types";
import { User as UserIcon, Mail, Shield, Building2, Calendar, Loader2, Eye, Edit2, Trash2 } from "lucide-react";

interface SortIconProps {
  sortKey: string;
  sortConfig: { key: string; direction: "asc" | "desc" };
}

function SortIcon({ sortKey, sortConfig }: SortIconProps) {
  if (sortConfig.key !== sortKey) {
    return (
      <svg className="w-4 h-4 text-[#94A3B8] ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4M17 16V4m0 0l-4 4m4-4l4 4" />
      </svg>
    );
  }
  return (
    <svg className="w-4 h-4 text-[#0C54CD] ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={sortConfig.direction === "asc" ? "M5 15l7-7 7 7" : "M19 9l-7 7-7-7"} />
    </svg>
  );
}

interface UserWithDetails extends User {
  departmentName?: string;
  designation?: string;
  program?: string;
  studentId?: string;
  cgpa?: number;
  employeeId?: string;
  specialization?: string[];
  phone?: string;
  office?: string;
  hireDate?: string;
  batch?: number;
  semester?: number;
}

const ROLE_OPTIONS: { value: UserRole; label: string }[] = [
  { value: "admin", label: "Admin" },
  { value: "faculty", label: "Faculty" },
  { value: "student", label: "Student" },
  { value: "department_head", label: "Department Head" },
  { value: "registrar", label: "Registrar" },
];

const DESIGNATION_OPTIONS: FacultyDesignation[] = [
  "professor",
  "associate_professor",
  "assistant_professor",
  "lecturer",
  "teaching_assistant",
  "visiting_faculty",
];

function getUserDetails(user: User): UserWithDetails {
  const base = { ...user };

  if (user.role === "faculty" && user.departmentId) {
    const faculty = mockFaculty.find((f) => f.userId === user.id);
    const dept = mockDepartments.find((d) => d.id === user.departmentId);
    return {
      ...base,
      departmentName: dept?.name,
      designation: faculty?.designation?.replace("_", " "),
      employeeId: faculty?.employeeId,
      specialization: faculty?.specialization,
      phone: faculty?.phone,
      office: faculty?.office,
      hireDate: faculty?.hireDate,
    };
  }

  if (user.role === "student" && user.departmentId) {
    const student = mockStudents.find((s) => s.userId === user.id);
    const dept = mockDepartments.find((d) => d.id === user.departmentId);
    return {
      ...base,
      departmentName: dept?.name,
      program: student?.program,
      studentId: student?.studentId,
      cgpa: student?.cgpa,
      batch: student?.batch,
      semester: student?.semester,
    };
  }

  if (user.role === "department_head" && user.departmentId) {
    const dept = mockDepartments.find((d) => d.id === user.departmentId);
    return {
      ...base,
      departmentName: dept?.name,
      designation: "Department Head",
    };
  }

  if (user.role === "admin") {
    return {
      ...base,
      designation: "System Administrator",
    };
  }

  return base;
}

function getRoleBadge(role: UserRole) {
  const badges: Record<UserRole, { label: string; className: string }> = {
    admin: { label: "Admin", className: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300" },
    faculty: { label: "Faculty", className: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300" },
    student: { label: "Student", className: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300" },
    department_head: { label: "Dept Head", className: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300" },
    registrar: { label: "Registrar", className: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300" },
  };
  return badges[role];
}

const initialFormData = {
  name: "",
  email: "",
  role: "student" as UserRole,
  password: "",
  departmentId: "",
  // Faculty fields
  employeeId: "",
  designation: "assistant_professor" as FacultyDesignation,
  specialization: "",
  phone: "",
  office: "",
  hireDate: "",
  // Student fields
  studentId: "",
  program: "",
  batch: "",
  semester: 1,
};

type FormData = typeof initialFormData;

export default function UserManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState<UserRole | "all">("all");
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: "asc" | "desc" }>({ key: "name", direction: "asc" });

  // Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<UserWithDetails | null>(null);
  const [userToDelete, setUserToDelete] = useState<UserWithDetails | null>(null);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editMode, setEditMode] = useState(false);

  const enrichedUsers = useMemo(() => mockUsers.map(getUserDetails), []);

  const filteredUsers = useMemo(() => {
    return enrichedUsers.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.departmentName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.studentId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.employeeId?.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesRole = roleFilter === "all" || user.role === roleFilter;

      return matchesSearch && matchesRole;
    });
  }, [enrichedUsers, searchTerm, roleFilter]);

  const sortedUsers = useMemo(() => {
    return [...filteredUsers].sort((a, b) => {
      const aVal = a[sortConfig.key as keyof UserWithDetails];
      const bVal = b[sortConfig.key as keyof UserWithDetails];

      if (aVal == null && bVal == null) return 0;
      if (aVal == null) return 1;
      if (bVal == null) return -1;

      if (typeof aVal === "string" && typeof bVal === "string") {
        return sortConfig.direction === "asc"
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal);
      }

      if (typeof aVal === "number" && typeof bVal === "number") {
        return sortConfig.direction === "asc" ? aVal - bVal : bVal - aVal;
      }

      return 0;
    });
  }, [filteredUsers, sortConfig]);

  const handleSort = (key: string) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  // Form handling
  const validateForm = useCallback((data: FormData): Partial<Record<keyof FormData, string>> => {
    const errors: Partial<Record<keyof FormData, string>> = {};

    if (!data.name.trim()) {
      errors.name = "Name is required";
    }

    if (!data.email.trim()) {
      errors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      errors.email = "Invalid email format";
    } else if (mockUsers.some((u) => u.email === data.email && u.id !== (editMode ? selectedUser?.id : ""))) {
      errors.email = "Email already exists";
    }

    if (!editMode && !data.password) {
      errors.password = "Password is required";
    } else if (data.password && data.password.length < 8) {
      errors.password = "Password must be at least 8 characters";
    }

    if (data.role === "faculty" || data.role === "department_head") {
      if (!data.departmentId) {
        errors.departmentId = "Department is required";
      }
      if (!data.employeeId.trim()) {
        errors.employeeId = "Employee ID is required";
      }
    }

    if (data.role === "student") {
      if (!data.departmentId) {
        errors.departmentId = "Department is required";
      }
      if (!data.studentId.trim()) {
        errors.studentId = "Student ID is required";
      }
      if (!data.program.trim()) {
        errors.program = "Program is required";
      }
      if (!data.batch) {
        errors.batch = "Batch year is required";
      }
    }

    return errors;
  }, [editMode, selectedUser?.id]);

  const handleInputChange = (field: keyof FormData, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error when user types
    if (formErrors[field]) {
      setFormErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const resetForm = () => {
    setFormData(initialFormData);
    setFormErrors({});
  };

  const openAddModal = () => {
    setEditMode(false);
    resetForm();
    setIsAddModalOpen(true);
  };

  const openEditModal = (user: UserWithDetails) => {
    setEditMode(true);
    setSelectedUser(user);
    const details = getUserDetails(user);
    setFormData({
      name: user.name,
      email: user.email,
      role: user.role,
      password: "",
      departmentId: user.departmentId || "",
      employeeId: details.employeeId || "",
      designation: (details.designation as FacultyDesignation) || "assistant_professor",
      specialization: details.specialization?.join(", ") || "",
      phone: details.phone || "",
      office: details.office || "",
      hireDate: details.hireDate || "",
      studentId: details.studentId || "",
      program: details.program || "",
      batch: String(details.batch || ""),
      semester: details.semester || 1,
    });
    setFormErrors({});
    setIsEditModalOpen(true);
  };

  const openViewModal = (user: UserWithDetails) => {
    setSelectedUser(user);
    setIsViewModalOpen(true);
  };

  const openDeleteModal = (user: UserWithDetails) => {
    setUserToDelete(user);
    setIsDeleteModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validateForm(formData);
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (editMode && selectedUser) {
      // Update user
      const userIndex = mockUsers.findIndex((u) => u.id === selectedUser.id);
      if (userIndex !== -1) {
        mockUsers[userIndex] = {
          ...mockUsers[userIndex],
          name: formData.name,
          email: formData.email,
          role: formData.role,
          departmentId: formData.departmentId || undefined,
          updatedAt: new Date().toISOString(),
        };
      }

      // Update related faculty/student data
      if (formData.role === "faculty" || formData.role === "department_head") {
        const facultyIndex = mockFaculty.findIndex((f) => f.userId === selectedUser.id);
        if (facultyIndex !== -1) {
          mockFaculty[facultyIndex] = {
            ...mockFaculty[facultyIndex],
            employeeId: formData.employeeId,
            departmentId: formData.departmentId,
            designation: formData.designation,
            specialization: formData.specialization.split(",").map(s => s.trim()).filter(Boolean),
            phone: formData.phone,
            office: formData.office,
            hireDate: formData.hireDate,
          };
        } else {
          // Create new faculty entry
          mockFaculty.push({
            id: `f${Date.now()}`,
            userId: selectedUser.id,
            employeeId: formData.employeeId,
            departmentId: formData.departmentId,
            designation: formData.designation,
            specialization: formData.specialization.split(",").map(s => s.trim()).filter(Boolean),
            courses: [],
            officeHours: [],
            phone: formData.phone,
            office: formData.office,
            hireDate: formData.hireDate,
            status: "active",
          });
        }
      } else if (formData.role === "student") {
        const studentIndex = mockStudents.findIndex((s) => s.userId === selectedUser.id);
        if (studentIndex !== -1) {
          mockStudents[studentIndex] = {
            ...mockStudents[studentIndex],
            studentId: formData.studentId,
            departmentId: formData.departmentId,
            program: formData.program,
            batch: Number(formData.batch),
            semester: formData.semester,
          };
        } else {
          // Create new student entry
          mockStudents.push({
            id: `s${Date.now()}`,
            userId: selectedUser.id,
            studentId: formData.studentId,
            departmentId: formData.departmentId,
            program: formData.program,
            batch: Number(formData.batch),
            semester: formData.semester,
            cgpa: 0,
            totalCredits: 0,
            status: "active",
            enrollmentDate: new Date().toISOString().split("T")[0],
            expectedGraduation: "",
          });
        }
      }
    } else {
      // Create new user
      const newUser: User = {
        id: `u${Date.now()}`,
        name: formData.name,
        email: formData.email,
        role: formData.role,
        departmentId: formData.departmentId || undefined,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      mockUsers.push(newUser);

      // Create related faculty/student data
      if (formData.role === "faculty" || formData.role === "department_head") {
        mockFaculty.push({
          id: `f${Date.now()}`,
          userId: newUser.id,
          employeeId: formData.employeeId,
          departmentId: formData.departmentId,
          designation: formData.designation,
          specialization: formData.specialization.split(",").map(s => s.trim()).filter(Boolean),
          courses: [],
          officeHours: [],
          phone: formData.phone,
          office: formData.office,
          hireDate: formData.hireDate,
          status: "active",
        });
      } else if (formData.role === "student") {
        mockStudents.push({
          id: `s${Date.now()}`,
          userId: newUser.id,
          studentId: formData.studentId,
          departmentId: formData.departmentId,
          program: formData.program,
          batch: Number(formData.batch),
          semester: formData.semester,
          cgpa: 0,
          totalCredits: 0,
          status: "active",
          enrollmentDate: new Date().toISOString().split("T")[0],
          expectedGraduation: "",
        });
      }
    }

    setIsSubmitting(false);
    setIsAddModalOpen(false);
    setIsEditModalOpen(false);
    resetForm();
  };

  const handleDelete = async () => {
    if (!userToDelete) return;

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 500));

    const userIndex = mockUsers.findIndex((u) => u.id === userToDelete.id);
    if (userIndex !== -1) {
      mockUsers.splice(userIndex, 1);
    }

    // Also remove related faculty/student data
    const facultyIndex = mockFaculty.findIndex((f) => f.userId === userToDelete.id);
    if (facultyIndex !== -1) {
      mockFaculty.splice(facultyIndex, 1);
    }

    const studentIndex = mockStudents.findIndex((s) => s.userId === userToDelete.id);
    if (studentIndex !== -1) {
      mockStudents.splice(studentIndex, 1);
    }

    setIsSubmitting(false);
    setIsDeleteModalOpen(false);
    setUserToDelete(null);
  };

  interface RoleField {
    key: keyof FormData;
    label: string;
    type: "select" | "text" | "textarea" | "number" | "date" | "tel";
    placeholder?: string;
    options?: { value: string; label: string }[];
  }

  const getRoleFields = (role: UserRole): RoleField[] => {
    switch (role) {
      case "faculty":
      case "department_head":
        return [
          { key: "departmentId", label: "Department", type: "select", options: mockDepartments.map((d) => ({ value: d.id, label: d.name })) },
          { key: "employeeId", label: "Employee ID", type: "text", placeholder: "FAC-2024-001" },
          { key: "designation", label: "Designation", type: "select", options: DESIGNATION_OPTIONS.map((d) => ({ value: d, label: d.replace("_", " ") })) },
          { key: "specialization", label: "Specialization (comma-separated)", type: "text", placeholder: "Machine Learning, Data Science" },
          { key: "phone", label: "Phone", type: "tel", placeholder: "+92-51-XXXXXXX" },
          { key: "office", label: "Office", type: "text", placeholder: "CS-301" },
          { key: "hireDate", label: "Hire Date", type: "date" },
        ];
      case "student":
        return [
          { key: "departmentId", label: "Department", type: "select", options: mockDepartments.map((d) => ({ value: d.id, label: d.name })) },
          { key: "studentId", label: "Student ID", type: "text", placeholder: "CS-2024-001" },
          { key: "program", label: "Program", type: "text", placeholder: "BS Computer Science" },
          { key: "batch", label: "Batch Year", type: "number", placeholder: "2024" },
          { key: "semester", label: "Current Semester", type: "number", placeholder: "1" },
        ];
      default:
        return [
          { key: "departmentId", label: "Department (optional)", type: "select", options: mockDepartments.map((d) => ({ value: d.id, label: d.name })) },
        ];
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="User Management"
        description="Manage all university users and their roles"
        actions={
          <PrimaryButton onClick={openAddModal}>
            <UserIcon className="h-5 w-5" />
            Add User
          </PrimaryButton>
        }
      />

      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4">
          <CardTitle>All Users</CardTitle>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <div className="relative flex-1">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#94A3B8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-[#DFE8F8] dark:border-[#334155] rounded-xl bg-white dark:bg-[#0F172A] text-[#0A1B3D] dark:text-white placeholder-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#0C54CD] focus:border-transparent transition-all"
              />
            </div>
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value as UserRole | "all")}
              className="px-4 py-2 border border-[#DFE8F8] dark:border-[#334155] rounded-xl bg-white dark:bg-[#0F172A] text-[#0A1B3D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0C54CD] focus:border-transparent min-w-[150px] transition-all"
            >
              <option value="all">All Roles</option>
              {ROLE_OPTIONS.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left font-mono text-xs uppercase tracking-[0.08em] text-[#56657F] dark:text-[#94A3B8] border-b border-[#DFE8F8] dark:border-[#334155]">
                  <th className="pb-3 font-medium cursor-pointer hover:text-[#0A1B3D] dark:hover:text-white flex items-center gap-1" onClick={() => handleSort("name")}>
                    Name <SortIcon sortKey="name" sortConfig={sortConfig} />
                  </th>
                  <th className="pb-3 font-medium cursor-pointer hover:text-[#0A1B3D] dark:hover:text-white flex items-center gap-1" onClick={() => handleSort("email")}>
                    Email <SortIcon sortKey="email" sortConfig={sortConfig} />
                  </th>
                  <th className="pb-3 font-medium cursor-pointer hover:text-[#0A1B3D] dark:hover:text-white flex items-center gap-1" onClick={() => handleSort("role")}>
                    Role <SortIcon sortKey="role" sortConfig={sortConfig} />
                  </th>
                  <th className="pb-3 font-medium cursor-pointer hover:text-[#0A1B3D] dark:hover:text-white flex items-center gap-1" onClick={() => handleSort("departmentName")}>
                    Department <SortIcon sortKey="departmentName" sortConfig={sortConfig} />
                  </th>
                  <th className="pb-3 font-medium cursor-pointer hover:text-[#0A1B3D] dark:hover:text-white flex items-center gap-1" onClick={() => handleSort("designation")}>
                    Designation <SortIcon sortKey="designation" sortConfig={sortConfig} />
                  </th>
                  <th className="pb-3 font-medium cursor-pointer hover:text-[#0A1B3D] dark:hover:text-white flex items-center gap-1" onClick={() => handleSort("createdAt")}>
                    Joined <SortIcon sortKey="createdAt" sortConfig={sortConfig} />
                  </th>
                  <th className="pb-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFE8F8] dark:divide-[#334155]">
                {sortedUsers.map((user) => {
                  const details = getUserDetails(user);
                  const roleBadge = getRoleBadge(user.role);
                  return (
                    <tr key={user.id} className="hover:bg-[#F3F7FF] dark:hover:bg-[#0F172A]/60 transition-colors">
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                            <span className="text-sm font-medium text-primary-700 dark:text-primary-300">
                              {user.name.split(" ").map((n) => n[0]).join("").toUpperCase()}
                            </span>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-[#0A1B3D] dark:text-white">{user.name}</p>
                            {details.studentId && (
                              <p className="text-xs text-[#64748B] dark:text-[#94A3B8] font-mono">{details.studentId}</p>
                            )}
                            {details.employeeId && (
                              <p className="text-xs text-[#64748B] dark:text-[#94A3B8] font-mono">{details.employeeId}</p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="py-4 text-sm text-[#56657F] dark:text-[#CBD5E1]">{user.email}</td>
                      <td className="py-4">
                        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${roleBadge.className}`}>
                          {roleBadge.label}
                        </span>
                      </td>
                      <td className="py-4 text-sm text-[#56657F] dark:text-[#CBD5E1]">{details.departmentName || "—"}</td>
                      <td className="py-4 text-sm text-[#56657F] dark:text-[#CBD5E1]">
                        {details.designation || details.program || (details.cgpa ? `CGPA: ${details.cgpa}` : "—")}
                      </td>
                      <td className="py-4 font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                        {new Date(user.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                      </td>
                      <td className="py-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => openViewModal(user)}
                            className="p-2 text-[#64748B] hover:text-[#0A1B3D] dark:text-[#94A3B8] dark:hover:text-white rounded-lg hover:bg-[#DFE8F8] dark:hover:bg-[#334155] transition-colors"
                            aria-label="View user"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => openEditModal(user)}
                            className="p-2 text-[#64748B] hover:text-[#0A1B3D] dark:text-[#94A3B8] dark:hover:text-white rounded-lg hover:bg-[#DFE8F8] dark:hover:bg-[#334155] transition-colors"
                            aria-label="Edit user"
                          >
                            <Edit2 className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => openDeleteModal(user)}
                            className="p-2 text-[#64748B] hover:text-red-600 dark:text-[#94A3B8] dark:hover:text-red-400 rounded-lg hover:bg-[#DFE8F8] dark:hover:bg-[#334155] transition-colors"
                            aria-label="Delete user"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {sortedUsers.length === 0 && (
            <div className="text-center py-12">
              <svg className="mx-auto h-12 w-12 text-[#94A3B8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="mt-4 text-[#56657F] dark:text-[#94A3B8]">No users found matching your criteria</p>
            </div>
          )}

          <div className="mt-4 flex items-center justify-between text-sm text-[#56657F] dark:text-[#94A3B8]">
            <p>Showing {sortedUsers.length} of {enrichedUsers.length} users</p>
            <div className="flex gap-2">
              <button className="px-3 py-1 border border-[#DFE8F8] dark:border-[#334155] rounded-lg hover:bg-[#F3F7FF] dark:hover:bg-[#0F172A] disabled:opacity-50 transition-colors" disabled>Previous</button>
              <button className="px-3 py-1 border border-[#DFE8F8] dark:border-[#334155] rounded-lg hover:bg-[#F3F7FF] dark:hover:bg-[#0F172A] disabled:opacity-50 transition-colors" disabled>Next</button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Add User Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New User"
        description="Fill in the details below to create a new user account."
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#0A1B3D] dark:text-white">Full Name <span className="text-red-500">*</span></label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                className={`w-full px-4 py-2 border rounded-xl bg-white dark:bg-[#0F172A] text-[#0A1B3D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0C54CD] focus:border-transparent transition-all ${
                  formErrors.name ? "border-red-500" : "border-[#DFE8F8] dark:border-[#334155]"
                }`}
                placeholder="Dr. John Smith"
              />
              {formErrors.name && <p className="text-sm text-red-500">{formErrors.name}</p>}
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#0A1B3D] dark:text-white">Email <span className="text-red-500">*</span></label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className={`w-full px-4 py-2 border rounded-xl bg-white dark:bg-[#0F172A] text-[#0A1B3D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0C54CD] focus:border-transparent transition-all ${
                  formErrors.email ? "border-red-500" : "border-[#DFE8F8] dark:border-[#334155]"
                }`}
                placeholder="john.smith@riphah.edu.pk"
              />
              {formErrors.email && <p className="text-sm text-red-500">{formErrors.email}</p>}
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#0A1B3D] dark:text-white">Role <span className="text-red-500">*</span></label>
              <select
                value={formData.role}
                onChange={(e) => handleInputChange("role", e.target.value)}
                className="w-full px-4 py-2 border border-[#DFE8F8] dark:border-[#334155] rounded-xl bg-white dark:bg-[#0F172A] text-[#0A1B3D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0C54CD] focus:border-transparent transition-all"
              >
                {ROLE_OPTIONS.map((r) => (
                  <option key={r.value} value={r.value}>
                    {r.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#0A1B3D] dark:text-white">Password <span className="text-red-500">*</span></label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => handleInputChange("password", e.target.value)}
                className={`w-full px-4 py-2 border rounded-xl bg-white dark:bg-[#0F172A] text-[#0A1B3D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0C54CD] focus:border-transparent transition-all ${
                  formErrors.password ? "border-red-500" : "border-[#DFE8F8] dark:border-[#334155]"
                }`}
                placeholder="Minimum 8 characters"
              />
              {formErrors.password && <p className="text-sm text-red-500">{formErrors.password}</p>}
            </div>
          </div>

          {/* Role-specific fields */}
          <div className="border-t border-[#DFE8F8] dark:border-[#334155] pt-6">
            <h4 className="text-lg font-medium text-[#0A1B3D] dark:text-white mb-4">
              {formData.role === "faculty" ? "Faculty Details" : formData.role === "student" ? "Student Details" : "Additional Details"}
            </h4>
            <div className="grid gap-4 md:grid-cols-2">
              {getRoleFields(formData.role).map((field) => (
                <div key={field.key} className="space-y-2">
                  <label className="block text-sm font-medium text-[#0A1B3D] dark:text-white">
                    {field.label} {(field.key === "departmentId" || field.key === "employeeId" || field.key === "studentId" || field.key === "program" || field.key === "batch") && <span className="text-red-500">*</span>}
                  </label>
                  {field.type === "select" ? (
                    <select
                      value={formData[field.key] as string}
                      onChange={(e) => handleInputChange(field.key, e.target.value)}
                      className={`w-full px-4 py-2 border rounded-xl bg-white dark:bg-[#0F172A] text-[#0A1B3D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0C54CD] focus:border-transparent transition-all ${
                        formErrors[field.key] ? "border-red-500" : "border-[#DFE8F8] dark:border-[#334155]"
                      }`}
                    >
                      <option value="">Select {field.label}</option>
                      {(field.options || []).map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  ) : field.type === "textarea" ? (
                    <textarea
                      value={formData[field.key] as string}
                      onChange={(e) => handleInputChange(field.key, e.target.value)}
                      rows={3}
                      placeholder={field.placeholder}
                      className={`w-full px-4 py-2 border rounded-xl bg-white dark:bg-[#0F172A] text-[#0A1B3D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0C54CD] focus:border-transparent transition-all ${
                        formErrors[field.key] ? "border-red-500" : "border-[#DFE8F8] dark:border-[#334155]"
                      }`}
                    />
                  ) : (
                    <input
                      type={field.type}
                      value={formData[field.key] as string}
                      onChange={(e) => handleInputChange(field.key, e.target.value)}
                      placeholder={field.placeholder}
                      className={`w-full px-4 py-2 border rounded-xl bg-white dark:bg-[#0F172A] text-[#0A1B3D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0C54CD] focus:border-transparent transition-all ${
                        formErrors[field.key] ? "border-red-500" : "border-[#DFE8F8] dark:border-[#334155]"
                      }`}
                    />
                  )}
                  {formErrors[field.key] && <p className="text-sm text-red-500">{formErrors[field.key]}</p>}
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-[#DFE8F8] dark:border-[#334155]">
            <button
              type="button"
              onClick={() => setIsAddModalOpen(false)}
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
              {isSubmitting ? "Creating..." : "Create User"}
            </button>
          </div>
        </form>
      </Modal>

      {/* Edit User Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => { setIsEditModalOpen(false); setSelectedUser(null); }}
        title="Edit User"
        description="Update the user details below."
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#0A1B3D] dark:text-white">Full Name <span className="text-red-500">*</span></label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                className={`w-full px-4 py-2 border rounded-xl bg-white dark:bg-[#0F172A] text-[#0A1B3D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0C54CD] focus:border-transparent transition-all ${
                  formErrors.name ? "border-red-500" : "border-[#DFE8F8] dark:border-[#334155]"
                }`}
              />
              {formErrors.name && <p className="text-sm text-red-500">{formErrors.name}</p>}
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#0A1B3D] dark:text-white">Email <span className="text-red-500">*</span></label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className={`w-full px-4 py-2 border rounded-xl bg-white dark:bg-[#0F172A] text-[#0A1B3D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0C54CD] focus:border-transparent transition-all ${
                  formErrors.email ? "border-red-500" : "border-[#DFE8F8] dark:border-[#334155]"
                }`}
              />
              {formErrors.email && <p className="text-sm text-red-500">{formErrors.email}</p>}
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#0A1B3D] dark:text-white">Role <span className="text-red-500">*</span></label>
              <select
                value={formData.role}
                onChange={(e) => handleInputChange("role", e.target.value)}
                className="w-full px-4 py-2 border border-[#DFE8F8] dark:border-[#334155] rounded-xl bg-white dark:bg-[#0F172A] text-[#0A1B3D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0C54CD] focus:border-transparent transition-all"
              >
                {ROLE_OPTIONS.map((r) => (
                  <option key={r.value} value={r.value}>
                    {r.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#0A1B3D] dark:text-white">New Password (leave blank to keep current)</label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => handleInputChange("password", e.target.value)}
                className={`w-full px-4 py-2 border rounded-xl bg-white dark:bg-[#0F172A] text-[#0A1B3D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0C54CD] focus:border-transparent transition-all ${
                  formErrors.password ? "border-red-500" : "border-[#DFE8F8] dark:border-[#334155]"
                }`}
                placeholder="Minimum 8 characters"
              />
              {formErrors.password && <p className="text-sm text-red-500">{formErrors.password}</p>}
            </div>
          </div>

          {/* Role-specific fields */}
          <div className="border-t border-[#DFE8F8] dark:border-[#334155] pt-6">
            <h4 className="text-lg font-medium text-[#0A1B3D] dark:text-white mb-4">
              {formData.role === "faculty" ? "Faculty Details" : formData.role === "student" ? "Student Details" : "Additional Details"}
            </h4>
            <div className="grid gap-4 md:grid-cols-2">
              {getRoleFields(formData.role).map((field) => (
                <div key={field.key} className="space-y-2">
                  <label className="block text-sm font-medium text-[#0A1B3D] dark:text-white">
                    {field.label} {(field.key === "departmentId" || field.key === "employeeId" || field.key === "studentId" || field.key === "program" || field.key === "batch") && <span className="text-red-500">*</span>}
                  </label>
                  {field.type === "select" ? (
                    <select
                      value={formData[field.key] as string}
                      onChange={(e) => handleInputChange(field.key, e.target.value)}
                      className={`w-full px-4 py-2 border rounded-xl bg-white dark:bg-[#0F172A] text-[#0A1B3D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0C54CD] focus:border-transparent transition-all ${
                        formErrors[field.key] ? "border-red-500" : "border-[#DFE8F8] dark:border-[#334155]"
                      }`}
                    >
                      <option value="">Select {field.label}</option>
                      {(field.options || []).map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  ) : field.type === "textarea" ? (
                    <textarea
                      value={formData[field.key] as string}
                      onChange={(e) => handleInputChange(field.key, e.target.value)}
                      rows={3}
                      placeholder={field.placeholder}
                      className={`w-full px-4 py-2 border rounded-xl bg-white dark:bg-[#0F172A] text-[#0A1B3D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0C54CD] focus:border-transparent transition-all ${
                        formErrors[field.key] ? "border-red-500" : "border-[#DFE8F8] dark:border-[#334155]"
                      }`}
                    />
                  ) : (
                    <input
                      type={field.type}
                      value={formData[field.key] as string}
                      onChange={(e) => handleInputChange(field.key, e.target.value)}
                      placeholder={field.placeholder}
                      className={`w-full px-4 py-2 border rounded-xl bg-white dark:bg-[#0F172A] text-[#0A1B3D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0C54CD] focus:border-transparent transition-all ${
                        formErrors[field.key] ? "border-red-500" : "border-[#DFE8F8] dark:border-[#334155]"
                      }`}
                    />
                  )}
                  {formErrors[field.key] && <p className="text-sm text-red-500">{formErrors[field.key]}</p>}
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-[#DFE8F8] dark:border-[#334155]">
            <button
              type="button"
              onClick={() => { setIsEditModalOpen(false); setSelectedUser(null); }}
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
              {isSubmitting ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </Modal>

      {/* View User Modal */}
      <Modal
        isOpen={isViewModalOpen}
        onClose={() => { setIsViewModalOpen(false); setSelectedUser(null); }}
        title="User Details"
        size="md"
      >
        {selectedUser && (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                <span className="text-xl font-medium text-primary-700 dark:text-primary-300">
                  {selectedUser.name.split(" ").map((n) => n[0]).join("").toUpperCase()}
                </span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-[#0A1B3D] dark:text-white">{selectedUser.name}</h3>
                <p className="text-[#56657F] dark:text-[#CBD5E1]">{selectedUser.email}</p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 border-t border-[#DFE8F8] dark:border-[#334155] pt-4">
              <DetailRow label="Role" value={getRoleBadge(selectedUser.role).label} />
              <DetailRow label="Status" value="Active" badgeClass="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300" />
              {selectedUser.departmentName && (
                <DetailRow label="Department" value={selectedUser.departmentName} icon={<Building2 className="h-4 w-4" />} />
              )}
              <DetailRow label="Joined" value={new Date(selectedUser.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })} icon={<Calendar className="h-4 w-4" />} />
              {selectedUser.designation && (
                <DetailRow label="Designation" value={selectedUser.designation} icon={<Shield className="h-4 w-4" />} />
              )}
              {selectedUser.employeeId && (
                <DetailRow label="Employee ID" value={selectedUser.employeeId} icon={<Shield className="h-4 w-4" />} />
              )}
              {selectedUser.program && (
                <DetailRow label="Program" value={selectedUser.program} icon={<UserIcon className="h-4 w-4" />} />
              )}
              {selectedUser.studentId && (
                <DetailRow label="Student ID" value={selectedUser.studentId} icon={<Shield className="h-4 w-4" />} />
              )}
              {selectedUser.cgpa && (
                <DetailRow label="CGPA" value={selectedUser.cgpa.toFixed(2)} icon={<Shield className="h-4 w-4" />} />
              )}
              {selectedUser.batch && (
                <DetailRow label="Batch" value={String(selectedUser.batch)} icon={<Calendar className="h-4 w-4" />} />
              )}
              {selectedUser.semester && (
                <DetailRow label="Semester" value={String(selectedUser.semester)} icon={<Calendar className="h-4 w-4" />} />
              )}
              {selectedUser.phone && (
                <DetailRow label="Phone" value={selectedUser.phone} icon={<Mail className="h-4 w-4" />} />
              )}
              {selectedUser.office && (
                <DetailRow label="Office" value={selectedUser.office} icon={<Building2 className="h-4 w-4" />} />
              )}
              {selectedUser.hireDate && (
                <DetailRow label="Hire Date" value={selectedUser.hireDate} icon={<Calendar className="h-4 w-4" />} />
              )}
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => { setIsDeleteModalOpen(false); setUserToDelete(null); }}
        onConfirm={handleDelete}
        title="Delete User"
        message={userToDelete ? `Are you sure you want to delete "${userToDelete.name}" (${userToDelete.email})? This action cannot be undone.` : ""}
        confirmLabel="Delete"
        cancelLabel="Cancel"
        variant="danger"
        isLoading={isSubmitting}
      />
    </div>
  );
}

function DetailRow({ label, value, icon, badgeClass }: { label: string; value: string; icon?: React.ReactNode; badgeClass?: string }) {
  return (
    <div className="flex items-center gap-3">
      {icon && <div className="text-[#94A3B8]">{icon}</div>}
      <div>
        <p className="text-xs font-medium text-[#56657F] dark:text-[#94A3B8] uppercase tracking-wide">{label}</p>
        {badgeClass ? (
          <span className={`inline-flex px-2 py-0.5 text-xs font-medium rounded-full ${badgeClass}`}>{value}</span>
        ) : (
          <p className="text-sm text-[#0A1B3D] dark:text-white">{value}</p>
        )}
      </div>
    </div>
  );
}