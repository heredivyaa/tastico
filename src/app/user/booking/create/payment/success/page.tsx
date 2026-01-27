"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import api from "@/lib/api";
import IngredientOrder from "@/components/booking/IngredientOrder";
import { Spinner } from "@/components/ui/spinner";
import { BookingStatusColor } from "@/components/shared/BookingStatusColor";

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
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Spinner size={40} />
      </div>
    );
  }

  /* ---------------- ERROR ---------------- */
  if (!booking) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-error font-medium">
          Booking not found
        </p>
      </div>
    );
  }

  const bill = booking.billBreakdown;

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-2xl space-y-4 border border-border rounded-xl p-6 bg-popover shadow">
        {/* HEADER */}
        <div className="bg-card text-center space-y-2 rounded-xl border border-border p-6 ">
          <h1 className="text-2xl sm:text-3xl font-bold text-success">
            Booking Payment Successful 🎉
          </h1>

          <p className="text-muted-foreground">
            Your booking has been confirmed successfully.
          </p>
        </div>

        {/* BOOKING INFO */}
        <div className="bg-card space-y-2 text-sm rounded-xl border border-border p-4">
          <p>
            <span className="font-semibold">Booking ID:</span>{" "}
            {booking.id.slice(0, 8).toUpperCase()}
          </p>

          <div className="flex items-center gap-2">
            <span className="font-semibold">Status:</span>
            <span
              className={`px-2 py-0.5 rounded-full text-xs font-semibold ${BookingStatusColor(
                booking.status
              )}`}
            >
              {booking.status.replace("_", " ")}
            </span>
          </div>

          <p>
            <span className="font-semibold">Guests:</span>{" "}
            {booking.guestCount}
          </p>
        </div>

        {/* BILL BREAKDOWN */}
        {bill && (
          <div className="bg-card space-y-2 text-sm rounded-xl border border-border p-4">
            <p className="font-semibold text-foreground">
              Bill Breakdown
            </p>

            {bill.services &&
              Object.entries(bill.services).map(
                ([service, price]: any) =>
                  price > 0 && (
                    <div
                      key={service}
                      className="flex justify-between text-muted-foreground"
                    >
                      <span>{service}</span>
                      <span>₹{price}</span>
                    </div>
                  )
              )}

            <div className="flex justify-between text-muted-foreground">
              <span>
                Guests ({bill.guestCharges.guestCount} × ₹
                {bill.guestCharges.rate})
              </span>
              <span>₹{bill.guestCharges.amount}</span>
            </div>

            {bill.menuTotal > 0 && (
              <div className="flex justify-between text-muted-foreground">
                <span>Menu Total</span>
                <span>₹{bill.menuTotal}</span>
              </div>
            )}

            {bill.eventCharges > 0 && (
              <div className="flex justify-between text-muted-foreground">
                <span>Event Charges</span>
                <span>₹{bill.eventCharges}</span>
              </div>
            )}

            {bill.ingredientsOrdered && (
              <div className="flex justify-between text-muted-foreground">
                <span>Ingredients</span>
                <span>₹{bill.ingredientTotal}</span>
              </div>
            )}

            <div className="flex justify-between text-muted-foreground">
              <span>Platform Fee</span>
              <span>₹{bill.platformFee}</span>
            </div>

            <div className="flex justify-between font-bold border-t border-border pt-2 text-foreground">
              <span>Total Paid</span>
              <span>₹{bill.totalAmount}</span>
            </div>
          </div>
        )}

        {/* MENU ITEMS */}
        {menuItems.length > 0 && (
          <div className="bg-card space-y-2 text-sm p-2 rounded-xl border border-border p-4">
            <p className="font-semibold text-foreground">
              Selected Menu
            </p>

            {menuItems.map((item) => (
              <div
                key={item.menuItemId}
                className="flex justify-between text-muted-foreground"
              >
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span>₹{item.total}</span>
              </div>
            ))}
          </div>
        )}

        {/* INGREDIENT ORDER */}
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
            className="flex-1 btn btn-primary"
          >
            My Bookings
          </button>

          <button
            onClick={() => router.push("/")}
            className="flex-1 btn btn-outline"
          >
            Home
          </button>
        </div>
      </div>
    </div>
  );
}
