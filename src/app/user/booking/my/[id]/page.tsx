"use client";

import { useParams, useRouter } from "next/navigation";
import { Spinner } from "@/components/ui/spinner";
import { useMyBookingDetails } from "@/hooks/user/booking/useMyBookingDetails";

export default function BookingDetailsPage() {
  const params = useParams<{ id: string }>();
  const bookingId = params.id;
  const router = useRouter();

  const {
    data: booking,
    isLoading,
    isError,
  } = useMyBookingDetails(bookingId);

  /* ---------------- LOADING ---------------- */
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size={50} />
      </div>
    );
  }

  /* ---------------- ERROR ---------------- */
  if (isError || !booking) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500">
        Booking not found
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6 bg-gray-50 rounded-2xl">
      <button
        onClick={() => router.back()}
        className="text-sm underline text-gray-600"
      >
        ← Back to bookings
      </button>

      <h1 className="text-3xl font-bold">
        Booking #{booking.id.slice(0, 8)}
      </h1>

      {/* ================= SUMMARY ================= */}
      <div className="bg-white rounded-lg shadow p-5 space-y-2">
        <p>
          <strong>Status:</strong> {booking.status}
        </p>
        <p>
          <strong>Date:</strong>{" "}
          {new Date(booking.bookingDate).toDateString()}
        </p>
        <p>
          <strong>Time:</strong>{" "}
          {booking.startTime} – {booking.endTime}
        </p>
        <p>
          <strong>Total Amount:</strong> ₹{booking.totalAmount}
        </p>
      </div>

      {/* ================= MENU ITEMS ================= */}
      <div className="bg-white rounded-lg shadow p-5 space-y-3">
        <h2 className="text-xl font-semibold">Menu Items</h2>

        {booking.bookingItems.map((item: any) => (
          <div
            key={item.id}
            className="flex justify-between text-sm"
          >
            <span>
              {item.menuItem.name} × {item.quantity}
            </span>
            <span>
              ₹{item.menuItem.price * item.quantity}
            </span>
          </div>
        ))}
      </div>

      {/* ================= PAYMENT ================= */}
      {booking.payment && (
        <div className="bg-white rounded-lg shadow p-5 space-y-2">
          <h2 className="text-xl font-semibold">Payment</h2>
          <p>
            <strong>Status:</strong> {booking.payment.status}
          </p>
          <p>
            <strong>Amount:</strong> ₹{booking.payment.amount}
          </p>
        </div>
      )}

      {/* ================= STATUS HISTORY ================= */}
      <div className="bg-white rounded-lg shadow p-5 space-y-3">
        <h2 className="text-xl font-semibold">Status Timeline</h2>

        {booking.statusHistory.map((s: any) => (
          <div key={s.id} className="text-sm text-gray-600">
            {s.status} –{" "}
            {new Date(s.changedAt).toLocaleString()}
          </div>
        ))}
      </div>
    </div>
  );
}
