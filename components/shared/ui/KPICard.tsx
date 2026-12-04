"use client";

import { ReactNode } from "react";

interface KPICardProps {
  label: string;
  value: string | number;
  change?: string;
  trend?: "up" | "down" | "neutral";
  icon?: ReactNode;
  prefix?: string;
  suffix?: string;
}

export function KPICard({ label, value, change, trend = "neutral", icon, prefix = "", suffix = "" }: KPICardProps) {
  const trendColors = {
    up: "text-emerald-600 dark:text-emerald-400",
    down: "text-red-600 dark:text-red-400",
    neutral: "text-zinc-500 dark:text-zinc-400",
  };

  const trendIcons = {
    up: (
      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
      </svg>
    ),
    down: (
      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
      </svg>
    ),
    neutral: (
      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14" />
      </svg>
    ),
  };

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 truncate">{label}</p>
          <div className="mt-1 flex items-baseline gap-1">
            {prefix && <span className="text-2xl font-bold text-zinc-900 dark:text-white">{prefix}</span>}
            <span className="text-3xl font-bold text-zinc-900 dark:text-white tabular-nums">{value}</span>
            {suffix && <span className="text-2xl font-bold text-zinc-900 dark:text-white">{suffix}</span>}
          </div>
          {change && (
            <div className="mt-2 flex items-center gap-1">
              <span className={`${trendColors[trend]} text-sm font-medium flex items-center gap-0.5`}>
                {trendIcons[trend]}
                {change}
              </span>
              <span className="text-sm text-zinc-500 dark:text-zinc-400">vs last period</span>
            </div>
          )}
        </div>
        {icon && (
          <div className="flex-shrink-0 p-3 rounded-lg bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300">
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}