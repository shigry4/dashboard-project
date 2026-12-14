"use client";

export type GlobalFocusFilter = "all" | "active_faculty" | "active_students";

interface GlobalFiltersBarProps {
  focus: GlobalFocusFilter;
  onFocusChange: (focus: GlobalFocusFilter) => void;
  department: string | null;
  onDepartmentChange: (dept: string | null) => void;
  departments: string[];
  campuses: string[];
  selectedCampuses: string[];
  onToggleCampus: (campus: string) => void;
  onResetAll: () => void;
}

const FOCUS_OPTIONS: { value: GlobalFocusFilter; label: string }[] = [
  { value: "all", label: "All Metrics" },
  { value: "active_faculty", label: "Active Faculty" },
  { value: "active_students", label: "Active Students" },
];

export function GlobalFiltersBar({
  focus,
  onFocusChange,
  department,
  onDepartmentChange,
  departments,
  campuses,
  selectedCampuses,
  onToggleCampus,
  onResetAll,
}: GlobalFiltersBarProps) {
  const hasActiveFilters =
    focus !== "all" || department !== null || selectedCampuses.length > 0;

  return (
    <section
      aria-label="Global Dashboard Filters"
      className="bg-white dark:bg-[#1E293B] rounded-[18px] border border-[#DFE8F8] dark:border-[#334155] p-4 shadow-[0_10px_30px_rgba(10,27,61,0.05)] space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#56657F] dark:text-[#94A3B8]">
              Focus:
            </span>
            <div className="inline-flex items-center p-0.5 rounded-full bg-[#F3F7FF] dark:bg-[#0F172A] border border-[#DFE8F8] dark:border-[#334155]">
              {FOCUS_OPTIONS.map((opt) => {
                const active = focus === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onFocusChange(opt.value)}
                    aria-pressed={active}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                      active
                        ? "bg-[#0C54CD] text-white shadow-sm"
                        : "text-[#56657F] dark:text-[#94A3B8] hover:text-[#0A1B3D] dark:hover:text-white"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <label
              htmlFor="global-dept-filter"
              className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#56657F] dark:text-[#94A3B8]"
            >
              Dept:
            </label>
            <select
              id="global-dept-filter"
              value={department ?? ""}
              onChange={(e) => onDepartmentChange(e.target.value || null)}
              className="px-3 py-1.5 rounded-full text-xs font-medium bg-[#F3F7FF] dark:bg-[#0F172A] border border-[#DFE8F8] dark:border-[#334155] text-[#0A1B3D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0C54CD]"
            >
              <option value="">All Departments</option>
              {departments.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetAll}
            className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#0C54CD] hover:bg-[#0A3F9E] text-white transition-colors"
          >
            Reset all
          </button>
        )}
      </div>

      {/* Campus multi-select */}
      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#DFE8F8] dark:border-[#334155]">
        <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#56657F] dark:text-[#94A3B8]">
          Campuses:
        </span>
        {campuses.map((campus) => {
          const active = selectedCampuses.includes(campus);
          return (
            <button
              key={campus}
              type="button"
              onClick={() => onToggleCampus(campus)}
              aria-pressed={active}
              className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${
                active
                  ? "bg-[#02BF8F] border-[#02BF8F] text-[#052B12] font-semibold"
                  : "bg-[#F3F7FF] dark:bg-[#0F172A] border-[#DFE8F8] dark:border-[#334155] text-[#56657F] dark:text-[#CBD5E1] hover:border-[#0C54CD]/40"
              }`}
            >
              {campus}
            </button>
          );
        })}
      </div>

      {/* Active filters summary */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#DFE8F8] dark:border-[#334155] text-xs">
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#56657F] dark:text-[#94A3B8]">
            Active:
          </span>
          {focus !== "all" && (
            <button
              type="button"
              onClick={() => onFocusChange("all")}
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F3F7FF] dark:bg-[#0F172A] border border-[#DFE8F8] dark:border-[#334155] text-[#0C54CD] dark:text-[#38BDF8] font-medium"
            >
              <span>{FOCUS_OPTIONS.find((f) => f.value === focus)?.label}</span>
              <span aria-hidden="true">×</span>
            </button>
          )}
          {department && (
            <button
              type="button"
              onClick={() => onDepartmentChange(null)}
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F3F7FF] dark:bg-[#0F172A] border border-[#DFE8F8] dark:border-[#334155] text-[#0C54CD] dark:text-[#38BDF8] font-medium"
            >
              <span>Dept: {department}</span>
              <span aria-hidden="true">×</span>
            </button>
          )}
          {selectedCampuses.map((campus) => (
            <button
              key={campus}
              type="button"
              onClick={() => onToggleCampus(campus)}
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#ECFDF5] dark:bg-emerald-900/30 border border-[#A7F3D0] dark:border-emerald-800/50 text-[#047857] dark:text-[#34D399] font-medium"
            >
              <span>Campus: {campus}</span>
              <span aria-hidden="true">×</span>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
