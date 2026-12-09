import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  AUTH_COOKIE_NAME,
  getDefaultDashboard,
  getDepartmentForHead,
  hasRouteAccess,
  parseAuthCookie,
} from "@/lib/auth";

// Public routes that don't require auth
const publicRoutes = [
  "/",
  "/login",
  "/_next",
  "/favicon.ico",
  "/api",
];

// Dashboard routes requiring authentication
const protectedPrefixes = [
  "/dashboard/admin",
  "/dashboard/faculty",
  "/dashboard/student",
  "/dashboard/department",
  "/dashboard/analytics",
];

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // Skip public routes (landing page, login, static assets, API)
  const isPublic = publicRoutes.some((route) =>
    route === "/" ? pathname === "/" : pathname === route || pathname.startsWith(`${route}/`)
  );
  if (isPublic) {
    return NextResponse.next();
  }

  // Only enforce auth on protected dashboard routes
  const isProtected = protectedPrefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
  if (!isProtected) {
    return NextResponse.next();
  }

  const targetPath = `${pathname}${search}`;
  const authCookie = request.cookies.get(AUTH_COOKIE_NAME);

  // No cookie -> redirect to login with requested dashboard as callbackUrl
  if (!authCookie?.value) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", targetPath);
    return NextResponse.redirect(loginUrl);
  }

  const auth = parseAuthCookie(authCookie.value);
  if (!auth) {
    // Invalid/malformed cookie -> clear and redirect to login
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", targetPath);
    const response = NextResponse.redirect(loginUrl);
    response.cookies.delete(AUTH_COOKIE_NAME);
    return response;
  }

  // Verify role has permission for the requested dashboard
  if (!hasRouteAccess(auth.role, pathname)) {
    const unauthorizedUrl = new URL("/unauthorized", request.url);
    unauthorizedUrl.searchParams.set("attempted", pathname);
    return NextResponse.redirect(unauthorizedUrl);
  }

  // Additional check for department heads - they can only access their own department
  if (auth.role === "department_head" && pathname.startsWith("/dashboard/department/")) {
    const deptPath = pathname.split("/")[3];
    const userDept = getDepartmentForHead(auth.email).split("/")[3];
    if (deptPath && deptPath !== userDept) {
      const unauthorizedUrl = new URL("/unauthorized", request.url);
      unauthorizedUrl.searchParams.set("attempted", pathname);
      return NextResponse.redirect(unauthorizedUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
  ],
};
