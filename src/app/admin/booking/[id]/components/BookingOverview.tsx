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

  const review = booking.reviews?.[0]; // one review per booking (customer)

  return (
    <div className="bg-white p-6 rounded-xl shadow space-y-4">
      {/* HEADER */}
      <div className="flex justify-between items-start gap-4">
        <div>
          <h2 className="text-xl font-bold">Booking Overview</h2>
          <p className="text-sm text-gray-500">
            #{booking.id.slice(0, 8).toUpperCase()}
          </p>
        </div>

        <span
          className={`px-3 py-1 rounded-full text-sm font-semibold ${BookingStatusColor(
            booking.status
          )}`}
        >
          {booking.status}
        </span>
      </div>

      {/* REVIEW & RATING (ADMIN VIEW) */}
      {review && (
        <div className="border rounded-xl p-4 bg-gray-50 space-y-3">
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={18}
                className={
                  star <= review.rating
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-300"
                }
              />
            ))}
            <span className="text-sm text-gray-600">
              ({review.rating}/5)
            </span>
          </div>

          <p className="text-sm text-gray-700">
            {review.reviewText || (
              <span className="italic text-gray-400">
                No written review provided
              </span>
            )}
          </p>

          <div className="flex flex-wrap gap-4 text-xs text-gray-500">
            <span>
              👤 Customer:{" "}
              <strong>{review.customer?.name || "N/A"}</strong>
            </span>

            {review.partner && (
              <span>
                👨‍🍳 Partner:{" "}
                <strong>{review.partner.name}</strong>
              </span>
            )}
          </div>
        </div>
      )}

      {/* BOOKING INFO */}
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

        <div>
          <p className="text-gray-500">Partner</p>
          {isPartnerAssigned ? (
            <span className="px-2 py-1 rounded text-xs bg-green-100 text-green-800">
              Assigned
            </span>
          ) : (
            <div className="space-y-1 flex gap-2">
              <span className="px-2 py-1 rounded flex items-center text-xs bg-red-100 text-red-800">
                Pending
              </span>
              <Button className="rounded-md px-4" asChild>
                <Link href={`/admin/booking/${booking.id}/assign-partner`}>
                  Assign
                </Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const Info = ({ label, value }: any) => (
  <div>
    <p className="text-gray-500">{label}</p>
    <p className="font-medium">{value}</p>
  </div>
);
