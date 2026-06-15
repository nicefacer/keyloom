"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

type MonthlyData = {
  month: string;
  collected: number;
  fees: number;
  lateFees: number;
};

export function RevenueChart({ data }: { data: MonthlyData[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} barGap={2}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
        <XAxis
          dataKey="month"
          tick={{ fontSize: 12 }}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          tick={{ fontSize: 12 }}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v) =>
            v >= 1000 ? `$${(v / 1000).toFixed(0)}k` : `$${v}`
          }
        />
        <Tooltip
          formatter={(value, name) => [
            `$${Number(value).toLocaleString()}`,
            name === "collected"
              ? "Payments Collected"
              : name === "fees"
                ? "Platform Fees"
                : "Late Fees",
          ]}
        />
        <Legend
          formatter={(value) =>
            value === "collected"
              ? "Payments"
              : value === "fees"
                ? "Platform Fees (2.5%)"
                : "Late Fees"
          }
        />
        <Bar dataKey="collected" fill="oklch(0.37 0.108 145.36)" radius={[4, 4, 0, 0]} />
        <Bar dataKey="fees" fill="oklch(0.37 0.108 145.36 / 0.4)" radius={[4, 4, 0, 0]} />
        <Bar dataKey="lateFees" fill="oklch(0.577 0.245 27.325 / 0.7)" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
