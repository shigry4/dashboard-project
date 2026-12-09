export type TimeRange = "7D" | "30D" | "MTD" | "YTD";

export const TIME_RANGE_OPTIONS: { value: TimeRange; label: string; shortLabel: string }[] = [
  { value: "7D", label: "7 Days", shortLabel: "7D" },
  { value: "30D", label: "30 Days", shortLabel: "30D" },
  { value: "MTD", label: "Month to Date", shortLabel: "MTD" },
  { value: "YTD", label: "Year to Date", shortLabel: "YTD" },
];

const RATE_OR_AVG_KEYS = new Set([
  "gpa",
  "avgGPA",
  "grade",
  "passRate",
  "avgScore",
  "courses",
]);

function roundValue(val: number, original: number): number {
  if (Number.isInteger(original)) {
    return Math.max(0, Math.round(val));
  }
  return Math.max(0, Number(val.toFixed(2)));
}

function clampMetric(key: string, val: number): number {
  if (key === "gpa" || key === "avgGPA" || key === "grade") {
    return Math.min(4.0, Math.max(0, Number(val.toFixed(2))));
  }
  if (key === "passRate" || key === "avgScore") {
    return Math.min(100, Math.max(0, Number(val.toFixed(1))));
  }
  return val;
}

/**
 * Generates deterministic, realistic period-filtered chart data for 7D, 30D, MTD, and YTD
 * from any chart dataset (monthly, weekly, yearly/term, or categorical).
 */
export function getFilteredChartData(
  data: Record<string, unknown>[],
  xKey: string,
  yKeys: string[],
  timeRange: TimeRange
): Record<string, unknown>[] {
  if (timeRange === "YTD" || data.length === 0) {
    return data;
  }

  // Monthly time-series (e.g. Jan..Dec): synthesize realistic sub-period checkpoints
  if (xKey === "month" && data.length >= 2) {
    const latest = data[data.length - 1];
    const prev = data[data.length - 2];

    const labelsByRange: Record<Exclude<TimeRange, "YTD">, string[]> = {
      "7D": ["Dec 3", "Dec 4", "Dec 5", "Dec 6", "Dec 7", "Dec 8", "Dec 9"],
      "30D": ["Wk 1", "Wk 2", "Wk 3", "Wk 4"],
      MTD: ["Dec 1", "Dec 3", "Dec 5", "Dec 7", "Dec 9"],
    };

    const labels = labelsByRange[timeRange];
    const startRatio = timeRange === "7D" ? 0.985 : timeRange === "MTD" ? 0.975 : 0.94;

    return labels.map((label, idx) => {
      const progress = labels.length === 1 ? 1 : idx / (labels.length - 1);
      const entry: Record<string, unknown> = { [xKey]: label };

      for (const key of yKeys) {
        const endVal = Number(latest[key]) || 0;
        const prevVal = Number(prev[key]) || endVal;
        const baseStart = Math.min(endVal, prevVal + (endVal - prevVal) * startRatio);
        const raw = baseStart + (endVal - baseStart) * progress;
        entry[key] = clampMetric(key, roundValue(raw, endVal));
      }

      return entry;
    });
  }

  // Multi-year or term series: slice recent window when enough points exist
  if ((xKey === "year" || xKey === "term" || xKey === "week") && data.length >= 3) {
    const sliceCount =
      timeRange === "7D"
        ? Math.min(2, data.length)
        : timeRange === "MTD"
          ? Math.min(2, data.length)
          : Math.min(3, data.length);
    return data.slice(-sliceCount);
  }

  // Categorical / distribution charts: adjust counts/volumes per window while keeping averages bounded
  const volumeScale: Record<Exclude<TimeRange, "YTD">, number> = {
    "7D": 0.24,
    "30D": 0.58,
    MTD: 0.36,
  };

  const rateDelta: Record<Exclude<TimeRange, "YTD">, number> = {
    "7D": 0.04,
    "30D": -0.02,
    MTD: 0.02,
  };

  return data.map((item, idx) => {
    const nextItem: Record<string, unknown> = { ...item };
    const jitter = ((idx % 3) - 1) * 0.03;

    for (const key of yKeys) {
      const original = Number(item[key]);
      if (Number.isNaN(original)) continue;

      if (RATE_OR_AVG_KEYS.has(key)) {
        const factor = 1 + rateDelta[timeRange] + jitter * 0.5;
        nextItem[key] = clampMetric(key, roundValue(original * factor, original));
      } else {
        const factor = Math.max(0.1, volumeScale[timeRange] + jitter);
        nextItem[key] = clampMetric(key, roundValue(original * factor, original));
      }
    }

    return nextItem;
  });
}
