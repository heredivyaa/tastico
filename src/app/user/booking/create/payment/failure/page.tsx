"use client";

import { useSearchParams, useRouter } from "next/navigation";

export default function PaymentFailurePage() {
  const params = useSearchParams();
  const router = useRouter();
  const bookingId = params.get("bookingId");

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full space-y-6 text-center">
        <h1 className="text-3xl font-bold text-red-600">
          Payment Failed ❌
        </h1>

        <p className="text-gray-600">
          Your payment could not be completed.
        </p>

        {bookingId && (
          <p className="text-sm text-gray-500">
            Booking ID:
            <span className="block font-mono mt-1">{bookingId}</span>
          </p>
        )}

        <div className="space-y-3">
          <button
            onClick={() =>
              router.push(
                `/user/booking/create/payment?bookingId=${bookingId}`
              )
            }
            className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-900"
          >
            Retry Payment
          </button>

          <button
            onClick={() => router.push("/user/dashboard/booking/my")}
            className="w-full border py-3 rounded-lg font-semibold"
          >
            Go to My Bookings
          </button>
        </div>
      </div>
    </div>
  );
}
