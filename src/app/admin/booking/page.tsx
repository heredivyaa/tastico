"use client";

import { useRouter } from "next/navigation";
import { useAdminBookings } from "@/hooks/admin/booking";
import { Spinner } from "@/components/ui/spinner";
import GoToBackButton from "@/components/shared/GoToBackButton";
import { BookingStatusColor } from "@/components/shared/BookingStatusColor";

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

export default function AdminBookingsPage() {
  const router = useRouter();
  const { data, isLoading, isError } = useAdminBookings();

  /* ---------------- STATES ---------------- */

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-40">
        <Spinner size={50} />
      </div>
    );
  }

  if (isError) {
    return (
      <p className="text-center text-error-500">
        Failed to load bookings
      </p>
    );
  }

  if (!data || data.length === 0) {
    return (
      <p className="text-center text-muted-foreground">
        No bookings found
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {/* ---------------- HEADER ---------------- */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl md:text-2xl font-bold text-foreground">
          All Bookings
        </h1>
        <GoToBackButton />
      </div>

      {/* ================= DESKTOP TABLE ================= */}
      <div className="hidden md:block bg-card border border-border rounded-xl shadow-sm overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead className="bg-muted">
            <tr>
              <th className="p-3 border-b border-border text-left">
                Customer
              </th>
              <th className="p-3 border-b border-border text-center">
                Date & Time
              </th>
              <th className="p-3 border-b border-border text-center">
                Service
              </th>
              <th className="p-3 border-b border-border text-center">
                Assigned
              </th>
              <th className="p-3 border-b border-border text-center">
                Status
              </th>
              <th className="p-3 border-b border-border text-center">
                Amount
              </th>
            </tr>
          </thead>

          <tbody>
            {data.map((b: any) => {
              const isAssigned = b.bookingPartners?.length > 0;

              return (
                <tr
                  key={b.id}
                  onClick={() => router.push(`/admin/booking/${b.id}`)}
                  className="cursor-pointer hover:bg-muted/60 transition"
                >
                  {/* Customer */}
                  <td className="p-3 border-b border-border">
                    <div className="font-medium text-foreground">
                      {b.customer.user.name}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {b.customer.user.phone}
                    </div>
                  </td>

                  {/* Date & Time */}
                  <td className="p-3 border-b border-border text-center text-xs">
                    <div className="font-medium">
                      {formatDate(b.bookingDate)}
                    </div>
                    <div className="text-muted-foreground">
                      {formatTime(b.startTime)} – {formatTime(b.endTime)}
                    </div>
                  </td>

                  {/* Service */}
                  <td className="p-3 border-b border-border text-center">
                    {b.serviceCategory}
                  </td>

                  {/* Assigned */}
                  <td className="p-3 border-b border-border text-center">
                    <span
                      className={`px-2 py-1 rounded text-xs font-semibold ${
                        isAssigned
                          ? "bg-success-500/15 text-success-500"
                          : "bg-error-500/15 text-error-500"
                      }`}
                    >
                      {isAssigned ? "Yes" : "No"}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="p-3 border-b border-border text-center">
                    <span
                      className={`px-2 py-1 rounded text-xs font-semibold ${BookingStatusColor(
                        b.status
                      )}`}
                    >
                      {b.status}
                    </span>
                  </td>

                  {/* Amount */}
                  <td className="p-3 border-b border-border text-center font-medium">
                    ₹{b.totalAmount}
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
          const isAssigned = b.bookingPartners?.length > 0;

          return (
            <div
              key={b.id}
              onClick={() => router.push(`/admin/booking/${b.id}`)}
              className="cursor-pointer bg-card border border-border rounded-xl shadow-sm p-4 space-y-2 hover:bg-muted/50 transition"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-semibold text-foreground">
                    {b.customer.user.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {b.customer.user.phone}
                  </p>
                </div>

                <span
                  className={`text-xs px-2 py-1 rounded ${BookingStatusColor(
                    b.status
                  )}`}
                >
                  {b.status}
                </span>
              </div>

              <p className="text-sm text-muted-foreground">
                {formatDate(b.bookingDate)} • {formatTime(b.startTime)}
              </p>

              <p className="text-sm">
                <span className="font-medium">Service:</span>{" "}
                {b.serviceCategory}
              </p>

              <p className="text-sm">
                <span className="font-medium">Amount:</span> ₹{b.totalAmount}
              </p>

              <span
                className={`inline-block text-xs px-2 py-1 rounded ${
                  isAssigned
                    ? "bg-success-500/15 text-success-500"
                    : "bg-error-500/15 text-error-500"
                }`}
              >
                Assigned: {isAssigned ? "Yes" : "No"}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
