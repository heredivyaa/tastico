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
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Spinner size={50} />
      </div>
    );
  }

  /* ---------------- ERROR ---------------- */
  if (isError) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-destructive font-medium">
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
              className="
                p-5 rounded-xl
                bg-card border border-border
                cursor-pointer
                transition
                hover:shadow-md
              "
            >
              <div className="flex justify-between items-center gap-4">
                {/* LEFT */}
                <div>
                  <p className="font-semibold text-foreground">
                    ID: {b.id.slice(0, 8)}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {new Date(b.bookingDate).toDateString()}
                  </p>
                </div>

                {/* RIGHT */}
                <div className="text-right">
                  <p className="font-semibold text-foreground">
                    ₹{b.totalAmount}
                  </p>

                  <p
                    className={`
                      text-sm font-medium
                      ${
                        b.status === "CONFIRMED"
                          ? "text-success-500"
                          : b.status === "PAYMENT_PENDING"
                          ? "text-warning-500"
                          : b.status === "COMPLETED"
                          ? "text-primary"
                          : "text-muted-foreground"
                      }
                    `}
                  >
                    {b.status.replace("_", " ")}
                  </p>
                </div>
              </div>

              {isPaymentPending && (
                <p className="mt-2 text-sm font-medium text-warning-500">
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
