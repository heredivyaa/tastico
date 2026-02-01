"use client";

type ChartItem = {
  month: string;
  earnings: number;
  jobs: number;
};

export default function JobsBarChart({
  data = [],
}: {
  data: ChartItem[];
}) {
  if (!data.length) {
    return <p className="text-muted-foreground">No jobs data</p>;
  }

  const totalJobs = data.reduce(
    (sum, item) => sum + (item.jobs || 0),
    0
  );

  return (
    <div className="bg-card rounded-xl text-center p-6 border">
      <p className="text-muted-foreground">
        Total Jobs
      </p>

      <p className="text-3xl font-bold text-blue-600">
        {totalJobs}
      </p>

      {/* OPTIONAL: monthly breakdown */}
      <div className="mt-4 space-y-1 text-sm text-muted-foreground">
        {data.map((d) => (
          <div
            key={d.month}
            className="flex justify-between"
          >
            <span>{d.month}</span>
            <span>{d.jobs}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
