"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import api from "@/lib/api";

export default function PaymentSuccessPage() {
  const params = useSearchParams();
  const router = useRouter();
  const bookingId = params.get("bookingId");

  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState<any>(null);
  const [payment, setPayment] = useState<any>(null);
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    if (!bookingId) return;

    async function loadBooking() {
      try {
        const res = await api.get("/payment/booking/success", {
          params: { bookingId },
        });

        // ✅ CORRECT DATA MAPPING
        setBooking(res.data.booking);
        setPayment(res.data.payment);
        setItems(res.data.items);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadBooking();
  }, [bookingId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading confirmation…
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500">
        Booking not found
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full space-y-6 text-center">
        <h1 className="text-3xl font-bold text-green-600">
          Payment Successful 🎉
        </h1>

        <p className="text-gray-600">
          Your booking has been confirmed.
        </p>

        {/* BOOKING INFO */}
        <div className="bg-gray-50 p-4 rounded text-left space-y-1">
          <p>
            <strong>Booking ID:</strong> {booking.id}
          </p>
          <p>
            <strong>Status:</strong> {booking.status}
          </p>
          <p>
            <strong>Amount Paid:</strong> ₹{booking.totalAmount}
          </p>
        </div>

        {/* ITEMS */}
        <div className="bg-gray-50 p-4 rounded text-left space-y-2">
          <p className="font-semibold">Items</p>
          {items.map((item) => (
            <div
              key={item.menuItemId}
              className="flex justify-between text-sm"
            >
              <span>
                {item.name} × {item.quantity}
              </span>
              <span>₹{item.total}</span>
            </div>
          ))}
        </div>

        {/* ACTIONS */}
        <div className="flex gap-3">
          <button
            onClick={() => router.push("/user/dashboard/booking/my")}
            className="flex-1 bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-900"
          >
            My Bookings
          </button>

          <button
            onClick={() => router.push("/")}
            className="flex-1 border py-3 rounded-lg font-semibold"
          >
            Home
          </button>
        </div>
      </div>
    </div>
  );
}
