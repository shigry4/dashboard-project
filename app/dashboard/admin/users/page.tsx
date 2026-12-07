"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/shared/ui/Card";
import { mockUsers, mockDepartments, mockFaculty, mockStudents } from "@/data/mock";
import { User, UserRole } from "@/data/types";

interface UserWithDetails extends User {
  departmentName?: string;
  designation?: string;
  program?: string;
  studentId?: string;
  cgpa?: number;
}

function getUserDetails(user: User): UserWithDetails {
  const base = { ...user };

  if (user.role === "faculty" && user.departmentId) {
    const faculty = mockFaculty.find(f => f.userId === user.id);
    const dept = mockDepartments.find(d => d.id === user.departmentId);
    return {
      ...base,
      departmentName: dept?.name,
      designation: faculty?.designation?.replace("_", " "),
    };
  }

  if (user.role === "student" && user.departmentId) {
    const student = mockStudents.find(s => s.userId === user.id);
    const dept = mockDepartments.find(d => d.id === user.departmentId);
    return {
      ...base,
      departmentName: dept?.name,
      program: student?.program,
      studentId: student?.studentId,
      cgpa: student?.cgpa,
    };
  }

  if (user.role === "department_head" && user.departmentId) {
    const dept = mockDepartments.find(d => d.id === user.departmentId);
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

export default function UserManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState<UserRole | "all">("all");
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: "asc" | "desc" }>({ key: "name", direction: "asc" });

  const enrichedUsers = mockUsers.map(getUserDetails);

  const filteredUsers = enrichedUsers.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.departmentName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.studentId?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesRole = roleFilter === "all" || user.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  const sortedUsers = [...filteredUsers].sort((a, b) => {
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

  const handleSort = (key: string) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  const SortIcon = ({ key }: { key: string }) => {
    if (sortConfig.key !== key) {
      return (
        <svg className="w-4 h-4 text-zinc-400 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4M17 16V4m0 0l-4 4m4-4l4 4" />
        </svg>
      );
    }
    return (
      <svg className="w-4 h-4 text-primary-600 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={sortConfig.direction === "asc" ? "M5 15l7-7 7 7" : "M19 9l-7 7-7-7"} />
      </svg>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-white">User Management</h2>
          <p className="text-zinc-500 dark:text-zinc-400 mt-1">Manage all university users and their roles</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center gap-2">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
            Add User
          </button>
        </div>
      </div>

      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4">
          <CardTitle>All Users</CardTitle>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <div className="relative flex-1">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value as UserRole | "all")}
              className="px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent min-w-[150px]"
            >
              <option value="all">All Roles</option>
              <option value="admin">Admin</option>
              <option value="faculty">Faculty</option>
              <option value="student">Student</option>
              <option value="department_head">Department Head</option>
            </select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm text-zinc-500 dark:text-zinc-400 border-b border-zinc-200 dark:border-zinc-800">
                  <th className="pb-3 font-medium cursor-pointer hover:text-zinc-700 dark:hover:text-zinc-200 flex items-center gap-1" onClick={() => handleSort("name")}>
                    Name <SortIcon key="name" />
                  </th>
                  <th className="pb-3 font-medium cursor-pointer hover:text-zinc-700 dark:hover:text-zinc-200 flex items-center gap-1" onClick={() => handleSort("email")}>
                    Email <SortIcon key="email" />
                  </th>
                  <th className="pb-3 font-medium cursor-pointer hover:text-zinc-700 dark:hover:text-zinc-200 flex items-center gap-1" onClick={() => handleSort("role")}>
                    Role <SortIcon key="role" />
                  </th>
                  <th className="pb-3 font-medium cursor-pointer hover:text-zinc-700 dark:hover:text-zinc-200 flex items-center gap-1" onClick={() => handleSort("departmentName")}>
                    Department <SortIcon key="departmentName" />
                  </th>
                  <th className="pb-3 font-medium cursor-pointer hover:text-zinc-700 dark:hover:text-zinc-200 flex items-center gap-1" onClick={() => handleSort("designation")}>
                    Designation <SortIcon key="designation" />
                  </th>
                  <th className="pb-3 font-medium cursor-pointer hover:text-zinc-700 dark:hover:text-zinc-200 flex items-center gap-1" onClick={() => handleSort("createdAt")}>
                    Joined <SortIcon key="createdAt" />
                  </th>
                  <th className="pb-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {sortedUsers.map((user) => {
                  const details = getUserDetails(user);
                  const roleBadge = getRoleBadge(user.role);
                  return (
                    <tr key={user.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                            <span className="text-sm font-medium text-primary-700 dark:text-primary-300">
                              {user.name.split(" ").map(n => n[0]).join("").toUpperCase()}
                            </span>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-zinc-900 dark:text-white">{user.name}</p>
                            {details.studentId && (
                              <p className="text-xs text-zinc-500 dark:text-zinc-400">{details.studentId}</p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="py-4 text-sm text-zinc-600 dark:text-zinc-400">{user.email}</td>
                      <td className="py-4">
                        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${roleBadge.className}`}>
                          {roleBadge.label}
                        </span>
                      </td>
                      <td className="py-4 text-sm text-zinc-600 dark:text-zinc-400">{details.departmentName || "—"}</td>
                      <td className="py-4 text-sm text-zinc-600 dark:text-zinc-400">
                        {details.designation || details.program || (details.cgpa ? `CGPA: ${details.cgpa}` : "—")}
                      </td>
                      <td className="py-4 text-sm text-zinc-500 dark:text-zinc-400">
                        {new Date(user.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                      </td>
                      <td className="py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button className="p-2 text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors" aria-label="View user">
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                          </button>
                          <button className="p-2 text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors" aria-label="Edit user">
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </button>
                          <button className="p-2 text-zinc-500 hover:text-red-600 dark:text-zinc-400 dark:hover:text-red-400 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors" aria-label="Delete user">
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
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

          {sortedUsers.length === 0 && (
            <div className="text-center py-12">
              <svg className="mx-auto h-12 w-12 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="mt-4 text-zinc-500 dark:text-zinc-400">No users found matching your criteria</p>
            </div>
          )}

          <div className="mt-4 flex items-center justify-between text-sm text-zinc-500 dark:text-zinc-400">
            <p>Showing {sortedUsers.length} of {enrichedUsers.length} users</p>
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