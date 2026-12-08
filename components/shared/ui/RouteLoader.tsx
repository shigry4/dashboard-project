"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export function RouteLoader() {
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 300);
    return () => clearTimeout(timer);
  }, [pathname]);

  if (!isLoading) {
    return null;
  }

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[9999] pointer-events-none"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Page loading"
    >
      <div className="h-1 w-full bg-gradient-to-r from-[#0C54CD] via-[#02BF8F] to-[#37DE68] dark:from-[#02BF8F] dark:via-[#38BDF8] dark:to-[#7C3AED] animate-pulse shadow-[0_0_10px_rgba(12,84,205,0.4)]" />
    </div>
  );
}

export function NProgressStyleLoader() {
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    setProgress(25);

    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 90 ? 90 : prev + 15));
    }, 120);

    const completeTimer = setTimeout(() => {
      setProgress(100);
      setTimeout(() => {
        setIsLoading(false);
        setProgress(0);
      }, 180);
    }, 350);

    return () => {
      clearInterval(interval);
      clearTimeout(completeTimer);
    };
  }, [pathname]);

  if (!isLoading) {
    return null;
  }

  return (
    <div
      className="fixed top-0 left-0 z-[9999] pointer-events-none transition-all duration-200 ease-out"
      style={{ height: "3px", width: `${progress}%` }}
    >
      <div className="h-full w-full bg-gradient-to-r from-[#0C54CD] via-[#02BF8F] to-[#37DE68] dark:from-[#02BF8F] dark:via-[#38BDF8] dark:to-[#7C3AED] shadow-[0_0_10px_rgba(12,84,205,0.5)]" />
    </div>
  );
}
