"use client";

import { useMonthlyJobs } from "@/hooks/partner/useMonthlyJobs";


export default function JobsBarChart() {
  const year = new Date().getFullYear();
  const { data = [], isLoading } = useMonthlyJobs(year);

  if (isLoading) {
    return <p className="text-gray-500">Loading jobs...</p>;
  }

  return (
    <div className="text-center py-6">
      <p className="text-gray-500">Total Jobs in {year}</p>
      <p className="text-3xl font-bold text-blue-600">
        {data.length}
      </p>
    </div>
  );
}
