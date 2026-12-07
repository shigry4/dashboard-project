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
import { ReactNode } from "react";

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
  children,
}: MetricChartProps) {
  // For pie charts, we need to transform data differently
  const chartData = type === "pie"
    ? data.map((item) => ({
        name: String(item[xKey]),
        value: Number(item[yKeys[0]]),
        fill: colors[data.indexOf(item) % colors.length],
      }))
    : data.map((item) => ({
        ...item,
        [xKey]: item[xKey],
        ...yKeys.reduce((acc, key) => ({ ...acc, [key]: item[key] }), {}),
      }));

  if (type === "pie") {
    return (
      <div className="w-full" style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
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
                formatter={(value) => [typeof value === "number" ? value.toLocaleString() : String(value ?? ""), ""]}
              />
            )}
            {showLegend && <Legend wrapperStyle={{ paddingTop: 20 }} />}
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={2}
              dataKey="value"
              nameKey="name"
              label={({ name, percent }) => `${name} ${percent ? (percent * 100).toFixed(0) : 0}%`}
              labelLine={false}
            >
              {chartData.map((_, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            {children}
          </PieChart>
        </ResponsiveContainer>
      </div>
    );
  }

  const ChartComponent = type === "bar" ? BarChart : type === "area" ? AreaChart : LineChart;
  const SeriesComponent = type === "bar" ? Bar : type === "area" ? Area : Line;

  return (
    <div className="w-full" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <ChartComponent data={chartData} margin={{ top: 10, right: showLegend ? 10 : 30, left: 0, bottom: 0 }}>
          {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#DFE8F8" vertical={false} />}
          <XAxis
            dataKey={xKey}
            tick={{ fill: "#56657F", fontSize: 12, fontFamily: "var(--font-inter), Inter, sans-serif" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#56657F", fontSize: 12, fontFamily: "var(--font-inter), Inter, sans-serif" }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(value) => value >= 1000 ? (value / 1000).toFixed(1) + "k" : value}
          />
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