"use client";

import Link from "next/link";
import { useAdminBookings } from "@/hooks/admin/booking";
import { BookingStatus } from "@/generated/prisma/enums";
import { Spinner } from "@/components/ui/spinner";
import GoToBackButton from "@/components/shared/GoToBackButton";

/* ---------------- HELPERS ---------------- */

const formatDate = (date: string | Date) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const formatTime = (date: string | Date) =>
  new Date(date).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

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

export default function AdminBookingsPage() {
  const { data, isLoading, isError } = useAdminBookings();

  if (isLoading)
    return (
      <div className="flex justify-center items-center h-40">
        <Spinner size={50} />
      </div>
    );

  if (isError)
    return (
      <p className="text-center text-red-600">
        Failed to load bookings
      </p>
    );

  if (!data || data.length === 0)
    return <p className="text-center">No bookings found</p>;

  return (
    <div className="space-y-2">
      <h1 className="text-xl md:text-2xl font-bold text-white">
        All Bookings
      </h1>
        <GoToBackButton/>
      {/* ================= DESKTOP TABLE ================= */}
      <div className="hidden md:block bg-white rounded-lg shadow overflow-x-auto">
        <table className="w-full border text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border text-left">Customer</th>
              <th className="p-2 border text-center">Date & Time</th>
              <th className="p-2 border text-center">Service</th>
              <th className="p-2 border text-center">Assigned</th>
              <th className="p-2 border text-center">Status</th>
              <th className="p-2 border text-center">Amount</th>
              <th className="p-2 border text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {data.map((b: any) => {
              const isAssigned =
                b.bookingPartners?.length > 0;

              return (
                <tr key={b.id} className="hover:bg-gray-50">
                  <td className="p-2 border">
                    <div className="font-medium">
                      {b.customer.user.name}
                    </div>
                    <div className="text-xs text-gray-500">
                      {b.customer.user.phone}
                    </div>
                  </td>

                  <td className="p-2 border text-center text-xs">
                    <div className="font-medium">
                      {formatDate(b.bookingDate)}
                    </div>
                    <div className="text-gray-500">
                      {formatTime(b.startTime)} –{" "}
                      {formatTime(b.endTime)}
                    </div>
                  </td>

                  <td className="p-2 border text-center">
                    {b.serviceCategory}
                  </td>

                  <td className="p-2 border text-center">
                    <span
                      className={`px-2 py-1 rounded text-xs font-semibold ${
                        isAssigned
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {isAssigned ? "Yes" : "No"}
                    </span>
                  </td>

                  <td className="p-2 border text-center">
                    <span
                      className={`px-2 py-1 rounded text-xs font-semibold ${statusColor(
                        b.status
                      )}`}
                    >
                      {b.status}
                    </span>
                  </td>

                  <td className="p-2 border text-center">
                    ₹{b.totalAmount}
                  </td>

                  <td className="p-2 border text-center">
                    <Link
                      href={`/admin/booking/${b.id}`}
                      className="text-blue-600 font-medium"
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

      {/* ================= MOBILE CARDS ================= */}
      <div className="md:hidden space-y-4">
        {data.map((b: any) => {
          const isAssigned =
            b.bookingPartners?.length > 0;

          return (
            <div
              key={b.id}
              className="bg-white rounded-lg shadow p-4 space-y-2"
            >
              <div className="flex justify-between">
                <div>
                  <p className="font-semibold">
                    {b.customer.user.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {b.customer.user.phone}
                  </p>
                </div>

                <span
                  className={`text-xs px-2 py-1 rounded ${statusColor(
                    b.status
                  )}`}
                >
                  {b.status}
                </span>
              </div>

              <p className="text-sm text-gray-600">
                {formatDate(b.bookingDate)} •{" "}
                {formatTime(b.startTime)}
              </p>

              <p className="text-sm">
                <span className="font-medium">
                  Service:
                </span>{" "}
                {b.serviceCategory}
              </p>

              <p className="text-sm">
                <span className="font-medium">
                  Amount:
                </span>{" "}
                ₹{b.totalAmount}
              </p>

              <div className="flex justify-between items-center pt-2">
                <span
                  className={`text-xs px-2 py-1 rounded ${
                    isAssigned
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  Assigned: {isAssigned ? "Yes" : "No"}
                </span>

                <Link
                  href={`/admin/booking/${b.id}`}
                  className="text-blue-600 font-medium text-sm"
                >
                  View →
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
