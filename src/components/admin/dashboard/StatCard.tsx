type StatCardProps = {
  title: string;
  value: number | string;
  icon: React.ReactNode;
};

export default function StatCard({ title, value, icon }: StatCardProps) {
  return (
    <div className="bg-white rounded-xl shadow p-4 sm:p-6 flex justify-between items-center">
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <h3 className="text-xl sm:text-2xl font-bold mt-1">{value}</h3>
      </div>
      <div className="text-orange-500">{icon}</div>
    </div>
  );
}
