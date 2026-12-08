"use client";

interface PageLoaderProps {
  message?: string;
  submessage?: string;
  size?: "sm" | "md" | "lg";
  fullScreen?: boolean;
  className?: string;
}

export function PageLoader({
  message = "Loading...",
  submessage,
  size = "md",
  fullScreen = false,
  className = "",
}: PageLoaderProps) {
  if (fullScreen) {
    return (
      <div
        className={`fixed inset-0 z-[100] flex flex-col items-center justify-center p-4 bg-[#F3F7FF]/88 dark:bg-[#0B1120]/88 backdrop-blur-md animate-fade-in ${className}`}
        role="status"
        aria-live="polite"
        aria-busy="true"
        aria-label={message}
      >
        {/* Top animated progress track */}
        <div className="fixed top-0 left-0 right-0 h-1 bg-[#DFE8F8]/70 dark:bg-[#1E293B] overflow-hidden">
          <div className="h-full w-1/3 rounded-full bg-gradient-to-r from-[#0C54CD] via-[#02BF8F] to-[#37DE68] animate-loading-bar shadow-[0_0_12px_rgba(12,84,205,0.45)]" />
        </div>

        {/* Branded loading card */}
        <div className="w-full max-w-sm rounded-[22px] bg-white/95 dark:bg-[#1E293B]/95 border border-[#DFE8F8] dark:border-[#334155] shadow-[0_24px_60px_rgba(10,27,61,0.14)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.55)] px-8 py-7 text-center">
          <div className="inline-flex items-center gap-2 mb-5">
            <span className="font-display text-lg font-extrabold tracking-tight text-[#0A1B3D] dark:text-white">
              Riphah
            </span>
            <span className="h-2 w-2 rounded-full bg-[#02BF8F]" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#56657F] dark:text-[#94A3B8]">
              Portal
            </span>
          </div>

          <div className="relative mx-auto flex h-14 w-14 items-center justify-center">
            <div className="absolute inset-0 rounded-full border-[3px] border-[#DFE8F8] dark:border-[#334155] border-t-[#0C54CD] dark:border-t-[#38BDF8] animate-spin" />
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#02BF8F]/15 dark:bg-[#02BF8F]/20">
              <span className="h-2.5 w-2.5 rounded-full bg-[#02BF8F] animate-pulse" />
            </div>
          </div>

          {message && (
            <p className="mt-5 font-display text-base font-bold text-[#0A1B3D] dark:text-white">
              {message}
            </p>
          )}
          <p className="mt-1.5 font-mono text-xs text-[#56657F] dark:text-[#94A3B8]">
            {submessage || "Riphah University Dashboard"}
          </p>
        </div>
      </div>
    );
  }

  const sizeClasses = {
    sm: "h-5 w-5 border-2",
    md: "h-9 w-9 border-[3px]",
    lg: "h-12 w-12 border-4",
  };

  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 ${className}`}
      role="status"
      aria-live="polite"
      aria-label={message}
    >
      <div
        className={`${sizeClasses[size]} rounded-full border-[#DFE8F8] dark:border-[#334155] border-t-[#0C54CD] dark:border-t-[#38BDF8] animate-spin`}
      />
      {message && (
        <span className="text-sm font-medium text-[#56657F] dark:text-[#CBD5E1]">
          {message}
        </span>
      )}
    </div>
  );
}

export function FullPageLoader({
  message = "Loading...",
  submessage,
}: {
  message?: string;
  submessage?: string;
}) {
  return <PageLoader message={message} submessage={submessage} size="lg" fullScreen />;
}

export function InlineLoader({
  message = "Loading...",
  className = "",
}: {
  message?: string;
  className?: string;
}) {
  return <PageLoader message={message} size="sm" className={className} />;
}

export function ButtonLoader({
  size = "sm",
  className = "",
}: {
  size?: "sm" | "md";
  className?: string;
}) {
  const dims = size === "md" ? "h-5 w-5" : "h-4 w-4";
  return (
    <span
      className={`inline-block ${dims} rounded-full border-2 border-current border-t-transparent animate-spin shrink-0 ${className}`}
      role="status"
      aria-label="Loading"
    />
  );
}
