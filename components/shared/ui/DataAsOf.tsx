"use client";

interface DataAsOfProps {
  date?: string;
  className?: string;
  label?: string;
}

export function DataAsOf({ date, className = "", label = "Data as of" }: DataAsOfProps) {
  const displayDate = date ? new Date(date) : new Date();
  const formattedDate = displayDate.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className={`flex items-center gap-1.5 text-xs text-[#64748B] dark:text-[#94A3B8] ${className}`}>
      <span className="font-mono uppercase tracking-[0.08em] text-[#56657F] dark:text-[#CBD5E1]">
        {label}
      </span>
      <time dateTime={displayDate.toISOString().split("T")[0]} className="font-semibold text-[#0A1B3D] dark:text-white">
        {formattedDate}
      </time>
    </div>
  );
}