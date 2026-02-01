"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

type ChartItem = {
  month: string;
  earnings: number;
  jobs: number;
};

export default function EarningsChart({
  data = [],
}: {
  data: ChartItem[];
}) {
  if (!data.length) {
    return (
      <p className="text-muted-foreground text-center">
        No earnings data
      </p>
    );
  }

  const total = data.reduce(
    (sum, item) => sum + (item.earnings || 0),
    0
  );

  return (
    <div className="space-y-4">
      {/* HEADER */}
      <div className="text-center">
        <p className="text-muted-foreground">
          Total Earnings
        </p>
        <p className="text-3xl font-bold text-green-600">
          ₹{total}
        </p>
      </div>

      {/* CHART */}
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip
              formatter={(value: number) => `₹${value}`}
            />
            <Bar
              dataKey="earnings"
              radius={[6, 6, 0, 0]}
              fill="#16a34a" // green-600
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
