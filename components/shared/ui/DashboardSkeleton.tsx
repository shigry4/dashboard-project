"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function DashboardSkeleton({ count = 4 }: { count?: number }) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const isDark = resolvedTheme === "dark";

  const skeletonBase = `
    animate-pulse bg-gradient-to-r
    ${isDark
      ? "from-[#1E293B] via-[#334155] to-[#1E293B]"
      : "from-[#F3F7FF] via-[#DFE8F8] to-[#F3F7FF]"
    }
    rounded-xl
  `.trim();

  return (
    <div className="space-y-6">
      {/* KPI Cards Skeleton */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className={`${skeletonBase} h-24`} />
        ))}
      </div>

      {/* Charts Skeleton */}
      <div className="grid gap-6 lg:grid-cols-2">
        {[0, 1].map((i) => (
          <div key={i} className={`${skeletonBase} h-96 rounded-[18px] p-6`} />
        ))}
      </div>

      {/* Table/Activity Skeleton */}
      <div className={`${skeletonBase} h-80 rounded-[18px] p-6`} />
    </div>
  );
}

export function CardSkeleton({ height = 200 }: { height?: number }) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const isDark = resolvedTheme === "dark";

  return (
    <div
      className={`
        animate-pulse bg-gradient-to-r rounded-[18px]
        ${isDark
          ? "from-[#1E293B] via-[#334155] to-[#1E293B]"
          : "from-[#F3F7FF] via-[#DFE8F8] to-[#F3F7FF]"
        }
      `}
      style={{ height }}
    />
  );
}

export function ChartSkeleton({ height = 300 }: { height?: number }) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const isDark = resolvedTheme === "dark";

  return (
    <div
      className={`
        animate-pulse bg-gradient-to-r rounded-xl p-4
        ${isDark
          ? "from-[#1E293B] via-[#334155] to-[#1E293B]"
          : "from-[#F3F7FF] via-[#DFE8F8] to-[#F3F7FF]"
        }
      `}
      style={{ height }}
    />
  );
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const isDark = resolvedTheme === "dark";
  const rowColor = isDark ? "bg-[#1E293B]" : "bg-[#F3F7FF]";
  const altRowColor = isDark ? "bg-[#0F172A]" : "bg-white";

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className={`${isDark ? "bg-[#1E293B]" : "bg-[#F3F7FF]"} font-mono text-xs uppercase tracking-[0.08em]`}>
            <th className="pb-3 px-4"><SkeletonCell width={120} /></th>
            <th className="pb-3 px-4"><SkeletonCell width={100} /></th>
            <th className="pb-3 px-4"><SkeletonCell width={140} /></th>
            <th className="pb-3 px-4 text-right"><SkeletonCell width={80} /></th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {Array.from({ length: rows }).map((_, i) => (
            <tr key={i} className={i % 2 === 0 ? rowColor : altRowColor}>
              <td className="py-3 px-4"><SkeletonCell width={120} /></td>
              <td className="py-3 px-4"><SkeletonCell width={100} /></td>
              <td className="py-3 px-4"><SkeletonCell width={140} /></td>
              <td className="py-3 px-4 text-right"><SkeletonCell width={80} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SkeletonCell({ width }: { width: number }) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <div
      className={`
        animate-pulse h-4 rounded
        ${isDark ? "bg-[#334155]" : "bg-[#DFE8F8]"}
      `}
      style={{ width }}
    />
  );
}