"use client";

import { useRouter } from "next/navigation";
import { Spinner } from "@/components/ui/spinner";
import { useMyBookings } from "@/hooks/user/booking/useMyBookings";
import { BookingStatusColor } from "@/components/shared/BookingStatusColor";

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
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Spinner size={50} />
      </div>
    );
  }

  /* ---------------- ERROR ---------------- */
  if (isError) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-error font-medium">
          Failed to load bookings
        </p>
      </div>
    );
  }

  /* ---------------- EMPTY ---------------- */
  if (!bookings.length) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">
          No bookings found
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      <h1 className="text-3xl font-bold text-foreground">
        My Bookings
      </h1>

      <div className="space-y-4">
        {bookings.map((b: any) => {
          const isPaymentPending =
            b.status === "PAYMENT_PENDING";

          return (
            <div
              key={b.id}
              onClick={() => {
                router.push(
                  isPaymentPending
                    ? `/user/booking/create/payment?bookingId=${b.id}`
                    : `/user/dashboard/booking/my/${b.id}`
                );
              }}
              className="
                p-5 rounded-xl
                bg-card border border-border
                cursor-pointer
                transition
                hover:bg-muted/40
                hover:shadow-sm
              "
            >
              <div className="flex justify-between items-center gap-4">
                {/* LEFT */}
                <div>
                  <p className="font-semibold text-foreground">
                    ID: {b.id.slice(0, 8).toUpperCase()}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {new Date(b.bookingDate).toDateString()}
                  </p>
                </div>

                {/* RIGHT */}
                <div className="text-right space-y-1">
                  <p className="font-semibold text-foreground">
                    ₹{b.totalAmount}
                  </p>

                  <span
                    className={`
                      inline-block px-2 py-0.5 rounded-full
                      text-xs font-semibold
                      ${BookingStatusColor(b.status)}
                    `}
                  >
                    {b.status.replace("_", " ")}
                  </span>
                </div>
              </div>

              {isPaymentPending && (
                <p className="mt-2 text-sm font-medium text-warning">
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
