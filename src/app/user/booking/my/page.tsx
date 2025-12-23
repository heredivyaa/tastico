// app/user/booking/my/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";
import { Spinner } from "@/components/ui/spinner";

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function loadBookings() {
      try {
        const res = await api.get("/bookings/user/my/list");
        setBookings(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadBookings();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size={50}/>
      </div>
    );
  }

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
        {bookings.map((b) => (
          <div
            key={b.id}
            onClick={() => router.push(`/user/booking/my/${b.id}`)}
            className="p-5 bg-white rounded-lg shadow cursor-pointer hover:shadow-md transition"
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="font-semibold">
                  Booking #{b.id.slice(0, 8)}
                </p>
                <p className="text-sm text-gray-500">
                  {new Date(b.bookingDate).toDateString()}
                </p>
              </div>

              <div className="text-right">
                <p className="font-semibold">₹{b.totalAmount}</p>
                <p
                  className={`text-sm font-medium ${
                    b.status === "CONFIRMED"
                      ? "text-green-600"
                      : b.status === "PAYMENT_PENDING"
                      ? "text-yellow-600"
                      : "text-gray-600"
                  }`}
                >
                  {b.status}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
