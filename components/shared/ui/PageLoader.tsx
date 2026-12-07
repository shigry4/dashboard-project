"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

interface PageLoaderProps {
  message?: string;
  size?: "sm" | "md" | "lg";
  fullScreen?: boolean;
  className?: string;
}

export function PageLoader({
  message = "Loading...",
  size = "md",
  fullScreen = false,
  className = "",
}: PageLoaderProps) {
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const isDark = resolvedTheme === "dark";

  const sizeClasses = {
    sm: "h-6 w-6 border-2",
    md: "h-10 w-10 border-3",
    lg: "h-16 w-16 border-4",
  };

  const loaderStyle = {
    borderColor: isDark ? "#38BDF8" : "#0C54CD",
    borderTopColor: "transparent",
  };

  const containerClasses = `
    flex flex-col items-center justify-center gap-4
    ${fullScreen ? "fixed inset-0 z-50" : ""}
    ${className}
  `.trim();

  const backgroundClasses = fullScreen
    ? `bg-white/90 dark:bg-[#0B1120]/90 backdrop-blur-sm`
    : "bg-transparent";

  return (
    <div className={`${containerClasses} ${backgroundClasses}`} style={{ display: "flex" }}>
      <div
        className={`${sizeClasses[size]} rounded-full animate-spin`}
        style={loaderStyle}
        role="status"
        aria-label={message}
      />
      {message && (
        <span className={`text-sm font-medium ${isDark ? "text-[#CBD5E1]" : "text-[#56657F]"}`}>
          {message}
        </span>
      )}
    </div>
  );
}

export function FullPageLoader({ message }: { message?: string }) {
  return <PageLoader message={message} size="lg" fullScreen />;
}

export function InlineLoader(message?: string) {
  return <PageLoader message={message} size="sm" />;
}

export function ButtonLoader({ size = "sm" }: { size?: "sm" | "md" }) {
  return <PageLoader size={size} />;
}