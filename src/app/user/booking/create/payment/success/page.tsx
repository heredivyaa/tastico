"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import api from "@/lib/api";
import IngredientOrder from "@/components/booking/IngredientOrder";
import { Spinner } from "@/components/ui/spinner";
import { BookingStatusColor } from "@/components/shared/BookingStatusColor";

/* ---------------------------------------
   TYPES (optional but helpful)
--------------------------------------- */
interface BillBreakdown {
  cookCharge: number;
  chefCharge: number;
  waiterCharge: number;
  bartenderCharge: number;
  cleanerCharge: number;

  menuTotal: number;
  guestAmount: number;

  eventCharges: number;
  platformFee: number;

  ingredientTotal: number;
  ingredientsPaid: boolean;
  ingredientsOrdered: boolean;

  totalAmount: number;
}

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
      console.error("Failed to fetch booking:", err);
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
        <p className="text-error font-medium">Booking not found</p>
      </div>
    );
  }

  const bill: BillBreakdown | null = booking.billBreakdown;

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-2xl space-y-4 border border-border rounded-xl p-6 bg-popover shadow">
        {/* ================= HEADER ================= */}
        <div className="bg-card text-center space-y-2 rounded-xl border border-border p-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-success">
            Booking Payment Successful 🎉
          </h1>

          <p className="text-xl font-semibold text-foreground">
            Total Paid: ₹{booking.totalAmount}
          </p>

          <p className="text-muted-foreground">
            Your booking has been confirmed successfully.
          </p>
        </div>

        {/* ================= BOOKING INFO ================= */}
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

        {/* ================= BILL BREAKDOWN ================= */}
        {bill && (
          <div className="bg-card space-y-2 text-sm rounded-xl border border-border p-4">
            <p className="font-semibold text-foreground">
              Bill Breakdown
            </p>

            {bill.cookCharge > 0 && (
              <Row label="Cook Service" value={bill.cookCharge} />
            )}
            {bill.chefCharge > 0 && (
              <Row label="Chef Service" value={bill.chefCharge} />
            )}
            {bill.waiterCharge > 0 && (
              <Row label="Waiter Service" value={bill.waiterCharge} />
            )}
            {bill.bartenderCharge > 0 && (
              <Row label="Bartender Service" value={bill.bartenderCharge} />
            )}
            {bill.cleanerCharge > 0 && (
              <Row label="Cleaner Service" value={bill.cleanerCharge} />
            )}

            {bill.menuTotal > 0 && (
              <Row label="Menu Total" value={bill.menuTotal} />
            )}

            {bill.guestAmount > 0 && (
              <Row label="Guest Charges" value={bill.guestAmount} />
            )}

            {bill.eventCharges > 0 && (
              <Row label="Event Charges" value={bill.eventCharges} />
            )}

            <Row label="Platform Fee" value={bill.platformFee} />

            {bill.ingredientTotal > 0 && (
              <Row
                label={`Ingredients ${
                  bill.ingredientsPaid ? "(Paid)" : "(Pending)"
                }`}
                value={bill.ingredientTotal}
              />
            )}

            <div className="flex justify-between font-bold border-t border-border pt-2 text-foreground">
              <span>Total Paid</span>
              <span>₹{booking.totalAmount}</span>
            </div>
          </div>
        )}

        {/* ================= MENU ITEMS ================= */}
        {menuItems.length > 0 && (
          <div className="bg-card space-y-2 text-sm rounded-xl border border-border p-4">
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

        {/* ================= INGREDIENT ORDER ================= */}
        {bookingId &&
          bill &&
          bill.ingredientsPaid === false && (
            <IngredientOrder
              booking={booking}
              onSuccess={fetchBooking}
            />
          )}

        {/* ================= ACTIONS ================= */}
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

/* ================= HELPER ================= */

function Row({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div className="flex justify-between text-muted-foreground">
      <span>{label}</span>
      <span>₹{value}</span>
    </div>
  );
}
