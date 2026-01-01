"use client";

import { Spinner } from "@/components/ui/spinner";
import { usePartnerBookings } from "@/hooks/partner/usePartnerBookings";
import Link from "next/link";

const statusColor: Record<string, string> = {
  PAYMENT_PENDING: "bg-yellow-100 text-yellow-800",
  PAYMENT_FAILED: "bg-red-100 text-red-800",
  PENDING_ASSIGNMENT: "bg-gray-100 text-gray-700",
  ASSIGNED: "bg-blue-100 text-blue-800",
  CONFIRMED: "bg-green-100 text-green-800",
  REACHED: "bg-indigo-100 text-indigo-800",
  IN_PROGRESS: "bg-purple-100 text-purple-800",
  COMPLETED: "bg-emerald-100 text-emerald-800",
  CANCELLED: "bg-red-100 text-red-800",
};

export default function PartnerBookingsPage() {
  const { data, isLoading } = usePartnerBookings();

  if (isLoading) {
    return (
      <div className="w-full h-96 flex items-center justify-center">
        <Spinner size={50} />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6 bg-gray-100 rounded-2xl p-4 sm:p-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">
          My Bookings
        </h1>
        <span className="text-sm text-gray-500">
          Total: {data.length}
        </span>
      </div>

      {/* Empty State */}
      {!data.length && (
        <div className="bg-white rounded-xl p-10 text-center text-gray-500">
          No bookings assigned yet
        </div>
      )}

      {/* Booking Cards */}
      {data.map((b: any) => (
        <Link
          href={`/partner/bookings/details/${b.id}`}
          key={b.id}
          className="block"
        >
          <div className="group bg-white border rounded-xl p-2 hover:shadow-lg transition-all">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              
              {/* Left */}
              <div className="space-y-1">
                <p className="text-lg font-semibold text-gray-800">
                  {b.customer.user.name}
                </p>
                <p className="text-sm text-gray-500">
                  📞 {b.customer.user.phone}
                </p>
                <p className="text-sm text-gray-500">
                   {b.city.name}
                </p>
              </div>

              {/* Middle */}
              <div className="space-y-1 text-sm text-gray-600">
                <p>
                  {new Date(b.startTime).toLocaleString()}
                </p>
                <p>
                  Booking ID:{" "}
                  <span className="font-medium">
                    {b.id.slice(0, 8)}
                  </span>
                </p>
              </div>

              {/* Right */}
              <div className="flex flex-col items-start sm:items-end gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    statusColor[b.status]
                  }`}
                >
                  {b.status.replaceAll("_", " ")}
                </span>

                <p className="text-lg font-bold text-gray-800">
                  ₹{b.totalAmount}
                </p>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
