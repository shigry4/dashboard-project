"use client";

import { LineChart, Line, BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell } from "recharts";
import { ReactNode } from "react";

interface MetricChartProps {
  data: Record<string, unknown>[];
  xKey: string;
  yKeys: string[];
  type?: "line" | "bar" | "area";
  height?: number;
  colors?: string[];
  showLegend?: boolean;
  showGrid?: boolean;
  showTooltip?: boolean;
  children?: ReactNode;
}

const defaultColors = [
  "#0A3D62", // Primary navy
  "#E5A93C", // Gold accent
  "#10B981", // Success green
  "#3B82F6", // Info blue
  "#F59E0B", // Warning amber
  "#EF4444", // Error red
  "#8B5CF6", // Purple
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
  children,
}: MetricChartProps) {
  const chartData = data.map((item, index) => ({
    ...item,
    [xKey]: item[xKey],
    ...yKeys.reduce((acc, key, i) => ({ ...acc, [key]: item[key] }), {}),
  }));

  const ChartComponent = type === "bar" ? BarChart : type === "area" ? AreaChart : LineChart;
  const SeriesComponent = type === "bar" ? Bar : type === "area" ? Area : Line;

  return (
    <div className="w-full" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <ChartComponent data={chartData} margin={{ top: 10, right: showLegend ? 10 : 30, left: 0, bottom: 0 }}>
          {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />}
          <XAxis
            dataKey={xKey}
            tick={{ fill: "#6B7280", fontSize: 12, fontFamily: "Inter" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#6B7280", fontSize: 12, fontFamily: "Inter" }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(value) => value >= 1000 ? (value / 1000).toFixed(1) + "k" : value}
          />
          {showTooltip && (
            <Tooltip
              contentStyle={{
                backgroundColor: "#1F2937",
                border: "none",
                borderRadius: "8px",
                boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
                color: "#F9FAFB",
              }}
              labelStyle={{ color: "#9CA3AF", fontSize: 12 }}
              itemStyle={{ fontSize: 13, fontWeight: 500 }}
              formatter={(value) => [typeof value === "number" ? value.toLocaleString() : String(value ?? ""), ""]}
            />
          )}
          {showLegend && <Legend wrapperStyle={{ paddingTop: 20 }} />}
          {yKeys.map((key, index) => (
            <SeriesComponent
              key={key}
              type={type === "line" ? "monotone" : undefined}
              dataKey={key}
              name={key}
              stroke={colors[index % colors.length]}
              fill={colors[index % colors.length]}
              strokeWidth={2}
              dot={type === "line" ? { r: 4, strokeWidth: 2 } : false}
              activeDot={type === "line" ? { r: 6, strokeWidth: 2 } : false}
              connectNulls={true}
            />
          ))}
          {children}
        </ChartComponent>
      </ResponsiveContainer>
    </div>
  );
}