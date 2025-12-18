"use client";

import { useSearchParams } from "next/navigation";

export default function PaymentPage() {
  const params = useSearchParams();
  const bookingId = params.get("bookingId");

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Payment</h1>
      <p>Booking ID: {bookingId}</p>

      {/* Razorpay integration here */}
    </div>
  );
}
