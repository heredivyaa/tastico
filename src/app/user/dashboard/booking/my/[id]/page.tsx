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
import api from "@/lib/api";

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
    const policy = `Cancellation Policy:
- Cancellation more than 24 hours before service: Full refund/No charge.
- Cancellation within 24 hours of service: A flat fee of ₹199 will be deducted from your total refund.
- Cancellation once the professional has arrived: No refund.

Are you sure you want to cancel this booking?`;

    if (confirm(policy)) {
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

  /* ---------------- EXTEND BOOKING ---------------- */
  const [showReschedule, setShowReschedule] = useState(false);
  const [newDate, setNewDate] = useState("");
  const [isRescheduling, setIsRescheduling] = useState(false);

  const isRescheduleWithin24h = booking?.bookingDate 
    ? new Date(booking.bookingDate).getTime() - new Date().getTime() < 24 * 60 * 60 * 1000
    : false;

  const handleReschedule = async () => {
    if (!newDate) {
      alert("Please select a new date");
      return;
    }

    // 1. Payment if within 24h
    if (isRescheduleWithin24h) {
      if (!confirm("Rescheduling within 24 hours requires a ₹199 fee. Proceed to payment?")) return;

      try {
        setIsRescheduling(true);
        const res = await api.post("/payment/booking/reschedule-initiate", {
          bookingId: booking.id,
          amount: 199
        });

        const { orderId, razorpayKey } = res.data;

        const options = {
          key: razorpayKey,
          amount: 19900, // paise
          currency: "INR",
          name: "Tastico",
          description: "Rescheduling Fee",
          order_id: orderId,
          handler: async function (response: any) {
            await api.post("/payment/booking/reschedule-verify", {
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
              bookingId: booking.id,
              newDate
            });
            alert("Payment success! Booking rescheduled.");
            window.location.reload();
          },
          theme: { color: "#000" }
        };
        const rzp = new (window as any).Razorpay(options);
        rzp.open();
      } catch (err: any) {
        alert(err.response?.data?.message || "Payment failed");
      } finally {
        setIsRescheduling(false);
      }
      return;
    }

    // 2. Direct Update if > 24h
    try {
      setIsRescheduling(true);
      await api.post(`/user/booking/${booking.id}/reschedule`, { newDate });
      alert("Booking date updated successfully!");
      refetch();
      setShowReschedule(false);
    } catch (err: any) {
      alert(err.response?.data?.message || "Failed to update date");
    } finally {
      setIsRescheduling(false);
    }
  };

  /* ---------------- DATE LIMITS ---------------- */
  const today = new Date().toISOString().split('T')[0];
  const oneMonthLater = new Date();
  oneMonthLater.setMonth(oneMonthLater.getMonth() + 1);
  const maxDate = oneMonthLater.toISOString().split('T')[0];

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
    <div className="max-w-4xl mx-auto px-4 py-6 card space-y-4">
      <div className="flex flex-wrap justify-between items-start gap-4 pb-2 border-b">
        <div className="flex items-center gap-4">
          {/* BACK */}
          <button
            onClick={() => router.back()}
            className="text-sm font-semibold text-primary px-3 py-1 bg-primary/10 rounded-full"
          >
            ← Back
          </button>

          {/* EXTEND DATE TOGGLE */}
          <button
            onClick={() => setShowReschedule(!showReschedule)}
            className="text-sm text-foreground font-semibold px-4 py-1 border border-primary/20 rounded-full hover:bg-primary/5"
          >
            Extend Booking Date
          </button>
        </div>

        {/* CANCEL BUTTON */}
        {isCancellable && (
          <button
            onClick={handleCancel}
            disabled={isCancelling}
            className=" bg-error text-white
              px-5 py-1.5 rounded-full 
              font-bold text-xs
              hover:bg-red-700
              transition-colors disabled:opacity-50
            "
          >
            {isCancelling ? "Processing..." : "Cancel Booking"}
          </button>
        )}
      </div>

      {/* RESCHEDULE OPTIONS */}
      {showReschedule && (
        <div className="bg-primary/5 border border-primary/10 p-5 rounded-3xl space-y-4 animate-in slide-in-from-top duration-300">
          <div className="flex justify-between items-center">
            <h3 className="font-extrabold text-foreground tracking-tight">Extend Service Date</h3>
            <span className="text-[10px] uppercase font-black text-primary p-1 bg-primary/10 rounded">
              {isRescheduleWithin24h ? "Rescheduling Fee: ₹199" : "Free Extension"}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="date"
              min={today}
              max={maxDate}
              value={newDate}
              onChange={(e) => setNewDate(e.target.value)}
              className="flex-1 px-4 py-2 rounded-xl border border-primary/20 bg-background"
            />
            <button
              disabled={isRescheduling}
              onClick={handleReschedule}
              className="bg-primary text-white px-6 py-2 rounded-xl font-bold shadow-lg hover:shadow-primary/20 disabled:opacity-50"
            >
              {isRescheduling ? "Updating..." : "Update Date"}
            </button>
          </div>

          {isRescheduleWithin24h && (
            <p className="text-[11px] text-muted-foreground flex gap-1.5">
              <span className="text-primary font-bold">Note:</span>
              Since service is scheduled within 24 hours, an extension fee of ₹199 applies.
            </p>
          )}
        </div>
      )}

      <div>
        {booking.status === "PAYMENT_PENDING" && (
          <Link href={`/user/booking/create/payment?bookingId=${booking.id}`}>
            <div className="bg-warning/10 border border-warning/20 p-4 rounded-2xl flex items-center gap-3">
              <span className="text-xl">⚠</span>
              <p className="text-sm font-bold text-warning">
                Payment pending — Click to complete and confirm your booking.
              </p>
            </div>
          </Link>
        )}
      </div>

      {/* TITLE */}
      <h1 className="text-3xl font-bold">
        Booking ID: {booking.id.slice(-5).toUpperCase()}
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
