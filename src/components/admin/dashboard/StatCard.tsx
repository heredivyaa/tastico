type StatCardProps = {
  title: string;
  value: number | string;
  icon: React.ReactNode;
};

export default function StatCard({
  title,
  value,
  icon,
}: StatCardProps) {
  return (
    <div className="bg-card flex items-center justify-between border border-border p-4 rounded-xl">
      <div>
        <p className="text-sm text-muted-foreground">
          {title}
        </p>
        <h3 className="mt-1 text-2xl font-bold text-foreground">
          {value}
        </h3>
      </div>

      <div className="text-primary">
        {icon}
      </div>
    </div>
  );
}
