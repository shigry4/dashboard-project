"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export function RouteLoader() {
  const pathname = usePathname();
  const { resolvedTheme } = useTheme();
  const [isLoading, setIsLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Show loader on route change
    const timer = setTimeout(() => setIsLoading(true), 100);
    return () => clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    if (isLoading) {
      const timer = setTimeout(() => setIsLoading(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  if (!mounted || !isLoading) {
    return null;
  }

  const isDark = resolvedTheme === "dark";

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[9999] pointer-events-none"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Page loading"
    >
      <div
        className={`
          h-1.5 animate-pulse
          ${isDark
            ? "bg-gradient-to-r from-[#02BF8F] via-[#38BDF8] to-[#7C3AED]"
            : "bg-gradient-to-r from-[#0C54CD] via-[#02BF8F] to-[#7C3AED]"
          }
          shadow-[0_0_10px_rgba(12,84,205,0.4)]
        `}
        style={{ width: "100%" }}
      />
    </div>
  );
}

export function NProgressStyleLoader() {
  const { resolvedTheme } = useTheme();
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    setIsLoading(true);
    setProgress(0);

    // Simulate progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) {
          clearInterval(interval);
          return 90;
        }
        return prev + Math.random() * 10;
      });
    }, 200);

    // Complete after a bit
    const completeTimer = setTimeout(() => {
      setProgress(100);
      setTimeout(() => {
        setIsLoading(false);
        setProgress(0);
      }, 200);
    }, 1000);

    return () => {
      clearInterval(interval);
      clearTimeout(completeTimer);
    };
  }, [pathname, mounted]);

  if (!mounted || !isLoading) {
    return null;
  }

  const isDark = resolvedTheme === "dark";

  return (
    <div
      className="fixed top-0 left-0 z-[9999] pointer-events-none"
      style={{ height: "3px", width: `${progress}%` }}
    >
      <div
        className={`
          h-full transition-all duration-200 ease-out
          ${isDark
            ? "bg-gradient-to-r from-[#02BF8F] via-[#38BDF8] to-[#7C3AED]"
            : "bg-gradient-to-r from-[#0C54CD] via-[#02BF8F] to-[#7C3AED]"
          }
          shadow-[0_0_10px_rgba(12,84,205,0.5)]
        `}
      style={{ width: "100%" }}
    />
    </div>
  );
}