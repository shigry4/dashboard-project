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
    up: "text-[#047857] dark:text-[#34D399]",
    down: "text-[#DC2626] dark:text-[#F87171]",
    neutral: "text-[#56657F] dark:text-[#94A3B8]",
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
    <div className="bg-white dark:bg-[#1E293B] rounded-[18px] border border-[#DFE8F8] dark:border-[#334155] p-5 shadow-[0_12px_36px_rgba(10,27,61,0.06)] hover:border-[#0C54CD]/40 hover:shadow-[0_18px_50px_rgba(10,27,61,0.09)] transition-all">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <p className="font-mono text-xs uppercase tracking-[0.12em] font-medium text-[#56657F] dark:text-[#94A3B8] truncate">{label}</p>
          <div className="mt-1.5 flex items-baseline gap-1">
            {prefix && <span className="font-display text-2xl font-bold text-[#0A1B3D] dark:text-white">{prefix}</span>}
            <span className="font-display text-3xl font-extrabold tracking-tight text-[#0A1B3D] dark:text-white tabular-nums">{value}</span>
            {suffix && <span className="font-display text-2xl font-bold text-[#0A1B3D] dark:text-white">{suffix}</span>}
          </div>
          {change && (
            <div className="mt-2 flex items-center gap-1.5">
              <span className={`${trendColors[trend]} text-sm font-semibold flex items-center gap-0.5`}>
                {trendIcons[trend]}
                {change}
              </span>
              <span className="text-xs text-[#64748B] dark:text-[#94A3B8]">vs last period</span>
            </div>
          )}
        </div>
        {icon && (
          <div className="flex-shrink-0 p-3 rounded-xl bg-[#F3F7FF] border border-[#DFE8F8] dark:bg-[#0F172A] dark:border-[#334155] text-[#0C54CD] dark:text-[#38BDF8]">
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}