"use client";

import { useSearchParams, useRouter } from "next/navigation";

export default function PaymentFailurePage() {
  const params = useSearchParams();
  const router = useRouter();
  const bookingId = params.get("bookingId");

  return (
    <div className="min-h-screen flex items-center justify-center ">
      <div className="card  max-w-md w-full space-y-6 text-center">
        <h1 className="text-3xl font-bold ">
          Payment Failed ❌
        </h1>

        <p className="">
          Your payment could not be completed.
        </p>

        {bookingId && (
          <p className="text-sm ">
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
