"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import api from "@/lib/api";
import IngredientOrder from "@/components/booking/IngredientOrder";

export default function PaymentSuccessPage() {
  const params = useSearchParams();
  const router = useRouter();
  const bookingId = params.get("bookingId");

  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState<any>(null);
  const [payment, setPayment] = useState<any>(null);
  const [menuItems, setMenuItems] = useState<any[]>([]);

  const fetchBooking = async () => {
    if (!bookingId) return;

    try {
      setLoading(true);

      const res = await api.get("/payment/booking/success", {
        params: { bookingId },
      });

      setBooking(res.data.booking);
      setPayment(res.data.payment);
      setMenuItems(res.data.menuItems);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    if (!bookingId) return;
    fetchBooking();
  }, [bookingId]);

  /* ---------------- LOADING ---------------- */
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading confirmation…
      </div>
    );
  }

  /* ---------------- ERROR ---------------- */
  if (!booking) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500">
        Booking not found
      </div>
    );
  }

  const bill = booking.billBreakdown;

  return (
    <div className="min-h-screen flex items-center justify-center p-2">
      <div className="bg-white rounded-xl shadow-lg p-4 max-w-2xl w-full space-y-2">
        <h1 className="text-3xl font-bold text-green-600 text-center">
         Booking Payment Successful 🎉
        </h1>

        <p className="text-gray-600 text-center">
          Your booking has been confirmed.
        </p>

        {/* BOOKING INFO */}
        <div className="bg-gray-50 p-4 rounded text-sm space-y-1">
          <p>
            <strong>Booking ID:</strong>{" "}
            {booking.id.slice(0, 8).toUpperCase()}
          </p>
          <p>
            <strong>Status:</strong> {booking.status}
          </p>
          <p>
            <strong>Guests:</strong> {booking.guestCount}
          </p>
        </div>

        {/* BILL BREAKDOWN */}
        {bill && (
          <div className="bg-gray-50 p-4 rounded text-sm space-y-2">
            <p className="font-semibold">Bill Breakdown</p>

            {/* Services */}
            {bill.services &&
              Object.entries(bill.services).map(
                ([service, price]: any) =>
                (price > 0 && (
                  <div key={service} className="flex justify-between">
                    <span>{service}</span>
                    <span>₹{price}</span>
                  </div>
                )
                )
              )
            }

            {/* Guest Charges */}
            <div className="flex justify-between">
              <span>
                Guests ({bill.guestCharges.guestCount} × ₹
                {bill.guestCharges.rate})
              </span>
              <span>₹{bill.guestCharges.amount}</span>
            </div>

            {/* Menu */}
            {bill.menuTotal > 0 && (
              <div className="flex justify-between">
                <span>Menu Total</span>
                <span>₹{bill.menuTotal}</span>
              </div>
            )}

            {/* Event */}
            {bill.eventCharges > 0 && (
              <div className="flex justify-between">
                <span>Event Charges</span>
                <span>₹{bill.eventCharges}</span>
              </div>
            )}

            {/* Ingredients */}
            {bill.ingredientsOrdered && (
              <div className="flex justify-between">
                <span>Ingredients</span>
                <span>₹{bill.ingredientTotal}</span>
              </div>
            )}

            {/* Platform */}
            <div className="flex justify-between">
              <span>Platform Fee</span>
              <span>₹{bill.platformFee}</span>
            </div>

            <div className="flex justify-between font-bold border-t pt-2">
              <span>Total Paid</span>
              <span>₹{bill.totalAmount}</span>
            </div>
          </div>
        )}

        {/* MENU ITEMS */}
        {menuItems.length > 0 && (
          <div className="bg-gray-50 p-4 rounded text-sm space-y-2">
            <p className="font-semibold">Selected Menu</p>

            {menuItems.map((item) => (
              <div
                key={item.menuItemId}
                className="flex justify-between"
              >
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span>₹{item.total}</span>
              </div>
            ))}
          </div>
        )}

        {/* INGREDIENT ORDER (ONLY IF NOT ORDERED & NOT PAID) */}
        {bookingId &&
          bill &&
          bill.ingredientsPaid !== true && (
            <IngredientOrder
              booking={booking}
              onSuccess={fetchBooking}
            />
          )}


        {/* ACTIONS */}
        <div className="flex gap-3">
          <button
            onClick={() =>
              router.push("/user/dashboard/booking/my")
            }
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
