import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function RevenueChart({ data }: { data: any[] }) {
  return (
    <div className="bg-card rounded-xl shadow lg:col-span-2 border border-border">
      <h2 className="font-semibold mb-4 ml-4 mt-4">Revenue Overview</h2>

      <div className="w-full h-60 sm:h-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} className="ml-0 pl-0" >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line dataKey="revenue" stroke="#f97316" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
