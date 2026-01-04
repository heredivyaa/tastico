import Link from "next/link";

export default function PendingPartnerAssignmentPanel({
  title,
  items,
}: {
  title: string;
  items: any[];
}) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border p-4 sm:p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">{title}</h3>
        <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full">
          {items.length}
        </span>
      </div>

      {items.length > 0 ? (
        <div className="divide-y">
          {items.map((item) => (
            <Link
              key={item.id}
              href={`/admin/booking/${item.id}`}
              className="flex items-center justify-between gap-4 py-3 text-sm hover:bg-gray-50 px-2 rounded-md"
            >
              <div>
                <p className="text-xs text-gray-500">
                  ID: {item.id.slice(0, 8)}
                </p>
                <p className="font-medium">₹ {item.totalAmount}</p>
              </div>

              <div className="hidden sm:block text-right text-xs text-gray-500">
                <p>{new Date(item.startTime).toLocaleString()}</p>
                <p className="font-medium">{item.city?.name}</p>
              </div>

              <span className="text-orange-600 font-semibold">View →</span>
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-sm text-center text-gray-400 py-6">
          No pending bookings
        </p>
      )}
    </div>
  );
}
