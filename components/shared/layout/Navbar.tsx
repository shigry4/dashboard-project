"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/shared/ui/ThemeToggle";
import { clearClientAuthCookie, parseAuthCookie, AuthData } from "@/lib/auth";

interface NavbarProps {
  showNavLinks?: boolean;
  variant?: "landing" | "dashboard";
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

export function Navbar({ showNavLinks = false, variant = "landing" }: NavbarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [auth, setAuth] = useState<AuthData | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);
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

  const isDashboard = variant === "dashboard";

  return (
    <header
      className={`sticky top-0 z-40 h-16 backdrop-blur-md border-b transition-colors ${
        isDashboard
          ? "bg-white/88 dark:bg-[#0B1120]/88 border-[#DFE8F8] dark:border-[#334155]"
          : "bg-white/88 dark:bg-[#0B1120]/88 border-[#DFE8F8] dark:border-[#334155]"
      }`}
    >
      <div className="flex h-full items-center justify-between px-4 lg:px-6">
        <div className="flex items-center gap-4 lg:gap-6">
          {!isDashboard && (
            <>
              <button
                className="lg:hidden p-2 rounded-lg text-[#56657F] hover:text-[#0A1B3D] hover:bg-[#F3F7FF] dark:text-[#CBD5E1] dark:hover:text-white dark:hover:bg-[#1E293B]"
                aria-label="Open menu"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>

              <Link href="/" className="flex items-center gap-2">
                <span className="font-display text-2xl font-extrabold tracking-tight text-[#0A1B3D] dark:text-white">
                  Riphah
                </span>
                <span className="h-2 w-2 rounded-full bg-[#02BF8F]" aria-hidden="true" />
              </Link>

              {showNavLinks && (
                <nav className="hidden md:flex md:items-center md:gap-6 text-sm font-medium text-[#56657F] dark:text-[#CBD5E1]">
                  <a href="#portals" className="hover:text-[#0C54CD] dark:hover:text-[#38BDF8] transition-colors">
                    Portals
                  </a>
                  <a href="#showcase" className="hover:text-[#0C54CD] dark:hover:text-[#38BDF8] transition-colors">
                    Live BI
                  </a>
                  <a href="#how-we-work" className="hover:text-[#0C54CD] dark:hover:text-[#38BDF8] transition-colors">
                    Access Flow
                  </a>
                  <a href="#campuses" className="hover:text-[#0C54CD] dark:hover:text-[#38BDF8] transition-colors">
                    Campuses
                  </a>
                </nav>
              )}
            </>
          )}

          {isDashboard && (
            <button
              className="lg:hidden p-2 rounded-lg text-[#56657F] hover:text-[#0A1B3D] hover:bg-[#F3F7FF] dark:text-[#CBD5E1] dark:hover:text-white dark:hover:bg-[#1E293B]"
              aria-label="Open menu"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          )}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle showLabel={!isDashboard} />

          {auth ? (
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
                    {getInitials(auth.name || "U")}
                  </span>
                </div>
                <div className="hidden md:block text-left">
                  <p className="text-sm font-semibold text-[#0A1B3D] dark:text-white">{auth.name}</p>
                  <p className="text-xs text-[#56657F] dark:text-[#94A3B8]">
                    <span className="px-2 py-0.5 rounded-full bg-[#0C54CD]/10 text-[#0C54CD] dark:bg-[#0C54CD]/20 dark:text-[#38BDF8] font-mono text-[10px] uppercase tracking-[0.08em]">
                      {roleLabels[auth.role] || auth.role}
                    </span>
                  </p>
                </div>
                <svg className={`h-4 w-4 text-[#56657F] transition-transform ${profileOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-56 origin-top-right animate-in fade-in-0 zoom-in-95 transition-all duration-100 rounded-lg bg-white dark:bg-[#0B1120] shadow-lg border border-[#DFE8F8] dark:border-[#334155] py-1 z-50">
                  <div className="px-4 py-3 border-b border-[#DFE8F8] dark:border-[#334155]">
                    <p className="text-sm font-semibold text-[#0A1B3D] dark:text-white">{auth.name}</p>
                    <p className="text-xs text-[#56657F] dark:text-[#94A3B8]">{auth.email}</p>
                    <p className="text-xs px-2 py-0.5 mt-1 inline-flex items-center gap-1 bg-[#F3F7FF] text-[#0C54CD] dark:bg-[#1E293B] dark:text-[#38BDF8] rounded-full">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#02BF8F]" />
                      {roleLabels[auth.role] || auth.role}
                    </p>
                  </div>

                  <Link
                    href="/dashboard/settings"
                    className="flex items-center gap-3 px-4 py-2 text-sm text-[#56657F] dark:text-[#94A3B8] hover:bg-[#F3F7FF] dark:hover:bg-[#1E293B] transition-colors"
                    onClick={() => setProfileOpen(false)}
                  >
                    <svg className="h-5 w-5 text-[#56657F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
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
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/login"
              className="px-5 py-2 rounded-full text-sm font-semibold bg-[#0C54CD] hover:bg-[#0A3F9E] text-white shadow-[0_8px_22px_rgba(12,84,205,0.28)] transition-all hidden sm:block"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}