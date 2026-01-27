import Link from "next/link";

type Props = {
  items?: any[];
};

export default function RecentActivity({ items = [] }: Props) {
  return (
    <div className="bg-card border border-border rounded-xl shadow p-4 sm:p-6">
      <h2 className="font-semibold mb-4">Recent Activity</h2>

      <div className="space-y-3 text-sm">
        {items.length > 0 ? (
          items.map((b) => (
            <Link
              key={b.id}
              href={`/admin/booking/details/${b.id}`}
              className="block p-3 rounded-md hover:bg-gray-50"
            >
              <p className="font-medium truncate">
                {b.user?.name ?? "Customer"} booked a service
              </p>
              <p className="text-gray-500 text-xs truncate">
                Booking ID: {b.id}
              </p>
            </Link>
          ))
        ) : (
          <p className="text-gray-500">No activity today</p>
        )}
      </div>
    </div>
  );
}
