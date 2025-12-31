"use client";

import Link from "next/link";
import { useAdminBookings } from "@/hooks/admin/booking";
import { BookingStatus } from "@/generated/prisma/enums";
import { Spinner } from "@/components/ui/spinner";

// ----------------------------
// DATE & TIME HELPERS
// ----------------------------
const formatDate = (date: string | Date) => {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatTime = (date: string | Date) => {
  return new Date(date).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

export default function AdminBookingsPage() {
  const { data, isLoading, isError } = useAdminBookings();

  // ---------------- LOADING ----------------
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-40">
        <Spinner size={50} />
      </div>
    );
  }

  // ---------------- ERROR ----------------
  if (isError) {
    return (
      <p className="text-center text-red-600">
        Failed to load bookings
      </p>
    );
  }

  // ---------------- EMPTY ----------------
  if (!data || data.length === 0) {
    return <p className="text-center">No bookings found</p>;
  }

  // ---------------- STATUS COLORS ----------------
 const statusColor = (status: BookingStatus) => {
  switch (status) {
    case BookingStatus.PAYMENT_PENDING:
      return "bg-orange-100 text-orange-800";

    case BookingStatus.PAYMENT_FAILED:
      return "bg-red-100 text-red-800";

    case BookingStatus.PENDING_ASSIGNMENT:
      return "bg-yellow-100 text-yellow-800";

    case BookingStatus.ASSIGNED:
      return "bg-indigo-100 text-indigo-800";

    case BookingStatus.CONFIRMED:
      return "bg-blue-100 text-blue-800";

    case BookingStatus.REACHED:
      return "bg-purple-100 text-purple-800";

    case BookingStatus.IN_PROGRESS:
      return "bg-violet-100 text-violet-800";

    case BookingStatus.COMPLETED:
      return "bg-green-100 text-green-800";

    case BookingStatus.CANCELLED:
      return "bg-red-100 text-red-800";

    default:
      return "bg-gray-100 text-gray-700";
  }
};


  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h1 className="text-2xl font-bold mb-6">
        All Bookings
      </h1>

      <table className="w-full border text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border text-left">Customer</th>
            <th className="p-2 border text-center">Date & Time</th>
            <th className="p-2 border text-center">Service</th>
            <th className="p-2 border text-center">Assigned?</th>
            <th className="p-2 border text-center">Status</th>
            <th className="p-2 border text-center">Amount</th>
            <th className="p-2 border text-center">Action</th>
          </tr>
        </thead>

        <tbody>
          {data.map((b: any) => {
            const isAssigned =
              Array.isArray(b.bookingPartners) &&
              b.bookingPartners.length > 0;

            return (
              <tr
                key={b.id}
                className="hover:bg-gray-50 transition"
              >
                {/* CUSTOMER */}
                <td className="p-2 border">
                  <div className="font-medium">
                    {b.customer.user.name}
                  </div>
                  <div className="text-xs text-gray-500">
                    {b.customer.user.phone}
                  </div>
                </td>

                {/* DATE & TIME */}
                <td className="p-2 border text-center text-xs">
                  <div className="font-medium">
                    {formatDate(b.bookingDate)}
                  </div>
                  <div className="text-gray-500">
                    {formatTime(b.startTime)} –{" "}
                    {formatTime(b.endTime)}
                  </div>
                </td>

                {/* SERVICE */}
                <td className="p-2 border text-center">
                  {b.serviceCategory}
                </td>

                {/* IS ASSIGNED */}
                <td className="p-2 border text-center">
                  <span
                    className={`px-2 py-1 rounded text-xs font-semibold ${
                      isAssigned
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {isAssigned ? "True" : "False"}
                  </span>
                </td>

                {/* STATUS */}
                <td className="p-2 border text-center">
                  <span
                    className={`px-2 py-1 rounded text-xs font-semibold ${statusColor(
                      b.status
                    )}`}
                  >
                    {b.status}
                  </span>
                </td>

                {/* AMOUNT */}
                <td className="p-2 border text-center">
                  ₹{b.totalAmount}
                </td>

                {/* ACTION */}
                <td className="p-2 border text-center">
                  <Link
                    href={`/admin/booking/${b.id}`}
                    className="text-blue-600 hover:underline font-medium"
                  >
                    View
                  </Link>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
