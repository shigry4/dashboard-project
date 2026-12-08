"use client";

export function DashboardSkeleton({ count = 4 }: { count?: number }) {
  const skeletonBase =
    "animate-pulse bg-gradient-to-r from-[#F3F7FF] via-[#DFE8F8] to-[#F3F7FF] dark:from-[#1E293B] dark:via-[#334155] dark:to-[#1E293B] rounded-xl";

  return (
    <div className="space-y-6" role="status" aria-label="Loading dashboard content">
      {/* KPI Cards Skeleton */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className={`${skeletonBase} h-28 rounded-[18px]`} />
        ))}
      </div>

      {/* Charts Skeleton */}
      <div className="grid gap-6 lg:grid-cols-2">
        {[0, 1].map((i) => (
          <div key={i} className={`${skeletonBase} h-80 rounded-[18px] p-6`} />
        ))}
      </div>

      {/* Table/Activity Skeleton */}
      <div className={`${skeletonBase} h-72 rounded-[18px] p-6`} />
    </div>
  );
}

export function CardSkeleton({ height = 200 }: { height?: number }) {
  return (
    <div
      className="animate-pulse bg-gradient-to-r rounded-[18px] from-[#F3F7FF] via-[#DFE8F8] to-[#F3F7FF] dark:from-[#1E293B] dark:via-[#334155] dark:to-[#1E293B]"
      style={{ height }}
    />
  );
}

export function ChartSkeleton({ height = 300 }: { height?: number }) {
  return (
    <div
      className="animate-pulse bg-gradient-to-r rounded-xl p-4 from-[#F3F7FF] via-[#DFE8F8] to-[#F3F7FF] dark:from-[#1E293B] dark:via-[#334155] dark:to-[#1E293B]"
      style={{ height }}
    />
  );
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="bg-[#F3F7FF] dark:bg-[#1E293B] font-mono text-xs uppercase tracking-[0.08em]">
            <th className="py-3 px-4"><SkeletonCell width={120} /></th>
            <th className="py-3 px-4"><SkeletonCell width={100} /></th>
            <th className="py-3 px-4"><SkeletonCell width={140} /></th>
            <th className="py-3 px-4 text-right"><SkeletonCell width={80} /></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#DFE8F8] dark:divide-[#334155]">
          {Array.from({ length: rows }).map((_, i) => (
            <tr
              key={i}
              className={i % 2 === 0 ? "bg-[#F3F7FF]/50 dark:bg-[#1E293B]/60" : "bg-white dark:bg-[#0F172A]"}
            >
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
  return (
    <div
      className="animate-pulse h-4 rounded bg-[#DFE8F8] dark:bg-[#334155]"
      style={{ width }}
    />
  );
}
