"use client";

import { useParams, useRouter } from "next/navigation";
import { Spinner } from "@/components/ui/spinner";
import { useMyBookingDetails } from "@/hooks/user/booking/useMyBookingDetails";
import { useCancelBooking } from "@/hooks/user/booking/useCancelBooking";
import {
  BookingStatusColor,
  formatDate,
  formatTime,
} from "@/components/shared/BookingStatusColor";
import IngredientOrder from "@/components/booking/IngredientOrder";
import PaymentDetails from "@/components/booking/PaymentDetails";
import ReviewRating from "@/components/booking/ReviewRating";
import SubmittedReview from "@/components/booking/SubmittedReview";
import { useState } from "react";
import Link from "next/link";

export default function BookingDetailsPage() {
  const { id: bookingId } = useParams<{ id: string }>();
  const router = useRouter();

  const {
    data: booking,
    isLoading,
    isError,
    refetch,
  } = useMyBookingDetails(bookingId);

  const { mutate: cancelBooking, isPending: isCancelling } = useCancelBooking();

  const handleCancel = () => {
    if (confirm("Are you sure you want to cancel this booking?")) {
      cancelBooking(bookingId, {
        onSuccess: () => {
          alert("Booking cancelled successfully");
          refetch();
        },
        onError: (err: any) => {
          alert(err.message || "Failed to cancel booking");
        },
      });
    }
  };

  /* ---------------- LOADING ---------------- */
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size={50} />
      </div>
    );
  }

  /* ---------------- ERROR ---------------- */
  if (isError || !booking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-error font-medium">Booking not found</p>
      </div>
    );
  }

  const bill = booking.billBreakdown;
  const payments = booking.payments ?? [];

  const partnerId = booking.assignedPartners?.[0]?.partnerId;
  const partnerReview = booking.reviews?.find(
    (r: any) => r.partnerId === partnerId
  );

  const cancellableStatuses = [
    "PAYMENT_PENDING",
    "PENDING_ASSIGNMENT",
    "ASSIGNED",
    "CONFIRMED",
  ];
  const isCancellable = cancellableStatuses.includes(booking.status);

  /* ---------------- SERVICE CHARGES ---------------- */
  const serviceCharges = [
    { label: "Cook", value: bill.cookCharge },
    { label: "Chef", value: bill.chefCharge },
    { label: "Waiter", value: bill.waiterCharge },
    { label: "Bartender", value: bill.bartenderCharge },
    { label: "Cleaner", value: bill.cleanerCharge },
  ].filter((s) => s.value > 0);

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 card space-y-2">
      <div className="flex justify-between items-start">
        {/* BACK */}
        <button
          onClick={() => router.back()}
          className="text-sm text-muted-foreground underline"
        >
          ← Back to bookings
        </button>

        {/* CANCEL BUTTON */}
        {isCancellable && (
          <button
            onClick={handleCancel}
            disabled={isCancelling}
            className=" bg-primary
              px-4 py-2 rounded-lg 
              bg-error/10 text-error font-semibold text-sm
              hover:bg-error hover:text-white 
              transition-colors disabled:opacity-50
            "
          >
            {isCancelling ? "Cancelling..." : "Cancel Booking"}
          </button>
        )}
      </div>
      <div>
        {booking.status === "PAYMENT_PENDING" && (
                <Link href={`/user/booking/create/payment?bookingId=${booking.id}`}>
                  <p className="mt-2 text-sm font-medium text-warning">
                    ⚠ Payment pending — tap to complete payment
                  </p>
                </Link>
              )}
      </div>

      {/* TITLE */}
      <h1 className="text-3xl font-bold">
        Booking ID: {booking.id.slice(0, 8).toUpperCase()}
      </h1>

      {/* SUMMARY */}
      <div className="card space-y-3">
        <div className="flex items-center gap-3">
          <span className="font-medium">Status</span>
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${BookingStatusColor(
              booking.status
            )}`}
          >
            {booking.status.replace("_", " ")}
          </span>
        </div>

        <p>
          <b>Service:</b> {booking.serviceCategory}
        </p>
        <p>
          <b>Date:</b> {formatDate(booking.bookingDate)}
        </p>
        <p>
          <b>Time:</b> {formatTime(booking.startTime)} –{" "}
          {formatTime(booking.endTime)}
        </p>
        <p>
          <b>Guests:</b> {booking.guestCount}
        </p>
      </div>

      {/* REVIEW */}
      {booking.status === "COMPLETED" && partnerId && (
        <>
          {partnerReview ? (
            <SubmittedReview
              rating={partnerReview.rating}
              reviewText={partnerReview.reviewText}
            />
          ) : (
            <ReviewRating
              bookingId={booking.id}
              partnerId={partnerId}
              onSuccess={refetch}
            />
          )}
        </>
      )}

      {/* INGREDIENT ORDER */}
      <IngredientOrder booking={booking} onSuccess={refetch} />

      {/* BILL BREAKDOWN */}
      <div className="card space-y-3">
        <h2 className="text-xl font-semibold">Bill Breakdown</h2>

        {serviceCharges.map((s) => (
          <div key={s.label} className="flex justify-between text-sm">
            <span>{s.label}</span>
            <span>₹{s.value}</span>
          </div>
        ))}

        {/* SINGER */}
        {bill.singerCharge > 0 && (
          <div className="flex justify-between text-sm">
            <span>Singer</span>
            <span>₹{bill.singerCharge}</span>
          </div>
        )}

        <div className="flex justify-between text-sm font-medium">
          <span>
            Guests ({bill.guestCount} × ₹{bill.guestRate})
          </span>
          <span>₹{bill.guestAmount}</span>
        </div>

        {/* MENU */}
        {bill.menuTotal > 0 && (
          <div className="flex justify-between text-sm">
            <span>Menu Total</span>
            <span>₹{bill.menuTotal}</span>
          </div>
        )}

        {/* EVENT */}
        {bill.eventCharges > 0 && (
          <div className="flex justify-between text-sm">
            <span>Event Charges</span>
            <span>₹{bill.eventCharges}</span>
          </div>
        )}

        {/* ADDITIONAL (Admin-added) */}
        {(bill.additionalChargeAmount ?? 0) > 0 && (
          <div className="flex justify-between text-sm text-[var(--error-500)] font-medium">
            <span>
              Additional:{" "}
              {bill.additionalChargeLabel ?? "Extra Charge"}
            </span>
            <span>+ ₹{bill.additionalChargeAmount}</span>
          </div>
        )}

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

        <div className="flex justify-between font-bold border-t pt-2 text-lg">
          <span>Total</span>
          <span className="text-primary">₹{bill.totalAmount}</span>
        </div>
      </div>

      {/* PAYMENTS */}
      {payments.length > 0 && (
        <PaymentDetails payments={payments} />
      )}

      {/* STATUS HISTORY */}
      <div className="card space-y-3">
        <h2 className="text-xl font-semibold">Status Timeline</h2>

        {booking.statusHistory.map((s: any) => (
          <div key={s.id} className="flex justify-between text-sm">
            <span>{s.status.replace("_", " ")}</span>
            <span>{new Date(s.changedAt).toLocaleString()}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
