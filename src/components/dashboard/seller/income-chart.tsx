"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function generateForecastData(monthlyIncome: number) {
  const data = [];
  let cumulative = 0;
  for (let i = 0; i <= 24; i++) {
    cumulative += monthlyIncome;
    data.push({
      month: `Mo ${i}`,
      income: cumulative,
    });
  }
  return data;
}

export function IncomeChart({ monthlyIncome }: { monthlyIncome: number }) {
  const data = generateForecastData(monthlyIncome);

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
        <XAxis
          dataKey="month"
          tick={{ fontSize: 12 }}
          tickLine={false}
          axisLine={false}
          interval={5}
        />
        <YAxis
          tick={{ fontSize: 12 }}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
        />
        <Tooltip
          formatter={(value) => [
            `$${Number(value).toLocaleString()}`,
            "Cumulative Income",
          ]}
        />
        <Area
          type="monotone"
          dataKey="income"
          stroke="oklch(0.37 0.108 145.36)"
          fill="oklch(0.37 0.108 145.36 / 0.15)"
          strokeWidth={2}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
