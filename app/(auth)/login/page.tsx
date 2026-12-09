"use client";

import { useState, Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { demoCredentials } from "@/data/mock";
import { ThemeToggle } from "@/components/shared/ui/ThemeToggle";
import { FullPageLoader, ButtonLoader } from "@/components/shared/ui/PageLoader";
import { getAuthorizedRedirect, parseAuthCookie, setClientAuthCookie } from "@/lib/auth";

const AUTH_CHANGE_EVENT = "riphah:auth-change";

function dispatchAuthChange() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(AUTH_CHANGE_EVENT));
  }
}

function LoginForm() {
  const mockUsers = demoCredentials.map((cred) => ({
    email: cred.email,
    name: cred.name,
    role: cred.role,
    redirect: cred.redirect,
    password: cred.password,
  }));
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawCallbackUrl = searchParams.get("callbackUrl");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(false);

  // Check if already authenticated on mount
  useEffect(() => {
    const cookie = document.cookie
      .split("; ")
      .find((row) => row.startsWith("riphah_auth="));

    const auth = parseAuthCookie(cookie?.split("=")[1]);
    if (auth?.role) {
      const redirectUrl = getAuthorizedRedirect(auth.role, rawCallbackUrl);
      router.push(redirectUrl);
      router.refresh();
    }
  }, [router, rawCallbackUrl]);

  // If no callbackUrl and not coming from a dashboard, redirect to home after login
  const getRedirectUrl = (role: string, callbackUrl: string | null) => {
    // If there's a valid callback URL to a dashboard, use it
    if (callbackUrl && callbackUrl.startsWith("/dashboard")) {
      return getAuthorizedRedirect(role, callbackUrl);
    }
    // Otherwise redirect to the main portal page
    return "/";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(false);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    const user = mockUsers.find((u) => u.email === email && u.password === password);

    setIsLoading(false);

    if (user) {
      setClientAuthCookie(user.email, user.role, remember, user.name);
      dispatchAuthChange();
      const redirectUrl = getRedirectUrl(user.role, rawCallbackUrl);
      console.log('[Login] Redirecting to:', redirectUrl, 'rawCallbackUrl:', rawCallbackUrl);
      // Use window.location.href for full navigation to ensure middleware sees the new cookie
      if (rawCallbackUrl && rawCallbackUrl.startsWith("/dashboard")) {
        window.location.href = redirectUrl;
      } else {
        router.push(redirectUrl);
        router.refresh();
      }
    } else {
      setError(true);
    }
  };

  const handleDemoLogin = (role: string) => {
    const user = mockUsers.find((u) => u.role === role);
    if (user) {
      setClientAuthCookie(user.email, user.role, remember, user.name);
      dispatchAuthChange();
      const redirectUrl = getRedirectUrl(user.role, rawCallbackUrl);
      console.log('[DemoLogin] Redirecting to:', redirectUrl, 'rawCallbackUrl:', rawCallbackUrl);
      // Use window.location.href for full navigation to ensure middleware sees the new cookie
      if (rawCallbackUrl && rawCallbackUrl.startsWith("/dashboard")) {
        window.location.href = redirectUrl;
      } else {
        router.push(redirectUrl);
        router.refresh();
      }
    }
  };

  return (
    <div className="relative min-h-screen bg-[#F3F7FF] dark:bg-[#0B1120] mmt-hero-glow flex items-center justify-center p-4">
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle showLabel />
      </div>
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <span className="text-hero text-[#0A1B3D] dark:text-white font-display">University</span>
            <span className="text-[#02BF8F] text-hero font-display">●</span>
          </Link>
          <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-[#56657F] dark:text-[#94A3B8]">Dashboard Portal</p>
        </div>

        {/* Login Card */}
        <div className="bg-white dark:bg-[#1E293B] rounded-[18px] border border-[#DFE8F8] dark:border-[#334155] shadow-[0_18px_50px_rgba(10,27,61,0.09)] p-8">
          <div className="text-center mb-8">
            <h1 className="text-section text-[#0A1B3D] dark:text-white">Sign In</h1>
            <p className="mt-2 text-[#56657F] dark:text-[#CBD5E1]">Access your dashboard</p>
            {rawCallbackUrl && rawCallbackUrl.startsWith("/dashboard") && (
              <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3F7FF] dark:bg-[#0F172A] border border-[#DFE8F8] dark:border-[#334155] font-mono text-xs text-[#0C54CD] dark:text-[#38BDF8]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#02BF8F]" />
                <span>Redirecting to {rawCallbackUrl}</span>
              </div>
            )}
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-sm flex items-center gap-2 animate-slide-up">
              <svg className="h-5 w-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <span className="ml-3">Invalid email or password. Please try again.</span>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[#0A1B3D] dark:text-[#CBD5E1] mb-2">
                Email Address
              </label>
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#64748B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-[#DFE8F8] dark:border-[#334155] rounded-xl bg-white dark:bg-[#0F172A] text-[#0A1B3D] dark:text-white placeholder-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#0C54CD] focus:border-transparent transition-all"
                  placeholder="Enter your email"
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="password" className="block text-sm font-medium text-[#0A1B3D] dark:text-[#CBD5E1]">
                  Password
                </label>
                <a href="/forgot-password" className="text-sm text-[#0C54CD] dark:text-[#38BDF8] hover:underline">
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#64748B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-12 py-3 border border-[#DFE8F8] dark:border-[#334155] rounded-xl bg-white dark:bg-[#0F172A] text-[#0A1B3D] dark:text-white placeholder-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#0C54CD] focus:border-transparent transition-all"
                  placeholder="Enter your password"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0A1B3D] dark:hover:text-white transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542 7z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-4 w-4 rounded border-[#DFE8F8] dark:border-[#334155] text-[#0C54CD] focus:ring-2 focus:ring-[#0C54CD] focus:ring-offset-2 dark:focus:ring-offset-[#1E293B]"
                />
                <span className="text-sm text-[#56657F] dark:text-[#CBD5E1]">Remember me</span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 bg-[#0C54CD] hover:bg-[#0A3F9E] disabled:opacity-60 text-white font-semibold rounded-full shadow-[0_8px_22px_rgba(12,84,205,0.28)] transition-all focus:outline-none focus:ring-2 focus:ring-[#0C54CD] focus:ring-offset-2 dark:focus:ring-offset-[#1E293B] flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <ButtonLoader size="sm" />
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          {/* Demo Accounts */}
          <div className="mt-8">
            <div className="relative mb-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#DFE8F8] dark:border-[#334155]" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white dark:bg-[#1E293B] font-mono text-xs uppercase tracking-[0.12em] text-[#56657F] dark:text-[#94A3B8]">Quick Login</span>
              </div>
            </div>

            <div className="space-y-2">
              {mockUsers.map((cred) => (
                <div
                  key={cred.role}
                  className="flex items-center justify-between p-3 rounded-xl border border-[#DFE8F8] dark:border-[#334155] bg-[#F3F7FF] dark:bg-[#0F172A] hover:border-[#0C54CD]/40 transition-colors"
                >
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-semibold text-[#0A1B3D] dark:text-white">{cred.name}</span>
                    <span className="text-xs text-[#56657F] dark:text-[#94A3B8]">{cred.role}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDemoLogin(cred.role)}
                    disabled={isLoading}
                    className="px-3.5 py-1.5 text-xs font-semibold text-[#0C54CD] dark:text-[#38BDF8] bg-white dark:bg-[#1E293B] border border-[#DFE8F8] dark:border-[#334155] rounded-full hover:bg-[#0C54CD] hover:text-white dark:hover:bg-[#0C54CD] dark:hover:text-white transition-colors disabled:opacity-50"
                  >
                    Login
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-sm text-[#56657F] dark:text-[#94A3B8]">
          © 2024 University. All rights reserved.
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<FullPageLoader message="Loading login page..." />}>
      <LoginForm />
    </Suspense>
  );
}