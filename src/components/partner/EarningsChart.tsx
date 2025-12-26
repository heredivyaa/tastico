"use client";

import { usePartnerEarnings } from "@/hooks/partner/usePartnerEarnings";


export default function EarningsChart() {
  const { data = [], isLoading } = usePartnerEarnings(6);

  if (isLoading) {
    return <p className="text-gray-500">Loading earnings...</p>;
  }

  // 👉 aggregate earnings per month here
  // (You can later plug Recharts / Chart.js)
  const total = data.reduce(
    (sum: number, b: any) => sum + (b.totalAmount || 0),
    0
  );

  return (
    <div className="text-center py-6">
      <p className="text-gray-500">Total Earnings</p>
      <p className="text-3xl font-bold text-green-600">₹{total}</p>
    </div>
  );
}
