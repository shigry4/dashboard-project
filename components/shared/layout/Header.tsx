"use client";

import { ReactNode, useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/shared/ui/ThemeToggle";
import { clearClientAuthCookie, parseAuthCookie, AuthData } from "@/lib/auth";

interface HeaderProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  breadcrumbs?: BreadcrumbItem[];
}

interface BreadcrumbItem {
  label: string;
  href?: string;
}

const roleLabels: Record<string, string> = {
  admin: "Administrator",
  faculty: "Faculty Member",
  student: "Student",
  department_head: "Department Head",
  registrar: "Registrar",
};

const getInitials = (name: string) => {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
};

// Event name for auth changes
const AUTH_CHANGE_EVENT = "riphah:auth-change";

function dispatchAuthChange() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(AUTH_CHANGE_EVENT));
  }
}

export function Header({ title, subtitle, actions, breadcrumbs = [] }: HeaderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [profileOpen, setProfileOpen] = useState(false);
  const [auth, setAuth] = useState<AuthData | null>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const readAuth = () => {
    const cookie = document.cookie
      .split("; ")
      .find((row) => row.startsWith("riphah_auth="));

    const parsedAuth = parseAuthCookie(cookie?.split("=")[1]);
    if (parsedAuth?.role) {
      setAuth(parsedAuth);
    } else {
      setAuth(null);
    }
  };

  useEffect(() => {
    readAuth();
  }, [pathname]);

  useEffect(() => {
    const handleAuthChange = () => readAuth();
    window.addEventListener(AUTH_CHANGE_EVENT, handleAuthChange);
    return () => window.removeEventListener(AUTH_CHANGE_EVENT, handleAuthChange);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSignOut = () => {
    clearClientAuthCookie();
    setAuth(null);
    setProfileOpen(false);
    dispatchAuthChange();
    router.push("/");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-40 h-16 bg-white/88 dark:bg-[#0B1120]/88 backdrop-blur-md border-b border-[#DFE8F8] dark:border-[#334155]">
      <div className="flex h-full items-center justify-between px-4 lg:px-6">
        <div className="flex items-center gap-4 lg:gap-6">
          <button
            className="lg:hidden p-2 rounded-lg text-[#56657F] hover:text-[#0A1B3D] hover:bg-[#F3F7FF] dark:text-[#CBD5E1] dark:hover:text-white dark:hover:bg-[#1E293B]"
            aria-label="Open menu"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <nav className="hidden sm:flex sm:items-center sm:gap-1" aria-label="Breadcrumb">
            <ol className="flex items-center gap-1 text-sm">
              {breadcrumbs.map((crumb, index) => (
                <li key={crumb.href || crumb.label} className="flex items-center gap-1">
                  {index > 0 && (
                    <svg className="h-4 w-4 text-zinc-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  )}
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="text-[#56657F] hover:text-[#0C54CD] dark:text-[#94A3B8] dark:hover:text-[#38BDF8] transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-[#0A1B3D] font-medium dark:text-white">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <div className="hidden lg:block">
            <h1 className="font-display text-xl font-bold tracking-tight text-[#0A1B3D] dark:text-white">{title}</h1>
            {subtitle && <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#56657F] dark:text-[#94A3B8]">{subtitle}</p>}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {actions}
          <ThemeToggle />

          <div className="hidden sm:flex sm:items-center sm:gap-4">
            <button className="relative p-2 rounded-full text-[#56657F] hover:text-[#0A1B3D] hover:bg-[#F3F7FF] dark:text-[#CBD5E1] dark:hover:text-white dark:hover:bg-[#1E293B] transition-colors">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-[#02BF8F] rounded-full" />
            </button>

            <div className="w-px h-6 bg-[#DFE8F8] dark:bg-[#334155]" />

            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-3 p-1.5 rounded-lg hover:bg-[#F3F7FF] dark:hover:bg-[#1E293B] transition-colors"
                aria-expanded={profileOpen}
                aria-haspopup="true"
                aria-label="User menu"
              >
                <div className="h-8 w-8 rounded-full bg-[#F3F7FF] border border-[#DFE8F8] dark:bg-[#1E293B] dark:border-[#334155] flex items-center justify-center">
                  <span className="font-mono text-xs font-semibold text-[#0C54CD] dark:text-[#38BDF8]">
                    {auth ? getInitials(auth.name || "U") : "AU"}
                  </span>
                </div>
                <div className="hidden md:block text-left">
                  {auth ? (
                    <>
                      <p className="text-sm font-semibold text-[#0A1B3D] dark:text-white">{auth.name}</p>
                      <p className="text-xs text-[#56657F] dark:text-[#94A3B8]">
                        <span className="px-2 py-0.5 rounded-full bg-[#0C54CD]/10 text-[#0C54CD] dark:bg-[#0C54CD]/20 dark:text-[#38BDF8] font-mono text-[10px] uppercase tracking-[0.08em]">
                          {roleLabels[auth.role] || auth.role}
                        </span>
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="text-sm font-semibold text-[#0A1B3D] dark:text-white">Guest</p>
                      <p className="text-xs text-[#56657F] dark:text-[#94A3B8]">Not signed in</p>
                    </>
                  )}
                </div>
                <svg className={`h-4 w-4 text-[#56657F] transition-transform ${profileOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-56 origin-top-right animate-in fade-in-0 zoom-in-95 transition-all duration-100 rounded-lg bg-white dark:bg-[#0B1120] shadow-lg border border-[#DFE8F8] dark:border-[#334155] py-1 z-50">
                  <div className="px-4 py-3 border-b border-[#DFE8F8] dark:border-[#334155]">
                    {auth ? (
                      <>
                        <p className="text-sm font-semibold text-[#0A1B3D] dark:text-white">{auth.name}</p>
                        <p className="text-xs text-[#56657F] dark:text-[#94A3B8]">{auth.email}</p>
                        <p className="text-xs px-2 py-0.5 mt-1 inline-flex items-center gap-1 bg-[#F3F7FF] text-[#0C54CD] dark:bg-[#1E293B] dark:text-[#38BDF8] rounded-full">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#02BF8F]" />
                          {roleLabels[auth.role] || auth.role}
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="text-sm font-semibold text-[#0A1B3D] dark:text-white">Guest</p>
                        <p className="text-xs text-[#56657F] dark:text-[#94A3B8]">Not signed in</p>
                      </>
                    )}
                  </div>

                  {auth ? (
                    <>
                      <Link
                        href="/dashboard/settings"
                        className="flex items-center gap-3 px-4 py-2 text-sm text-[#56657F] dark:text-[#94A3B8] hover:bg-[#F3F7FF] dark:hover:bg-[#1E293B] transition-colors"
                        onClick={() => setProfileOpen(false)}
                      >
                        <svg className="h-5 w-5 text-[#56657F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-1.065-2.572c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        Settings
                      </Link>

                      <Link
                        href="/dashboard/profile"
                        className="flex items-center gap-3 px-4 py-2 text-sm text-[#56657F] dark:text-[#94A3B8] hover:bg-[#F3F7FF] dark:hover:bg-[#1E293B] transition-colors"
                        onClick={() => setProfileOpen(false)}
                      >
                        <svg className="h-5 w-5 text-[#56657F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        Profile
                      </Link>

                      <div className="border-t border-[#DFE8F8] dark:border-[#334155] my-1" />

                      <button
                        onClick={handleSignOut}
                        className="flex items-center gap-3 w-full px-4 py-2 text-sm text-[#E03E3E] dark:text-[#FC8181] hover:bg-[#FFF5F5] dark:hover:bg-[#742A2A]/20 transition-colors"
                      >
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        Sign Out
                      </button>
                    </>
                  ) : (
                    <Link
                      href="/login"
                      className="flex items-center gap-3 px-4 py-2 text-sm font-semibold text-[#0C54CD] dark:text-[#38BDF8] hover:bg-[#F3F7FF] dark:hover:bg-[#1E293B] transition-colors"
                      onClick={() => setProfileOpen(false)}
                    >
                      <svg className="h-5 w-5 text-[#0C54CD] dark:text-[#38BDF8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542 7z" />
                      </svg>
                      Sign In
                    </Link>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}