"use client";

import { useAcceptBooking } from "@/hooks/partner/usePartnerBookings";
import { toast } from "react-toastify";

export default function PartnerAccept({
  booking,
}: {
  booking: any;
}) {
  const { mutate, isPending } = useAcceptBooking();



  const handleAccept = () => {
    mutate(booking.id, {
      onSuccess: () => {
        toast.success("Booking accepted successfully");
      },
      onError: () => {
        toast.error("Failed to accept booking");
      },
    });
  };

  const isAccepted = booking.bookingPartners[0]?.accepted;
  if (isAccepted !== false) return null;

  return (
    <button
      onClick={handleAccept}
      disabled={isPending}
      className="bg-green-600 text-white px-4 py-2 rounded disabled:opacity-60"
    >
      {isPending ? "Accepting..." : "Accept Booking"}
    </button>
  );
}
