"use client";

import { ReactNode, useState } from "react";

interface KPICardProps {
  label: string;
  value: string | number;
  change?: string;
  trend?: "up" | "down" | "neutral";
  icon?: ReactNode;
  prefix?: string;
  suffix?: string;
  formula?: string;
  periodLabel?: string;
  source?: string;
  target?: string;
  status?: "on_track" | "watch" | "act";
}

const STATUS_BADGE: Record<
  "on_track" | "watch" | "act",
  { label: string; className: string; dot: string }
> = {
  on_track: {
    label: "On Track",
    className:
      "bg-[#ECFDF5] text-[#047857] border-[#A7F3D0] dark:bg-emerald-900/30 dark:text-[#34D399] dark:border-emerald-800/50",
    dot: "bg-[#02BF8F]",
  },
  watch: {
    label: "Watch",
    className:
      "bg-amber-50 text-[#D97706] border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-800/50",
    dot: "bg-[#D97706]",
  },
  act: {
    label: "Act",
    className:
      "bg-red-50 text-[#DC2626] border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800/50",
    dot: "bg-[#DC2626]",
  },
};

export function KPICard({
  label,
  value,
  change,
  trend = "neutral",
  icon,
  prefix = "",
  suffix = "",
  formula,
  periodLabel = "vs last term",
  source,
  target,
  status,
}: KPICardProps) {
  const [infoOpen, setInfoOpen] = useState(false);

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

  const hasTooltip = Boolean(formula || source || periodLabel);
  const statusBadge = status ? STATUS_BADGE[status] : null;

  return (
    <div className="bg-white dark:bg-[#1E293B] rounded-[18px] border border-[#DFE8F8] dark:border-[#334155] p-5 shadow-[0_12px_36px_rgba(10,27,61,0.06)] hover:border-[#0C54CD]/40 hover:shadow-[0_18px_50px_rgba(10,27,61,0.09)] transition-all">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <p className="font-mono text-xs uppercase tracking-[0.12em] font-medium text-[#56657F] dark:text-[#94A3B8] truncate">
              {label}
            </p>
            {hasTooltip && (
              <div
                className="relative inline-flex shrink-0"
                onMouseEnter={() => setInfoOpen(true)}
                onMouseLeave={() => setInfoOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setInfoOpen((prev) => !prev)}
                  onFocus={() => setInfoOpen(true)}
                  onBlur={() => setInfoOpen(false)}
                  aria-expanded={infoOpen}
                  aria-label={`Details for ${label}`}
                  className="p-0.5 rounded-full text-[#94A3B8] hover:text-[#0C54CD] dark:hover:text-[#38BDF8] transition-colors"
                >
                  <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </button>

                {infoOpen && (
                  <div
                    role="tooltip"
                    className="absolute left-0 top-full mt-2 z-30 w-64 sm:w-72 rounded-xl bg-[#071433] border border-white/15 p-3.5 shadow-[0_18px_50px_rgba(7,20,51,0.45)] text-left space-y-2"
                  >
                    {formula && (
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#9FE8CF]">
                          How it&apos;s calculated
                        </p>
                        <p className="text-xs text-[#E2E8F0] leading-snug mt-0.5">{formula}</p>
                      </div>
                    )}
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#9FE8CF]">
                        Comparison Period
                      </p>
                      <p className="text-xs text-[#E2E8F0] mt-0.5">{periodLabel}</p>
                    </div>
                    {source && (
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#9FE8CF]">
                          Data Source
                        </p>
                        <p className="text-xs text-[#E2E8F0] mt-0.5">{source}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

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
              <span className="text-xs text-[#64748B] dark:text-[#94A3B8]">{periodLabel}</span>
            </div>
          )}
        </div>

        {icon && (
          <div className="flex-shrink-0 p-3 rounded-xl bg-[#F3F7FF] border border-[#DFE8F8] dark:bg-[#0F172A] dark:border-[#334155] text-[#0C54CD] dark:text-[#38BDF8]">
            {icon}
          </div>
        )}
      </div>

      {(target || statusBadge) && (
        <div className="mt-3 pt-2.5 border-t border-[#DFE8F8] dark:border-[#334155] flex items-center justify-between gap-2 text-xs">
          <span className="font-mono text-[11px] text-[#56657F] dark:text-[#94A3B8]">
            {target ?? ""}
          </span>
          {statusBadge && (
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border font-mono text-[10px] uppercase tracking-[0.06em] font-semibold ${statusBadge.className}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${statusBadge.dot}`} />
              {statusBadge.label}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
