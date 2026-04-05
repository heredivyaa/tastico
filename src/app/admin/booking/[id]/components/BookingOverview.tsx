import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  BookingStatusColor,
  formatDate,
  formatTime,
} from "@/components/shared/BookingStatusColor";
import { Star } from "lucide-react";

export default function BookingOverview({ booking }: any) {
  const isPartnerAssigned = booking.bookingPartners?.length > 0;
  const review = booking.reviews?.[0];

  // Show assign option only after at least one payment is COMPLETED
  const hasAnyPayment = booking.payment?.some(
    (p: any) => p.status === "COMPLETED"
  );

  return (
    <div className="bg-card text-card-foreground p-6 rounded-xl border border-border shadow-sm space-y-6">
      {/* ================= HEADER ================= */}
      <div className="flex justify-between items-start gap-4">
        <div>
          <h2 className="text-xl font-bold">
            Booking Overview
          </h2>
          <p className="text-sm text-muted-foreground">
            #{booking.id.slice(-5).toUpperCase()}
          </p>
        </div>

        <div>
          <span
            className={`px-3 py-1 rounded-full text-sm font-semibold ${BookingStatusColor(
              booking.status
            )}`}
          >
            {booking.status}
          </span>
          <div className="flex flex-col gap-2 mt-2">
            {booking.status === 'COMPLETED' && (
              <Button size="sm" className="btn-primary" asChild>
                <Link href={`/admin/booking/${booking.id}/payout`}>
                  Payout the Partner
                </Link>
              </Button>
            )}

            {/* SINGER APPROVAL FLOW */}
            {booking.status === 'PENDING_ASSIGNMENT' && (
              <Button
                size="sm"
                className="bg-green-600 hover:bg-green-700 text-white"
                onClick={async () => {
                  try {
                    // Inline fetch or axios
                    // Assuming api utility is available or fetch
                    const res = await fetch(`/api/admin/dashboard/booking/${booking.id}/approve-payment`, {
                      method: 'POST',
                    });
                    if (res.ok) {
                      window.location.reload();
                    } else {
                      alert("Failed to approve");
                    }
                  } catch (e) {
                    console.error(e);
                    alert("Error approving");
                  }
                }}
              >
                Approve Payment
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* ================= REVIEW ================= */}
      {review && (
        <div className="border border-border rounded-xl p-4 bg-muted space-y-3">
          {/* Rating */}
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={18}
                className={
                  star <= review.rating
                    ? "fill-warning-500 text-warning-500"
                    : "text-muted-foreground"
                }
              />
            ))}
            <span className="text-sm text-muted-foreground">
              ({review.rating}/5)
            </span>
          </div>

          {/* Review text */}
          <p className="text-sm">
            {review.reviewText || (
              <span className="italic text-muted-foreground">
                No written review provided
              </span>
            )}
          </p>

          {/* Meta */}
          <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
            <span>
              👤 Customer:{" "}
              <strong className="text-foreground">
                {review.customer?.name || "N/A"}
              </strong>
            </span>

            {review.partner && (
              <span>
                👨‍🍳 Partner:{" "}
                <strong className="text-foreground">
                  {review.partner.name}
                </strong>
              </span>
            )}
          </div>
        </div>
      )}

      {/* ================= BOOKING INFO ================= */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
        <Info label="Date" value={formatDate(booking.bookingDate)} />

        <Info
          label="Time"
          value={`${formatTime(booking.startTime)} – ${formatTime(
            booking.endTime
          )}`}
        />

        <Info label="Guests" value={booking.guestCount} />
        <Info label="Amount" value={`₹${booking.totalAmount}`} />

        {/* Partner */}
        <div className="space-y-1 flex items-center gap-2 flex-wrap">
          <p className="text-muted-foreground font-bold">Partner:-</p>

          {isPartnerAssigned ? (
            <span className="inline-block px-2 py-1 rounded text-xs font-medium bg-success-500/15 text-success-500">
              Assigned
            </span>
          ) : (
            <span className="px-2 py-1 rounded text-xs font-medium bg-error-500/15 text-error-500">
              Pending
            </span>
          )}

          {/* Assign button — only after payment received */}
          {hasAnyPayment ? (
            <Button size="sm" className="btn-primary" asChild>
              <Link href={`/admin/booking/${booking.id}/assign-partner`}>
                Assign
              </Link>
            </Button>
          ) : (
            <span className="text-xs text-orange-500 font-medium bg-orange-50 px-2 py-1 rounded">
              ⚠ Payment pending — Assign after payment
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

/* ================= INFO ITEM ================= */

const Info = ({ label, value }: any) => (
  <div className="space-y-1">
    <p className="text-muted-foreground">{label}</p>
    <p className="font-medium">{value}</p>
  </div>
);
