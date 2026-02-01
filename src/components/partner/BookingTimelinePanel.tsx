"use client";

import BookingTimeline from "@/components/partner/BookingTimeline";

interface Props {
  booking: any | null; // Booking
}

export default function BookingTimelinePanel({ booking }: Props) {
  return (
    <div className="card min-h-[200px] flex items-center justify-center">
      {booking ? (
        <BookingTimeline bookingId={booking.id} />
      ) : (
        <p className="text-muted-foreground text-sm text-center">
          Select a booking to view timeline
        </p>
      )}
    </div>
  );
}
