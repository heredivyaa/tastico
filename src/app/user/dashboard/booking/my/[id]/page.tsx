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
import PaymentDetails from "@/components/booking/PaymentDetails";
import ReviewRating from "@/components/booking/ReviewRating";
import SubmittedReview from "@/components/booking/SubmittedReview";

export default function BookingDetailsPage() {
  const { id: bookingId } = useParams<{ id: string }>();
  const router = useRouter();

  const {
    data: booking,
    isLoading,
    isError,
    refetch,
  } = useMyBookingDetails(bookingId);

  /* ---------------- LOADING ---------------- */
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Spinner size={50} />
      </div>
    );
  }

  /* ---------------- ERROR ---------------- */
  if (isError || !booking) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-error font-medium">
          Booking not found
        </p>
      </div>
    );
  }

  const bill = booking.billBreakdown;

  const bookingPayment = booking.payment?.find(
    (p: any) => p.purpose === "BOOKING"
  );

  const ingredientPayment = booking.payment?.find(
    (p: any) => p.purpose === "INGREDIENT"
  );

  const partnerId = booking.bookingPartners?.[0]?.partnerId;

  const partnerReview = booking.reviews?.find(
    (r: any) => r.partnerId === partnerId
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6 bg-background">
      {/* BACK */}
      <button
        onClick={() => router.back()}
        className="text-sm text-muted-foreground hover:text-foreground transition underline"
      >
        ← Back to bookings
      </button>

      {/* TITLE */}
      <h1 className="text-3xl font-bold text-foreground">
        Booking #{booking.id.slice(0, 8).toUpperCase()}
      </h1>

      {/* SUMMARY */}
      <div className="card space-y-3">
        <div className="flex items-center gap-3">
          <span className="font-medium text-foreground">
            Status
          </span>
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${BookingStatusColor(
              booking.status
            )}`}
          >
            {booking.status.replace("_", " ")}
          </span>
        </div>

        <p className="text-sm text-foreground">
          <span className="font-semibold">Service:</span>{" "}
          {booking.partnerType}
        </p>
        <p className="text-sm text-foreground">
          <span className="font-semibold">Date:</span>{" "}
          {formatDate(booking.bookingDate)}
        </p>
        <p className="text-sm text-foreground">
          <span className="font-semibold">Time:</span>{" "}
          {formatTime(booking.startTime)} –{" "}
          {formatTime(booking.endTime)}
        </p>
        <p className="text-sm text-foreground">
          <span className="font-semibold">Guests:</span>{" "}
          {booking.guestCount}
        </p>
      </div>

      {/* REVIEW SECTION */}
      {booking.status === "COMPLETED" &&
        booking.bookingPartners?.length > 0 && (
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
      {bill && (
        <div className="card space-y-3">
          <h2 className="text-xl font-semibold text-foreground">
            Bill Breakdown
          </h2>

          {Object.entries(bill.services).map(
            ([service, price]: any) =>
              price > 0 && (
                <div
                  key={service}
                  className="flex justify-between text-sm text-muted-foreground"
                >
                  <span>{service}</span>
                  <span>₹{price}</span>
                </div>
              )
          )}

          <div className="flex justify-between text-sm text-muted-foreground">
            <span>
              Guests ({bill.guestCharges.guestCount} × ₹
              {bill.guestCharges.rate})
            </span>
            <span>₹{bill.guestCharges.amount}</span>
          </div>

          {bill.ingredientsOrdered && (
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Ingredients</span>
              <span>₹{bill.ingredientTotal}</span>
            </div>
          )}

          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Platform Fee</span>
            <span>₹{bill.platformFee}</span>
          </div>

          <div className="flex justify-between font-bold border-t border-border pt-2 text-foreground">
            <span>Total</span>
            <span>₹{bill.totalAmount}</span>
          </div>
        </div>
      )}

      {/* PAYMENT DETAILS */}
      {booking.payment?.length > 0 && (
        <PaymentDetails payments={booking.payment} />
      )}

      {/* STATUS HISTORY */}
      <div className="card space-y-3">
        <h2 className="text-xl font-semibold text-foreground">
          Status Timeline
        </h2>

        {booking.statusHistory.map((s: any) => (
          <div
            key={s.id}
            className="text-sm text-muted-foreground flex justify-between"
          >
            <span>{s.status.replace("_", " ")}</span>
            <span>
              {new Date(s.changedAt).toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
