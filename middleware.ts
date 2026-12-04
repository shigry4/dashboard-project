import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// All routes that require authentication
const protectedRoutes = [
  "/",
  "/dashboard/admin",
  "/dashboard/faculty",
  "/dashboard/student",
  "/dashboard/department",
  "/dashboard/analytics",
];

// Public routes that don't require auth
const publicRoutes = [
  "/login",
  "/_next",
  "/favicon.ico",
  "/api",
];

// Admin gets access to ALL routes
const adminRoutes = [
  "/",
  "/dashboard/admin",
  "/dashboard/faculty",
  "/dashboard/student",
  "/dashboard/department",
  "/dashboard/analytics",
];

const roleRoutes: Record<string, string[]> = {
  admin: adminRoutes,
  faculty: ["/", "/dashboard/faculty"],
  student: ["/", "/dashboard/student"],
  department_head: ["/", "/dashboard/department"],
};

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip public routes (static assets, API, login page)
  const isPublic = publicRoutes.some((route) =>
    pathname === route || pathname.startsWith(route + "/")
  );
  if (isPublic) {
    return NextResponse.next();
  }

  // Check if route is protected
  const isProtected = protectedRoutes.some((route) =>
    pathname === route || pathname.startsWith(route + "/")
  );

  if (!isProtected) {
    return NextResponse.next();
  }

  // Get auth from cookie
  const authCookie = request.cookies.get("riphah_auth");

  // No cookie = redirect to login
  if (!authCookie?.value) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  let userRole: string;
  try {
    const auth = JSON.parse(decodeURIComponent(authCookie.value));
    userRole = auth?.role;

    if (!userRole) {
      throw new Error("No role in auth");
    }
  } catch {
    // Invalid/malformed cookie = redirect to login
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    const response = NextResponse.redirect(loginUrl);
    // Clear invalid cookie
    response.cookies.delete("riphah_auth");
    return response;
  }

  // Admin has access to everything
  if (userRole === "admin") {
    return NextResponse.next();
  }

  // Check role-based access for non-admin users
  const allowedRoutes = roleRoutes[userRole] || [];
  const hasAccess = allowedRoutes.some((route) =>
    pathname === route || pathname.startsWith(route + "/")
  );

  if (!hasAccess) {
    // Redirect to appropriate dashboard for role
    const redirectMap: Record<string, string> = {
      admin: "/dashboard/admin",
      faculty: "/dashboard/faculty",
      student: "/dashboard/student",
      department_head: "/dashboard/department/cs",
    };
    const redirectUrl = redirectMap[userRole] || "/dashboard/admin";
    return NextResponse.redirect(new URL(redirectUrl, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/dashboard/:path*",
  ],
};