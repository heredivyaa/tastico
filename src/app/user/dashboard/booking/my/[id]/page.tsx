"use client";

import { useParams, useRouter } from "next/navigation";
import { Spinner } from "@/components/ui/spinner";
import { useMyBookingDetails } from "@/hooks/user/booking/useMyBookingDetails";
import {
  BookingStatusColor,
  formatDate,
  formatTime,
} from "@/components/shared/BookingStatusColor";
import IngredientOrder from "@/components/booking/IngredientOrder";

export default function BookingDetailsPage() {
  const { id: bookingId } = useParams<{ id: string }>();
  const router = useRouter();

  const { data: booking, isLoading, isError } =
    useMyBookingDetails(bookingId);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size={50} />
      </div>
    );
  }

  if (isError || !booking) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500">
        Booking not found
      </div>
    );
  }

  const bill = booking.billBreakdown;

  // ✅ IMPORTANT FIX
  const bookingPayment = booking.payment?.find(
    (p: any) => p.purpose === "BOOKING"
  );

  const ingredientPayment = booking.payment?.find(
    (p: any) => p.purpose === "INGREDIENT"
  );

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6 bg-gray-50 rounded-2xl">
      {/* BACK */}
      <button
        onClick={() => router.back()}
        className="text-sm underline text-gray-600"
      >
        ← Back to bookings
      </button>

      {/* TITLE */}
      <h1 className="text-3xl font-bold">
        Booking #{booking.id.slice(0, 8).toUpperCase()}
      </h1>

      {/* SUMMARY */}
      <div className="bg-white rounded-xl shadow p-5 space-y-2">
        <div className="flex items-center gap-3">
          <span className="font-medium">Status</span>
          <span
            className={`px-3 py-1 rounded-full text-sm ${BookingStatusColor(
              booking.status
            )}`}
          >
            {booking.status}
          </span>
        </div>

        <p><strong>Service:</strong> {booking.partnerType}</p>
        <p><strong>Date:</strong> {formatDate(booking.bookingDate)}</p>
        <p>
          <strong>Time:</strong>{" "}
          {formatTime(booking.startTime)} – {formatTime(booking.endTime)}
        </p>
        <p><strong>Guests:</strong> {booking.guestCount}</p>
      </div>

      {/* INGREDIENT ORDER */}
      <IngredientOrder
        booking={booking}
        onSuccess={() => router.refresh()}
      />

      {/* BILL BREAKDOWN */}
      {bill && (
        <div className="bg-white rounded-xl shadow p-5 space-y-3">
          <h2 className="text-xl font-semibold">Bill Breakdown</h2>

          {Object.entries(bill.services).map(
            ([service, price]: any) =>
              price > 0 && (
                <div key={service} className="flex justify-between text-sm">
                  <span>{service}</span>
                  <span>₹{price}</span>
                </div>
              )
          )}

          <div className="flex justify-between text-sm">
            <span>
              Guests ({bill.guestCharges.guestCount} × ₹
              {bill.guestCharges.rate})
            </span>
            <span>₹{bill.guestCharges.amount}</span>
          </div>

          {bill.ingredientsOrdered && (
            <div className="flex justify-between text-sm">
              <span>Ingredients</span>
              <span>₹{bill.ingredientTotal}</span>
            </div>
          )}

          <div className="flex justify-between text-sm">
            <span>Platform Fee</span>
            <span>₹{bill.platformFee}</span>
          </div>

          <div className="flex justify-between font-bold border-t pt-2">
            <span>Total</span>
            <span>₹{bill.totalAmount}</span>
          </div>
        </div>
      )}

      {/* ✅ BOOKING PAYMENT */}
      {bookingPayment && (
        <div className="bg-white rounded-xl shadow p-5 space-y-2">
          <h2 className="text-xl font-semibold">Booking Payment</h2>
          <p><strong>Status:</strong> {bookingPayment.status}</p>
          <p><strong>Amount:</strong> ₹{bookingPayment.amount}</p>
          <p className="text-xs text-gray-500">
            Order ID: {bookingPayment.razorpayOrderId}
          </p>
        </div>
      )}

      {/* ✅ INGREDIENT PAYMENT (FUTURE SAFE) */}
      {ingredientPayment && (
        <div className="bg-white rounded-xl shadow p-5 space-y-2">
          <h2 className="text-xl font-semibold">Ingredient Payment</h2>
          <p><strong>Status:</strong> {ingredientPayment.status}</p>
          <p><strong>Amount:</strong> ₹{ingredientPayment.amount}</p>
          <p className="text-xs text-gray-500">
            Order ID: {ingredientPayment.razorpayOrderId}
          </p>
        </div>
      )}

      {/* STATUS HISTORY */}
      <div className="bg-white rounded-xl shadow p-5 space-y-3">
        <h2 className="text-xl font-semibold">Status Timeline</h2>
        {booking.statusHistory.map((s: any) => (
          <div key={s.id} className="text-sm text-gray-600">
            {s.status} — {new Date(s.changedAt).toLocaleString()}
          </div>
        ))}
      </div>
    </div>
  );
}
