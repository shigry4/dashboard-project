"use client";

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { ReactNode, useId, useMemo, useState } from "react";
import { TimeRange, TIME_RANGE_OPTIONS, getFilteredChartData } from "@/lib/chartFilters";

interface MetricChartProps {
  data: Record<string, unknown>[];
  xKey: string;
  yKeys: string[];
  type?: "line" | "bar" | "area" | "pie";
  height?: number;
  colors?: string[];
  showLegend?: boolean;
  showGrid?: boolean;
  showTooltip?: boolean;
  showTimeFilter?: boolean;
  defaultTimeRange?: TimeRange;
  timeSeriesData?: Partial<Record<TimeRange, Record<string, unknown>[]>>;
  formula?: string;
  formulaDescription?: string;
  formulaTitle?: string;
  onDataPointClick?: (payload: Record<string, unknown>) => void;
  selectedValue?: string | null;
  children?: ReactNode;
}

const defaultColors = [
  "#0C54CD", // MMT Cobalt Blue
  "#02BF8F", // MMT Teal-Emerald
  "#37DE68", // MMT Mint Green
  "#7C3AED", // Violet
  "#D97706", // Amber
  "#DC2626", // Red
  "#0A1B3D", // Deep Ink Navy
];

export function MetricChart({
  data,
  xKey,
  yKeys,
  type = "line",
  height = 300,
  colors = defaultColors,
  showLegend = yKeys.length > 1,
  showGrid = true,
  showTooltip = true,
  showTimeFilter = false,
  defaultTimeRange = "YTD",
  timeSeriesData,
  formula,
  formulaDescription,
  formulaTitle = "How it's calculated",
  onDataPointClick,
  selectedValue,
  children,
}: MetricChartProps) {
  const gradientPrefix = useId().replace(/:/g, "");
  const [formulaOpen, setFormulaOpen] = useState(false);
  const [timeRange, setTimeRange] = useState<TimeRange>(defaultTimeRange);

  const filteredData = useMemo(() => {
    if (!showTimeFilter) return data;
    if (timeSeriesData?.[timeRange]) return timeSeriesData[timeRange]!;
    return getFilteredChartData(data, xKey, yKeys, timeRange);
  }, [data, xKey, yKeys, timeRange, showTimeFilter, timeSeriesData]);

  const hasFormula = Boolean(formula || formulaDescription);
  const chartToolbar = showTimeFilter || hasFormula ? (
    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
      {showTimeFilter ? (
        <div
          role="group"
          aria-label="Time range filter"
          className="inline-flex items-center p-0.5 rounded-full bg-[#F3F7FF] dark:bg-[#0F172A] border border-[#DFE8F8] dark:border-[#334155]"
        >
          {TIME_RANGE_OPTIONS.map((option) => {
            const active = timeRange === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => setTimeRange(option.value)}
                title={option.label}
                aria-pressed={active}
                className={`px-2.5 py-1 rounded-full font-mono text-[11px] font-semibold transition-all ${
                  active
                    ? "bg-[#0C54CD] text-white shadow-sm"
                    : "text-[#56657F] dark:text-[#94A3B8] hover:text-[#0A1B3D] dark:hover:text-white"
                }`}
              >
                {option.value === "7D" ? "7D" : option.value === "30D" ? "30D" : option.value}
              </button>
            );
          })}
        </div>
      ) : (
        <span />
      )}

      {hasFormula && (
        <div
          className="relative inline-block"
          onMouseEnter={() => setFormulaOpen(true)}
          onMouseLeave={() => setFormulaOpen(false)}
        >
          <button
            type="button"
            onClick={() => setFormulaOpen((prev) => !prev)}
            onFocus={() => setFormulaOpen(true)}
            onBlur={() => setFormulaOpen(false)}
            aria-expanded={formulaOpen}
            aria-label={`${formulaTitle}: ${formulaDescription ?? ""} ${formula ?? ""}`.trim()}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#DFE8F8] dark:border-[#334155] bg-[#F3F7FF] hover:bg-[#DFE8F8]/70 dark:bg-[#0F172A] dark:hover:bg-[#1E293B] text-[#0C54CD] dark:text-[#38BDF8] text-xs font-medium transition-colors"
          >
            <svg className="h-3.5 w-3.5 text-[#02BF8F]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>How it&apos;s calculated</span>
          </button>

          {formulaOpen && (
            <div
              role="tooltip"
              className="absolute right-0 top-full mt-2 z-30 w-72 sm:w-80 rounded-xl bg-[#071433] border border-white/15 p-3.5 shadow-[0_18px_50px_rgba(7,20,51,0.45)] text-left"
            >
              <div className="flex items-center gap-1.5 mb-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#37DE68]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#9FE8CF]">
                  {formulaTitle}
                </span>
              </div>
              {formulaDescription && (
                <p className="text-xs leading-relaxed text-[#E2E8F0] mb-2">
                  {formulaDescription}
                </p>
              )}
              {formula && (
                <p className="font-mono text-[11px] leading-relaxed text-[#9FE8CF] bg-white/8 border border-white/10 rounded-lg px-2.5 py-1.5">
                  {formula}
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  ) : null;
  // For pie charts, we need to transform data differently
  interface PieDataPoint {
    name: string;
    value: number;
    fill: string;
  }

  interface CartesianDataPoint extends Record<string, unknown> {
    [key: string]: unknown;
  }

  const chartData: PieDataPoint[] | CartesianDataPoint[] = type === "pie"
    ? filteredData.map((item, idx) => ({
        name: String(item[xKey]),
        value: Number(item[yKeys[0]]),
        fill: colors[idx % colors.length],
      }))
    : filteredData.map((item) => ({
        ...item,
        [xKey]: item[xKey],
        ...yKeys.reduce((acc, key) => ({ ...acc, [key]: item[key] }), {}),
      }));

  if (type === "pie") {
    const pieTotal = chartData.reduce((sum, item) => sum + Number(item.value || 0), 0);
    const pieLegend = (
      <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {(chartData as unknown as PieDataPoint[]).map((item, index) => {
          const value = Number(item.value || 0);
          const percent = pieTotal > 0 ? Math.round((value / pieTotal) * 100) : 0;
          return (
            <li key={`${item.name}-${index}`} className="flex min-w-0 items-center gap-2.5 text-xs text-[#0A1B3D] dark:text-[#F8FAFC]">
              <span className="h-3 w-3 shrink-0 rounded-sm" style={{ backgroundColor: colors[index % colors.length] }} />
              <span className="truncate font-medium">{item.name}</span>
              <span className="ml-auto shrink-0 font-mono font-semibold tabular-nums text-[#56657F] dark:text-[#94A3B8]">{value.toLocaleString()} ({percent}%)</span>
            </li>
          );
        })}
      </ul>
    );

    return (
      <div className="w-full overflow-hidden">
        {chartToolbar}
        <div className="w-full" style={{ height: Math.max(160, height - 72) }}>
          <ResponsiveContainer width="100%" height="100%">
          <PieChart margin={{ top: 4, right: 4, bottom: 4, left: 4 }}>
            {showTooltip && (
              <Tooltip
                contentStyle={{
                  backgroundColor: "#071433",
                  border: "1px solid rgba(255, 255, 255, 0.14)",
                  borderRadius: "12px",
                  boxShadow: "0 18px 50px rgba(7, 20, 51, 0.35)",
                  color: "#F8FAFC",
                }}
                labelStyle={{ color: "#C6D2EC", fontSize: 12, fontFamily: "var(--font-jetbrains-mono), JetBrains Mono, monospace" }}
                itemStyle={{ fontSize: 13, fontWeight: 500 }}
                formatter={(value, _name, item) => {
                  const numeric = typeof value === "number" ? value : Number(value ?? 0);
                  const percent = pieTotal > 0 ? Math.round((numeric / pieTotal) * 100) : 0;
                  const label = String((item as { payload?: { name?: string } })?.payload?.name ?? "");
                  return [`${numeric.toLocaleString()} (${percent}%)`, label];
                }}
              />
            )}
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius="52%"
              outerRadius="78%"
              paddingAngle={3}
              cornerRadius={6}
              dataKey="value"
              nameKey="name"
              stroke="none"
              label={false}
              labelLine={false}
              onClick={(entry) => {
                if (onDataPointClick && entry) {
                  const raw = (entry as unknown as { payload?: Record<string, unknown> })?.payload ?? entry;
                  onDataPointClick(raw as Record<string, unknown>);
                }
              }}
              cursor={onDataPointClick ? "pointer" : "default"}
            >
              {chartData.map((entry, index) => {
                const isDimmed = Boolean(selectedValue && entry.name !== selectedValue);
                return (
                  <Cell
                    key={`cell-${index}`}
                    fill={colors[index % colors.length]}
                    fillOpacity={isDimmed ? 0.35 : 1}
                  />
                );
              })}
            </Pie>
            {children}
          </PieChart>
        </ResponsiveContainer>
        </div>
        {pieLegend}
      </div>
    );
  }

  const ChartComponent = type === "bar" ? BarChart : type === "area" ? AreaChart : LineChart;
  const isSingleBar = type === "bar" && yKeys.length === 1;
  const categoryLabels = chartData.map((item) => String(item[xKey as keyof typeof item] ?? ""));
  const longestCategory = categoryLabels.reduce((max, label) => Math.max(max, label.length), 0);
  const crowdedCategories = categoryLabels.length > 6;
  const hasLongCategoryLabels = longestCategory > 10 || (crowdedCategories && longestCategory > 6);
  const wrapTick = (value: string | number) => {
    const text = String(value);
    if (text.length <= 12) return text;
    const midpoint = Math.ceil(text.length / 2);
    const splitAt = text.lastIndexOf(" ", midpoint);
    const index = splitAt > 3 ? splitAt : midpoint;
    const firstLine = text.slice(0, index).trim();
    const secondLine = text.slice(index).trim();
    return `${firstLine}\n${secondLine}`;
  };

  return (
    <div className="w-full">
      {chartToolbar}
      <div className="w-full" style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
        <ChartComponent
          data={chartData}
          style={onDataPointClick ? { cursor: "pointer" } : undefined}
          onClick={(state) => {
            if (!onDataPointClick || !state) return;
            const chartState = state as unknown as {
              activePayload?: Array<{ payload?: Record<string, unknown> }>;
              activeLabel?: string | number;
              activeTooltipIndex?: number;
            };
            const payload = chartState.activePayload?.[0]?.payload;
            if (payload) {
              onDataPointClick(payload);
              return;
            }
            if (
              typeof chartState.activeTooltipIndex === "number" &&
              chartData[chartState.activeTooltipIndex]
            ) {
              onDataPointClick(chartData[chartState.activeTooltipIndex] as Record<string, unknown>);
              return;
            }
            if (chartState.activeLabel !== undefined) {
              const matched = chartData.find(
                (item) => String(item[xKey as keyof typeof item]) === String(chartState.activeLabel)
              );
              if (matched) {
                onDataPointClick(matched as Record<string, unknown>);
              }
            }
          }}
          margin={{
            top: 18,
            right: showLegend ? 16 : 12,
            left: 4,
            bottom: hasLongCategoryLabels ? 18 : 4,
          }}
        >
          <defs>
            {yKeys.map((key, index) => {
              const color = colors[index % colors.length];
              return (
                <linearGradient key={key} id={`${gradientPrefix}-grad-${index}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={color} stopOpacity={type === "area" ? 0.35 : 0.95} />
                  <stop offset="95%" stopColor={color} stopOpacity={type === "area" ? 0.02 : 0.65} />
                </linearGradient>
              );
            })}
          </defs>
          {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#DFE8F8" strokeOpacity={0.65} vertical={false} />}
          <XAxis
            dataKey={xKey}
            interval={0}
            angle={0}
            textAnchor="middle"
            height={hasLongCategoryLabels ? 52 : 32}
            tickMargin={8}
            tickFormatter={(value) => {
              const label = String(value ?? "").trim();
              const words = label.split(/\s+/);
              const threeWords = words.length > 3 ? `${words.slice(0, 3).join(" ")}…` : label;
              const maxLen = crowdedCategories ? 8 : 12;
              return threeWords.length > maxLen ? `${threeWords.slice(0, maxLen - 1)}…` : threeWords;
            }}
            tick={{
              fill: "#56657F",
              fontSize: crowdedCategories ? 10 : 12,
              fontFamily: "var(--font-inter), Inter, sans-serif",
            }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            width={42}
            tick={{ fill: "#56657F", fontSize: 12, fontFamily: "var(--font-inter), Inter, sans-serif" }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(value) => value >= 1000 ? (value / 1000).toFixed(1) + "k" : value}
          />
          {showTooltip && (
            <Tooltip
              cursor={
                type === "bar"
                  ? { fill: "rgba(12, 84, 205, 0.06)", radius: 8 }
                  : { stroke: "#0C54CD", strokeWidth: 1, strokeDasharray: "4 4" }
              }
              contentStyle={{
                backgroundColor: "#071433",
                border: "1px solid rgba(255, 255, 255, 0.14)",
                borderRadius: "12px",
                boxShadow: "0 18px 50px rgba(7, 20, 51, 0.35)",
                color: "#F8FAFC",
              }}
              labelStyle={{ color: "#C6D2EC", fontSize: 12, fontFamily: "var(--font-jetbrains-mono), JetBrains Mono, monospace" }}
              itemStyle={{ fontSize: 13, fontWeight: 500 }}
              formatter={(value) => {
                const str = typeof value === "number" ? value.toLocaleString() : String(value ?? "");
                return String(str);
              }}
            />
          )}
          {showLegend && <Legend wrapperStyle={{ paddingTop: 16, fontSize: 12 }} />}
          {yKeys.map((key, index) => {
            const color = colors[index % colors.length];
            const cursorStyle = onDataPointClick ? "pointer" : "default";
            if (type === "bar") {
              return (
                <Bar
                  key={key}
                  dataKey={key}
                  name={key}
                  fill={`url(#${gradientPrefix}-grad-${index})`}
                  radius={[8, 8, 0, 0]}
                  maxBarSize={48}
                  cursor={cursorStyle}
                  label={isSingleBar ? {
                    position: "top",
                    fill: "#56657F",
                    fontSize: 11,
                    formatter: (value: unknown) => {
                      const numeric = Number(value ?? 0);
                      return numeric >= 1000 ? `${(numeric / 1000).toFixed(1)}k` : String(numeric);
                    },
                  } : false}
                >
                  {isSingleBar &&
                    chartData.map((entry, cellIndex) => {
                      const entryLabel = String(entry[xKey as keyof typeof entry] ?? "");
                      const isDimmed = Boolean(selectedValue && entryLabel !== selectedValue);
                      return (
                        <Cell
                          key={`bar-cell-${cellIndex}`}
                          fill={colors[cellIndex % colors.length]}
                          fillOpacity={isDimmed ? 0.35 : 1}
                        />
                      );
                    })}
                </Bar>
              );
            }
            if (type === "area") {
              return (
                <Area
                  key={key}
                  type="monotone"
                  dataKey={key}
                  name={key}
                  stroke={color}
                  fill={`url(#${gradientPrefix}-grad-${index})`}
                  strokeWidth={2.5}
                  dot={{ r: 3.5, strokeWidth: 2, fill: "#FFFFFF" }}
                  activeDot={{ r: 6, strokeWidth: 2, stroke: "#FFFFFF" }}
                  connectNulls={true}
                  cursor={cursorStyle}
                />
              );
            }
            return (
              <Line
                key={key}
                type="monotone"
                dataKey={key}
                name={key}
                stroke={color}
                strokeWidth={3}
                dot={{ r: 4, strokeWidth: 2, fill: "#FFFFFF" }}
                activeDot={{ r: 7, strokeWidth: 2, stroke: "#FFFFFF" }}
                connectNulls={true}
                cursor={cursorStyle}
              />
            );
          })}
          {children}
        </ChartComponent>
      </ResponsiveContainer>
      </div>
    </div>
  );
}