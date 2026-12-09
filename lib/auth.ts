import { NextRequest, NextResponse } from "next/server";
import { mockDepartments } from "@/data/mock";

export const AUTH_COOKIE_NAME = "riphah_auth";

export interface AuthData {
  email: string;
  role: "admin" | "faculty" | "student" | "department_head" | "registrar";
  name: string;
  redirect?: string;
}

export const ROLE_DEFAULT_DASHBOARD: Record<string, string> = {
  admin: "/dashboard/admin",
  faculty: "/dashboard/faculty",
  student: "/dashboard/student",
  department_head: "/dashboard/department/cs",
  registrar: "/dashboard/admin",
};

export function parseAuthCookie(value?: string): AuthData | null {
  if (!value) return null;
  try {
    const auth = JSON.parse(decodeURIComponent(value));
    if (!auth?.email || !auth?.role) {
      return null;
    }
    return {
      ...auth,
      name: auth.name || auth.email,
    };
  } catch {
    return null;
  }
}

export function hasRouteAccess(role: AuthData["role"], pathname: string): boolean {
  const roleAccess: Record<AuthData["role"], string[]> = {
    admin: [
      "/dashboard/admin",
      "/dashboard/faculty",
      "/dashboard/student",
      "/dashboard/department",
      "/dashboard/analytics",
    ],
    faculty: ["/dashboard/faculty"],
    student: ["/dashboard/student"],
    department_head: ["/dashboard/department"],
    registrar: [],
  };

  const allowedRoutes = roleAccess[role] || [];
  return allowedRoutes.some(
    (route) => pathname === route || pathname.startsWith(route + "/")
  );
}

export function getDefaultDashboard(role: AuthData["role"]): string {
  const defaultDashboards: Record<AuthData["role"], string> = {
    admin: "/dashboard/admin",
    faculty: "/dashboard/faculty",
    student: "/dashboard/student",
    department_head: "/dashboard/department",
    registrar: "/dashboard/admin",
  };
  return defaultDashboards[role] || "/dashboard/admin";
}

export function getDepartmentForHead(userId: string): string {
  const dept = mockDepartments.find((d) => d.headId === userId);
  return `/dashboard/department/${dept?.id || "cs"}`;
}

export function middlewareRedirect(request: NextRequest): NextResponse {
  const { pathname, search } = request.nextUrl;
  const targetPath = `${pathname}${search}`;

  // Check if user is trying to access a dashboard without auth
  const protectedPrefixes = [
    "/dashboard/admin",
    "/dashboard/faculty",
    "/dashboard/student",
    "/dashboard/department",
    "/dashboard/analytics",
  ];

  const isProtected = protectedPrefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(prefix + "/")
  );

  if (!isProtected) {
    return NextResponse.next();
  }

  const authCookie = request.cookies.get(AUTH_COOKIE_NAME);
  if (!authCookie?.value) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", targetPath);
    return NextResponse.redirect(loginUrl);
  }

  const auth = parseAuthCookie(authCookie.value);
  if (!auth) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", targetPath);
    const response = NextResponse.redirect(loginUrl);
    response.cookies.delete(AUTH_COOKIE_NAME);
    return response;
  }

  // Handle department head specific redirect
  if (auth.role === "department_head" && pathname.startsWith("/dashboard/department/")) {
    const deptPath = pathname.split("/")[3];
    if (deptPath && deptPath !== "dashboard") {
      // User is already in their department - allow access
      return NextResponse.next();
    }
  }

  // Redirect if no permission
  if (!hasRouteAccess(auth.role, pathname)) {
    if (auth.role === "department_head") {
      const deptRedirect = getDepartmentForHead(auth.email);
      return NextResponse.redirect(new URL(deptRedirect, request.url));
    }
    const fallbackUrl = getDefaultDashboard(auth.role);
    return NextResponse.redirect(new URL(fallbackUrl, request.url));
  }

  return NextResponse.next();
}

export function isSafeInternalPath(path: string | null | undefined): path is string {
  if (!path) return false;
  return path.startsWith("/") && !path.startsWith("//");
}

export function getAuthorizedRedirect(role: string, callbackUrl?: string | null): string {
  const defaultRoute = ROLE_DEFAULT_DASHBOARD[role] || "/login";
  if (!isSafeInternalPath(callbackUrl)) {
    // If no callback URL or it's not safe, redirect to home page
    return "/";
  }

  const pathname = callbackUrl.split(/[?#]/)[0];
  if (pathname.startsWith("/dashboard") && hasRouteAccess(role as AuthData["role"], pathname)) {
    return callbackUrl;
  }

  // If the callback URL is a dashboard but user doesn't have access, redirect to home
  if (pathname.startsWith("/dashboard")) {
    return "/";
  }

  return defaultRoute;
}

export function setClientAuthCookie(email: string, role: string, remember: boolean, name?: string): void {
  const cookieValue = JSON.stringify({ email, role, name: name || email });
  const maxAge = remember ? `; max-age=${7 * 24 * 60 * 60}` : "";
  const secure = typeof window !== "undefined" && window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${AUTH_COOKIE_NAME}=${encodeURIComponent(cookieValue)}${maxAge}; path=/; SameSite=Lax${secure}`;
}

export function clearClientAuthCookie(): void {
  document.cookie = `${AUTH_COOKIE_NAME}=; path=/; max-age=0; SameSite=Lax`;
}