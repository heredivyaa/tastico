"use client";

import { useRouter } from "next/navigation";
import { Spinner } from "@/components/ui/spinner";
import { useMyBookings } from "@/hooks/user/booking/useMyBookings";

export default function MyBookingsPage() {
  const router = useRouter();

  const {
    data: bookings = [],
    isLoading,
    isError,
  } = useMyBookings();

  /* ---------------- LOADING ---------------- */
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size={50} />
      </div>
    );
  }

  /* ---------------- ERROR ---------------- */
  if (isError) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500">
        Failed to load bookings
      </div>
    );
  }

  /* ---------------- EMPTY ---------------- */
  if (!bookings.length) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        No bookings found
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold">My Bookings</h1>

      <div className="space-y-4">
        {bookings.map((b: any) => {
          const isPaymentPending = b.status === "PAYMENT_PENDING";

          return (
            <div
              key={b.id}
              onClick={() => {
                if (isPaymentPending) {
                  router.push(
                    `/user/booking/create/payment?bookingId=${b.id}`
                  );
                } else {
                  router.push(`/user/dashboard/booking/my/${b.id}`);
                }
              }}
              className="p-5 bg-white rounded-lg shadow cursor-pointer hover:shadow-md transition"
            >
              <div className="flex justify-between items-center">
                {/* LEFT */}
                <div>
                  <p className="font-semibold">
                    Id: {b.id.slice(0, 8)}
                  </p>
                  <p className="text-sm text-gray-500">
                    {new Date(b.bookingDate).toDateString()}
                  </p>
                </div>

                {/* RIGHT */}
                <div className="text-right">
                  <p className="font-semibold">₹{b.totalAmount}</p>
                  <p
                    className={`text-sm font-medium ${
                      b.status === "CONFIRMED"
                        ? "text-green-600"
                        : b.status === "PAYMENT_PENDING"
                        ? "text-yellow-600"
                        : b.status === "COMPLETED"
                        ? "text-blue-600"
                        : "text-gray-600"
                    }`}
                  >
                    {b.status.replace("_", " ")}
                  </p>
                </div>
              </div>

              {isPaymentPending && (
                <p className="mt-2 text-sm text-yellow-600 font-medium">
                  ⚠ Payment pending — tap to complete payment
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
